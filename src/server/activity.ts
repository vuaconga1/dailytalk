import "server-only";
import type { ActivityAction, Prisma } from "@/generated/prisma/client";
import { isLearnerRole } from "@/domain/access";
import { prisma } from "@/server/db";

export const ACTIVITY_ACTION_LABELS: Record<ActivityAction, string> = {
  LOGIN: "Đăng nhập",
  LOGOUT: "Đăng xuất",
  LOGIN_FAILED: "Đăng nhập thất bại",
  SESSION_CONFLICT: "Đăng xuất do đăng nhập nơi khác",
  ACCOUNT_CREATED: "Tạo tài khoản",
  ACCOUNT_DELETED: "Xóa tài khoản",
  LESSON_STARTED: "Bắt đầu buổi học",
  PAYMENT_CLAIMED: "Báo đã chuyển khoản",
  PAYMENT_PAID: "Thanh toán",
  PACKAGE_ACTIVATED: "Kích hoạt gói học",
};

type LogInput = {
  action: ActivityAction;
  userId?: string | null;
  userName?: string | null;
  userEmail?: string | null;
  detail?: string | null;
  ip?: string | null;
};

/** Best-effort write; never throws into the request path. */
export async function logActivity(input: LogInput): Promise<void> {
  try {
    let userName = input.userName?.trim() || "";
    let userEmail = input.userEmail?.trim().toLowerCase() || "";
    if (input.userId && (!userName || !userEmail)) {
      const user = await prisma.user.findUnique({
        where: { id: input.userId },
        select: { name: true, email: true },
      });
      userName ||= user?.name ?? "Không rõ";
      userEmail ||= user?.email ?? "";
    }
    if (!userName) userName = userEmail || "Không rõ";
    if (!userEmail) userEmail = "unknown";

    await prisma.activityLog.create({
      data: {
        userId: input.userId || null,
        userName,
        userEmail,
        action: input.action,
        detail: input.detail?.trim() || null,
        ip: input.ip?.trim() || null,
      },
    });
  } catch (error) {
    console.error("activity.log", error);
  }
}

export function logActivityLater(input: LogInput): void {
  void logActivity(input);
}

export type ActivityFilters = {
  q?: string;
  /** YYYY-MM-DD Vietnam calendar day (inclusive). */
  from?: string;
  /** YYYY-MM-DD Vietnam calendar day (inclusive). */
  to?: string;
};

export type ActivityEntry = {
  id: string;
  action: ActivityAction;
  label: string;
  detail: string | null;
  ip: string | null;
  createdAt: Date;
};

export type ActivityUserGroup = {
  key: string;
  userId: string | null;
  /** Set when the actor is a learner — used for the results deep-link. */
  learnerId: string | null;
  userName: string;
  userEmail: string;
  latest: ActivityEntry;
  older: ActivityEntry[];
  total: number;
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 86_400_000;

/** Start of a Vietnam calendar day as an absolute Instant. */
function dayStartVn(day: string): Date | null {
  if (!DATE_RE.test(day)) return null;
  const at = Date.parse(`${day}T00:00:00+07:00`);
  return Number.isNaN(at) ? null : new Date(at);
}

function dayEndVn(day: string): Date | null {
  const start = dayStartVn(day);
  return start ? new Date(+start + DAY_MS) : null;
}

/** Newest-first activity rows for the admin console, then grouped by user. */
export async function listActivityGroups(filters: ActivityFilters, take = 800): Promise<ActivityUserGroup[]> {
  const where: Prisma.ActivityLogWhereInput = {};
  const and: Prisma.ActivityLogWhereInput[] = [];

  const q = filters.q?.trim();
  if (q) {
    and.push({
      OR: [
        { userName: { contains: q, mode: "insensitive" } },
        { userEmail: { contains: q, mode: "insensitive" } },
      ],
    });
  }

  const from = filters.from ? dayStartVn(filters.from) : null;
  const toExclusive = filters.to ? dayEndVn(filters.to) : null;
  if (from || toExclusive) {
    and.push({
      createdAt: {
        ...(from ? { gte: from } : {}),
        ...(toExclusive ? { lt: toExclusive } : {}),
      },
    });
  }
  if (and.length) where.AND = and;

  const rows = await prisma.activityLog.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take,
    select: {
      id: true,
      userId: true,
      userName: true,
      userEmail: true,
      action: true,
      detail: true,
      ip: true,
      createdAt: true,
      user: { select: { role: true } },
    },
  });

  const groups = new Map<string, ActivityUserGroup>();
  for (const row of rows) {
    const key = row.userId || row.userEmail.toLowerCase();
    const entry: ActivityEntry = {
      id: row.id,
      action: row.action,
      label: ACTIVITY_ACTION_LABELS[row.action],
      detail: row.detail,
      ip: row.ip,
      createdAt: row.createdAt,
    };
    const learnerId = row.userId && row.user && isLearnerRole(row.user.role) ? row.userId : null;
    const existing = groups.get(key);
    if (!existing) {
      groups.set(key, {
        key,
        userId: row.userId,
        learnerId,
        userName: row.userName,
        userEmail: row.userEmail,
        latest: entry,
        older: [],
        total: 1,
      });
    } else {
      existing.older.push(entry);
      existing.total += 1;
      if (!existing.learnerId && learnerId) existing.learnerId = learnerId;
    }
  }

  return [...groups.values()];
}
