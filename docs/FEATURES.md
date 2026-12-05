# Features catalog

What the product does, where it lives, and the rules an agent must respect when touching it.
**Keep this file updated whenever a feature is added, changed or removed** (see `AGENTS.md`), and add a line to
[CHANGELOG.md](CHANGELOG.md).

Legend: 🔒 = access-gated (see `src/domain/access.ts`). Routes are in `src/app/`, UI in `src/components/<feature>/`.

---

## A. Learner app (`src/app/(app)/`, shell in `layout.tsx`)

Shell: sticky header (brand, nav, streak badge, user chip, logout), mobile secondary tab nav (< `lg`), `SessionWatch`,
top progress bar (`NavProgress`), footer. Staff are redirected to `/admin`. Side promo rails (sister sites) for
trial / ≤99k / custom packages only. The 500k plan never shows them: VIP, a Zalo reminder channel, the
canonical full-plan name, or a package label that states 500k (`showsSideAds`). Rails are `xl+` (two posters) and stretch to one content frame. A page marks that frame with
`data-promo-align` (the dashboard on `/today`, the practice row on Shadowing). Other pages use one viewport
so a long list does not pull the posters down the whole page. Shadowing rails stay narrow and wait until `2xl`,
with a compact promo strip below that.

### A1. Account & onboarding
| Item | Route | Key code |
| --- | --- | --- |
| Register / login (email + password), logout | `/login`, `/api/auth/*` | `components/auth/auth-form.tsx`, `server/auth.ts` |
| One-click demo account (throwaway, full access) | `/api/auth/demo` | `server/auth.ts` |
| Onboarding form: 8-field learning profile + name, phone (required), reminder email, language en/zh, age/gender/duration, teacher fields | `/onboarding` | `components/onboarding/onboarding-form.tsx`, `domain/profile.ts`, `domain/profile-options.ts` |
| Result page: level + 3 priority skills (Vietnamese reasoning), 30-day reference plan | `/onboarding/result` | `domain/classify.ts`, `domain/curriculum/` |
| Trial learners may re-edit the profile before paying; afterwards the plan is frozen (409) | `/api/onboard` | `api/onboard/route.ts` |
| VIP: first profile save grants the 500k plan without payment | `/api/onboard` | `domain/payment.ts#fullPlanAccess` |

### A2. Daily lesson (core product)
| Item | Route | Key code |
| --- | --- | --- |
| **Today** dashboard: today's situation, stats (completed, streak, turns, last week), start/continue; the **course report** panel appears only once the whole course is finished | `/today` | `app/(app)/today/page.tsx`, `components/today/course-report.tsx`, `domain/stats.ts`, `domain/week.ts` |
| **Plan / roadmap**: 30 days reference titles, status per day | `/plan` | `components/plan/roadmap-grid.tsx` |
| **Lesson player** (4 steps: Words → Shadow → Conversation → Summary), fixed order | `/lesson` (and `/lesson?day=`) | `components/lesson/lesson-player.tsx`, `words-step`, `shadow-step`, `practice-step`, `summary-step` |
| Words step: 5 new words with IPA (US), POS, meaning, example; audio per word | | `words-step.tsx`, `/api/audio`, `/api/audio/vocab` |
| Shadow step: karaoke-highlighted 8-line dialogue, per-line / whole play, speed control, record & replay on-device | | `shadow-step.tsx`, `use-karaoke.ts`, `use-media.ts`, `karaoke-line.tsx` |
| Conversation: 300 s/day, ≤ 20 turns, server deadline, voice (`/api/transcribe`) or text (`/api/practice/turn`), 4 sentence frames auto-ticked when said, coach nudges missing frames | | `practice-step.tsx`, `server/learning/practice.ts`, `turn.ts`, `server/ai/coach.ts`, `domain/frames.ts` |
| Summary: strengths, improvements, next step, evidence quotes, recurring errors, review items, `level_signal`; no pronunciation scoring from transcript | | `summary-step.tsx`, `/api/complete`, `ai/coach.ts#summarize` |
| Dynamic day selection (plan day vs. recent fail), level adaptation (AI on), shared `LessonContent` bank | | `server/learning/lessons.ts`, `ai/adapt.ts` |
| Review days (recap lessons) use words/frames from earlier days | | `domain/curriculum/review.ts`, `Lesson.recap` |
| Study clock (start → "Kết thúc & xem tổng kết"), capped at 2 h per start | `/api/study/start` | `server/learning/study-time.ts` |
| Day 30 → account locks 24 h later until staff reactivate | | `api/complete`, `domain/access.ts` |
| Trial learners: first study day only (`TRIAL_STUDY_DAYS` = 1) when `PAYMENT_ENABLED` | | `domain/access.ts#canStudyDay` |

