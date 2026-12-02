import "server-only";
import { randomInt } from "node:crypto";
import { Prisma, type Payment, type PaymentStatus } from "@/generated/prisma/client";
import {
  formatVnd,
  packageNameOf,
  PAYMENT_CODE_PATTERN,
  PAYMENT_CODE_PREFIX,
  planOf,
  type PlanId,
  type PaymentView,
  type ReminderChannel,
} from "@/domain/payment";
import { parseStoredInvoice, validateInvoice, type InvoiceFieldErrors } from "@/domain/invoice";
import { Problem } from "@/lib/errors";
import { vnDate } from "@/lib/time";
import { logActivityLater } from "@/server/activity";
import { prisma } from "@/server/db";
import { sendInvoiceToOffice } from "@/server/invoice";
import { appUrl, enqueueStudyReminder } from "@/server/jobs";
import { notify } from "@/server/notify";

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const DAY_MS = 86_400_000;
const OPEN_STATUSES: PaymentStatus[] = ["PENDING", "CLAIMED"];

function env(name: string): string {
  return process.env[name]?.trim() ?? "";
}

/** Receiving account; the QR is only shown once bank, account number and holder name are set. */
function bankConfig() {
  const bankId = env("PAYMENT_BANK_ID");
  const accountNo = env("PAYMENT_ACCOUNT_NO");
  const accountName = env("PAYMENT_ACCOUNT_NAME");
  if (!bankId || !accountNo || !accountName) return null;
  return { bankId, accountNo, accountName, name: env("PAYMENT_BANK_NAME") || bankId };
}

/**
 * Optional test override: PAYMENT_TEST_AMOUNT=1000 makes the QR ask for 1.000 đ
 * while still granting the selected plan (e.g. gói 99k) on webhook match.
 */
function chargeAmount(planAmount: number): number {
  const raw = env("PAYMENT_TEST_AMOUNT");
  if (!raw) return planAmount;
  const n = Number(raw);
  if (!Number.isInteger(n) || n <= 0) return planAmount;
  return n;
}

/** VietQR (NAPAS 247) image: banking apps fill in account, amount and message when scanned. */
function qrUrl(bank: NonNullable<ReturnType<typeof bankConfig>>, p: Pick<Payment, "amount" | "code">): string {
  const params = new URLSearchParams({ amount: String(p.amount), addInfo: p.code, accountName: bank.accountName });
  return `https://img.vietqr.io/image/${encodeURIComponent(bank.bankId)}-${encodeURIComponent(bank.accountNo)}-compact2.png?${params}`;
}

function asPlanId(value: string): PlanId {
  return value === "email" ? "email" : "full";
}

export function toPaymentView(p: Payment): PaymentView {
  const bank = bankConfig();
  const plan = planOf(p.planId);
  const planId = asPlanId(p.planId);
  return {
    code: p.code,
    planId,
    days: p.days,
    amount: p.amount,
    channels: plan?.channels ?? (planId === "full" ? (["email", "zalo"] as ReminderChannel[]) : (["email"] as ReminderChannel[])),
    status: p.status,
    claimedAt: p.claimedAt?.toISOString() ?? null,
    invoice: p.invoiceRequested ? parseStoredInvoice(p.invoice) : null,
    qrUrl: bank ? qrUrl(bank, p) : null,
    bank: bank && { name: bank.name, accountNo: bank.accountNo, accountName: bank.accountName },
  };
}

function newCode(): string {
  let code = PAYMENT_CODE_PREFIX;
  for (let i = 0; i < 8; i++) code += CODE_ALPHABET[randomInt(CODE_ALPHABET.length)];
  return code;
}

/** Reuses the learner's unpaid order for the same plan, so re-opening the page keeps the same QR. */
export async function openPayment(userId: string, planId: unknown): Promise<Payment> {
  const plan = planOf(planId);
  if (!plan) throw new Problem("Gói học không hợp lệ.");
  const amount = chargeAmount(plan.amount);
  const open = await prisma.payment.findFirst({
    where: { userId, planId: plan.id, amount, status: { in: OPEN_STATUSES } },
    orderBy: { createdAt: "desc" },
  });
  if (open) return open;
  for (let i = 0; ; i++) {
    try {
      return await prisma.payment.create({
        data: { userId, code: newCode(), planId: plan.id, days: plan.days, amount },
      });
    } catch (error) {
      const duplicate = error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
      if (!duplicate || i >= 3) throw error;
    }
  }
}

export async function findPayment(userId: string, code: unknown): Promise<Payment> {
  const payment =
    typeof code === "string" && code ? await prisma.payment.findFirst({ where: { userId, code: code.toUpperCase() } }) : null;
  if (!payment) throw new Problem("Không tìm thấy giao dịch.", 404);
  return payment;
}

type Activated = { paymentId: string; userId: string; name: string; packageName: string; amount: number; code: string };

type PayTx = Prisma.TransactionClient;

