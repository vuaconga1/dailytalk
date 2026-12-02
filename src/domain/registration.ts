/**
 * Public "Đăng ký gói học DailyTalk" form (wewin.edu.vn menu → Đăng ký).
 * Same billing fields as the in-app checkout e-invoice form, plus the chosen plan.
 * Pure validation shared by the form (inline errors) and the API (source of truth).
 */
import { validateInvoice, type InvoiceErrorCode, type InvoiceField, type InvoiceInfo } from "@/domain/invoice";
import { planOf, type PlanId } from "@/domain/payment";

export type RegistrationField = InvoiceField | "planId";
export type RegistrationFieldError = { code: InvoiceErrorCode | "INVALID_PLAN"; message: string };
export type RegistrationErrors = Partial<Record<RegistrationField, RegistrationFieldError>>;

export type RegistrationInfo = { planId: PlanId; billing: InvoiceInfo };

export type RegistrationResult = { ok: true; value: RegistrationInfo } | { ok: false; errors: RegistrationErrors };

export function validateRegistration(input: unknown): RegistrationResult {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const errors: RegistrationErrors = {};

  const plan = planOf(raw.planId);
  if (!plan) {
    errors.planId = raw.planId
      ? { code: "INVALID_PLAN", message: "Gói học không hợp lệ." }
      : { code: "REQUIRED", message: "Vui lòng chọn gói học." };
  }

  const billing = validateInvoice(raw);
  if (!billing.ok) Object.assign(errors, billing.errors);

  if (Object.keys(errors).length || !plan || !billing.ok) return { ok: false, errors };
  return { ok: true, value: { planId: plan.id, billing: billing.value } };
}
