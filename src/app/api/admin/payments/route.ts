import { json, readJson, staffRoute } from "@/server/http/api";
import { PAYMENT_ENABLED } from "@/domain/access";
import { Problem } from "@/lib/errors";
import { approveClaimedPayment, listPaymentClaims, rejectClaimedPayment } from "@/server/payments";

export const dynamic = "force-dynamic";

function requirePayment() {
  if (!PAYMENT_ENABLED) throw new Problem("Not found", 404);
}

/** Lean queue of claimed (and recently staff-approved) bank transfers. */
export const GET = staffRoute("manageLearners", async () => {
  requirePayment();
  return json({ rows: await listPaymentClaims() });
});

/** Staff approve / reject a learner claim: `{ id, action: "approve" | "reject" }`. */
export const PATCH = staffRoute("manageLearners", async (req, staff) => {
  requirePayment();
  const body = await readJson(req);
  const id = typeof body.id === "string" ? body.id : "";
  const action = body.action;
  if (action === "approve") {
    const outcome = await approveClaimedPayment(id, { id: staff.id, name: staff.name });
    if (outcome === "not_claimed") throw new Problem("Giao dịch không ở trạng thái chờ duyệt.");
    return json({ ok: true, outcome });
  }
  if (action === "reject") {
    const outcome = await rejectClaimedPayment(id, { id: staff.id, name: staff.name });
    if (outcome === "not_claimed") throw new Problem("Giao dịch không ở trạng thái chờ duyệt.");
    return json({ ok: true, outcome });
  }
  throw new Problem("Thao tác không hợp lệ.");
});
