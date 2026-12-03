/**
 * Public "Xuất hóa đơn các khóa học tại WeWIN" form.
 * Same billing fields as the in-app checkout e-invoice form, plus the optional invoice name.
 * Pure validation shared by the form (inline errors) and the API (source of truth).
 */
import { validateInvoice, type InvoiceErrorCode, type InvoiceField, type InvoiceInfo } from "@/domain/invoice";

export const INVOICE_NAME_LIMIT = 200 as const;

export type RegistrationField = InvoiceField | "invoiceName";
export type RegistrationFieldError = { code: InvoiceErrorCode; message: string };
export type RegistrationErrors = Partial<Record<RegistrationField, RegistrationFieldError>>;

export type RegistrationInfo = { invoiceName: string; billing: InvoiceInfo };

export type RegistrationResult = { ok: true; value: RegistrationInfo } | { ok: false; errors: RegistrationErrors };

export function validateRegistration(input: unknown): RegistrationResult {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const errors: RegistrationErrors = {};

  const invoiceName = typeof raw.invoiceName === "string" ? raw.invoiceName.replace(/\s+/g, " ").trim() : "";
  if (invoiceName.length > INVOICE_NAME_LIMIT) {
    errors.invoiceName = { code: "TOO_LONG", message: `Tối đa ${INVOICE_NAME_LIMIT} ký tự.` };
  }

  const billing = validateInvoice(raw);
  if (!billing.ok) Object.assign(errors, billing.errors);

  if (Object.keys(errors).length || !billing.ok) return { ok: false, errors };
  return { ok: true, value: { invoiceName, billing: billing.value } };
}
