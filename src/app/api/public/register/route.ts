import { validateRegistration } from "@/domain/registration";
import { Problem } from "@/lib/errors";
import { clientIp, json, readJson, route } from "@/server/http/api";
import { sendRegistrationToOffice } from "@/server/registration";
import { throttleBucket } from "@/server/throttle";

export const dynamic = "force-dynamic";

/** Public DailyTalk plan registration: validates, then emails the details to backoffice. */
export const POST = route(async (req) => {
  throttleBucket("public-register", clientIp(req), 5);
  const body = await readJson(req);

  // Honeypot: bots fill hidden fields. Pretend success so they do not retry.
  if (typeof body.website === "string" && body.website.trim()) return json({ ok: true });

  const result = validateRegistration(body);
  if (!result.ok) return json({ error: "Vui lòng kiểm tra lại các trường được đánh dấu.", fields: result.errors }, 400);

  const sent = await sendRegistrationToOffice(result.value);
  if (!sent.ok) {
    console.error("registration email failed", sent.reason);
    throw new Problem("Chưa gửi được đăng ký. Vui lòng thử lại sau ít phút hoặc liên hệ WeWIN.", 503);
  }
  return json({ ok: true });
});
