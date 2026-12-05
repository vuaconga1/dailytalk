import type { InvoiceInfo } from "@/domain/invoice";

/** Reminder channels unlocked by a paid package (email via Resend and/or Zalo OA). */
export type ReminderChannel = "email" | "zalo";

export type PlanId = "email" | "full";

export type PaymentPlan = {
  id: PlanId;
  amount: number;
  days: number;
  label: string;
  description: string;
  channels: ReminderChannel[];
  packageName: string;
};

export const PLANS: PaymentPlan[] = [
  {
    id: "email",
    amount: 99_000,
    days: 30,
    label: "Gói 99.000 đ",
    description: "Mở lộ trình 30 ngày · nhắc học qua email",
    channels: ["email"],
    packageName: "Gói email 30 ngày",
  },
  {
    id: "full",
    amount: 500_000,
    days: 30,
    label: "Gói 500.000 đ",
    description: "Mở lộ trình 30 ngày · nhắc học qua email · không quảng cáo",
    channels: ["email", "zalo"],
    packageName: "Gói đầy đủ 30 ngày",
  },
];

export function planOf(planId: unknown): PaymentPlan | undefined {
  return typeof planId === "string" ? PLANS.find((p) => p.id === planId) : undefined;
}

export function packageNameOf(planId: PlanId): string {
  return planOf(planId)?.packageName ?? "Gói học";
}

const DAY_MS = 86_400_000;

/**
 * Puts an account on the 500k plan (email + Zalo, no ads, every study feature).
 * A term that is still running keeps its end date.
 */
export function fullPlanAccess(
  now: Date,
  current: { status?: string; accessEndsAt?: Date | null; activatedAt?: Date | null } = {},
) {
  const plan = planOf("full");
  if (!plan) throw new Error("Missing full plan");
  const running = current.status === "ACTIVE" && current.accessEndsAt != null && current.accessEndsAt > now;
  return {
    status: "ACTIVE" as const,
    packageName: plan.packageName,
    reminderChannels: plan.channels,
    activatedAt: current.activatedAt ?? now,
    accessEndsAt: running ? current.accessEndsAt! : new Date(now.getTime() + plan.days * DAY_MS),
    lockAt: null as null,
  };
}

/** Empty channels = legacy/admin accounts that historically used Zalo-only reminders. */
export function zaloReminderEligible(channels: readonly string[]): boolean {
  return channels.length === 0 || channels.includes("zalo");
}

export function planByPackageName(packageName: string | null | undefined): PaymentPlan | undefined {
  if (!packageName) return undefined;
  return PLANS.find((p) => p.packageName === packageName);
}

/** Packages at or below this amount show WeWIN sister-site promo rails. */
export const SIDE_ADS_MAX_AMOUNT = 99_000;

/**
 * Price written in a custom package label: `500k`, `500.000`, `500,000`, `500000`.
 * Returns null when the label has no price. Amounts above the 99k ad tier are ad-free.
 */
function amountInPackageLabel(name: string): number | null {
  const thousands = name.match(/(?:^|[^\d])(\d{1,4})\s*k\b/i);
  if (thousands) return Number(thousands[1]) * 1000;
  const grouped = name.match(/(?:^|[^\d])(\d{1,3}(?:[.,]\d{3})+)(?!\d)/);
  if (grouped) return Number(grouped[1].replace(/[.,]/g, ""));
  const plain = name.match(/(?:^|[^\d])(\d{5,7})(?!\d)/);
  if (plain) return Number(plain[1]);
  return null;
}

/**
 * The 500k plan: VIP, the Zalo reminder channel (only the full plan unlocks it),
 * the canonical package name, or a label priced above the 99k ad tier.
 */
export function isFullPlanAccount(user: {
  role?: string;
  packageName?: string | null;
  reminderChannels?: readonly string[];
}): boolean {
  if (user.role === "VIP") return true;
  if (user.reminderChannels?.includes("zalo")) return true;
  const plan = planByPackageName(user.packageName);
  if (plan && plan.amount > SIDE_ADS_MAX_AMOUNT) return true;
  const name = user.packageName?.trim();
  if (!name) return false;
  if (name.toLowerCase().includes("zalo")) return true;
  const amount = amountInPackageLabel(name);
  return amount != null && amount > SIDE_ADS_MAX_AMOUNT;
}

/**
 * Side promo posters for freemium / ≤99k packages.
 * Trial (LEAD) and unknown/custom packages show ads; the 500k full plan does not.
 */
export function showsSideAds(user: {
  isDemo: boolean;
  status: string;
  role?: string;
  packageName?: string | null;
  reminderChannels?: readonly string[];
}): boolean {
  if (user.isDemo || isFullPlanAccount(user)) return false;
  if (user.status === "LEAD") return true;
  const plan = planByPackageName(user.packageName);
  if (plan) return plan.amount <= SIDE_ADS_MAX_AMOUNT;
  return true;
}

/**
 * Channels for admin activate/create: prefer explicit planId, then known packageName,
 * otherwise email-only (safer than assuming Zalo).
 */
export function resolveReminderChannels(input: {
  planId?: unknown;
  packageName?: string | null;
}): ReminderChannel[] {
  const fromPlan = planOf(input.planId);
  if (fromPlan) return fromPlan.channels;
  const fromName = planByPackageName(input.packageName ?? undefined);
  if (fromName) return fromName.channels;
  return ["email"];
}

/** Transfer message: letters and digits only, so every bank app keeps it intact. */
export const PAYMENT_CODE_PREFIX = "WWP";
export const PAYMENT_CODE_PATTERN = /WWP[A-HJ-NP-Z2-9]{8}/i;

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString("vi-VN")} đ`;
}

export type PaymentView = {
  code: string;
  planId: PlanId;
  days: number;
  amount: number;
  channels: ReminderChannel[];
  status: "PENDING" | "CLAIMED" | "PAID";
  claimedAt: string | null;
  /** Saved e-invoice details, or null when the parent did not request one. */
  invoice: InvoiceInfo | null;
  qrUrl: string | null;
  bank: { name: string; accountNo: string; accountName: string } | null;
};
