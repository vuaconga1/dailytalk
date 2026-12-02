import "server-only";
import type { PaymentStatus } from "@/generated/prisma/client";
import { formatVnd, planOf } from "@/domain/payment";
import { INVOICE_FIELDS, INVOICE_LABELS, parseStoredInvoice, type InvoiceInfo } from "@/domain/invoice";
import { formatVnDateTime } from "@/lib/time";
import { prisma } from "@/server/db";
import { sendEmail } from "@/server/integrations/email";

const env = (name: string) => process.env[name]?.trim() || "";

/** Office mailbox that receives every invoice request (override with INVOICE_NOTIFY_EMAIL). */
export function invoiceRecipient(): string {
  return env("INVOICE_NOTIFY_EMAIL") || "backoffice@wewin.edu.vn";
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

type Summary = {
  code: string;
  amount: number;
  planLabel: string;
  paidAt: Date | null;
  account: { name: string; email: string };
  invoice: InvoiceInfo;
};

function rows(s: Summary): [string, string][] {
  return [
    ["Mã giao dịch", s.code],
    ["Gói học", s.planLabel],
    ["Số tiền", formatVnd(s.amount)],
    ["Thanh toán lúc", s.paidAt ? formatVnDateTime(s.paidAt) : "—"],
    ["Tài khoản học viên", `${s.account.name} <${s.account.email}>`],
    ...INVOICE_FIELDS.map((f): [string, string] => [INVOICE_LABELS[f], s.invoice[f] || "—"]),
  ];
}

function emailBody(s: Summary): { text: string; html: string } {
  const list = rows(s);
  const text = ["Phụ huynh yêu cầu xuất hóa đơn điện tử:", "", ...list.map(([k, v]) => `${k}: ${v}`)].join("\n");
  const html = `<!DOCTYPE html><html><body style="margin:0;padding:24px;background:#f4f7fb;font-family:system-ui,-apple-system,sans-serif;">
<div style="max-width:560px;margin:0 auto;padding:28px 24px;background:#fff;border-radius:12px;">
<p style="margin:0 0 16px;font-size:13px;font-weight:700;letter-spacing:0.06em;color:#0d9488;">WEWIN DAILY SPEAKING · YÊU CẦU XUẤT HÓA ĐƠN</p>
<table style="width:100%;border-collapse:collapse;font-size:14px;color:#1a2b4a;">
${list
  .map(
    ([k, v]) =>
      `<tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748b;width:38%;">${escapeHtml(k)}</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-weight:600;">${escapeHtml(v)}</td></tr>`,
  )
  .join("")}
</table></div></body></html>`;
  return { text, html };
}

/**
 * Optional Google Form mirror. Configure with:
 *  - INVOICE_GOOGLE_FORM_URL: the form's `.../forms/d/e/<id>/formResponse` endpoint
 *  - INVOICE_GOOGLE_FORM_ENTRIES: JSON map of field → entry id, e.g. {"fullName":"entry.123", ...}
 */
async function submitGoogleForm(s: Summary): Promise<"sent" | "skipped" | "failed"> {
  const url = env("INVOICE_GOOGLE_FORM_URL");
  const mapRaw = env("INVOICE_GOOGLE_FORM_ENTRIES");
  if (!url || !mapRaw) return "skipped";
  if (!url.startsWith("https://docs.google.com/forms/")) {
    console.error("invoice google form: URL must start with https://docs.google.com/forms/");
    return "failed";
  }
  try {
    const map = JSON.parse(mapRaw) as Record<string, unknown>;
    const body = new URLSearchParams();
    const put = (key: string, value: string) => {
      const entry = map[key];
      if (typeof entry === "string" && entry) body.set(entry, value);
    };
    for (const field of INVOICE_FIELDS) put(field, s.invoice[field]);
    put("code", s.code);
    put("amount", String(s.amount));
    put("plan", s.planLabel);
    put("accountName", s.account.name);
    put("accountEmail", s.account.email);
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      redirect: "manual",
      signal: AbortSignal.timeout(15_000),
    });
    // Google answers with 200 (confirmation page) or a 3xx redirect when the response is stored.
    return res.status < 400 ? "sent" : "failed";
  } catch (error) {
    console.error("invoice google form", String(error).slice(0, 200));
    return "failed";
  }
}

export type InvoiceDelivery = { delivered: boolean; email: string; googleForm: string };

/**
 * Sends a paid order's invoice details to the office (email + optional Google Form).
 * Idempotent: `invoiceSentAt` is claimed atomically, so concurrent triggers send once.
 * `force` re-sends (staff "Gửi lại").
 */
