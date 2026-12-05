# Playbook: move a WeWIN Next.js app from Vercel/Neon → VPS

Reusable checklist for **any** app in this stack (Next.js App Router + Prisma + Postgres + PM2 + Nginx).  
DailyTalk’s filled-in runbook: [`VPS_MIGRATE.md`](VPS_MIGRATE.md). Copy this file into the other repo (or keep one shared copy) and fill the **Project card** before you start.

## Project card (fill first)

| Field | Example (DailyTalk) | This project |
| --- | --- | --- |
| Public domain | `dailytalk.wewin.edu.vn` | |
| VPS IP | `27.0.15.229` | |
| App directory | `/var/www/wewin-dailytalk` | `/var/www/<app>` |
| PM2 process name | `wewin-dailytalk` | |
| Node listen port | `3000` (next free port on shared VPS) | |
| Postgres DB / role | `wewin_dailytalk` / `wewin` | |
| Neon source URL | pooled + direct (dump uses **direct**) | |
| R2 bucket + public base | `wewin-dailytalk` + `https://pub-….r2.dev` | |
| Special webhooks | SePay, Zalo, QStash, cron/tick | |

**Port rule on a shared VPS:** one app → one port (`3000`, `3001`, …). Nginx terminates TLS and proxies to that port. Postgres stays on `127.0.0.1:5432` only (never open `5432` in UFW).

---

## 0. Preconditions

- [ ] App can run on **self-hosted Postgres** (not Neon-only drivers). Prefer `@prisma/adapter-pg` (or equivalent) so the same build works on Neon TCP and VPS.
- [ ] You have: SSH to VPS, Vercel project access, Neon connection strings, registrar DNS panel, all production secrets (Vercel **Sensitive** vars often cannot be `vercel env pull`’d — copy from dashboard or discover another way).
- [ ] Downtime window agreed (dump/restore + DNS TTL).
- [ ] Passwords that were pasted in chat will be **rotated after cutover**.

---

## A. Prep (laptop)

1. Record domain, VPS IP, port, DB name in the Project card.
2. Ensure Postgres dump tooling: Docker `postgres:<major>` matching **Neon’s major version** (mismatch → restore fails). Example:

   ```bash
   docker run --rm -v "${PWD}:/dump" postgres:18 \
     pg_dump "$NEON_DIRECT_URL" --no-owner --no-acl -F c -f /dump/app.dump
   ```

3. Export / assemble production `.env` locally (do not commit): `DATABASE_URL`, `SESSION_SECRET`, `APP_URL`, `CRON_SECRET`, AI keys, R2, QStash, Resend, Zalo, payment, etc.
4. Fix code if needed: remove Neon-only adapter; `npm run typecheck` / build green.

---

## B. VPS baseline (once per server)

```bash
# SSH as root
ufw allow OpenSSH && ufw allow 80 && ufw allow 443 && ufw --force enable
# Install: Node 22, nginx, certbot, python3-certbot-nginx, postgresql (or matching major), pm2
npm i -g pm2
pm2 startup   # enable reboot revive
```

- [ ] Prefer SSH keys; disable password login after keys work.
- [ ] `apt` packages current enough; full upgrade optional.

---

## C. Postgres for this app

```bash
sudo -u postgres psql -c "CREATE ROLE <role> LOGIN PASSWORD '<strong>';"
sudo -u postgres psql -c "CREATE DATABASE <db> OWNER <role>;"
# Confirm localhost + scram; do not expose 5432 publicly
psql -U <role> -h 127.0.0.1 -d <db> -c 'SELECT 1'
```

If Neon major > VPS major: upgrade/create a matching cluster (`pg_createcluster <major> main --port 5432`) **before** restore.

---

## D. Dump Neon → restore VPS

```bash
# On laptop (Docker major = Neon major)
scp app.dump root@<VPS_IP>:/tmp/

# On VPS
pg_restore -U <role> -h 127.0.0.1 -d <db> --no-owner --no-acl /tmp/app.dump
# Spot-check row counts on critical tables
rm -f /tmp/app.dump   # and delete local dump after verify
```

- [ ] Rotate Neon password after cutover (if it was shared).

---

## E. Deploy app

```bash
# Prefer git clone on VPS, or rsync/tarball of a release that includes the Postgres driver fix
mkdir -p /var/www/<app> && cd /var/www/<app>
# place code → npm ci → copy .env
```

`.env` must-haves after paste:

| Var | Set to |
| --- | --- |
| `DATABASE_URL` | `postgresql://<role>:<pass>@127.0.0.1:5432/<db>` |
| `APP_URL` / `APP_ORIGIN` | `https://<domain>` |
| `ALLOWED_HOSTS` | `<domain>` (if the app uses it) |
| Secrets | Same as production (AI, session, cron, R2, …) |

**Env pitfalls (from DailyTalk):**

- Inline comments after values (`TTS_BASE_URL=""   # note`) can break shell/`source` and some parsers — keep comments on their own lines or strip when generating PM2 env.
- `pm2 start npm -- start` does **not** reliably inject `.env` into the Node process. Use an `ecosystem.config.cjs` that passes `env: { … }` (or `env_file` if your PM2 version supports it), then:

  ```bash
  npx prisma migrate deploy
  npm run build
  pm2 start ecosystem.config.cjs
  pm2 save
  ```

- After changing `.env`: rebuild ecosystem → `pm2 stop <name>` → free the port (`fuser -k <port>/tcp`) → `pm2 start ecosystem.config.cjs --update-env`.

Smoke before DNS:

```bash
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:<port>/
curl -sS -H 'Host: <domain>' http://127.0.0.1/   # once Nginx exists
```

