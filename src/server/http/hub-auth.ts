import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { Problem } from "@/lib/errors";
import { hubApiKeyOrNull } from "@/lib/embed-sso-token";

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

/**
 * Admin Panel hub calls: Authorization: Bearer <WEWIN_HUB_API_KEY>
 * (same shared secret as embed SSO mint/verify).
 */
export function requireHubBearer(req: Request): void {
  const secret = hubApiKeyOrNull();
  if (!secret) throw new Problem("WEWIN_HUB_API_KEY chưa được cấu hình.", 503);
  const given =
    req.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim() ?? "";
  if (!given || !timingSafeEqual(digest(given), digest(secret))) {
    throw new Problem("Unauthorized", 401);
  }
}
