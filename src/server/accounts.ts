import "server-only";
import { ADMIN_MIN_PASSWORD, DEFAULT_PACKAGE_DAYS, LEARNER_ROLES, MAX_PACKAGE_DAYS } from "@/domain/access";
import { packageNameOf, planOf, resolveReminderChannels, type ReminderChannel } from "@/domain/payment";
import { hashPassword, type SessionUser } from "@/server/auth";
import { Problem } from "@/lib/errors";
import { prisma } from "@/server/db";
import { logActivityLater } from "@/server/activity";
import { deleteUserShadowingRecordings } from "@/server/shadowing/store";
import { formatVnDate, shiftDays, vnDate, vnNextMidnight } from "@/lib/time";
import { readCredentials } from "@/app/api/auth/credentials";

const DAY_MS = 86_400_000;

export function text(value: unknown, max: number): string | null {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value !== "string" || value.trim().length > max) throw new Problem("Dữ liệu không hợp lệ.");
  return value.trim() || null;
}

function packageDays(value: unknown): number {
  const days = Number(value ?? DEFAULT_PACKAGE_DAYS);
  if (!Number.isInteger(days) || days < 1 || days > MAX_PACKAGE_DAYS) {
    throw new Problem(`Số ngày phải từ 1 đến ${MAX_PACKAGE_DAYS}.`);
  }
  return days;
}

export type Term = { accessEndsAt: Date | null; packageName: string; summary: string };

/**
 * Reads the chosen term: preset / `custom` days are added to `extendFrom`,
 * `date` ends at the close of that Vietnam day, `unlimited` has no end date.
 */
export function readTerm(body: Record<string, unknown>, extendFrom: Date): Term {
  const term = typeof body.term === "string" && body.term ? body.term : "custom";
  if (term === "unlimited") return { accessEndsAt: null, packageName: "Gói không thời hạn", summary: "không thời hạn" };
  if (term === "date") {
    const date = typeof body.endDate === "string" ? body.endDate : "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) throw new Problem("Ngày hết hạn không hợp lệ.");
    const today = vnDate();
    if (date < today) throw new Problem("Ngày hết hạn phải từ hôm nay trở đi.");
    if (date > shiftDays(today, MAX_PACKAGE_DAYS)) throw new Problem(`Thời hạn tối đa ${MAX_PACKAGE_DAYS} ngày.`);
    const accessEndsAt = new Date(vnNextMidnight(Date.parse(date)).getTime() - 1000);
    return { accessEndsAt, packageName: `Gói đến ${formatVnDate(date)}`, summary: `đến ${formatVnDate(date)}` };
  }
  const days = packageDays(term === "custom" ? body.days : term);
  const accessEndsAt = new Date(extendFrom.getTime() + days * DAY_MS);
  return { accessEndsAt, packageName: `Gói ${days} ngày`, summary: `+${days} ngày, đến ${formatVnDate(vnDate(accessEndsAt))}` };
}

export async function consultantFrom(body: Record<string, unknown>): Promise<string | null> {
  const consultantId = text(body.consultantId, 40);
  if (!consultantId) return null;
  const ok = await prisma.user.count({ where: { id: consultantId, role: { in: ["CONSULTANT", "ADMIN"] } } });
  if (!ok) throw new Problem("Chuyên viên không hợp lệ.");
  return consultantId;
}

/** Resolves package display name + reminder channels for admin activate/create. */
export function packageAndChannels(body: Record<string, unknown>, fallbackPackageName: string): {
  packageName: string;
  reminderChannels: ReminderChannel[];
} {
  const plan = planOf(body.planId);
  const packageName = text(body.packageName, 80) ?? (plan ? packageNameOf(plan.id) : fallbackPackageName);
  return {
    packageName,
    reminderChannels: resolveReminderChannels({ planId: body.planId, packageName }),
  };
}

/** Creates one learner account, activated for the chosen term when `activate` is set. */
export async function createLearner(body: Record<string, unknown>, staff: SessionUser): Promise<string> {
  const name = text(body.name, 80);
  if (!name) throw new Problem("Tên cần từ 1 đến 80 ký tự.");
  const { email, password } = readCredentials(body, ADMIN_MIN_PASSWORD);
  const phone = text(body.phone, 30);
  const consultantId = await consultantFrom(body);
  const vip = body.vip === true || body.vip === "on";
  // VIP is activated on the 500k plan even when the form did not pick a package.
  const source = vip ? { ...body, planId: "full" } : body;
  const activate = source.activate === true || source.activate === "on" || vip;
  const now = new Date();
  const term = activate ? readTerm(source, now) : null;
  const activated = term ? packageAndChannels(source, term.packageName) : null;

  const passwordHash = await hashPassword(password);
  const learner = await prisma.user
    .create({
      data: {
        email,
        name,
        passwordHash,
        phone,
        consultantId,
        role: vip ? "VIP" : "LEARNER",
        ...(term &&
          activated && {
            status: "ACTIVE" as const,
            packageName: activated.packageName,
            reminderChannels: activated.reminderChannels,
            activatedAt: now,
            accessEndsAt: term.accessEndsAt,
          }),
      },
    })
    .catch((error: unknown) => {
      if ((error as { code?: string }).code === "P2002") throw new Problem("Email này đã có tài khoản.", 409);
      throw error;
    });
  await prisma.staffNote.create({
    data: {
      learnerId: learner.id,
      authorId: staff.id,
      body: term && activated
        ? `Admin tạo tài khoản${vip ? " V.I.P" : ""} và kích hoạt ${activated.packageName} (${term.summary}).`
        : `Admin tạo tài khoản${vip ? " V.I.P" : ""}.`,
    },
  });
  logActivityLater({
    action: "ACCOUNT_CREATED",
    userId: learner.id,
    userName: learner.name,
    userEmail: learner.email,
    detail: `Admin ${staff.name} tạo tài khoản`,
  });
  if (term && activated) {
    logActivityLater({
      action: "PACKAGE_ACTIVATED",
      userId: learner.id,
      userName: learner.name,
      userEmail: learner.email,
      detail: `${activated.packageName} · ${term.summary} · bởi ${staff.name}`,
    });
  }
  return learner.id;
}

/**
 * Permanently removes a non-demo learner and related data.
 * Cascades cover most tables; R2 recordings and ZaloLinkCode need explicit cleanup.
 */
export async function deleteLearner(id: string): Promise<{ id: string; name: string; email: string }> {
  const learner = await prisma.user.findFirst({
    where: { id, role: { in: [...LEARNER_ROLES] }, isDemo: false },
    select: { id: true, name: true, email: true },
  });
  if (!learner) throw new Problem("Không tìm thấy học viên.", 404);

  await deleteUserShadowingRecordings(learner.id);
  await prisma.zaloLinkCode.deleteMany({ where: { userId: learner.id } });
  await prisma.user.delete({ where: { id: learner.id } });
  logActivityLater({
    action: "ACCOUNT_DELETED",
    userId: null,
    userName: learner.name,
    userEmail: learner.email,
    detail: `Đã xóa tài khoản ${learner.id}`,
  });
  return learner;
}
