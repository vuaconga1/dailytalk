import { authedRoute, json, readJson } from "@/server/http/api";
import { PAYMENT_ENABLED } from "@/domain/access";
import { Problem } from "@/lib/errors";
import { InvoiceValidationError, savePaymentInvoice, toPaymentView } from "@/server/payments";

export const dynamic = "force-dynamic";

/** Saves (`invoice` object) or clears (`invoice: null`) the e-invoice request: `{ code, invoice }`. */
export const POST = authedRoute(async (req, user) => {
  if (!PAYMENT_ENABLED) throw new Problem("Not found", 404);
  const body = await readJson(req);
  if (!("invoice" in body)) throw new Problem("Thiếu thông tin hóa đơn.");
  try {
    return json(toPaymentView(await savePaymentInvoice(user.id, body.code, body.invoice)));
  } catch (error) {
    if (error instanceof InvoiceValidationError) return json({ error: error.message, fields: error.fields }, 400);
    throw error;
  }
});
