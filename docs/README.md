# Documentation index

Start with [`../AGENTS.md`](../AGENTS.md), then open what you need.

| File | Read it when you need… |
| --- | --- |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Layering, request flow, auth/session, jobs & integrations, env vars, deploy |
| [VPS_HOSTING_PLAYBOOK.md](VPS_HOSTING_PLAYBOOK.md) | **Reusable** playbook: move any WeWIN Next.js app Vercel/Neon → VPS (fill Project card; shared-box ports) |
| [VPS_MIGRATE.md](VPS_MIGRATE.md) | DailyTalk-specific filled checklist (worked example of the playbook) |
| [FEATURES.md](FEATURES.md) | What the product does: every learner/admin/public feature, with routes and key files |
| [DATA_MODEL.md](DATA_MODEL.md) | Prisma models, enums, JSON column shapes, indexes |
| [API.md](API.md) | Every route handler: method, auth, purpose |
| [CHANGELOG.md](CHANGELOG.md) | Recent changes (newest first) — append here on every feature change |
| [WEB_PERFORMANCE_PLAYBOOK.md](WEB_PERFORMANCE_PLAYBOOK.md) | Rules for lean queries / low CPU / low egress |
| [superpowers/specs/2026-11-19-literature-math-teacher-curriculum-design.md](superpowers/specs/2026-11-19-literature-math-teacher-curriculum-design.md) | Design of the literature/math teacher curriculum tracks |
| [../SHADOWING_FEATURE_SPEC.md](../SHADOWING_FEATURE_SPEC.md) | Original business spec of Shadowing (portable) |
| [../SHADOWING_IMPLEMENTATION.md](../SHADOWING_IMPLEMENTATION.md) | How Shadowing is built here, how to add a video |
| [../README.md](../README.md) | Vietnamese ops guide: AI modes, seed accounts, QStash/Zalo/R2 setup, deploy |

## Keeping docs in sync

The rule is in `AGENTS.md` ("Documentation maintenance rule"). In short: any feature, route, schema,
env var or integration change updates the matching doc in the same change and adds a `CHANGELOG.md` line.
