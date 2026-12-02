import { authedRoute, json, readJson } from "@/server/http/api";
import { isVip, PAYMENT_ENABLED } from "@/domain/access";
import { Problem } from "@/lib/errors";
import { claimPayment, toPaymentView } from "@/server/payments";

export const dynamic = "force-dynamic";

/** Learner confirms “Tôi đã chuyển khoản” → payment becomes CLAIMED for staff review. */
export const POST = authedRoute(async (req, user) => {
  if (!PAYMENT_ENABLED) throw new Problem("Not found", 404);
  if (isVip(user.role)) throw new Problem("Tài khoản V.I.P không cần thanh toán.", 403);
  const body = await readJson(req);
  return json(toPaymentView(await claimPayment(user.id, body.code)));
});
