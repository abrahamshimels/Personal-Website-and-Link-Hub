# Requirement traceability

Statuses describe this local implementation as of 15 December 2026. PDF references are one-based page numbers. `Verified` means a local automated check passed; it does not mean team academic requirements are complete.

| ID | PDF | Requirement summary | Applies | Location | Verification/evidence | Status |
|---|---|---|---|---|---|---|
| M01 | p2 §3 | Choose at least two listed tools and justify | Yes | `docs/tool-plan.md` | GitHub baseline and CI verified; Trello use still to be recorded | Pending team action |
| M02 | p3 §5 | At least five genuine components with interfaces | Yes | `docs/architecture.md`, `src/` | Six logical components identified | Implemented |
| M03 | p3 §5 | UML component diagram with ball/socket | Yes | `docs/component-diagram.puml`, `.svg` | Editable source and vector export; team visual review pending | Implemented |
| M04 | p3 §5 | Standard interface contracts | Yes | `contracts/openapi.yaml` | OpenAPI parser validation and code comparison | Verified locally |
| M05 | p3 §5 | Reuse existing component and evaluate | Yes | `docs/architecture.md`, `docs/references.md` | Passport/Mailpit cited | Implemented |
| M06 | p3 §5 | Composition and integration pattern | Yes | `docs/architecture.md` | Design review pending | Implemented |
| M07 | p3 §5 | Image per deployable component; Compose | Yes | `Dockerfile`, `compose.yaml` | Docker daemon unavailable | Blocked |
| M08 | p3 §5 | Unit and integration/contract tests | Yes | `tests/` | 13 local tests passed, including mocked Formspree transport; live SMTP smoke passed | Verified |
| M09 | p3 §6 | Reusable notification, report, auth | Yes | `src/components.js`, `src/app.js` | Contact, report, role tests | Implemented |
| M10 | p3 §6; p4 P1 | Payment integration | No | `docs/architecture.md` | P1 explicitly says No | Not applicable |
| P01 | p4 §7 P1 | Manage profile, CV, projects | Yes | `src/app.js`, `src/store.js` | Editing/persistence integration test | Verified |
| P02 | p4 §7 P1 | Add, order, hide links | Yes | `src/app.js`, `src/store.js` | Public visibility, hidden route, bad scheme tests; live local redirect | Verified |
| P03 | p4 §7 P1 | Contact form email notification | Yes | `src/app.js`, `src/components.js`, `scripts/local-inbox.js` | Live local SMTP capture; Formspree transport and route tested with mock only | Verified locally; external delivery not tested |
| P04 | p4 §7 P1 | Link click report | Yes | `src/app.js` | Filter and opened ExcelJS workbook test | Verified |
| P05 | p3 §6 | Login with at least two roles | Yes | `src/app.js` | Editor, admin and unauthorized tests | Verified |
| D01 | p11–12 §8 | 8–12 page documentation | Yes | `deliverables/` | 11-page DOCX/PDF; Word and PDF visual inspection recorded | Verified locally |
| D02 | p12 §8 | Source, README, compose, tests | Yes | Project tree | Local source present; container test blocked | Implemented |
| D03 | p12 §8 | Tool outputs | Yes | `docs/tool-plan.md` | Real remote outputs pending | Pending team action |
| D04 | p12 §8 | 15-minute presentation/demo | Yes | `deliverables/demo-script.md` | Rehearsal pending | Implemented |
| A01 | p12 §10 | 4–5 students, individual code and component ownership | Yes | `docs/team-contributions.md` | Four names/IDs supplied by owner; individual code and ownership require student and Git evidence | Roster recorded; contributions pending |
| A03 | p13 §10 | Public/synthetic/anonymised data | Yes | `src/store.js` | Fictional seed inspected | Implemented |
| A04 | p4 §7, p12 §10 | P1 title allocation to this group | Yes | `docs/team-contributions.md` | Allocation confirmation is still needed | Pending team action |
| M11 | p3 §5 | Explain reuse with Chapter 5 evaluation criteria | Yes | `docs/architecture.md` | User confirmed Chapter 5 notes unavailable; criteria clearly provisional | Implemented provisionally |
| C01 | p2 §3 GitHub | Branches, PR review, meaningful commits, Actions | Selected | root `.github/workflows/ci.yml`, README | Baseline published and CI passed; member branches and PR reviews pending | Pending team action |
| C02 | p2 §3 Trello | To do/Doing/Review/Done genuine board | Selected | `docs/trello-board-plan.md` | Actual board pending account access | Pending team action |

P1's day/country/device dashboard is suggested when data-analysis tools are selected. No data-analysis tool was selected. The local report includes day and approximate device; country is intentionally unavailable.

## Optional design enhancements requested by the project owner

| ID | Source | Enhancement | Applies | Location | Verification/evidence | Status |
|---|---|---|---|---|---|---|
| O01 | Owner request | Distinct public and protected administration URLs | Yes | `/`, `/admin`, `src/app.js` | Route and authorization tests | Verified locally |
| O02 | Owner request | Ink-blue/periwinkle/amber visual system, local fictional imagery, responsive layout | Yes | `src/style.css`, `src/assets/`, `docs/design-system.md` | Asset route and public-content tests; desktop and narrow-window Chrome captures in `evidence/screenshots/` | Verified locally |
| O03 | Owner request, Sunset scroll selected | Global light/dark mode and still scene on slow or reduced-motion devices | Yes | `src/style.css`, `src/ui.js` | Sunset and theme unit tests passed; Chrome light/dark inspection captured; measured frame rate and slow-phone fallback pending | Verified functionally |
| O04 | Owner request | Richer fictional profile, CV, projects, and local links | Yes | `src/store.js` | Schema 4 migration and seed tests | Verified locally |
| O05 | Owner request | Use supplied Formspree endpoint for optional contact delivery | Yes | `src/components.js`, `.env.example`, `README.md` | Mocked POST and route tests; no live submission | Implemented; external delivery pending |