### A3. Review & tracking
| Item | Route | Key code |
| --- | --- | --- |
| **History** ("Nhật ký"): filters, cards, summaries, weekly review cards (days 1–7, 8–14, …, 29–30) | `/history` | `components/history/*`, `server/learning/history.ts` |
| Streak badge in header (`getStreakDays`, `localDate` only) | | `app/(app)/layout.tsx` |
| Course report (totals, achievement rate, words, frames used, study time), shown on `/today` after the course is finished | `/today` |
| Week review (per 7-day block) also shown inside the lesson player / summary step | `/lesson` | `components/week-review.tsx`, `getWeekReview` | `domain/course-report.ts`, `server/learning/course-report.ts` |
| **Vocabulary browser**: authored curriculum words by industry → position → study day (+ extra words from the bank), IPA, audio, language-aware (en/zh). Opening a position preloads pronunciation clips that already exist (direct R2 URL, otherwise the cached audio route) and keeps one `Audio` element per word so the speaker button does not download again. Clips that were never generated still load on click | `/vocabulary` | `components/vocabulary/vocabulary-browser.tsx`, `components/vocabulary/vocab-audio.ts`, `domain/vocabulary-catalog.ts`, `server/learning/vocabulary.ts`, `server/learning/audio.ts` |

### A4. Practice rooms 🔒 `canUsePracticeRooms` (trial allowed; paused/expired blocked)
| Item | Route | Key code |
| --- | --- | --- |
| **Shadowing (YouTube)**: catalog tabs en/zh, per-video page. The studio sizes to the center column (catalog sidebar only when that column is wide; video and transcript sit side by side sooner) so side promos do not shrink the player. Sentence mode (video auto-stops at sentence end, record, instant local grading, **auto-shadow** loop) and full-text mode ("Đọc cả bài": server regrades, stores attempt + recording 18 days, history) | `/shadowing`, `/shadowing/[slug]` | `components/shadowing/*`, `domain/shadowing/*`, `server/shadowing/*`, `/api/shadowing/*` |
| Scoring: WER on word alignment (homophones, numbers→words, UK/US, -s/-ed tolerance); score = content match, **not** pronunciation; en uses Web Speech `en-US`, zh uses pinyin | | `domain/shadowing/scoring.ts`, `server/shadowing/pinyin.ts` |
| IPA per sentence from CMUdict (en); optional translations | | `server/shadowing/ipa.ts`, `ShadowingExercise.annotations` |
| **DailyTalk library** (WeWIN PDF): 8 modules (school, healthcare, sales, business/CEO, logistics, legal, spa, dental), each lesson = 2+ speakers dialogue, 3 patterns, vocabulary; karaoke playback, IPA/Vietnamese toggles (persisted in localStorage), fixed male/female TTS voices, audio prefetch via `Audio` (avoids CORS) | `/dailytalk`, `/dailytalk/[lessonId]` | `components/dailytalk/*`, `data/wewin-dailytalk/*`, `/api/audio/wewin` |

### A5. Settings, reminders & channels
| Item | Route | Key code |
| --- | --- | --- |
| Study time (HH:MM), reminders on/off, phone, reminder email override | `/settings`, `/api/settings` | `components/settings/settings-form.tsx` |
| Change password (current + new + confirm; demo accounts excluded) | `/settings`, `/api/auth/change-password` | `components/settings/change-password-form.tsx` |
| QStash per-learner reminder at `study_time − 10 min`; prepares lesson, sends email and/or Zalo, enqueues next day | `/api/qstash/study-reminder` | `server/jobs.ts`, `server/integrations/qstash.ts`, `server/notify.ts` |
| Email reminders (plans with `email` channel, plus trial `LEAD` learners before payment) via Resend; dry-run when unconfigured | | `server/integrations/email.ts`, `server/notify.ts` |
| Zalo OA linking UI is hidden from learner settings; webhook + staff Zalo status remain (`/api/zalo/*`, admin learner detail) | `/api/zalo/link`, `/api/zalo/webhook` | `components/settings/zalo-link-card.tsx` (unused on page), `server/integrations/zalo.ts` |

