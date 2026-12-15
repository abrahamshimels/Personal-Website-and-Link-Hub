# Component handoff manifest

All six components are logical modules in the one deployable web application. Each component archive contains the complete buildable project context, contracts, tests, infrastructure and a `COMPONENT-HANDOFF.md` identifying its focus. Only the full archive includes the repository-root GitHub workflow. Archives are review snapshots, not separate deployable services or evidence of student ownership.

| Component | Main implementation | Required integration |
|---|---|---|
| public-profile | `src/app.js` public route, `src/store.js`, `src/style.css`, `src/ui.js` | Store profile/projects and link hub; shared visual system and theme preference |
| link-hub | `src/app.js` link routes, `src/components.js` | Store links/clicks; public profile and report |
| admin-cms | `src/app.js` admin routes, shared `src/style.css` | Auth roles; store, Zod validation |
| authentication | `src/app.js` Passport/session | User records, secret and cookie configuration |
| notification | `src/components.js` SMTP/Formspree adapter, `src/app.js` contact route | Mailpit for local capture; optional user-provided Formspree endpoint; `CONTACT_DELIVERY` and transport environment |
| reports | `src/components.js` workbook, `src/app.js` report routes | Click records, auth, ExcelJS |

Build/run/test for every snapshot: `npm ci`, copy `.env.example` to `.env` and set unique local credentials, `npm run check`, `npm test`, `docker compose up --build -d`. See README for URLs, limitations and shutdown.
