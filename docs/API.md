# API reference

All handlers live in `src/app/api/**/route.ts`. Wrappers (`src/server/http/api.ts`):

- **public** = `route` (no login; non-GET still same-origin checked)
- **auth** = `authedRoute` (any logged-in user; many also check learner/trial/practice-room access inside)
- **staff:`perm`** = `staffRoute(perm, …)` (see permission table in [ARCHITECTURE.md](ARCHITECTURE.md#5-access-model-srcdomainaccessts))
- **secret** = machine-to-machine, authenticated by a shared secret / signature

Errors: `{ "error": "<Vietnamese message>" }` with the HTTP status; `AIError` → 422; unexpected → 500 generic.
Bodies are JSON objects ≤ 4 MB. Responses are `Cache-Control: no-store`.
Routes marked **(PAYMENT_ENABLED)** return 404 when `PAYMENT_ENABLED` is not `true`.

## Auth (`/api/auth/*`)

| Route | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/api/auth/register` | POST | public | Self sign-up (email + password, min 8, max 128). Starts session. |
| `/api/auth/login` | POST | public | Login by **email** + password (email must contain `@`; username login is not implemented), IP-throttled; generic invalid-credentials error; locked accounts get 403. |
| `/api/auth/logout` | POST | public | Clears session cookie, logs `LOGOUT`. |
| `/api/auth/session` | GET | auth | Current session state (used by `SessionWatch`). |
| `/api/auth/demo` | POST | public | Creates a throwaway demo learner (`isDemo`). |
| `/api/auth/change-password` | POST | auth | Change password (`current_password`, `new_password`, `confirm_password`; min 8, letter + digit). Blocked for demo accounts. |

## Learner onboarding & settings

| Route | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/api/onboard` | POST | auth | Confirm profile → classify → build 30-day plan; applies VIP full plan or auto-activation when payment is off; schedules reminders. 409 if a plan exists and the learner is not on trial. |
| `/api/settings` | POST | auth | Update `study_time`, `reminders`, phone, reminder email; (re)schedules QStash reminder. |

## Study session

| Route | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/api/study/start` | POST | auth | Start/continue pressed on `/today`; opens the study clock (`StudyTime`), logs `LESSON_STARTED`. |
| `/api/checkpoint` | POST | auth | `{attempt_id, stage: "words"\|"shadow"}` marks a step done. |
| `/api/practice/start` | POST | auth | `{attempt_id}` opens the conversation (300 s daily allocation, deadline set by server; reload/other tabs reuse it). |
| `/api/practice/turn` | POST | auth | `{session_id, text}` (1–1000 chars) text turn: demo mode and fallback when AI/voice fails; session lock via `withPracticeLock`. |
| `/api/practice/abandon` | POST | auth | Ends the conversation early. |
| `/api/transcribe` | POST | auth | Voice turn: raw audio body (`audio/webm`\|`mp4`\|`wav`\|`ogg`, ≤ 4 MB) → transcribed in memory (not stored) → saved with the coach's answer. |
| `/api/reply-audio` | POST | auth | `{session_id}` TTS of the coach's latest reply (cached). |
| `/api/complete` | POST | auth | `{attempt_id}` creates `Attempt.summary` (needs words + shadow done and a practice), updates working level, may set `lockAt` after day 30. Idempotent if a summary exists. |
| `/api/audio` | GET | auth | Shared TTS clip of a lesson **already given to the learner** (`?lesson=<id>&line=all\|n` or `&word=n`); 403 otherwise. |
| `/api/audio/vocab` | GET | auth + has plan | Male WeWIN voice for one vocabulary item (`?text=`, ≤ 120 chars, ≤ 8 words). |
| `/api/audio/wewin` | GET | auth + `canUsePracticeRooms` | Shared TTS clip for one WeWIN DailyTalk dialogue line (`?lesson=&line=`; voice by speaker). |

## Shadowing (standalone YouTube practice)

| Route | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/api/shadowing/submit` | POST | auth + practice rooms | Grade a full-text "Đọc cả bài" recording server-side (WER), store attempt + recording (R2/DB, 18 days). |
| `/api/shadowing/attempt` | GET | auth | Fetch one attempt result. |
| `/api/shadowing/history` | GET | auth | Learner's attempts for an exercise. |
| `/api/shadowing/recording` | GET | auth | `?id=<attemptId>` streams a private recording to its owner or staff (storage URL never exposed). |

## Payments & registration

| Route | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/api/payment` | POST | auth **(PAYMENT_ENABLED)** | `{planId}` opens (or reuses) the QR order (`email` 99k, `full` 500k). VIP gets 403. |
|  | GET | auth **(PAYMENT_ENABLED)** | `?code=` order status; polled (10 s) by the payment page until the webhook marks it paid. |
| `/api/payment/claim` | POST | auth **(PAYMENT_ENABLED)** | Learner confirms "đã chuyển khoản" → `CLAIMED`, awaits staff. |
| `/api/payment/invoice` | POST | auth **(PAYMENT_ENABLED)** | Save validated e-invoice details on the order. |
| `/api/payment/tax-lookup` | GET | auth | Company name/address suggestion by tax code (cached). |
| `/api/payment/webhook` | POST | secret (SePay `Apikey` = `SEPAY_WEBHOOK_KEY`) **(PAYMENT_ENABLED)** | Incoming bank transfer; matches `WWP…` code, auto-activates plan. Idempotent by `BankTransfer.id`. |
| `/api/public/register` | POST | public | Public e-invoice request (`/xuat-hoa-don`, old `/dang-ky-goi-dailytalk` 301-redirects): IP-throttled (5), honeypot field `website`, `validateRegistration` (optional `invoiceName` ≤200 + billing/invoice fields), then emails backoffice. Field errors returned as `{error, fields}` (400). |
| `/api/public/tax-lookup` | GET | public | Tax-code suggestion for the public form. |

## Zalo

| Route | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/api/zalo/link` | GET, POST, DELETE | auth | Status / create `WWxxxxxx` link code / unlink (only plans with the `zalo` channel). |
| `/api/zalo/webhook` | POST | secret (OA signature) | OA events `follow`, `unfollow`, `user_send_text` → link accounts, record interaction. |
| `/zalo_verifier….html` | GET | public | Zalo domain-verification file (route + static copy in `public/`). |

## Background / machine routes

| Route | Method | Auth | Purpose |
| --- | --- | --- | --- |
| `/api/cron/tick` | GET, POST | secret `Bearer CRON_SECRET` (or `x-cron-secret`) | Daily jobs: `expire`, `ensure`, `weekly`, `recordings`; `?jobs=study` manual sweep; `?week=YYYY-MM-DD`. `maxDuration` 60 s. |
| `/api/qstash/study-reminder` | POST | secret (QStash signature) | Per-learner reminder callback; sends email/Zalo and enqueues the next slot. |
| `/api/hub/admin` | GET | secret `Bearer WEWIN_HUB_API_KEY` | Lean console data for the Admin Panel: `?section=overview\|learners\|staff\|activity`. |
| `/api/hub/embed-sso-consume` | GET | secret (HMAC SSO token) | `?token=&product=dailytalk` → verifies token (90 s TTL) → sets session cookie → 302 to `/admin` (any failure → 302 `/login`). |

## Staff (`/api/admin/*`)

| Route | Method | Permission | Actions / purpose |
| --- | --- | --- | --- |
| `/api/admin/learners` | POST | `createAccounts` | Create one learner, or bulk `rows[]` (≤ 200, concurrency 5, per-row results). |
|  | PATCH | `manageLearners` | `action`: `activate` (term/package, schedules reminder, notifies), `pause`, `resume`, `assign` (consultant). |
|  | DELETE | `deleteAccounts` | Hard-delete a learner (irreversible; purges recordings). |
| `/api/admin/staff` | POST | `manageStaff` | Create/update staff account (role CONSULTANT/ACADEMIC/ADMIN, password). |
| `/api/admin/notes` | POST | `viewLearners` | Add a `StaffNote` for a learner. |
| `/api/admin/payments` | PATCH | `manageLearners` | `{id, action: "approve"\|"reject"}` a `CLAIMED` payment **(PAYMENT_ENABLED)**. |
| `/api/admin/invoices` | PATCH | `manageLearners` | `{id, action: "resend"}` invoice request email **(PAYMENT_ENABLED)**. |
| `/api/admin/jobs` | POST | `runJobs` | Run expire/ensure/study/weekly on demand. |
| `/api/admin/lessons` | GET | `manageLessons` | Lesson bank listing (lean). |
| `/api/admin/audio` | POST | `manageLessons` | Pre-generate shared audio for one bank lesson (`{key}`); needs TTS configured. |
| `/api/admin/shadowing` | POST | `manageLessons` | `action`: `create` (from YouTube link, captions, optional SRT/VTT, language en/zh), `update`, `refetch` (re-fetch captions, optionally overwrite transcript), `delete`. `maxDuration` 300 s (Whisper fallback for zh). |

> Keep this table in sync when adding/removing handlers (see `AGENTS.md` documentation rule).
