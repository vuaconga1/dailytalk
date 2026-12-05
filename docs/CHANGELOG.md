# Changelog

Newest first. **Append a line here for every feature / behavior / schema / route change** (see `AGENTS.md`).
Format: `- YYYY-MM-DD — <area>: <what changed and why>`.

Entries up to 2026-12-02 were reconstructed from git history when this documentation was created (2026-12-03).

## 2026-12

- 2026-12-05 — trial: `TRIAL_STUDY_DAYS` reduced from 7 to 1 for unpaid `LEAD` learners when `PAYMENT_ENABLED`.
- 2026-12-05 — settings: learners can change password on `/settings`; hide the Zalo reminder link card and learner-facing “nhắc học qua Zalo” copy (payment/admin labels softened).
- 2026-12-05 — docs: add reusable `docs/VPS_HOSTING_PLAYBOOK.md` (Vercel/Neon → VPS for other WeWIN apps); DailyTalk details stay in `VPS_MIGRATE.md`.
- 2026-12-05 — ops: VPS crontab — daily `/api/cron/tick` (01:15 VN) + `pg_dump` backup to `/var/backups/wewin-dailytalk` (02:30 VN, keep 7 days).
- 2026-12-05 — ops: DNS A `dailytalk.wewin.edu.vn` → VPS `27.0.15.229`; Certbot HTTPS live; Nginx redirects HTTP→HTTPS (`docs/VPS_MIGRATE.md`).
- 2026-12-05 — ops: VPS `.env` set `APP_URL=https://dailytalk.wewin.edu.vn` + real R2 bucket/public base; Nginx HTTP proxy ready.
- 2026-12-05 — db/ops: switch Prisma driver from `@prisma/adapter-neon` to `@prisma/adapter-pg` (Neon TCP + VPS Postgres); add `docs/VPS_MIGRATE.md` runbook for DailyTalk hosting cutover.
- 2026-12-03 — public e-invoice: moved `/dang-ky-goi-dailytalk` → `/xuat-hoa-don` (old URL 301-redirects), removed plan-choice field, added optional "Tên hóa đơn" (≤200); email subject/rows updated.
- 2026-12-03 — reminders: trial (`LEAD`) learners now receive email study reminders before payment (`server/notify.ts`).
- 2026-12-03 — ads: side promo rails on every learner page stretch to one content frame, matching `/today`. Shadowing aligns that frame to the practice row.
- 2026-12-03 — shadowing/ads: the 500k plan hides side promos even when staff renamed the package (Zalo channel, 500k label, or the full plan). Shadowing gives the studio the center width; side posters on that page stay narrow and start at `2xl`.
- 2026-12-03 — shadowing: seeded 17 additional Chinese (zh) shadowing exercises from playlist `PL9LGi3bITWAZq57-7-vDO_1CTNqJjZ5M6` (indices 14 and 16–31, bringing `zh` shadowing to 30 published exercises).
- 2026-12-03 — vocabulary: preload pronunciation clips that already exist for the open position and reuse one `Audio` element per word, so the speaker button does not download again on each click. Opening the page does not generate missing TTS.
- 2026-12-03 — docs: added `AGENTS.md` and `docs/` (ARCHITECTURE, FEATURES, DATA_MODEL, API, CHANGELOG) as the AI-readable project map, plus the doc-sync rule.
- 2026-12-02 — public registration: public "Đăng ký gói học DailyTalk" form (`/dang-ky-goi-dailytalk`) emails backoffice and staff mailbox (`REGISTRATION_NOTIFY_EMAIL`).
- 2026-12-02 — roles/payment: new `VIP` role (500k plan without checkout), e-invoice details at checkout, tax-code lookup (doanhnghiep.vn, `TaxLookupCache`), account prefill, education onboarding options (grade level, teaching purposes). Migrations `payment_invoice`, `tax_lookup_cache`, `vip_role`.
- 2026-12-01 — payment: learner "đã chuyển khoản" claim (`CLAIMED`) with staff approve/reject alongside SePay auto-match. Migration `payment_claim_review`.

## 2026-11

- 2026-11-28 — admin/hub: lean `GET /api/hub/admin` for the central Admin Panel; unified admin overview tabs; expanded activity logs (`ActivityLog`, lesson/payment actions); hardened hub embed SSO.
- 2026-11-28 — UI: responsive layouts and side promo rails for ≤99k/trial learners.
- 2026-11-28 — payment: fix onboarding redirect; optional `PAYMENT_TEST_AMOUNT` test charge.
- 2026-11-27 — shadowing: Chinese (zh) tab, `ShadowingExercise.language`, pinyin, Whisper caption fallback; expanded zh curriculum overlays.
- 2026-11-27 — dailytalk: WeWIN DailyTalk catalog (`/dailytalk`, 8 modules from PDF), fixed TTS voices, audio prefetch via `Audio` (CORS fix); Chinese curriculum track and lesson UX improvements.
- 2026-11-19 — curriculum: literature/math teacher curricula, vocabulary browser (`/vocabulary`), lesson content index (`LessonContent.industry/position`).
- 2026-11-18 — reminders: required phone + optional reminder email on onboarding/settings; QStash fixes (deduplicationId, config hardening); Zalo OA linking + domain verifier route.
- 2026-11-17 — payment: 99k/500k plans via SePay, 7-day trial, reminder channel rights (`reminderChannels`). Migration `payment_plans_channels`.
- 2026-11-13 — payment/UI: QR payment flow behind `PAYMENT_ENABLED` (off → onboarding activates immediately), course report, UI refresh.
- 2026-11-12 — admin: bulk create learner accounts with flexible terms, filters and sorting; admin-set passwords may be 3+ chars.
- 2026-11-12 — perf: one request per voice turn, fewer DB round trips.
- 2026-11-11 — shadowing: independent YouTube Shadowing practice (`/shadowing`, admin studio, seed scripts).
- 2026-11-07 — audio: Kokoro TTS pre-generated shadowing/vocabulary audio; audio served from R2; functions pinned to `sin1` next to Neon; `audio:to-r2`.
- 2026-11-06 — architecture: refactor into domain/server/client layers, single-session auth, account lock after day 30, new header/layout.
