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
    description: "Mở lộ trình 30 ngày · nhắc học qua email và Zalo",
    channels: ["email", "zalo"],
    packageName: "Gói email + Zalo 30 ngày",
  },
];

export function planOf(planId: unknown): PaymentPlan | undefined {
  return typeof planId === "string" ? PLANS.find((p) => p.id === planId) : undefined;
}

export function packageNameOf(planId: PlanId): string {
  return planOf(planId)?.packageName ?? "Gói học";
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
 * Side promo posters for freemium / ≤99k packages.
 * Trial (LEAD) and unknown/custom packages show ads; the 500k full plan does not.
 */
export function showsSideAds(user: {
  isDemo: boolean;
  status: string;
  packageName?: string | null;
}): boolean {
  if (user.isDemo) return false;
  if (user.status === "LEAD") return true;
  const plan = planByPackageName(user.packageName);
  if (plan) return plan.amount <= SIDE_ADS_MAX_AMOUNT;
  // Admin/custom packages without a known plan: treat as ad-supported unless named like the full plan.
  if (user.packageName?.toLowerCase().includes("zalo")) return false;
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
  qrUrl: string | null;
  bank: { name: string; accountNo: string; accountName: string } | null;
};
