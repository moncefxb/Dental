# NOVA Dental — Setup & Deployment

Cloudflare Worker (`src/index.js`) + static assets + D1. No framework migration was made.

## 1. Back up, then migrate
```bash
wrangler d1 export dental --remote --output backup-before-ultimate.sql   # ALWAYS first
wrangler d1 migrations apply dental --remote
```
Migrations added in this release (all additive; no existing row is changed or deleted):

| File | Purpose |
|---|---|
| `0001_baseline_reconstructed.sql` | **Reconstructed** `appointments`, `appointment_rate_limits`, `admin_login_attempts` (they were missing from the ZIP; inferred from code). All `IF NOT EXISTS`. **Compare with your live schema first** (`wrangler d1 execute dental --remote --command ".schema"`). If the live `appointments` table differs (e.g. extra NOT NULL columns), adjust before applying. |
| `0004_platform_core.sql` | services, dentists, dentist_services, working_hours, time_off, settings, audit_logs, admin_users, admin_sessions; new appointment columns; **replaces the clinic-wide overlap triggers with per-dentist ones**. |
| `0005_booking_tokens.sql` | hashed self-service manage tokens. |
| `0007_progressive_booking_cooldown.sql` | progressive per-IP request limit: 60 seconds before the second accepted request, then 120 seconds before later accepted requests. |

`0002` and `0003` were already in the project. If your D1 was created by hand and `d1_migrations` does not list them, wrangler will try to apply them; `0002` uses `ALTER TABLE ADD COLUMN` which is not idempotent — mark them applied or skip as appropriate.

## 2. Secrets
```bash
wrangler secret put RATE_LIMIT_SECRET       # >= 32 random chars
wrangler secret put ADMIN_USERNAME          # bootstrap only
wrangler secret put ADMIN_PASSWORD          # bootstrap only (12+ chars)
```
`ADMIN_SESSION_SECRET` is **no longer used** (sessions are now server-side in D1). See `.dev.vars.example`.

First login at `/admin` with the bootstrap credentials creates the manager account with a PBKDF2-SHA256 hash. This demo is configured for one manager account; do not create staff accounts.

## 3. Website booking requests
The public website uses a request-only form. Visitors do not create accounts and do not select a date or time. The form stores the visitor's name, phone, requested service, and optional note. The manager follows up manually through WhatsApp and records the outcome in `/admin`. Repeated submissions from the same IP are rate-limited progressively: the second accepted request requires 60 seconds after the first, and later accepted requests require 120 seconds after the previous one. The visitor-facing message does not disclose the wait duration.

No dentist roster, working-hours setup, or live-slot configuration is required for this workflow.

## 4. Deploy
```bash
npm test                 # unit/integration tests (Node 22+)
wrangler deploy          # only after you have tested on a preview
```
Verify: `/api/health`, `/admin` login, submit a test website request, open its WhatsApp conversation from the admin panel, update its status, `/robots.txt`, `/sitemap.xml`.

