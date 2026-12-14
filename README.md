# SpendWise AI 4.1 — Backend milestone
Preserves v4 UI and local data. Adds a stateless Netlify Function for budget verification, with explicit user action. No database or AI connection yet. Use synthetic data only until authentication and privacy controls are implemented.

## Run
Node 22: `npm test`. For local server integration use `npx netlify-cli dev` after installing/authorizing the CLI as appropriate. Static preview: open public/index.html (server button requires Netlify).

## GitHub / Netlify
1. Create a private GitHub repository, commit original v4 to main as baseline. Connect existing Netlify site to this repository, production branch main (do not create another site).
2. Create branch `feature/backend-budget`, copy this package over baseline, remove old root index.html. Commit, push, open PR. Review tests and Netlify Deploy Preview; merge only after approval.
3. Netlify configuration is in netlify.toml. Publish directory public; functions netlify/functions; build npm test. Check server button using synthetic inputs.

## Next PRs
- Authentication and user isolation; Neon PostgreSQL with server-side DATABASE_URL; migrations and parameterized queries. No anonymous financial-data persistence.
- Import metadata and transactions API; authenticated CRUD; user-scoped storage; private Netlify Blobs only for necessary uploads with deletion policy.
- Server-side subscription detection, price history/forecast, anomalies; chronological evaluation and test fixtures.
- PDF/OCR, then grounded generative AI with consent and no financial identifiers in prompts.

No deployment or account configuration is performed by this package. No secrets included. Netlify build/preview not yet verified.

## 4.2 Analytics milestone
Branch suggestion: `feature/server-analytics` from reviewed 4.1. POST `/.netlify/functions/analytics` with `{transactions: [{date,merchant,category,amount}], prices: [{date,name,unit,price}]}`. Reports page provides an explicit synthetic-only server preview. Existing local UI analytics remain intact; real personal data should not be submitted before authentication. Forecasts require consecutive months; rolling MAE uses only prior observations. Monthly coverage is not verified, so predictions are experimental. Recurring charges are candidates, not confirmed subscriptions; duplicate flags are not automatic deletions. No database, OCR or LLM added. Run `npm test` and verify Reports server preview in Netlify before merging. No deployment performed.

## 4.3 — Account and cloud workspace (development only)
Branch `feature/accounts-workspace` from 4.2. Node 24 works locally; use `npm.cmd` / `npx.cmd` in Windows PowerShell if scripts are blocked. Run `npm.cmd install; npm.cmd test` then `npx.cmd --yes netlify-cli@27.29.0 dev`.

1. Create a development Neon PostgreSQL database and run `db/001_accounts.sql` in its SQL editor. Use a database dedicated to synthetic test data.
2. Create `.env` at repository root with `DATABASE_URL=postgresql://...` using the connection string from Neon (TLS enabled). Never commit this file or share credentials. In Netlify set DATABASE_URL for Functions via environment variables. Do not publish this prototype account service publicly before security review.
3. Restart Netlify Dev. Open the account screen and register a synthetic email and a unique test password (12+ characters). A new account starts empty. Add a budget or transaction, return to account and explicitly save. Reload page, sign in again if needed, and check data. Register a different synthetic account and verify empty data. Sign out and verify local workspace is restored. Do not use actual financial records.
4. Run automated tests and review PR before merge. Tests exercise account handler with a fake store, not a live database. Database migration, live Netlify, and browser integration have not been verified. The workspace is stored as one JSONB document for now, with optimistic revision checks; normalized tables are future work. No automatic cloud save. Sessions use random opaque tokens, hashed in DB, HttpOnly SameSite cookies, 8-hour expiry. Passwords hashed using scrypt. No JWT needed for this implementation. Rate limiting, email verification, password recovery, account deletion, CSP/XSS review, backup and retention, and end-to-end tests remain required before production. Existing budget and analytics endpoints are stateless public demo APIs; do not send personal data. Third-party spreadsheet script remains in the original UI and must be reviewed before real-data use.
