# Architecture

Companion to [`../AGENTS.md`](../AGENTS.md). Code wins over this doc if they disagree — fix the doc.

## 1. Layering

```
Browser (React client components, Web Speech API, MediaRecorder, YouTube IFrame API)
   │  fetch via src/client/api.ts
   ▼
src/app/**           Next.js App Router
   ├─ pages/layouts  server components: guard (requireUser/requirePlan/requireStaff) → load lean data → render
   └─ api/**/route.ts  thin handlers wrapped by route / authedRoute / staffRoute (src/server/http/api.ts)
   ▼
src/server/**        server-only logic (imports "server-only"): auth, db, ai, learning, shadowing,
                     payments, jobs, notify, integrations
   ▼
src/domain/**        pure logic (no IO): types, access rules, curriculum assembly, scoring, validation
   ▼
Prisma (src/server/db.ts, `@prisma/adapter-pg`) → Postgres (Neon TCP/pooler or self-hosted on VPS)
```

Rules of thumb:
- `domain/` never imports from `server/` or does IO, so client and server can share it
  (e.g. `validateInvoice`, `validateRegistration`, shadowing scoring).
- `components/<feature>/` holds UI; pages only wire data → component.
- Large static content lives in `src/data/` and is loaded lazily (`loadCluster` / `loadAllClusters`).

## 2. Directory guide

| Path | Contents |
| --- | --- |
| `src/app/(app)/` | Learner shell (`layout.tsx`): header, nav, streak badge, side promo rails for ≤99k/trial (hidden on the 500k plan). Staff are redirected to `/admin`. |
| `src/app/admin/` | Staff console shell (`layout.tsx`) + pages. Menu filtered by `can(role, permission)`. |
| `src/app/api/` | All route handlers — see [API.md](API.md). |
| `src/app/login`, `src/app/xuat-hoa-don` | Public pages (login/register, public e-invoice request form; old `/dang-ky-goi-dailytalk` redirects in `next.config.ts`). |
| `src/components/` | `lesson`, `shadowing`, `dailytalk`, `vocabulary`, `history`, `today`, `plan`, `onboarding`, `payment`, `register`, `settings`, `admin`, `auth`, `layout` |
| `src/domain/` | `types.ts`, `access.ts`, `payment.ts`, `invoice.ts`, `registration.ts`, `profile*.ts`, `classify.ts`, `curriculum/`, `shadowing/`, `frames.ts`, `week.ts`, `stats.ts`, `course-report.ts`, `vocabulary-catalog.ts`, `promo-sites.ts`, `pace.ts`, `karaoke.ts`, `lesson-lean.ts` |
| `src/server/` | `auth.ts`, `db.ts`, `throttle.ts`, `accounts.ts`, `admin.ts`, `activity.ts`, `payments.ts`, `invoice.ts`, `registration.ts`, `tax-lookup.ts`, `jobs.ts`, `notify.ts`, `ai/`, `learning/`, `shadowing/`, `integrations/`, `http/` |
| `src/data/curriculum/` | 30-day authored courses per career cluster (English); `zh/` = Chinese track; `teach/`, `literature/`, `math/` = teacher tracks |
| `src/data/wewin-dailytalk/` | Fixed library of 8 modules of shadowing dialogues (`lessons.json`, ~360 KB, parsed from a WeWIN PDF) |
| `src/lib/` | `errors.ts` (`Problem`, `AIError`), `time.ts` (VN dates), `embed-sso-token.ts` (HMAC SSO token) |
| `scripts/` | Seeding, audio generation, curriculum/zh overlay tooling, validators, one-off diagnostics. `*.log` files are generator output. |
| `prisma/` | `schema.prisma`, `migrations/`, `sql/` (hand-run SQL snippets, untracked) |

## 3. Request handling

### API routes
`src/server/http/api.ts`:
- `route(handler)` — same-origin check for non-GET (`Origin` host must equal request host), maps
  `Problem` → `{error}` with its status, `AIError`/`RangeError` → 422, anything else → 500 with a generic message.
- `authedRoute` — requires a valid session; 401 with a specific message if the session ended elsewhere.
- `staffRoute(permission, handler)` — `authedRoute` + `can(role, permission)` else 403.
- `readJson` enforces `MAX_BODY_BYTES` (4 MB) and object-only bodies. `json()` sets `Cache-Control: no-store`.

### Pages
`src/server/http/page-guards.ts`: `requireUser` (login redirect), `requirePlan` (needs current-format
profile + plan else `/onboarding`), `requireStaff(permission)` (404 for non-staff/insufficient role).
Home `/` redirects: no session → `/login`; staff → `/admin`; has plan → `/today`; else `/onboarding`.

