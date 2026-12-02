"use client";

import { useEffect, useRef, useState } from "react";
import { api, ApiError, errorMessage } from "@/client/api";
import {
  INVOICE_LABELS,
  INVOICE_LIMITS,
  isCompanyTaxCode,
  taxLookupStatusLabel,
  validateInvoice,
  type InvoiceField,
  type InvoiceFieldErrors,
  type InvoiceInfo,
  type TaxLookupResult,
} from "@/domain/invoice";
import type { PaymentView } from "@/domain/payment";

type Values = Record<InvoiceField, string>;

type Props = {
  payment: PaymentView | null;
  defaultName: string;
  defaultPhone: string;
  /** Account email from sign-up. Prefilled and still editable. */
  defaultEmail: string;
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  onPaymentChange: (payment: PaymentView) => void;
};

type FieldSpec = {
  name: InvoiceField;
  placeholder: string;
  autoComplete?: string;
  inputMode?: "numeric" | "tel" | "email" | "text";
  type?: string;
  maxLength: number;
  optional?: boolean;
};

const FIELDS: FieldSpec[] = [
  { name: "fullName", placeholder: "Ví dụ: Nguyễn Văn An", autoComplete: "name", maxLength: INVOICE_LIMITS.fullName },
  { name: "idNumber", placeholder: "12 chữ số", inputMode: "numeric", maxLength: 12 },
  { name: "taxCode", placeholder: "10 số hoặc 10 số-3 số chi nhánh", inputMode: "numeric", maxLength: 14 },
  { name: "company", placeholder: "Chỉ điền khi xuất hóa đơn cho công ty", maxLength: INVOICE_LIMITS.company, optional: true },
  { name: "address", placeholder: "Số nhà, đường, phường/xã, tỉnh/thành", autoComplete: "street-address", maxLength: INVOICE_LIMITS.address },
  { name: "phone", placeholder: "Ví dụ: 0901234567", type: "tel", inputMode: "tel", autoComplete: "tel", maxLength: 20 },
  { name: "email", placeholder: "email@example.com", type: "email", inputMode: "email", autoComplete: "email", maxLength: INVOICE_LIMITS.email },
];

function toValues(info: InvoiceInfo | null, name: string, phone: string, email: string): Values {
  return {
    fullName: info?.fullName || name,
    idNumber: info?.idNumber ?? "",
    address: info?.address ?? "",
    phone: info?.phone || phone,
    taxCode: info?.taxCode ?? "",
    email: info?.email || email,
    company: info?.company ?? "",
  };
}

type LookupState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "found"; result: Extract<TaxLookupResult, { found: true }> }
  | { status: "miss"; reason: Extract<TaxLookupResult, { found: false }>["reason"] };

function isServerFields(value: unknown): value is InvoiceFieldErrors {
  return typeof value === "object" && value !== null;
}

