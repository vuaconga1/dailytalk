import { authedRoute, json, readJson } from "@/server/http/api";
import { isVip, PAYMENT_ENABLED } from "@/domain/access";
import { Problem } from "@/lib/errors";
import { findPayment, openPayment, toPaymentView } from "@/server/payments";

function requireEnabled() {
  if (!PAYMENT_ENABLED) throw new Problem("Not found", 404);
}

/** Opens (or reuses) the QR transfer order for a plan: `{ planId }`. */
export const POST = authedRoute(async (req, user) => {
  requireEnabled();
  if (isVip(user.role)) throw new Problem("Tài khoản V.I.P không cần thanh toán.", 403);
  const body = await readJson(req);
  return json(toPaymentView(await openPayment(user.id, body.planId)));
});

/** Polled by the payment page until the bank webhook marks the order paid. */
export const GET = authedRoute(async (req, user) => {
  requireEnabled();
  return json(toPaymentView(await findPayment(user.id, req.nextUrl.searchParams.get("code"))));
});