### A6. Payment (only when `PAYMENT_ENABLED=true`)
| Item | Route | Key code |
| --- | --- | --- |
| Plans: `email` 99,000 đ / 30 days (email reminders, ad rails) and `full` 500,000 đ / 30 days (email reminders, no ads; Zalo channel still unlocked server-side) | `/payment` | `domain/payment.ts` |
| VietQR image + `WWP…` transfer code; page polls order status every 10 s | `/payment` | `components/payment/payment-panel.tsx`, `server/payments.ts` |
| Auto-activation via SePay webhook matched on code + amount; idempotent per transaction | `/api/payment/webhook` | `server/payments.ts#recordTransfer` |
| Manual path: learner presses "Tôi đã chuyển khoản" (`CLAIMED`) → staff approve/reject in admin | `/api/payment/claim`, `/api/admin/payments` | `server/payments.ts` |
| E-invoice request (parent): validated billing info, tax-code lookup autofill (doanhnghiep.vn, cached), emailed to office on payment, resend from admin | `/api/payment/invoice`, `/api/payment/tax-lookup` | `components/payment/invoice-section.tsx`, `domain/invoice.ts`, `server/invoice.ts`, `server/tax-lookup.ts` |
| Checkout stepper in onboarding | | `components/onboarding/checkout-steps.tsx` |
| Test mode: `PAYMENT_TEST_AMOUNT` lowers the QR amount but still grants the chosen plan | | `server/payments.ts#chargeAmount` |

---

## B. Public pages (no login)

| Item | Route | Key code |
| --- | --- | --- |
| Login / register | `/login` | `components/auth/auth-form.tsx` |
| **Public e-invoice request** ("Xuất hóa đơn các khóa học tại WeWIN", linked from wewin.edu.vn): optional invoice name + billing/invoice fields (no plan choice), inline field errors, honeypot + throttle, emails backoffice (`REGISTRATION_NOTIFY_EMAIL`) | `/xuat-hoa-don`, `/api/public/register`, `/api/public/tax-lookup` | `components/register/register-form.tsx`, `domain/registration.ts`, `server/registration.ts` |
| Zalo domain verifier file | `/zalo_verifier….html` | `src/app/zalo_verifier…/route.ts`, `public/` |

---

## C. Staff console (`src/app/admin/`, 🔒 by `PERMISSIONS`)

Shell with permission-filtered menu. Staff roles: CONSULTANT, ACADEMIC, ADMIN.

| Area | Route | Permission | Notes / key code |
| --- | --- | --- | --- |
| **Overview** tabs: Tổng quan, Học viên, Nhân sự, Nhật ký, Hóa đơn thanh toán (`?tab=`) | `/admin` | per tab | `components/admin/admin-console-tabs.tsx`, `panels/*`, `server/admin.ts` |
| Learner list: filters (needs support, expiring ≤ 7 days, status…), search, consultant filter, sort | `/admin?tab=learners` | `viewLearners` | `learners-panel.tsx`, `learners-table.tsx` |
| Learner detail: profile & classification, actual roadmap, weekly summaries, activate/extend package form, Zalo OA status, care notes | `/admin/learners/[id]` | `viewLearners` (+ `manageLearners` actions) | `app/admin/learners/[id]/page.tsx` |
| Create learner (single or bulk ≤ 200 rows, flexible terms: preset days / custom / end date / unlimited, optional activation) | `/admin` | `createAccounts` | `components/admin/bulk-accounts.tsx`, `server/accounts.ts` |
| Activate / extend package, pause / resume, assign consultant, delete learner | `/api/admin/learners` | `manageLearners` / `deleteAccounts` | `delete-learner-button.tsx` |
| Staff notes per learner | `/api/admin/notes` | `viewLearners` | |
| "Needs support" signals + weekly reports | | | `server/admin.ts`, `server/jobs.ts#buildWeeklyReports` |
| Staff management (create/update staff, roles, passwords) | `/admin?tab=staff` | `manageStaff` | `staff-panel.tsx` |
| Activity log (login/logout/failed/session conflict, account created/deleted, lesson started, payment claimed/paid, package activated) with filters/grouping | `/admin?tab=activity` | `viewActivity` | `activity-panel.tsx`, `server/activity.ts` |
| Invoices & payments: approval queue for claims, invoice requests, resend email | `/admin?tab=invoices` | `manageLearners` | `invoices-panel.tsx`, `/api/admin/payments`, `/api/admin/invoices` |
| **Lesson bank**: list `LessonContent`, audio readiness, pre-generate shared audio | `/admin/lessons` | `manageLessons` | `lesson-bank-details.tsx`, `/api/admin/audio` |
| **Shadowing admin**: create from YouTube link (captions fetched, SRT/VTT paste fallback, Whisper fallback for zh), edit transcript, timings/IPA table, status DRAFT/PUBLISHED/ARCHIVED, order, record-limit, refetch, delete | `/admin/shadowing`, `/admin/shadowing/[id]` | `manageLessons` | `components/shadowing/studio.tsx`, `/api/admin/shadowing`; how-to: `SHADOWING_IMPLEMENTATION.md` |
| Zalo/email outbox view | `/admin/notifications` | `viewNotifications` | `Notification` table |
| Manual maintenance run (expire, ensure schedules, study sweep, weekly) | `/api/admin/jobs` | `runJobs` | `server/jobs.ts` |
| Legacy URLs redirect into tabs: `/admin/learners`, `/admin/activity`, `/admin/staff`, `/admin/payments` | | | pages with `redirect(...)`, `next.config.ts` |