There is **no `middleware.ts`**. Security headers are set in `next.config.ts` (nosniff, same-origin referrer,
microphone only for self, CSP `frame-ancestors` allowing `*.wewin.edu.vn` + localhost for the Admin Panel iframe).

## 4. Auth & session (`src/server/auth.ts`)

- Cookie `ww_session`: HMAC-signed `{uid, sid, exp}`; `SESSION_SECRET` ≥16 chars required in production.
  Lifetime 7 days (demo accounts 1 day). Passwords hashed with bcrypt.
- **Single active session per account**: `User.sessionId` / `sessionIp` / `sessionSeenAt`. A login from a different
  IP while another session is active (seen within 15 min) invalidates the old one (`SESSION_CONFLICT` activity).
  `SessionWatch` (client, 60 s, only while tab visible) detects ended sessions and signs the user out.
- `getSessionUser()` is `react.cache`d per request and uses a lean select (`SESSION_USER_SELECT`);
  the heavy `plan`/`profile` JSON is loaded only via `loadSessionPlan` when a page needs it
  (`SessionUser.hasPlan` tells the shell whether a plan exists).
- Login throttling in `src/server/throttle.ts`. Activity (`LOGIN`, `LOGIN_FAILED`, …) goes to `ActivityLog`
  via fire-and-forget `logActivityLater`.
- **Demo accounts** (`isDemo`, email `<id>@demo.invalid`): created by `/api/auth/demo`, always have access.
- **Hub SSO**: `/api/hub/embed-sso-consume` consumes an HMAC token (`product: "dailytalk"`, TTL 90 s, role ADMIN)
  signed with `WEWIN_HUB_API_KEY`, finds the matching ADMIN user (token email → `HUB_SSO_ADMIN_EMAIL` → username)
  and starts a session (`createHubSsoSession`) landing on `/admin`.
- **Hub data API**: `GET /api/hub/admin?section=overview|learners|staff|activity` with
  `Authorization: Bearer <WEWIN_HUB_API_KEY>` returns lean JSON for the central Admin Panel.

## 5. Access model (`src/domain/access.ts`)

Roles: `LEARNER`, `VIP` (learner with 500k plan unlocked by staff, never pays, no ads), `CONSULTANT`, `ACADEMIC`, `ADMIN`.

| Permission | Roles |
| --- | --- |
| `viewLearners` | CONSULTANT, ACADEMIC, ADMIN |
| `manageLearners` (activate, edit terms, notes, invoices) | CONSULTANT, ADMIN |
| `manageLessons` (lesson bank, shadowing, audio) | ACADEMIC, ADMIN |
| `viewNotifications` | CONSULTANT, ADMIN |
| `manageStaff`, `createAccounts`, `deleteAccounts`, `viewActivity`, `runJobs` | ADMIN |

Account status: `LEAD` (registered, trial) → `ACTIVE` → `EXPIRED`; `PAUSED` blocks access.
- `PAYMENT_ENABLED=true` (env): `LEAD` learners are on **trial** (`isTrial`): study days ≤ `TRIAL_STUDY_DAYS` (1),
  can use practice rooms; payment (QR or staff activation) moves them to `ACTIVE`.
- `PAYMENT_ENABLED` not `true`: onboarding activates the learner immediately for 30 days; `/payment` returns 404.
- After day 30 completes, `lockAt = completion + 24 h` (`FINISH_GRACE_MS`); after that the account is locked
  until staff reactivate (activation clears `lockAt`).
- `canUsePracticeRooms` gates Shadowing and DailyTalk (trial allowed; paused/expired blocked).
- Side promo rails (sister sites in `src/domain/promo-sites.ts`) show for trial, ≤99k and unknown packages — not demo or the 500k plan. `showsSideAds` / `isFullPlanAccount` treat VIP, a `zalo` reminder channel, the full-plan package name, and a 500k price in the label as ad-free. Rails stretch to one content frame (`data-promo-align` on `/today` and the Shadowing practice row; other pages use one viewport). Shadowing rails are narrow and start at `2xl`.

## 6. Learning engine

- **Profile → plan**: onboarding stores `User.profile` (8 fields incl. `learning_language` en|zh). `classify.ts`
  derives level and priority skills. `domain/curriculum/index.ts` assembles a 30-day reference plan from the
  career cluster (`members.ts` maps each position → cluster + job title + vars) and audience/module overrides
  (`modules.ts`: recruiter → interview days 26–27; business travel → days 19–20). No AI call needed.