### Object storage (R2 / S3)

- Confirm bucket name (S3 `HeadBucket` / `GetObject` with new keys).
- `R2_PUBLIC_BASE_URL` is often a Vercel **Secret** — discover via a logged-in API that **302**s to the public URL, or Cloudflare dashboard (`https://pub-….r2.dev`).
- Roll keys in Cloudflare → update **VPS** immediately; update Vercel only if it still serves traffic.

---

## F. Nginx + DNS + HTTPS

**Nginx** (`/etc/nginx/sites-available/<app>` → `sites-enabled/`):

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name <domain>;
    client_max_body_size 50m;

    location / {
        proxy_pass http://127.0.0.1:<port>;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
nginx -t && systemctl reload nginx
```

**DNS at registrar** (not always editable via `vercel dns`):

1. Remove Vercel **CNAME** for the host (e.g. `dailytalk` → `*.vercel-dns-*.com`).
2. Add **A** record: host = subdomain label, value = `<VPS_IP>`, TTL 3600 (or lower during cutover).
3. Optional: remove `_vercel` TXT after stable.
4. Wait until public resolvers (`8.8.8.8`, `1.1.1.1`) return the VPS IP (local cache may lag).

**Certbot:**

```bash
certbot --nginx -d <domain> --non-interactive --agree-tos -m <ops-email> --redirect
curl -sS -o /dev/null -w '%{http_code}\n' https://<domain>/
```

---

## G. Cron + DB backup (replace Vercel Cron)

Vercel Cron / external pingers stop mattering once traffic is on the VPS. Install root crontab (`CRON_TZ=Asia/Ho_Chi_Minh`):

| When (VN) | Job |
| --- | --- |
| Daily (e.g. 01:15) | `curl -fsS https://<domain>/api/cron/tick -H "Authorization: Bearer $CRON_SECRET"` |
| Daily (e.g. 02:30) | `pg_dump -U <role> -h 127.0.0.1 -d <db> --no-owner --no-acl -F c -f /var/backups/<app>/…` + delete dumps older than ~7 days |

- Store `CRON_SECRET` and DB password in root-only files (`chmod 600`), not in world-readable scripts.
- Log to `/var/log/<app>-cron.log` and `/var/log/<app>-backup.log`.
- Smoke cron once manually; confirm HTTP 200 and JSON `ok`.
- Periodically copy one dump **off the VPS**; test a restore on a scratch DB.

---

## H. Webhooks & third parties

If the **hostname did not change**, most dashboards need no URL edit — only verify after DNS:

- Payment (e.g. SePay) → `{APP_URL}/api/payment/webhook`
- Zalo OA → `{APP_URL}/api/zalo/webhook`
- QStash schedules / signing → same `APP_URL`
- Hub / SSO / invoice APIs → keys still valid against this host

If the hostname **did** change, update every callback and `APP_URL` everywhere.

---

## I. Smoke checklist

- [ ] `https://<domain>` loads; HTTP redirects to HTTPS
- [ ] Login learner + staff/admin
- [ ] One core learning flow (audio / upload if any)
- [ ] Admin lists; payment page if enabled
- [ ] `pm2 logs <name>` — no restart loop / EADDRINUSE
- [ ] Cron tick OK; backup file exists under `/var/backups/<app>/`

---

## J. Decommission (after ≥24h stable)

1. Pause / unpublish Vercel production (or remove domain from the project).
2. Suspend Neon project (after a final dump + off-box copy).
3. Remove leftover Vercel DNS TXT if unused.
4. Rotate: VPS root, DB role password, R2 keys, any secret pasted in chat.
5. Update that app’s `ARCHITECTURE` / ops docs with the new host path and port.

---

## K. Later deploys (same VPS)

```bash
cd /var/www/<app>
git pull          # or upload release
npm ci
npx prisma migrate deploy
npm run build
# refresh ecosystem.env from .env if secrets changed
pm2 restart <name> --update-env
# or: pm2 stop → fuser -k <port>/tcp → pm2 start ecosystem.config.cjs
```

---

## Shared-VPS cheat sheet

| App | Path | Port | DB |
| --- | --- | --- | --- |
| DailyTalk | `/var/www/wewin-dailytalk` | `3000` | `wewin_dailytalk` |
| *(next)* | `/var/www/…` | `3001` | `…` |
| *(next)* | `/var/www/…` | `3002` | `…` |

One Nginx `server_name` per domain; Certbot per domain; separate PM2 apps; separate backup directories.

---

## Common failures

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Certbot unauthorized | DNS still on Vercel CNAME | A record → VPS IP; wait for 8.8.8.8 |
| `EADDRINUSE :::port` | Old `next-server` after PM2 restart | `pm2 stop`; `fuser -k <port>/tcp`; start again |
| Audio/API ignores R2 | Process env missing `R2_*` | ecosystem `env` + restart; verify `/proc/<pid>/environ` |
| AI `Invalid URL` | `TTS_BASE_URL` polluted by `# comment` | Empty string; comments on own lines |
| Cron 401/503 | Wrong/missing `CRON_SECRET` in process | Align `.env` + ecosystem; secret ≥16 chars |
| `pg_restore` errors | Dump major ≠ server major | Align Postgres major (Docker + cluster) |
| Vercel env pull `[SENSITIVE]` | Expected | Copy from dashboard or discover via live redirects |

---

## Security reminders

- Never commit `.env`, dumps, or ecosystem files that embed secrets.
- UFW: only 22/80/443 (and rate-limit SSH if possible).
- Secrets in chat → rotate after migrate.
- Backups on-disk are not enough — copy off-box.
