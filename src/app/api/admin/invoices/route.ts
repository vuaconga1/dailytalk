import { json, readJson, staffRoute } from "@/server/http/api";
import { PAYMENT_ENABLED } from "@/domain/access";
import { Problem } from "@/lib/errors";
import { sendInvoiceToOffice } from "@/server/invoice";

export const dynamic = "force-dynamic";

/** Staff re-sends an invoice request to the office mailbox: `{ id, action: "resend" }`. */
export const PATCH = staffRoute("manageLearners", async (req) => {
  if (!PAYMENT_ENABLED) throw new Problem("Not found", 404);
  const body = await readJson(req);
  const id = typeof body.id === "string" ? body.id : "";
  if (!id || body.action !== "resend") throw new Problem("Thao tác không hợp lệ.");
  const result = await sendInvoiceToOffice(id, { force: true });
  if (!result) throw new Problem("Giao dịch không có yêu cầu hóa đơn hoặc chưa thanh toán.");
  if (!result.delivered) {
    throw new Problem(
      result.email === "dry-run"
        ? "Chưa cấu hình gửi email (thiếu RESEND_API_KEY / EMAIL_FROM)."
        : "Gửi thất bại. Vui lòng thử lại sau.",
      502,
    );
  }
  return json({ ok: true });
});
