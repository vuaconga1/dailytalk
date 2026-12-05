# AGENTS.md — WeWIN Daily Speaking (DailyTalk)

Read this file first. It is the entry point for any AI agent or new developer.
Deeper docs live in [`docs/`](docs/README.md) — open only the ones you need.

## What this product is

A Vietnamese-language web app that teaches 15 minutes of spoken English (or Chinese) per day over a
30-day course: vocabulary & sentence frames → shadowing → a 5-minute AI conversation → summary.
It also has standalone **Shadowing** (YouTube videos) and **DailyTalk** (fixed WeWIN dialogue library)
practice rooms, a QR bank-transfer paywall, a staff/admin console, and email/Zalo study reminders.

- Product name in UI: **WeWIN Daily Speaking**. Package name: `wewin-daily-speaking`.
- UI copy is Vietnamese. Code, comments, commit messages, docs are English.
- Production domain: `dailytalk.wewin.edu.vn` (Vercel, region `sin1`).

## Stack

Next.js 15 (App Router, Turbopack dev) · React 19 · TypeScript · Tailwind CSS v4 ·
Prisma 7 + Postgres (`@prisma/adapter-pg`; Neon TCP or self-hosted) · OpenAI (optional, `AI_MODE`) ·
Upstash QStash (reminders) · Resend (email) · Zalo OA · Cloudflare R2 (audio/recordings) ·
SePay webhook (bank transfers) · no test framework (scripts in `scripts/` + `typecheck` + `lint`).

## Commands

| Task | Command |
| --- | --- |
| Dev server | `npm run dev` (http://localhost:3000) |
| Typecheck / lint | `npm run typecheck` · `npm run lint` |
| Build | `npm run build` (runs `prisma generate` first) |
| DB schema | `npm run db:push` (dev) · `npm run db:migrate` · `npm run db:deploy` |
| Seed | `npm run seed:demo` · `npm run seed:admin` (needs `ADMIN_EMAIL`/`ADMIN_PASSWORD`) |
| Validate curriculum | `npm run check:curriculum` (run after editing `src/data/curriculum/**`) |
| Validate WeWIN DailyTalk data | `npm run check:wewin` |
| Perf logic test | `npm run test:perf-logic` |
| Audio generation | `npm run audio:gen` · `audio:gen:wewin` · `audio:to-r2` (use `--conditions=react-server`) |

Scripts that import `server-only` modules must run with `tsx --conditions=react-server`.

## Repo map (short)

```
prisma/schema.prisma      data model (see docs/DATA_MODEL.md)
prisma/migrations/        applied SQL migrations — never rewrite an applied one
src/app/(app)/            learner pages (guarded; staff are redirected to /admin)
src/app/admin/            staff console pages
src/app/api/**            route handlers (see docs/API.md)
src/components/<feature>/ UI per feature
src/domain/               pure business logic, no IO, safe for client + server
src/server/               server-only code (`import "server-only"`): db, auth, ai, learning, integrations, jobs
src/data/                 big static content (curriculum, WeWIN DailyTalk lessons) — do NOT read whole files
src/lib/                  tiny shared utils (errors, time, embed SSO token)
src/generated/prisma/     generated client (gitignored; `prisma generate`)
scripts/                  seeding, audio generation, validation, one-off tools
docs/                     project documentation
```

Full explanation: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Conventions that must not be broken

1. **Server is the source of truth.** Validate every write on the server; client checks are UX only.
   Return Vietnamese human messages via `Problem` (`src/lib/errors.ts`); never leak stack traces.
2. **Use the route wrappers** in `src/server/http/api.ts`: `route` (public), `authedRoute` (logged in),
   `staffRoute(permission, handler)` (staff). They enforce same-origin on non-GET and map errors.
3. **Permissions** come from `PERMISSIONS` / `can()` in `src/domain/access.ts`. Pages use
   `requireUser` / `requirePlan` / `requireStaff` from `src/server/http/page-guards.ts`.
   There is **no `middleware.ts`** — guards live in layouts, pages and route wrappers.
4. **Roles**: `LEARNER`, `VIP`, `CONSULTANT`, `ACADEMIC`, `ADMIN`. Staff never see the learner shell.
5. **Dates** are Vietnam time (`Asia/Ho_Chi_Minh`) as `YYYY-MM-DD` strings; use helpers in `src/lib/time.ts`.
6. **Performance (Vercel Fluid Active CPU + Neon egress)**: list/shell paths must use lean `select`s
   (never load `Attempt.lesson`, `Practice.turns`, `User.plan`, `LessonContent.lesson` just for counts),
   no deep clones of big trees, no tight polling (≥10s), persist expensive results on write.
   See [`docs/WEB_PERFORMANCE_PLAYBOOK.md`](docs/WEB_PERFORMANCE_PLAYBOOK.md).
7. **Database indexes**: any new hot filter/sort ships its index in the same migration.
8. **Responsive UI**: follow `.cursor/rules/responsive-ui.mdc` (mobile-first, `min-w-0`, no ~320px overflow).
9. **AI costs**: every provider call is reserved in `Usage` first and capped per user/day
   (`MAX_PROVIDER_CALLS_PER_USER_DAY`). `AI_MODE=demo` must keep working with zero paid calls.
10. **Secrets** only in env vars (see `.env.example`). Never log passwords/tokens.
11. Curriculum / WeWIN data files are huge (60–90 KB each). Grep or read slices; never load fully into context.

## Documentation maintenance rule (mandatory)

When you add, change or remove a feature, route, table/column, env var, script, role/permission or
integration, **update the matching docs in the same change**:

| You changed… | Update… |
| --- | --- |
| User-visible feature / page / flow | `docs/FEATURES.md` (+ add a line to `docs/CHANGELOG.md`) |
| `prisma/schema.prisma` or a migration | `docs/DATA_MODEL.md` |
| Anything under `src/app/api/**` | `docs/API.md` |
| Layering, auth, jobs, env vars, integrations, deploy | `docs/ARCHITECTURE.md` |
| Repo layout / commands / conventions | this file (`AGENTS.md`) |

Every `docs/CHANGELOG.md` entry: `- YYYY-MM-DD — <area>: <what changed and why>` (newest first).
If a doc contradicts the code, the code wins — fix the doc.

## Known gotchas

- `README.md` is a partly outdated Vietnamese operations guide (it predates payments, shadowing videos,
  vocabulary browser, Chinese track, hub SSO). Prefer `docs/` for structure; README is still correct for
  AI modes, seeding, QStash/Zalo/R2 setup.
- `.cursor/` and `src/generated/prisma` are gitignored.
- Only one valid session per account (`User.sessionId`); a login from another IP logs the old one out.
- `PAYMENT_ENABLED` flips trial semantics: when `false`, onboarding activates the learner directly.
- `/admin/learners`, `/admin/activity`, `/admin/staff`, `/admin/payments` are redirects into `/admin?tab=…`.
- The Admin Panel (`*.wewin.edu.vn`) may iframe this app (CSP `frame-ancestors` in `next.config.ts`).
- Existing top-level specs: `SHADOWING_FEATURE_SPEC.md` (original business spec, written for a different
  stack/audio model) and `SHADOWING_IMPLEMENTATION.md` (what was actually built here). Where they
  differ, `SHADOWING_IMPLEMENTATION.md` and the code win.
