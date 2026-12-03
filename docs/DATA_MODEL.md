# Data model

Source of truth: [`prisma/schema.prisma`](../prisma/schema.prisma) (Prisma 7, PostgreSQL on Neon, client generated into
`src/generated/prisma`, gitignored). Types for JSON columns live in `src/domain/types.ts` and
`src/domain/shadowing/types.ts`.

Migration rules: add a new migration for every schema change; **never rewrite an applied migration**; ship the
index for every new hot filter/sort in the same migration. Several columns are marked *deprecated, kept so
schema pushes stay non-destructive* — do not remove them without a migration plan.

## Enums

| Enum | Values |
| --- | --- |
| `Role` | `LEARNER`, `VIP`, `CONSULTANT`, `ACADEMIC`, `ADMIN` |
| `AccountStatus` | `LEAD` (registered/trial), `ACTIVE`, `PAUSED`, `EXPIRED` |
| `NotificationStatus` | `PENDING`, `SENT`, `SKIPPED` (on purpose: dry-run, not linked, outside window), `FAILED` |
| `PaymentStatus` | `PENDING`, `CLAIMED` (learner said "đã chuyển khoản"), `PAID` |
| `ShadowingStatus` | `DRAFT`, `PUBLISHED`, `ARCHIVED` |
| `ActivityAction` | `LOGIN`, `LOGOUT`, `LOGIN_FAILED`, `SESSION_CONFLICT`, `ACCOUNT_CREATED`, `ACCOUNT_DELETED`, `LESSON_STARTED`, `PAYMENT_CLAIMED`, `PAYMENT_PAID`, `PACKAGE_ACTIVATED` |

## Entity overview

```
User ─┬─< Attempt ──1:1── Practice
      ├─< Practice, Usage, StudyTime(userId+localDate)
      ├─< ShadowingAttempt >── ShadowingExercise ; ShadowingAttempt ──1:1── ShadowingRecording
      ├── ZaloLink (1:1)  ·  ZaloLinkCode (1 active code)
      ├─< Notification, WeeklyReport, StaffNote(learner/author), ActivityLog
      ├─< Payment ──< BankTransfer ; Payment.reviewedBy → User
      └── consultant → User (self relation, learners[])
Shared: LessonContent (lesson bank) · AudioClip (TTS cache) · ZaloToken · TaxLookupCache
```

## Models

### User
Learners and staff share this table (`role` distinguishes).
- Identity: `email` (unique), `name`, `passwordHash`, `phone?`, `reminderEmail?` (override of reminder address), `isDemo`.
- Access: `role`, `status`, `packageName?`, `reminderChannels String[]` (`email`/`zalo`; empty = legacy Zalo-only for `ACTIVE`, while trial `LEAD` still receives email reminders),
  `activatedAt?`, `accessEndsAt?` (null = unlimited), `lockAt?` (day-30 completion + 24 h).
- Learning: `profile Json?` (`LearnerProfile`), `plan Json?` (`StudyPlan`, titles only), `planSource?`.
- Session: `sessionId?`, `sessionIp?`, `sessionSeenAt?` (single active session). `studyPingAt` deprecated.
- Staff link: `consultantId?` → consultant (SetNull).
- Indexes: `(role,status)`, `(consultantId)`, `(accessEndsAt)`, `(lockAt)`.
- **Hot-path warning**: `plan` and `profile` are large JSON — only select them when needed (`loadSessionPlan`).

### Attempt (one study day)
`(userId, day)` unique. `localDate` (VN `YYYY-MM-DD`), `lesson Json` (snapshot, so bank edits never change past
sessions), `lessonTitle?` and `lessonLean Json?` (denormalized for lean lists/reviews), `lessonKey?` (→ `LessonContent.key`),
`plannedTitle?`, `selectedBy?` (`plan`|`rule`|`openai`), `focus?`, `wordsDone`, `shadowDone`, `completed`,
`studyStartedAt?`, `summary Json?` (`Summary`). `plannedLessonId` deprecated.
Indexes: `(userId,completed)`, `(userId,completed,localDate)`.

### Practice (the conversation)
1:1 with Attempt (`attemptId` unique). `startedAt`, `deadline` (server-issued), `ended`, `busySince?` (AI-call lock, stale locks expire),
`turns Json` (`Turn[]`). Index `(userId,startedAt)`. Cascade from User/Attempt.

### StudyTime
Composite PK `(userId, localDate)`, `seconds`. Tracks study clock per VN day.

### Usage
AI usage ledger. `kind` (e.g. `reserve_*` rows are written **before** each provider call), `model?`, `data Json`. Index `(userId,kind,createdAt)`.

### LessonContent (shared lesson bank)
PK `key`. `title`, `industry`, `position`, `level`, `lesson Json`, `source` (`openai`|`static`), `uses`,
`audioTotal`/`audioReady` (clip progress vs `AudioClip`), `createdAt`, `lastUsed`. Indexes `(lastUsed)`, `(industry,position)`.

### AudioClip
PK `key`. `data Bytes?` (inline fallback) or `r2Key?` (preferred), `bytes`, `createdAt`. Shared across learners.

### ZaloLink / ZaloLinkCode / ZaloToken
- `ZaloLink`: `userId` unique, `zaloUserId` unique, `displayName?`, `followed`, `lastInteractionAt?` (drives the 48 h window), `linkedAt`.
- `ZaloLinkCode`: PK `code` (`WWxxxxxx`), `userId` unique, `expiresAt`.
- `ZaloToken`: singleton row `id="oa"` with rotating `accessToken`/`refreshToken`, `expiresAt`.