export async function sendInvoiceToOffice(paymentId: string, opts: { force?: boolean } = {}): Promise<InvoiceDelivery | null> {
  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
    select: {
      id: true,
      code: true,
      amount: true,
      planId: true,
      status: true,
      paidAt: true,
      invoiceRequested: true,
      invoice: true,
      invoiceSentAt: true,
      user: { select: { name: true, email: true } },
    },
  });
  const invoice = parseStoredInvoice(payment?.invoice);
  if (!payment || !payment.invoiceRequested || !invoice) return null;
  if (payment.status !== "PAID") return null;
  if (payment.invoiceSentAt && !opts.force) return null;

  const claimed = await prisma.payment.updateMany({
    where: { id: payment.id, ...(opts.force ? {} : { invoiceSentAt: null }) },
    data: { invoiceSentAt: new Date() },
  });
  if (!claimed.count) return null;

  const summary: Summary = {
    code: payment.code,
    amount: payment.amount,
    planLabel: planOf(payment.planId)?.label ?? payment.planId,
    paidAt: payment.paidAt,
    account: payment.user,
    invoice,
  };
  const { text, html } = emailBody(summary);
  const [mail, form] = await Promise.all([
    sendEmail({
      to: invoiceRecipient(),
      subject: `[WeWIN] Yêu cầu xuất hóa đơn điện tử · ${invoice.fullName} · ${payment.code}`,
      text,
      html,
    }),
    submitGoogleForm(summary),
  ]);
  const delivered = mail.ok || form === "sent";
  if (!delivered) {
    // Release the claim so the next trigger (or staff resend) can retry.
    await prisma.payment.update({ where: { id: payment.id }, data: { invoiceSentAt: null } });
    console.error("invoice delivery failed", payment.code, mail.ok ? "" : mail.reason, form);
  }
  return { delivered, email: mail.ok ? "sent" : mail.dryRun ? "dry-run" : "failed", googleForm: form };
}

export type InvoiceRow = {
  id: string;
  code: string;
  amount: number;
  planLabel: string;
  status: PaymentStatus;
  createdAt: string;
  claimedAt: string | null;
  paidAt: string | null;
  invoiceSentAt: string | null;
  user: { id: string; name: string; email: string; phone: string | null };
  invoice: InvoiceInfo | null;
};

export const INVOICE_LIST_LIMIT = 100;

/**
 * Admin "Hóa đơn thanh toán": every reported/confirmed payment, split by whether an invoice was requested.
 * Transfers waiting for staff approval (CLAIMED) come first, then paid orders, newest first.
 * Pending (QR opened but never reported) orders are excluded; invoice details are only selected for the invoice tab.
 */
export async function listInvoicePayments(withInvoice: boolean): Promise<InvoiceRow[]> {
  const select = {
    id: true,
    code: true,
    amount: true,
    planId: true,
    status: true,
    createdAt: true,
    claimedAt: true,
    paidAt: true,
    invoiceSentAt: true,
    invoice: withInvoice,
    user: { select: { id: true, name: true, email: true, phone: true } },
  } as const;
  const [waiting, paid] = await Promise.all([
    prisma.payment.findMany({
      where: { invoiceRequested: withInvoice, status: "CLAIMED" },
      orderBy: { claimedAt: "desc" },
      take: INVOICE_LIST_LIMIT,
      select,
    }),
    prisma.payment.findMany({
      where: { invoiceRequested: withInvoice, status: "PAID" },
      orderBy: { createdAt: "desc" },
      take: INVOICE_LIST_LIMIT,
      select,
    }),
  ]);
  return [...waiting, ...paid].map((p) => ({
    id: p.id,
    code: p.code,
    amount: p.amount,
    planLabel: planOf(p.planId)?.label ?? p.planId,
    status: p.status,
    createdAt: p.createdAt.toISOString(),
    claimedAt: p.claimedAt?.toISOString() ?? null,
    paidAt: p.paidAt?.toISOString() ?? null,
    invoiceSentAt: p.invoiceSentAt?.toISOString() ?? null,
    user: p.user,
    invoice: withInvoice ? parseStoredInvoice((p as { invoice?: unknown }).invoice) : null,
  }));
}

export type InvoiceCounts = {
  with: number;
  without: number;
  /** Transfers waiting for staff approval, per tab. */
  waitingWith: number;
  waitingWithout: number;
};

export async function countInvoicePayments(): Promise<InvoiceCounts> {
  const listed: PaymentStatus[] = ["CLAIMED", "PAID"];
  const [w, wo, waitW, waitWo] = await Promise.all([
    prisma.payment.count({ where: { invoiceRequested: true, status: { in: listed } } }),
    prisma.payment.count({ where: { invoiceRequested: false, status: { in: listed } } }),
    prisma.payment.count({ where: { invoiceRequested: true, status: "CLAIMED" } }),
    prisma.payment.count({ where: { invoiceRequested: false, status: "CLAIMED" } }),
  ]);
  return { with: w, without: wo, waitingWith: waitW, waitingWithout: waitWo };
}