- **Dynamic day**: opening a lesson (`getTodayAttempt` in `server/learning/lessons.ts`) chooses between the day's
  planned lesson and a recent failed one (demo: rule-based; OpenAI: AI picks and writes the focus), builds
  the lesson, snapshots it into `Attempt.lesson`, and stores/reuses it in the shared `LessonContent` bank.
  With AI on and working level ≠ beginner, `ai/adapt.ts` rewrites the lesson for that level.
- **Session**: 4 steps in `components/lesson/` — words → shadow → practice (conversation) → summary.
  `/api/checkpoint` marks words/shadow done; `/api/study/start` opens the study timer (`StudyTime`);
  `/api/practice/start|turn|abandon` runs the 300 s / max-20-turn conversation (server-issued `deadline`,
  `Practice.busySince` lock); `/api/complete` writes `Attempt.summary` (strengths, issues, next step,
  `frames_used`, `level_signal`), updates working level (2 consistent signals; day 1 needs 1), and may set `lockAt`.
- **AI adapter** (`src/server/ai/`): `config.ts` (modes, models, TTS, `learnerContext`), `lesson.ts`, `coach.ts`,
  `adapt.ts`, `speech.ts`, `prompts.ts`. `AI_MODE=demo` = scripted/rule-based, browser speech, no paid calls.
  `AI_MODE=openai` (or an `OPENAI_API_KEY` present without explicit demo) needs all three model names.
  Each provider call is reserved in `Usage` first (`server/learning/usage.ts`) and capped by
  `MAX_PROVIDER_CALLS_PER_USER_DAY`; plan generation max 3/day.
- **Audio**: `server/learning/audio.ts` — shared TTS clips cached in `AudioClip` (R2 when configured, else inline bytes).
  Voices: Kokoro (self-hosted OpenAI-compatible, `TTS_BASE_URL`) or OpenAI TTS. Production usually leaves
  `TTS_BASE_URL` empty and serves pre-generated clips (cache keys depend on `TTS_MODEL`/`TTS_VOICE`).
- **Reviews**: week review (`domain/week.ts`, 7-day blocks), course report (`domain/course-report.ts`),
  history lists (`server/learning/history.ts`) use `Attempt.lessonLean`, never the full lesson JSON.

## 7. Background work & integrations

| Concern | Mechanism | Files |
| --- | --- | --- |
| Study reminders | One QStash message per learner at `study_time − 10 min` (VN) → `POST /api/qstash/study-reminder` (signature-verified); handler prepares today's lesson, sends, enqueues next day. Skips if > 180 min late. | `integrations/qstash.ts`, `jobs.ts` (`runStudyReminderForUser`, `ensureStudySchedules`, `enqueueStudyReminder`) |
| Daily maintenance | External scheduler calls `GET/POST /api/cron/tick` with `Bearer CRON_SECRET`. Jobs: `expire`, `ensure`, `weekly`, `recordings`; manual `?jobs=study`; `?week=YYYY-MM-DD`. | `api/cron/tick`, `jobs.ts` |
| Email | Resend HTTPS; dry-run (log only) without `RESEND_API_KEY` + `EMAIL_FROM`. Used for reminders, invoice requests, public registrations. | `integrations/email.ts`, `notify.ts` |
| Zalo OA | CS messages inside a 48 h window after last interaction; link code `WWxxxxxx`; webhook verifies `X-ZEvent-Signature`; refresh token rotates in `ZaloToken`. | `integrations/zalo.ts`, `api/zalo/*` |
| Outbox | `Notification` unique `(userId, kind, localDate)` makes reminders idempotent; statuses PENDING/SENT/SKIPPED/FAILED. | `notify.ts` |
| Payments | VietQR image + SePay webhook (`Authorization: Apikey`), or learner "đã chuyển khoản" claim → staff approval. `Payment.code` (`WWP` + 8 chars) is matched in transfer content. | `payments.ts`, `domain/payment.ts`, `api/payment/*` |
| E-invoice | Optional invoice details stored on `Payment.invoice`, emailed to `INVOICE_NOTIFY_EMAIL`, optionally mirrored to a Google Form. | `invoice.ts`, `domain/invoice.ts` |
| Tax lookup | doanhnghiep.vn by tax code, cached in `TaxLookupCache`; suggestions only, server re-validates. | `tax-lookup.ts` |
| Public registration | Public e-invoice form validates (`domain/registration.ts`) and emails backoffice (`REGISTRATION_NOTIFY_EMAIL`). | `registration.ts`, `api/public/register` |
| File storage | Cloudflare R2: public bucket for audio, private bucket for voice recordings (fallback: DB `Bytes`). | `integrations/r2.ts` |
| YouTube captions | Server fetches caption tracks (innertube) for Shadowing; SRT/VTT paste fallback; for Chinese (`zh`) videos without captions, falls back to Whisper transcription of the audio. | `server/shadowing/youtube*.ts` |