### Notification (outbox)
`channel` (default `zalo_oa`; also email), `kind`, `localDate`, `status`, `text`, `reason?`, `attempts`, `sentAt?`.
Unique `(userId,kind,localDate)` = idempotent reminders. Index `(status,createdAt)`.

### WeeklyReport
Unique `(userId, weekStart)` (Monday, VN). `sessionsDone`, `activeDays`, `voiceTurns`, `achieved`, `highlights Json`,
`needsSupport`, `supportNote?`. Index `(weekStart, needsSupport)`. Built by cron job `weekly`.

### StaffNote
`learnerId`, `authorId?`, `body`; index `(learnerId, createdAt)`.

### ActivityLog
Staff activity console. `userId?` (SetNull), snapshots `userName`/`userEmail` (readable after deletion), `action`, `detail?`, `ip?`.
Indexes: `(createdAt)`, `(userId,createdAt)`, `(userName)`, `(userEmail)`, `(action,createdAt)`.

### Payment
QR bank-transfer order. `code` unique (`WWP` + 8 chars of `A-HJ-NP-Z2-9`), `planId` (`email`|`full`), `days`, `amount` (VND),
`status`, `paidAt?`, `claimedAt?`, `reviewedAt?`, `reviewedById?`, `invoiceRequested`, `invoice Json?` (`InvoiceInfo`),
`invoiceSentAt?`. Indexes: `(userId,status)`, `(userId,planId,status)`, `(status,claimedAt)`, `(invoiceRequested,createdAt)`.

### BankTransfer
Incoming bank webhook report. PK `id` = `"<provider>:<txn id>"` (idempotent), `paymentId?` (SetNull), `amount`, `content`, `reference?`, `raw Json`. Index `(paymentId)`.

### TaxLookupCache
PK `taxCode` (10 or 13 digits), `name`, `address`, `status?`, `fetchedAt`. Index `(fetchedAt)`. Suggestions only.

### ShadowingExercise
Standalone YouTube shadowing exercise. `slug` unique, `title`, `level?`, `instructions?`, `youtubeId`, `durationSec?`,
`language` (`en`|`zh`), `transcript` (editable; split by `domain/shadowing/transcript.ts`), `lineCount?` (cached for lean admin lists),
`captionWords Json?` (`[{w,s,e,sp?}]`), `captionSource?`, `cues Json?`, `annotations Json?` (IPA / pinyin per sentence),
`maxRecordSeconds` (5–300, default 30), `status`, `order`, timestamps. Indexes `(status,order)`, `(status,language,order)`.

### ShadowingAttempt / ShadowingRecording
`ShadowingAttempt`: one graded "Đọc cả bài" submission: `sttProvider` (only `web-speech`), `recognizedText`, `normalizedText`, `score` (0–100),
`wer`, word counts (`totalWords`, `correctCount`, `substitutionCount`, `deletionCount`, `insertionCount`), `wordResults Json`,
`errorSummary Json`, recording metadata (`recordingKey` = `r2:<key>` | `db` | null after purge, `recordingMime`, `recordingMs`,
`recordingExpiresAt` = +18 days). Indexes `(userId,exerciseId,createdAt)`, `(exerciseId,createdAt)`, `(recordingExpiresAt)`.
`ShadowingRecording`: raw bytes when R2 is not configured (PK `attemptId`).

## JSON column shapes (see `src/domain/types.ts`)

| Column | Type | Notes |
| --- | --- | --- |
| `User.profile` | `LearnerProfile` | industry/position (+`_other`), audiences, goals, `learning_language`, `self_level`, `frequency`, `study_time`, `reminders`, `classification`, `working_level`; optional `grade_level`, `teaching_purposes`, `duration_months`, `age`, `gender` |
| `User.plan` | `StudyPlan` | `{goal, days: PlanDay[]}`; each `PlanDay` has `ref` = `cluster:index:audience` |
| `Attempt.lesson` | `Lesson` | title, situation, level, goal, 5 `vocabulary`, `frames` (+`frameNotes`), 8 `dialogue` lines, `roleplay`, optional `recap` (review days), `version` |
| `Attempt.summary` | `Summary` | overview, strengths, improvements, next_step, goal_status, evidence, `errors`, `review_items`, `level_signal`, `frames_used`, turn counts |
| `Practice.turns` | `Turn[]` | `{role, text, input_mode?}` |
| `Payment.invoice` | `InvoiceInfo` | see `src/domain/invoice.ts` |
| `ShadowingExercise.cues` / `.annotations` | `CueTiming[]` / `StoredAnnotations` | `src/domain/shadowing/` |

## Static (non-DB) content

- `src/data/curriculum/*.ts` (+ `zh/`, `teach/`, `literature/`, `math/`): authored 30-day courses, validated by `npm run check:curriculum`.
- `src/data/wewin-dailytalk/lessons.json`: 8 modules (`school`, `healthcare`, `sales`, `business`, `logistics`, `legal`, `spa`, `dental`) of dialogue lessons
  with speakers, vocabulary and patterns; validated by `npm run check:wewin`; TTS voices are fixed per speaker gender
  (`constants.ts`).
