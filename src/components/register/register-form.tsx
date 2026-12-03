"use client";

import { useEffect, useRef, useState } from "react";
import { api, ApiError, errorMessage } from "@/client/api";
import {
  INVOICE_LABELS,
  INVOICE_LIMITS,
  isCompanyTaxCode,
  taxLookupStatusLabel,
  type InvoiceField,
  type TaxLookupResult,
} from "@/domain/invoice";
import { INVOICE_NAME_LIMIT, validateRegistration, type RegistrationErrors, type RegistrationField } from "@/domain/registration";

type Values = Record<InvoiceField, string> & { invoiceName: string };

const EMPTY: Values = { invoiceName: "", fullName: "", idNumber: "", taxCode: "", company: "", address: "", phone: "", email: "" };

type Question = {
  name: InvoiceField;
  help?: string;
  placeholder: string;
  autoComplete?: string;
  inputMode?: "numeric" | "tel" | "email" | "text";
  type?: string;
  maxLength: number;
  optional?: boolean;
  long?: boolean;
};

const QUESTIONS: Question[] = [
  { name: "fullName", placeholder: "Câu trả lời của bạn", autoComplete: "name", maxLength: INVOICE_LIMITS.fullName },
  { name: "idNumber", placeholder: "Câu trả lời của bạn (12 chữ số)", inputMode: "numeric", maxLength: 12 },
  {
    name: "taxCode",
    help: "Nhập mã số thuế công ty (10 số hoặc 10 số-3 số chi nhánh) — hệ thống tự điền tên công ty và địa chỉ.",
    placeholder: "Câu trả lời của bạn",
    inputMode: "numeric",
    maxLength: 14,
  },
  { name: "company", placeholder: "Câu trả lời của bạn", maxLength: INVOICE_LIMITS.company, optional: true },
  {
    name: "address",
    help: "Số nhà, đường, phường/xã, tỉnh/thành",
    placeholder: "Câu trả lời của bạn",
    autoComplete: "street-address",
    maxLength: INVOICE_LIMITS.address,
    long: true,
  },
  { name: "phone", placeholder: "Câu trả lời của bạn (ví dụ 0901234567)", type: "tel", inputMode: "tel", autoComplete: "tel", maxLength: 20 },
  { name: "email", help: "Email nhận hóa đơn", placeholder: "Câu trả lời của bạn", type: "email", inputMode: "email", autoComplete: "email", maxLength: INVOICE_LIMITS.email },
];

type LookupState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "found"; result: Extract<TaxLookupResult, { found: true }> }
  | { status: "miss"; reason: Extract<TaxLookupResult, { found: false }>["reason"] };

const ACCENT = "#673ab7";

function Card({ children, invalid }: { children: React.ReactNode; invalid?: boolean }) {
  return (
    <div
      className={`rounded-lg border bg-white px-6 py-5 ${invalid ? "border-[#d93025]" : "border-[#dadce0]"}`}
    >
      {children}
    </div>
  );
}