/** Marks PENDING/CLAIMED → PAID and activates (or extends) the learner package inside a transaction. */
async function markPaidAndActivate(
  tx: PayTx,
  payment: Payment,
  now: Date,
  opts: { noteBody: string; reviewedById?: string | null },
): Promise<Activated | null> {
  const { count } = await tx.payment.updateMany({
    where: { id: payment.id, status: { in: OPEN_STATUSES } },
    data: {
      status: "PAID",
      paidAt: now,
      ...(opts.reviewedById ? { reviewedAt: now, reviewedById: opts.reviewedById } : {}),
    },
  });
  if (!count) return null;

  const user = await tx.user.findUniqueOrThrow({
    where: { id: payment.userId },
    select: { id: true, name: true, status: true, accessEndsAt: true, activatedAt: true },
  });
  // Paying while a package is still running extends it; an account without an end date stays unlimited.
  const running = user.status === "ACTIVE" && (!user.accessEndsAt || user.accessEndsAt > now);
  const from = running && user.accessEndsAt ? user.accessEndsAt : now;
  const plan = planOf(payment.planId);
  const planId = asPlanId(payment.planId);
  const packageName = packageNameOf(planId);
  const channels = plan?.channels ?? (planId === "full" ? ["email", "zalo"] : ["email"]);
  await tx.user.update({
    where: { id: user.id },
    data: {
      status: "ACTIVE",
      packageName,
      reminderChannels: channels,
      activatedAt: user.activatedAt ?? now,
      accessEndsAt: running && !user.accessEndsAt ? null : new Date(from.getTime() + payment.days * DAY_MS),
      lockAt: null,
    },
  });
  await tx.staffNote.create({
    data: {
      learnerId: user.id,
      authorId: opts.reviewedById ?? undefined,
      body: opts.noteBody,
    },
  });
  return { paymentId: payment.id, userId: user.id, name: user.name, packageName, amount: payment.amount, code: payment.code };
}

async function afterPaid(activated: Activated): Promise<void> {
  const { userId, name, packageName, amount, code } = activated;
  logActivityLater({
    action: "PAYMENT_PAID",
    userId,
    detail: `${packageName} · ${formatVnd(amount)} · mã ${code}`,
  });
  const todayUrl = `${appUrl()}/today`;
  await notify(
    userId,
    "activated",
    vnDate(),
    `Cảm ơn ${name}! WeWIN đã nhận thanh toán và kích hoạt lộ trình Daily Speaking của bạn. Mỗi ngày 15 phút, học tiếp tại: ${todayUrl}`,
    { emailSubject: "Lộ trình Daily Speaking đã được kích hoạt", emailCtaUrl: todayUrl },
  ).catch((error: unknown) => console.error("payment notify", error));
  await enqueueStudyReminder(userId).catch((error: unknown) => console.error("schedule reminder", error));
  await sendInvoiceToOffice(activated.paymentId).catch((error: unknown) => console.error("invoice send", error));
}

export type IncomingTransfer = { id: string; amount: number; content: string; reference: string | null; raw: Prisma.InputJsonValue };

export type TransferOutcome = "duplicate" | "unmatched" | "partial" | "paid" | "already_paid";

/**
 * Records a bank transfer once and matches it to an order by the code in its message.
 * When the order's transfers cover its amount, the learner's package is activated (or extended).
 */