### Admin Panel integration
- Iframe embedding allowed from `*.wewin.edu.vn` (CSP).
- SSO: `/api/hub/embed-sso-consume` (HMAC token, ADMIN only).
- Lean data feed: `GET /api/hub/admin?section=overview|learners|staff|activity` (Bearer `WEWIN_HUB_API_KEY`).

---

## D. Content system

- **Curriculum (authored)**: `src/data/curriculum/<cluster>.ts` (English) and `zh/` (Chinese). Clusters: sales, support, office,
  finance_legal, creative, tech, engineering, logistics, hospitality, healthcare, education, research, operations, household
  (+ literature, math, teacher `teach/` tracks). 30 days each; each day = 5 words, 4 frames, 8-line dialogue, role-play.
  `src/domain/curriculum/members.ts` maps WeWIN's 30 industries/positions to clusters, job titles and placeholder vars;
  `modules.ts` swaps days for recruiter (26–27) and business-travel (19–20) learners. Placeholders `{person}`, `{job}`,
  `{doc}`… are filled per learner and audience (customers / partners / managers / colleagues).
- **Validation**: `npm run check:curriculum` after any edit (structure, unfilled placeholders, position coverage).
- **Chinese track**: generated overlays via `scripts/*-zh-overlays.ts`, `scripts/zh-overlay/`; `LearnerProfile.learning_language`
  selects the track; shadowing has a separate zh catalog.
- **WeWIN DailyTalk data**: parsed from the PDF with `npm run parse:wewin`, validated with `npm run check:wewin`.
- **Audio pre-generation**: `npm run audio:gen[:wewin]` (Kokoro or OpenAI TTS) and `npm run audio:to-r2`.

---

## E. Cross-cutting behaviors worth remembering

- Demo AI mode (`AI_MODE=demo`) is fully functional without paid calls: rule-based plan/selection, browser speech, scripted conversation.
- OpenAI mode: usage reserved before each call, capped per user/day, plan generation ≤ 3/day.
- Single active session per account; conflicting login logs the other session out.
- All times are Vietnam time; study "day" boundaries use `localDate`.
- Private data (recordings, session, practice turns) always `private, no-store`.
- Responsive rules in `.cursor/rules/responsive-ui.mdc` apply to every UI change.

---

## F. Known gaps / not implemented (do not assume they exist)

- No automated test suite (only `typecheck`, `lint`, `check:*` scripts and `test:perf-logic`).
- Login is by email only (no username login).
- Profile options for audiences, goals, levels, frequencies are still **placeholder** lists (industries/positions are official).
- No in-app admin UI for editing curriculum content (edit `src/data/curriculum/**` and re-run `check:curriculum`).
- Payment is manual-bank-transfer based (SePay webhook or staff approval); no card gateway.