export function RegisterForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [lookup, setLookup] = useState<LookupState>({ status: "idle" });
  const [website, setWebsite] = useState(""); // honeypot
  const autoFilled = useRef<{ company: string; address: string } | null>(null);
  const taxCode = values.taxCode;

  // Company tax code -> suggest company name + address (only fills empty / previously auto-filled fields).
  useEffect(() => {
    if (!taxCode || !isCompanyTaxCode(taxCode)) {
      setLookup({ status: "idle" });
      return;
    }
    const controller = new AbortController();
    setLookup({ status: "loading" });
    const timer = setTimeout(() => {
      api<TaxLookupResult>(`/api/public/tax-lookup?taxCode=${encodeURIComponent(taxCode)}`, undefined, {
        signal: controller.signal,
      })
        .then((res) => {
          if (controller.signal.aborted) return;
          if (!res.found) {
            setLookup(res.reason === "not_configured" ? { status: "idle" } : { status: "miss", reason: res.reason });
            return;
          }
          const prev = autoFilled.current;
          autoFilled.current = { company: res.company, address: res.address };
          setValues((v) => ({
            ...v,
            company: !v.company || v.company === prev?.company ? res.company : v.company,
            address: !v.address || v.address === prev?.address ? res.address : v.address,
          }));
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
  }, [taxCode]);

  function change(name: RegistrationField, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
    setMessage("");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;
    const result = validateRegistration(values);
    if (!result.ok) {
      setErrors(result.errors);
      setMessage("Vui lòng kiểm tra lại các trường được đánh dấu.");
      const first = Object.keys(result.errors)[0];
      document.getElementById(`reg-${first}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setSending(true);
    setErrors({});
    setMessage("");
    try {
      await api("/api/public/register", { ...values, website });
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: unknown) {
      if (err instanceof ApiError && typeof err.data?.fields === "object" && err.data.fields) {
        setErrors(err.data.fields as RegistrationErrors);
      }
      setMessage(errorMessage(err));
    } finally {
      setSending(false);
    }
  }

  function reset() {
    setValues(EMPTY);
    setErrors({});
    setMessage("");
    setLookup({ status: "idle" });
    autoFilled.current = null;
  }

  if (done) {
    return (
      <Card>
        <h2 className="mb-2 text-xl font-normal text-[#202124]">Đã ghi nhận thông tin xuất hóa đơn</h2>
        <p className="mb-4 text-sm leading-6 text-[#202124]">
          Cảm ơn bạn. WeWIN sẽ liên hệ qua số điện thoại hoặc email bạn đã cung cấp để xuất hóa đơn và gửi đến bạn.
        </p>
        <button
          type="button"
          className="text-sm font-medium hover:underline"
          style={{ color: ACCENT }}
          onClick={() => {
            reset();
            setDone(false);
          }}
        >
          Gửi phản hồi khác
        </button>
      </Card>
    );
  }

  const inputBase =
    "w-full border-0 border-b bg-transparent px-0 py-2 text-sm text-[#202124] outline-none transition placeholder:text-[#70757a] disabled:opacity-60";

  return (
    <form noValidate onSubmit={submit} className="grid gap-3">
      <Card invalid={Boolean(errors.invoiceName)}>
        <div className="min-w-0">
          <label htmlFor="reg-invoiceName" className="block text-base text-[#202124]">
            Tên hóa đơn
          </label>
          <p className="mt-1 text-xs text-[#5f6368]">Không bắt buộc</p>
          <div className="mt-4 min-w-0 sm:max-w-[70%]">
            <input
              id="reg-invoiceName"
              name="invoiceName"
              type="text"
              maxLength={INVOICE_NAME_LIMIT}
              disabled={sending}
              value={values.invoiceName}
              placeholder="Câu trả lời của bạn"
              aria-invalid={errors.invoiceName ? true : undefined}
              aria-describedby={errors.invoiceName ? "reg-invoiceName-error" : undefined}
              onChange={(e) => change("invoiceName", e.target.value)}
              className={`${inputBase} ${
                errors.invoiceName
                  ? "border-[#d93025]"
                  : "border-[#dadce0] focus:border-b-2 focus:border-[#673ab7]"
              }`}
            />
          </div>
          {errors.invoiceName && (
            <p id="reg-invoiceName-error" role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-[#d93025]">
              <span aria-hidden="true">ⓘ</span> {errors.invoiceName.message}
            </p>
          )}
        </div>
      </Card>

      {QUESTIONS.map((q) => {
        const error = errors[q.name];
        const id = `reg-${q.name}`;
        const common = {
          id,
          name: q.name,
          maxLength: q.maxLength,
          disabled: sending,
          value: values[q.name],
          placeholder: q.placeholder,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `${id}-error` : undefined,
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => change(q.name, e.target.value),
          className: `${inputBase} ${error ? "border-[#d93025]" : "border-[#dadce0] focus:border-b-2 focus:border-[#673ab7]"}`,
        };
        return (
          <Card key={q.name} invalid={Boolean(error)}>
            <label htmlFor={id} className="block text-base text-[#202124]">
              {INVOICE_LABELS[q.name]}
              {!q.optional && <span className="text-[#d93025]"> *</span>}
            </label>
            {q.help && <p className="mt-1 text-xs text-[#5f6368]">{q.help}</p>}
            <div className="mt-4 sm:max-w-[70%]">
              {q.long ? (
                <textarea {...common} rows={2} autoComplete={q.autoComplete} className={`${common.className} resize-none`} />
              ) : (
                <input {...common} type={q.type ?? "text"} inputMode={q.inputMode} autoComplete={q.autoComplete} />
              )}
            </div>
            {error && (
              <p id={`${id}-error`} role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-[#d93025]">
                <span aria-hidden="true">ⓘ</span> {error.message}
              </p>
            )}
            {q.name === "taxCode" && lookup.status === "loading" && (
              <p className="mt-2 text-xs text-[#5f6368]">Đang tra cứu thông tin công ty theo mã số thuế…</p>
            )}
            {q.name === "taxCode" && lookup.status === "found" && (
              <p className={`mt-2 text-xs ${taxLookupStatusLabel(lookup.result.status) ? "text-amber-800" : "text-[#188038]"}`}>
                {taxLookupStatusLabel(lookup.result.status) ??
                  "Đã điền tên công ty và địa chỉ từ dữ liệu tra cứu. Bạn có thể sửa lại nếu cần."}
              </p>
            )}
            {q.name === "taxCode" && lookup.status === "miss" && (
              <p className="mt-2 text-xs text-[#5f6368]">
                {lookup.reason === "not_found"
                  ? "Không tìm thấy công ty với mã số thuế này. Vui lòng nhập tên công ty và địa chỉ thủ công."
                  : "Chưa tra được thông tin công ty. Vui lòng nhập tên công ty và địa chỉ thủ công."}
              </p>
            )}
          </Card>
        );
      })}

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      {message && (
        <p role="alert" className="text-sm text-[#d93025]">
          {message}
        </p>
      )}
      <div className="flex items-center justify-between pb-2">
        <button
          type="submit"
          disabled={sending}
          className="rounded px-6 py-2 text-sm font-medium text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          style={{ backgroundColor: ACCENT }}
        >
          {sending ? "Đang gửi…" : "Gửi"}
        </button>
        <button
          type="button"
          disabled={sending}
          onClick={reset}
          className="text-sm font-medium hover:bg-[#f3ebf9] rounded px-3 py-2 disabled:opacity-60"
          style={{ color: ACCENT }}
        >
          Xóa hết câu trả lời
        </button>
      </div>
    </form>
  );
}
