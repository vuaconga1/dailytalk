# DailyTalk — migrate Vercel/Neon → VPS

Generic steps for other sites: [`VPS_HOSTING_PLAYBOOK.md`](VPS_HOSTING_PLAYBOOK.md).

Domain: `dailytalk.wewin.edu.vn`  
App path on VPS: `/var/www/wewin-dailytalk`  
PM2 name: `wewin-dailytalk`  
Postgres DB: `wewin_dailytalk` (owner `wewin`)  
Runtime DB driver: `@prisma/adapter-pg` (`src/server/db.ts`)

VPS `27.0.15.229` was empty at bootstrap — DailyTalk can use port `3000` until IELTS shares the box.

## A. Prep (local / before VPS)

- [x] Domain recorded: `dailytalk.wewin.edu.vn`
- [x] Ubuntu 24.04 on SuperData VPS `27.0.15.229` (4 vCPU / 4 GB / 60 GB)
- [x] SSH password ready (**rotate after migrate** — was shared in chat)
- [ ] Export production env from Vercel (do not commit)
- [x] Postgres client: Docker OK for dump (`postgres:16`)
- [x] Strong password for VPS Postgres user `wewin` (password manager / agent store)
- [x] Code: Prisma uses `@prisma/adapter-pg` (Neon TCP + VPS Postgres)
- [ ] Short downtime notice (dump/restore)

## B. VPS access & firewall — done

- [x] SSH `root@27.0.15.229` OK
- [x] UFW: OpenSSH + 80 + 443 enabled; 5432 not opened
- [ ] Prefer SSH key login; disable password login after key works
- [ ] Rotate root password in SuperData panel

## C. Stack — done

- [x] Node `v22.23.5`, npm `10.9.9`, nginx `1.24.0`, PostgreSQL `16.15`, PM2 `7.1.4`
- [x] nginx + postgresql enabled/active
- [ ] Optional later: full `apt upgrade`

## D. Postgres — done

- [x] Role `wewin` + DB `wewin_dailytalk`
- [x] listen localhost (default); `pg_hba` host `127.0.0.1/32` scram-sha-256
- [x] `psql -U wewin -h 127.0.0.1 -d wewin_dailytalk` OK

## E. Neon → VPS data — done

- [x] Neon is Postgres **18** → VPS cluster upgraded to **18** (`pg_createcluster 18 main --port 5432`)
- [x] Dump with Docker `postgres:18` (~43 MB custom format)
- [x] `pg_restore` into `wewin_dailytalk` (spot-check: User ~64, Attempt ~99, Usage ~3.8k, AudioClip ~3.3k)
- [x] Remove dump on VPS; delete local dump after verify
- [ ] Rotate Neon DB password (shared in chat) after cutover

## F. App deploy — mostly done

- [x] App at `/var/www/wewin-dailytalk` (tarball upload incl. `@prisma/adapter-pg`)
- [x] `.env` from local + `DATABASE_URL` → `127.0.0.1` Postgres; `OPEN_ALL_DAYS=false`; `AI_MODE=openai`
- [x] `prisma migrate deploy` (no pending); `npm run build`; PM2 `wewin-dailytalk` on `:3000`
- [x] `curl http://127.0.0.1:3000` → 307 `/login`; `pm2 startup` enabled
- [x] `APP_URL` / `APP_ORIGIN` = `https://dailytalk.wewin.edu.vn`
- [x] **R2_*** filled on VPS: bucket `wewin-dailytalk`, public base `https://pub-09225d60bab34c948b3c803488ccb2c6.r2.dev`, rolled S3 access keys; smoke `/api/audio/wewin` → **302** to that public base
- [x] PM2 via `ecosystem.config.cjs` (loads full `.env` into process); cleared broken inline-comment `TTS_*` values that made Kokoro `Invalid URL`
- [x] Keep `TTS_BASE_URL` / `TTS_MODEL` / `TTS_VOICE` empty on VPS so OpenAI `tts-1` + `alloy` matches existing `AudioClip` keys

## G. Nginx + HTTPS + DNS

- [x] Nginx site `wewin-dailytalk` → `127.0.0.1:3000`, `client_max_body_size 50m;`
- [x] DNS A `dailytalk` → `27.0.15.229` (replaced Vercel CNAME at registrar)
- [x] Certbot HTTPS: `https://dailytalk.wewin.edu.vn` (auto-renew); HTTP→HTTPS redirect; `/login` → 200

## H. External webhooks (after DNS)

- SePay → `{APP_URL}/api/payment/webhook` (same host as before cutover)
- Zalo OA → `{APP_URL}/api/zalo/webhook`
- QStash schedules/callbacks use `APP_URL` (ensure schedules still hit this host)
- [x] Daily app cron on VPS (`CRON_TZ=Asia/Ho_Chi_Minh`): `15 1 * * *` → `/usr/local/bin/wewin-dailytalk-cron-tick.sh` → `GET https://dailytalk.wewin.edu.vn/api/cron/tick` + `Bearer CRON_SECRET` (log: `/var/log/wewin-dailytalk-cron.log`). Smoke 200 OK.

## I. Smoke

Home, login learner + admin, one study day (R2 audio), payment/admin lists, hub SSO if used, `pm2 logs`, no 413 on upload.

## J. Backup

- [x] Daily `pg_dump` custom format: `30 2 * * *` → `/usr/local/bin/wewin-dailytalk-pg-backup.sh` → `/var/backups/wewin-dailytalk/wewin_dailytalk_*.dump`, delete older than 7 days (log: `/var/log/wewin-dailytalk-backup.log`). First dump ~1.1 MB verified.
- [ ] Copy a dump off-box periodically; test one restore when convenient.

## K. Decommission

Stable ≥24h → pause Vercel → suspend Neon → remove old DNS → update internal docs.

## L. Later deploys

```bash
cd /var/www/wewin-dailytalk && git pull && npm ci && npx prisma migrate deploy && npm run build && pm2 restart wewin-dailytalk
```
