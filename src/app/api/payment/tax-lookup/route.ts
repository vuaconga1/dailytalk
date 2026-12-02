import { authedRoute, json } from "@/server/http/api";
import { PAYMENT_ENABLED } from "@/domain/access";
import { Problem } from "@/lib/errors";
import { lookupCompanyByTaxCode } from "@/server/tax-lookup";

export const dynamic = "force-dynamic";

/**
 * Company suggestion for the e-invoice form: `?taxCode=0101248141`.
 * Always 200 with `{ found, ... }` — a miss just means "enter it by hand".
 */
export const GET = authedRoute(async (req) => {
  if (!PAYMENT_ENABLED) throw new Problem("Not found", 404);
  return json(await lookupCompanyByTaxCode(req.nextUrl.searchParams.get("taxCode") ?? undefined));
});
