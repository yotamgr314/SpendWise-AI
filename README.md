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