export async function recordTransfer(t: IncomingTransfer): Promise<TransferOutcome> {
  const code = t.content.match(PAYMENT_CODE_PATTERN)?.[0].toUpperCase();
  const now = new Date();
  let activated: Activated | null = null;
  let outcome: TransferOutcome;
  try {
    outcome = await prisma.$transaction(async (tx) => {
      const payment = code ? await tx.payment.findUnique({ where: { code } }) : null;
      await tx.bankTransfer.create({
        data: { id: t.id, paymentId: payment?.id, amount: t.amount, content: t.content, reference: t.reference, raw: t.raw },
      });
      if (!payment) return "unmatched";
      if (payment.status === "PAID") return "already_paid";
      const { _sum } = await tx.bankTransfer.aggregate({ where: { paymentId: payment.id }, _sum: { amount: true } });
      if ((_sum.amount ?? 0) < payment.amount) return "partial";

      const packageName = packageNameOf(asPlanId(payment.planId));
      activated = await markPaidAndActivate(tx, payment, now, {
        noteBody: `Thanh toán QR ${formatVnd(payment.amount)} (mã ${payment.code}), tự động kích hoạt ${packageName}.`,
      });
      if (!activated) return "already_paid";
      return "paid";
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") return "duplicate";
    throw error;
  }
  if (activated) await afterPaid(activated);
  return outcome;
}

export class InvoiceValidationError extends Problem {
  constructor(public fields: InvoiceFieldErrors) {
    super(Object.values(fields)[0]?.message ?? "Thông tin hóa đơn không hợp lệ.");
  }
}

/**
 * Attaches (or removes, when `invoice` is null) the e-invoice request on an unpaid order.
 * The details are re-validated here; delivery to the office happens once the order is paid.
 */
export async function savePaymentInvoice(userId: string, code: unknown, invoice: unknown): Promise<Payment> {
  const payment = await findPayment(userId, code);
  if (payment.status !== "PENDING") {
    throw new Problem(
      payment.status === "PAID" ? "Giao dịch đã thanh toán, không thể thay đổi thông tin hóa đơn." : "Giao dịch đang chờ duyệt, không thể thay đổi thông tin hóa đơn.",
    );
  }
  let data: Prisma.PaymentUpdateManyMutationInput;
  if (invoice === null) {
    data = { invoiceRequested: false, invoice: Prisma.DbNull, invoiceSentAt: null };
  } else {
    const result = validateInvoice(invoice);
    if (!result.ok) throw new InvoiceValidationError(result.errors);
    data = { invoiceRequested: true, invoice: result.value, invoiceSentAt: null };
  }
  const { count } = await prisma.payment.updateMany({ where: { id: payment.id, userId, status: "PENDING" }, data });
  if (!count) throw new Problem("Không thể lưu thông tin hóa đơn lúc này. Vui lòng thử lại.");
  return findPayment(userId, payment.code);
}

/** Learner reports they already transferred; staff (or SePay) still confirms before unlock. */
export async function claimPayment(userId: string, code: unknown): Promise<Payment> {
  const payment = await findPayment(userId, code);
  if (payment.status === "PAID") throw new Problem("Giao dịch đã được thanh toán.");
  if (payment.status === "CLAIMED") return payment;

  const now = new Date();
  const { count } = await prisma.payment.updateMany({
    where: { id: payment.id, userId, status: "PENDING" },
    data: { status: "CLAIMED", claimedAt: now },
  });
  const latest = await findPayment(userId, payment.code);
  if (!count && latest.status !== "CLAIMED" && latest.status !== "PAID") {
    throw new Problem("Không thể gửi xác nhận. Vui lòng thử lại.");
  }
  if (count) {
    const plan = planOf(latest.planId);
    await prisma.staffNote.create({
      data: {
        learnerId: userId,
        body: `Học viên báo đã chuyển khoản ${formatVnd(latest.amount)} (mã ${latest.code}, ${plan?.label ?? latest.planId}). Chờ WeWIN đối soát.`,
      },
    });
    logActivityLater({
      action: "PAYMENT_CLAIMED",
      userId,
      detail: `${formatVnd(latest.amount)} · mã ${latest.code}`,
    });
  }
  return latest;
}

export type ApproveOutcome = "paid" | "already_paid" | "not_claimed";

/** Staff confirms a claimed transfer and unlocks the learner package. */
export async function approveClaimedPayment(
  paymentId: string,
  staff: { id: string; name: string },
): Promise<ApproveOutcome> {
  if (!paymentId) throw new Problem("Thiếu mã giao dịch.");
  const now = new Date();
  let activated: Activated | null = null;
  const outcome = await prisma.$transaction(async (tx) => {
    const payment = await tx.payment.findUnique({ where: { id: paymentId } });
    if (!payment) throw new Problem("Không tìm thấy giao dịch.", 404);
    if (payment.status === "PAID") return "already_paid" as const;
    if (payment.status !== "CLAIMED") return "not_claimed" as const;

    const packageName = packageNameOf(asPlanId(payment.planId));
    activated = await markPaidAndActivate(tx, payment, now, {
      reviewedById: staff.id,
      noteBody: `WeWIN xác nhận chuyển khoản ${formatVnd(payment.amount)} (mã ${payment.code}), kích hoạt ${packageName} · bởi ${staff.name}.`,
    });
    return activated ? ("paid" as const) : ("already_paid" as const);
  });
  if (activated) await afterPaid(activated);
  return outcome;
}

/** Staff rejects a false claim; learner can report again after transferring. */
export async function rejectClaimedPayment(paymentId: string, staff: { id: string; name: string }): Promise<"rejected" | "not_claimed"> {
  if (!paymentId) throw new Problem("Thiếu mã giao dịch.");
  const payment = await prisma.payment.findUnique({ where: { id: paymentId } });
  if (!payment) throw new Problem("Không tìm thấy giao dịch.", 404);
  if (payment.status === "PAID") throw new Problem("Giao dịch đã thanh toán, không thể hủy báo cáo.");
  if (payment.status !== "CLAIMED") return "not_claimed";

  const { count } = await prisma.payment.updateMany({
    where: { id: payment.id, status: "CLAIMED" },
    data: { status: "PENDING", claimedAt: null },
  });
  if (!count) return "not_claimed";

  await prisma.staffNote.create({
    data: {
      learnerId: payment.userId,
      authorId: staff.id,
      body: `WeWIN chưa xác nhận chuyển khoản mã ${payment.code} · bởi ${staff.name}. Học viên có thể báo lại sau khi chuyển.`,
    },
  });
  return "rejected";
}
