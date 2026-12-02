import "server-only";
import { formatVnd, planOf } from "@/domain/payment";
import { INVOICE_FIELDS, INVOICE_LABELS } from "@/domain/invoice";
import type { RegistrationInfo } from "@/domain/registration";
import { formatVnDateTime } from "@/lib/time";
import { sendEmail, type SendEmailResult } from "@/server/integrations/email";
import { invoiceRecipient } from "@/server/invoice";

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function rows(info: RegistrationInfo, submittedAt: Date): [string, string][] {
  const plan = planOf(info.planId);
  return [
    ["Gói đăng ký", plan ? `${plan.packageName} (${formatVnd(plan.amount)})` : info.planId],
    ...INVOICE_FIELDS.map((f): [string, string] => [INVOICE_LABELS[f], info.billing[f] || "—"]),
    ["Gửi lúc", formatVnDateTime(submittedAt)],
  ];
}

/**
 * Who receives a new registration: the office mailbox plus the staff mailbox.
 * Override with REGISTRATION_NOTIFY_EMAIL (comma-separated) on Vercel if needed.
 */
export function registrationRecipients(): string[] {
  const override = process.env.REGISTRATION_NOTIFY_EMAIL?.trim();
  const list = override
    ? override.split(",").map((r) => r.trim())
    : [invoiceRecipient(), "zztinszzu@gmail.com"];
  return [...new Set(list.filter((r) => /.+@.+\..+/.test(r)))];
}

/** Emails a new DailyTalk plan registration to the office + staff mailboxes. */
export async function sendRegistrationToOffice(info: RegistrationInfo): Promise<SendEmailResult> {
  const list = rows(info, new Date());
  const text = ["Đăng ký gói học DailyTalk mới (từ wewin.edu.vn):", "", ...list.map(([k, v]) => `${k}: ${v}`)].join("\n");
  const html = `<!DOCTYPE html><html><body style="margin:0;padding:24px;background:#f4f7fb;font-family:system-ui,-apple-system,sans-serif;">
<div style="max-width:560px;margin:0 auto;padding:28px 24px;background:#fff;border-radius:12px;">
<p style="margin:0 0 16px;font-size:13px;font-weight:700;letter-spacing:0.06em;color:#0d9488;">WEWIN DAILYTALK · ĐĂNG KÝ GÓI HỌC</p>
<table style="width:100%;border-collapse:collapse;font-size:14px;color:#1a2b4a;">
${list
  .map(
    ([k, v]) =>
      `<tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748b;width:38%;">${escapeHtml(k)}</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-weight:600;">${escapeHtml(v)}</td></tr>`,
  )
  .join("")}
</table></div></body></html>`;
  const plan = planOf(info.planId);
  return sendEmail({
    to: registrationRecipients(),
    subject: `[WeWIN] Đăng ký gói DailyTalk · ${info.billing.fullName} · ${plan?.label ?? info.planId}`,
    text,
    html,
    replyTo: info.billing.email,
  });
}
