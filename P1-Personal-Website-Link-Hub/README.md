# P1 Personal Website and Link Hub

SWEG5107 group project. Fictional profile and synthetic demo data only. Deadline: 18 December 2026.

The project owner supplied this four-person roster: Abraham Shimels (ETS0074/15), Dagim Abraham (ETS0344/15), Bayisa Daba (ETS0201/15), and Ahmed Yassin (ETS0108/15). Their individual component contributions remain to be documented in `docs/team-contributions.md`.

## Requirements

Node.js 22+, npm 10+, Docker Desktop with Linux engine for container mode. No paid service is needed. The source is in `src/`, tests in `tests/`, contracts in `contracts/`, and notes in `docs/`.

## Local run (PowerShell)

```powershell
cd 'P1-Personal-Website-Link-Hub'
npm ci
node scripts/prepare-local-demo.js
# This creates an ignored .env with local demo credentials; open it on this machine to sign in.
npm test
npm run mail:local # in a second PowerShell window
npm start
```

The default data path is `data/store.json`. The first start creates schema version 4 and fictional profile, CV, project, and local link content. Existing data migrates in place: edited titles, descriptions, projects, and links are preserved while optional profile fields, fictional examples, and bundled project-cover choices are added. Back up existing data before migration if you want an easy rollback. `PUBLIC_BASE_URL` in `.env` controls the seeded local links. Open the public site at `http://127.0.0.1:3000/`, the separate protected content studio at `http://127.0.0.1:3000/admin`, and the local inbox at `http://127.0.0.1:8025`. The local inbox captures SMTP on this machine and never forwards messages. Compose uses Mailpit at the same inbox URL instead.

## Container run

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
# Edit .env as above if you copied the example
docker compose up --build -d
docker compose ps
docker compose down
```

Compose binds web and Mailpit to `127.0.0.1`. The named volumes preserve site data and captured mail across `docker compose down`. Do not run `down -v` unless intentionally deleting demo data.

## Verification

```powershell
npm run check
npm test
docker compose config
Invoke-WebRequest http://localhost:3000/health
```

Sign in with the usernames `admin` and `editor` and passwords stored in the ignored local `.env`. `prepare-local-demo.js` preserves any existing `.env`; when creating one alongside an existing demo data file, it backs that file up before updating demo user hashes. Administrator can edit and delete; Editor can edit and add but cannot delete projects or links. Contact sends to the local SMTP capture when `npm run mail:local` is running, or to Mailpit under Compose. Excel export is a real `.xlsx` workbook. Country is not collected. Clicks are recorded through visible `/go/:id` routes and classified by the user-agent as desktop/mobile; this is approximate.

The light/dark theme follows the operating system until a visitor chooses a mode; the choice is stored in that browser's local storage. On the public page, the optional sunset scene moves with scroll and later sections shift into night. Slow/data-saving/coarse-pointer and reduced-motion devices get the still scene. The project images are local fictional decorative assets and load lazily. Colors, type, spacing, contrast calculations, and interaction decisions are documented in `docs/design-system.md`.

If login fails, check the ignored `.env` in this directory. For Administrator, run `Get-Content .env | Select-String '^ADMIN_PASSWORD='` from the project directory and use the actual value after `=`. `ADMIN_PASSWORD` by itself is the setting name, not the password. The sign-in form also accepts the complete line with its real value. If Docker cannot connect to the Linux engine, use the local run above or start Docker Desktop. Production deployment needs a persistent session store and HTTPS configuration; this package is for local demonstration.

## Formspree contact delivery

The site uses server-rendered HTML, so it does not need the React SDK. The existing `POST /contact` form keeps server-side Zod validation, CSRF protection, rate limiting and a honeypot. Its reusable notification adapter submits validated `name`, `email` and `message` fields to the owner's Formspree form using an HTTPS form POST. To use the supplied endpoint, set these lines in the ignored local `.env` and restart `npm start`:

```dotenv
CONTACT_DELIVERY=formspree
FORMSPREE_ENDPOINT=https://formspree.io/f/mqpbbbwb
```

The endpoint is public configuration, not a password. A successful Formspree response means the service accepted the submission; check the actual Formspree dashboard and recipient inbox to confirm notification delivery. This mode sends the submitted name, email and message to Formspree. The clean-extraction default remains `CONTACT_DELIVERY=smtp`, which sends only to the local capture inbox and requires no external service. The live smoke script skips contact submission when Formspree is selected; automated tests use a mocked HTTP response and do not send a real message.

## GitHub team workflow (pending)

Each student should choose a component, implement and explain meaningful changes on their own feature branch, open a pull request, obtain another member's review, and merge through the team's repository process. The root `.github/workflows/ci.yml` runs checks on push and pull request once teammates publish it. No remote CI result is claimed here.
