import { clientIp, json, route } from "@/server/http/api";
import { lookupCompanyByTaxCode } from "@/server/tax-lookup";
import { throttleBucket } from "@/server/throttle";

export const dynamic = "force-dynamic";

/**
 * Public company suggestion for the registration form: `?taxCode=0101248141`.
 * Always 200 with `{ found, ... }` — a miss just means "enter it by hand". Rate limited per IP.
 */
export const GET = route(async (req) => {
  throttleBucket("public-tax-lookup", clientIp(req), 20);
  return json(await lookupCompanyByTaxCode(req.nextUrl.searchParams.get("taxCode") ?? undefined));
});