## 8. Environment variables

Authoritative list with comments: `.env.example`. Never commit real secrets.

| Group | Variables |
| --- | --- |
| Core | `DATABASE_URL` (Postgres: Neon pooler or `127.0.0.1` on VPS), `SESSION_SECRET`, `APP_URL`, `CRON_SECRET` |
| AI | `AI_MODE` (`demo`\|`openai`), `OPENAI_API_KEY`, `OPENAI_TEXT_MODEL`, `OPENAI_TRANSCRIBE_MODEL`, `OPENAI_TTS_MODEL`, `OPENAI_VOICE`, `MAX_PROVIDER_CALLS_PER_USER_DAY` (90) |
| Self-hosted TTS | `TTS_BASE_URL`, `TTS_MODEL`, `TTS_VOICE` |
| Reminders | `QSTASH_URL`, `QSTASH_TOKEN`, `QSTASH_CURRENT_SIGNING_KEY`, `QSTASH_NEXT_SIGNING_KEY`, `RESEND_API_KEY`, `EMAIL_FROM` |
| Zalo | `ZALO_APP_ID`, `ZALO_APP_SECRET`, `ZALO_REFRESH_TOKEN`, `ZALO_OA_SECRET_KEY`, `ZALO_OA_URL`, `ZALO_CS_WINDOW_HOURS` (48) |
| Storage | `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_PUBLIC_BASE_URL`, `R2_PRIVATE_BUCKET` (optional) |
| Payments | `PAYMENT_ENABLED`, `PAYMENT_BANK_ID`, `PAYMENT_ACCOUNT_NO`, `PAYMENT_ACCOUNT_NAME`, `PAYMENT_BANK_NAME`, `PAYMENT_TEST_AMOUNT` (test only), `SEPAY_WEBHOOK_KEY` |
| Invoice / registration | `INVOICE_NOTIFY_EMAIL`, `REGISTRATION_NOTIFY_EMAIL`, `INVOICE_GOOGLE_FORM_URL`, `INVOICE_GOOGLE_FORM_ENTRIES`, `DOANHNGHIEP_API_KEY` |
| Admin / hub | `ADMIN_EMAIL`, `ADMIN_PASSWORD` (seed only), `WEWIN_HUB_API_KEY`, `HUB_SSO_ADMIN_EMAIL` |

## 9. Deploy

**Production (VPS):** Node 22 + PM2 (`wewin-dailytalk` on `:3000`) + Nginx + Certbot + local Postgres (`wewin_dailytalk`).
App path `/var/www/wewin-dailytalk`; `DATABASE_URL` → `127.0.0.1`. Domain `https://dailytalk.wewin.edu.vn`.
Daily crontab calls `/api/cron/tick` and `pg_dump` (see [`VPS_MIGRATE.md`](VPS_MIGRATE.md)).
Runtime uses `@prisma/adapter-pg` (Neon TCP or VPS Postgres).

**Legacy (Vercel):** `vercel.json` — region `sin1`, build `prisma generate && next build` (pause after stable cutover).

**Other WeWIN apps on a VPS:** follow [`VPS_HOSTING_PLAYBOOK.md`](VPS_HOSTING_PLAYBOOK.md) (ports, DNS A, ecosystem env, cron/backup).

Schema changes: add a migration under `prisma/migrations/` (do not edit applied ones) and apply with
`npm run db:deploy` against production; `db:push` is for local/dev only.
Zalo domain verification file lives in `public/zalo_verifier*.html` and a matching route under `src/app/`.

## 10. Performance guardrails (summary)

Full text: [WEB_PERFORMANCE_PLAYBOOK.md](WEB_PERFORMANCE_PLAYBOOK.md). Highlights already shipped — do not regress:
reminders via QStash (no polling), daily cron only, `getStreakDays` selects `localDate` only, payment status poll
10 s, `SessionWatch` 60 s visible-only, audio via R2 public URLs, denormalized `Attempt.lessonTitle/lessonLean`,
cached `ShadowingExercise.lineCount`, `private, no-store` on private data.
