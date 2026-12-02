import "server-only";
import { Problem } from "@/lib/errors";

const WINDOW_MS = 60_000;
const MAX_ATTEMPTS = 15;
const hits = new Map<string, number[]>();

/** Best-effort per-instance limit on login/register attempts. */
export function throttleAuth(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_ATTEMPTS) throw new Problem("Thử lại sau một phút.", 429);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 10_000) hits.clear();
}

const buckets = new Map<string, number[]>();

/** Best-effort per-instance limit for public (unauthenticated) endpoints, keyed by bucket + IP. */
export function throttleBucket(bucket: string, ip: string, max: number) {
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  const recent = (buckets.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= max) throw new Problem("Bạn thao tác quá nhanh. Thử lại sau một phút.", 429);
  recent.push(now);
  buckets.set(key, recent);
  if (buckets.size > 10_000) buckets.clear();
}