/** Checkbox + e-invoice form shown under the plan picker. The server re-validates everything. */
export function InvoiceSection({ payment, defaultName, defaultPhone, defaultEmail, enabled, onToggle, onPaymentChange }: Props) {
  const [values, setValues] = useState<Values>(() => toValues(null, defaultName, defaultPhone, defaultEmail));
  const [errors, setErrors] = useState<InvoiceFieldErrors>({});
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [lookup, setLookup] = useState<LookupState>({ status: "idle" });
  const hydrated = useRef(false);
  /** Last values filled by the tax-code lookup, so later lookups can refresh them without overwriting manual edits. */
  const autoFilled = useRef<{ company: string; address: string } | null>(null);
  const autoSavedFor = useRef<string | null>(null);

  const locked = payment != null && payment.status !== "PENDING";
  const saved = payment?.invoice ?? null;
  const savedTaxCode = saved?.taxCode ?? null;
  const taxCode = values.taxCode;

  // A reloaded page resumes an invoice request that was already saved on the open order.
  useEffect(() => {
    if (hydrated.current || !payment) return;
    hydrated.current = true;
    if (payment.invoice) {
      setValues(toValues(payment.invoice, defaultName, defaultPhone, defaultEmail));
      onToggle(true);
    }
  }, [payment, defaultName, defaultPhone, defaultEmail, onToggle]);

  async function persist(next: Values): Promise<void> {
    if (!payment || saving) return;
    const result = validateInvoice(next);
    if (!result.ok) {
      setErrors(result.errors);
      setMessage("");
      return;
    }
    setSaving(true);
    setErrors({});
    setMessage("");
    try {
      const view = await api<PaymentView>("/api/payment/invoice", { code: payment.code, invoice: result.value });
      setValues(toValues(view.invoice, defaultName, defaultPhone, defaultEmail));
      onPaymentChange(view);
    } catch (err: unknown) {
      if (err instanceof ApiError && isServerFields(err.data?.fields)) setErrors(err.data.fields as InvoiceFieldErrors);
      setMessage(errorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  // Switching plan opens a new order: carry over details that are already valid.
  const code = payment?.code;
  const hasInvoice = Boolean(payment?.invoice);
  useEffect(() => {
    if (!enabled || locked || !code || hasInvoice || autoSavedFor.current === code) return;
    if (!validateInvoice(values).ok) return;
    autoSavedFor.current = code;
    void persist(values);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once per newly opened order
  }, [enabled, locked, code, hasInvoice]);

  // Company tax code -> suggest company name + address (only fills empty / previously auto-filled fields).
  useEffect(() => {
    if (!enabled || locked || !taxCode || savedTaxCode === taxCode || !isCompanyTaxCode(taxCode)) {
      setLookup({ status: "idle" });
      return;
    }
    const controller = new AbortController();
    setLookup({ status: "loading" });
    const timer = setTimeout(() => {
      api<TaxLookupResult>(`/api/payment/tax-lookup?taxCode=${encodeURIComponent(taxCode)}`, undefined, {
        signal: controller.signal,
      })
        .then((res) => {
          if (controller.signal.aborted) return;
          if (!res.found) {
            // "not_configured" means the feature is off server-side: stay silent and let the user type by hand.
            setLookup(res.reason === "not_configured" ? { status: "idle" } : { status: "miss", reason: res.reason });
            return;
          }
          const prevAuto = autoFilled.current;
          autoFilled.current = { company: res.company, address: res.address };
          setValues((v) => {
            const next = { ...v };
            if (!v.company || v.company === prevAuto?.company) next.company = res.company;
            if (!v.address || v.address === prevAuto?.address) next.address = res.address;
            return next;
          });
          setLookup({ status: "found", result: res });
        })
        .catch(() => {
          if (!controller.signal.aborted) setLookup({ status: "miss", reason: "unavailable" });
        });
    }, 700);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [taxCode, enabled, locked, savedTaxCode]);

  function change(name: InvoiceField, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) {
      setErrors((e) => ({ ...e, [name]: undefined }));
    }
    setMessage("");
  }

  async function toggle(checked: boolean) {
    if (locked) return;
    onToggle(checked);
    setErrors({});
    setMessage("");
    if (!checked && payment?.invoice) {
      try {
        onPaymentChange(await api<PaymentView>("/api/payment/invoice", { code: payment.code, invoice: null }));
      } catch (err: unknown) {
        onToggle(true);
        setMessage(errorMessage(err));
      }
    }
  }

  const result = validateInvoice(values);
  const unchanged = Boolean(saved && result.ok && JSON.stringify(result.value) === JSON.stringify(saved));

  return (
    <div className="mt-6 border-t border-slate-100 pt-5">
      <label className="check">
        <input type="checkbox" checked={enabled} disabled={locked} onChange={(e) => void toggle(e.target.checked)} />
        <span>
          <b className="text-navy">Tôi muốn xuất hóa đơn điện tử</b>
          <small className="mt-0.5 block text-muted">
            Nhập thông tin xuất hóa đơn. WeWIN sẽ gửi hóa đơn sau khi nhận được thanh toán.
          </small>
        </span>
      </label>

      {enabled && (
        <form
          noValidate
          className="mt-4 grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            void persist(values);
          }}
        >
          {FIELDS.map((f) => {
            const error = errors[f.name];
            const id = `invoice-${f.name}`;
            return (
              <div key={f.name} className="grid gap-1">
                <label htmlFor={id} className="text-sm font-semibold text-navy">
                  {INVOICE_LABELS[f.name]}
                  {f.optional ? <span className="font-normal text-muted"> (không bắt buộc)</span> : <span className="text-danger"> *</span>}
                </label>
                <input
                  id={id}
                  name={f.name}
                  type={f.type ?? "text"}
                  inputMode={f.inputMode}
                  autoComplete={f.autoComplete}
                  maxLength={f.maxLength}
                  disabled={locked || saving}
                  value={values[f.name]}
                  placeholder={f.placeholder}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? `${id}-error` : undefined}
                  onChange={(e) => change(f.name, e.target.value)}
                  className={`w-full rounded-xl border bg-white p-3 text-sm text-ink outline-none transition focus:ring-2 focus:ring-navy/15 disabled:bg-slate-50 ${
                    error ? "border-danger focus:border-danger" : "border-[#cbd5e1] focus:border-navy"
                  }`}
                />
                {error && (
                  <small id={`${id}-error`} role="alert" className="text-danger">
                    {error.message}
                  </small>
                )}
                {f.name === "taxCode" && lookup.status === "loading" && (
                  <small className="text-muted">Đang tra cứu thông tin công ty theo mã số thuế…</small>
                )}
                {f.name === "taxCode" && lookup.status === "found" && (
                  <small className={taxLookupStatusLabel(lookup.result.status) ? "text-amber-800" : "text-teal"}>
                    {taxLookupStatusLabel(lookup.result.status) ??
                      "Đã điền tên công ty và địa chỉ từ dữ liệu tra cứu. Bạn có thể sửa lại nếu cần."}
                  </small>
                )}
                {f.name === "taxCode" && lookup.status === "miss" && (
                  <small className="text-muted">
                    {lookup.reason === "not_found"
                      ? "Không tìm thấy công ty với mã số thuế này. Vui lòng nhập tên công ty và địa chỉ thủ công."
                      : "Chưa tra được thông tin công ty. Vui lòng nhập tên công ty và địa chỉ thủ công."}
                  </small>
                )}
              </div>
            );
          })}
          {message && (
            <div className="form-error !mt-0" role="alert">
              {message}
            </div>
          )}
          {!locked && (
            <button type="submit" className="btn w-full" disabled={!payment || saving || unchanged}>
              {saving ? "Đang lưu…" : unchanged ? "Đã lưu thông tin hóa đơn ✓" : "Lưu thông tin hóa đơn"}
            </button>
          )}
          {locked && <p className="text-sm text-muted">Thông tin hóa đơn đã được ghi nhận cùng giao dịch này.</p>}
          {!saved && !locked && (
            <p className="text-sm text-amber-800">Cần lưu thông tin hóa đơn để hiển thị mã QR thanh toán.</p>
          )}
        </form>
      )}
    </div>
  );
}
