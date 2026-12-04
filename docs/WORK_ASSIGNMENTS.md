# Work assignments — Library Management System capstone

**For:** the five team members, so each person knows exactly what to build, on which branch, and in which files — without stepping on anyone else.

This maps the backlog (`BACKLOG.csv`), roles (`TEAM_ROLES.md`) and plan (`PROJECT_PLAN.md`) onto the scaffolded codebase that already exists in `plp-capstone/`. The code is a **working baseline** — every module, page and test listed below is already stubbed and compiles. Your job is to own it, extend it, test it, and prove the work through PRs.

> **Advanced feature chosen:** Book **recommendation engine** (genre-affinity based). Owned by Member 5.
> **Database:** PostgreSQL. **Backend:** NestJS + Prisma. **Frontend:** React + Vite.

---

## How we work (read first)

### Branching strategy
- `main` is **protected**: no direct pushes. One approving review + green CI required to merge.
- Work happens on **feature branches** named `feat/<area>-<short-desc>`, `fix/...`, `test/...`, or `docs/...`.
- Open a **pull request** into `main` for every change. Tag a reviewer. The Team Lead does **not** merge their own PR without another member's approval.
- Keep PRs small and focused on one issue (one `T##` from the backlog where possible).
- Rebase/merge `main` into your branch before asking for review if `main` has moved.

### Daily rhythm
- 10-min kickoff → focused work → integration checkpoint (merge only reviewed, green PRs) → closeout (update your `CONTRIBUTIONS.md` entry + issue status).

### Hand-off rules (do not skip)
1. **Member 2 publishes the schema + auth response shape first.** Members 3 and 5 build against the agreed Prisma models and `{ accessToken, user }` shape — already captured in `docs/API_CONTRACT.md`.
2. **Members 3 & 5 confirm shared models** (`User`, `Book`, `BorrowRequest`, `Space`, `Booking`) before dependent logic.
3. **Member 1 owns `docs/API_CONTRACT.md`.** Any endpoint/payload change is recorded there (PR tagged `api-contract`) **before** the frontend relies on it.
4. **Member 4 consumes the contract** via the shared API client (`client/src/api/client.js`) — never hardcode URLs in components.
5. **Member 5 owns the test/deploy checklist**, but each feature owner fixes failures in their own code.

---

## Branch map at a glance

| Member | Role | Branches they own | Backlog issues |
|---|---|---|---|
| 1 | Team Lead / Integrator | `chore/repo-setup`, `chore/ci`, `docs/api-contract`, `integration/*`, `docs/readme` | T01–T06, T32, T33, T37, T39 |
| 2 | Backend Lead (Auth/RBAC) | `feat/db-schema`, `feat/auth`, `feat/rbac`, `test/auth` | T07, T08, T09, T10, T28 |
| 3 | Backend (Catalog/Borrow) | `feat/books-genres`, `feat/search`, `feat/reading-list-api`, `feat/borrow-lifecycle`, `feat/fines`, `test/catalog-borrow` | T11–T15, T29 |
| 4 | Frontend Lead | `feat/app-shell`, `feat/auth-ui`, `feat/catalog-ui`, `feat/reading-list-ui`, `feat/borrow-ui` | T19–T23 |
| 5 | Full-stack / QA Lead | `feat/spaces-bookings`, `feat/booking-ui`, `feat/admin-ui`, `feat/recommendations`, `feat/recommendations-ui`, `test/bookings`, `test/recommendations`, `chore/deploy` | T16–T18, T24–T27, T30, T31, T34, T35 |

---

## Member 1 — Team Lead / Integrator

**Goal:** make the repo, keep the contract and the board honest, integrate, document, and run the demo. **Only Member 1's work is pushed/merged to `main`** (via reviewed PRs from everyone).

### Day 1 — setup (branch: `chore/repo-setup`, then `chore/ci`)
- [ ] **T01** Confirm the 5-person team is approved by the instructor (the brief says 3–4). Record the answer in the decision log.
- [ ] **T02** Create the shared GitHub repo `library-management-system`, push this baseline, add all 5 as collaborators.
- [ ] **T03** Create the GitHub Project board (columns: Todo / In progress / In review / Done) and priority labels (`P0`,`P1`), plus `api-contract` label. Import `BACKLOG.csv` as issues, assign owners.
- [ ] **T33** Turn on branch protection for `main` (require 1 review + passing checks). CI already exists at `.github/workflows/ci.yml` — confirm it runs.
- [ ] **T05 / T06** Record in a decision log: schema decisions, the API contract, branch rules, and that the advanced feature is the **recommendation engine**.

### Throughout — contract & integration
- [ ] **Own `docs/API_CONTRACT.md`.** Review every PR that changes an endpoint; require the contract be updated first.
- [ ] **T32** Run integration: merge reviewed, green feature branches; resolve conflicts; keep a runnable `main`. Use short-lived `integration/*` branches if you need to combine several PRs for a checkpoint.

### Day 6 — docs & demo (branch: `docs/readme`)
- [ ] **T37** Finish `README.md` (features, stack, setup, **screenshots**, live URLs) and confirm `DEPLOYMENT.md` is accurate.
- [ ] **T39** Prepare and rehearse the 5–7 min demo: catalog → reading list → borrow → return, space booking, admin, recommendations.

**Files you touch:** root docs, `.github/`, `docs/API_CONTRACT.md`. Avoid editing feature code — raise issues to owners instead.

---

## Member 2 — Backend Lead (Auth & RBAC)

**Goal:** the schema and the security everyone depends on. Finish this early so Members 3, 4, 5 are unblocked.

### Branch `feat/db-schema` (T07, P0)
- Files: `api/prisma/schema.prisma`, `api/prisma/seed.ts`.
- [ ] Review the baseline schema; confirm model/enum names with Members 3 & 5, then run the **initial migration**: `npx prisma migrate dev --name init`. Commit the generated `prisma/migrations/`.
- Acceptance: all models migrate; seed runs.

### Branch `feat/auth` (T08, T09, P0)
- Files: `api/src/auth/auth.service.ts`, `auth.controller.ts`, `dto/*`, `jwt.strategy.ts`, `current-user.decorator.ts`, `auth.module.ts`.
- [ ] Confirm register/login return `{ accessToken, user }`; `/auth/me` identifies the user from the JWT.
- Acceptance: valid user registers/logs in and reaches a protected route; duplicate email → 409; bad credentials → 401.

### Branch `feat/rbac` (T10, P0)
- Files: `api/src/auth/roles.decorator.ts`, `roles.guard.ts`, `jwt-auth.guard.ts`.
- [ ] Confirm `@Roles(Role.ADMIN)` + `RolesGuard` blocks patrons (403) and allows admins.

### Branch `test/auth` (T28, P0)
- Files: `api/src/auth/auth.service.spec.ts` (+ extend), e2e in `api/test/auth.e2e-spec.ts`.
- [ ] Cover: duplicate email, wrong password, unknown user, password is hashed, patron blocked from an admin route.

**Depends on:** nothing. **Blocks:** everyone. Publish the final schema + auth shape ASAP.

---

## Member 3 — Backend Feature Developer (Catalog & Borrowing)

**Goal:** books, search, reading list, and the borrow lifecycle including the **authoritative fine calculation** (a graded "risky logic" area).

### Branch `feat/books-genres` (T11, P0) — depends on T07
- Files: `api/src/books/**`, `api/src/genres/**`.
- [ ] CRUD-read for books, admin create; genres list + admin create. Follow `API_CONTRACT.md`.

### Branch `feat/search` (T12, P1)
- Files: `api/src/books/books.service.ts`, `dto/query-books.dto.ts`.
- [ ] Search by title/author (case-insensitive), filter by genre, stable pagination (`{ items, total, page, pageSize, totalPages }`).

### Branch `feat/reading-list-api` (T13, P1) — depends on T07
- Files: `api/src/reading-list/**`.
- [ ] Add/list/remove; **no duplicate records** (unique `userId_bookId`, upsert).

### Branch `feat/borrow-lifecycle` (T14, P0) + `feat/fines` (T15, P0)
- Files: `api/src/borrow-requests/**` (service, controller, `fine.util.ts`).
- [ ] Enforce valid transitions (`REQUESTED → APPROVED → RETURNED`, or `→ REJECTED`); reject invalid ones (400).
- [ ] On APPROVE: set 14-day `dueAt`, decrement `availableCopies`. On RETURN: compute fine ($0.50/day late, ceil), increment copies.

### Branch `test/catalog-borrow` (T29, P0)
- Files: `api/src/borrow-requests/fine.util.spec.ts`, `borrow-requests.service.spec.ts` (+ extend).
- [ ] Fine boundaries (on-time, 1 day, many days, early return); every invalid transition; search returns expected results.

**Depends on:** T07 (Member 2). **Blocks:** Member 4's catalog/borrow UI.

---

## Member 4 — Frontend Lead

**Goal:** the customer-facing React app — shell, auth, catalog/search, book detail, reading list, borrow tracking. Responsive, with loading/error/empty states. **Use the shared API client; never hardcode URLs.**

### Branch `feat/app-shell` (T19, P0) — depends on T04
- Files: `client/src/App.jsx`, `main.jsx`, `components/Navbar.jsx`, `ProtectedRoute.jsx`, `styles.css`.
- [ ] Routing works on desktop + mobile; `<BrowserRouter>` wraps `<App/>` in `main.jsx` (avoids the `useParams` outside-Router error).

### Branch `feat/auth-ui` (T20, P0) — depends on T08/T09
- Files: `client/src/pages/LoginPage.jsx`, `RegisterPage.jsx`, `context/AuthContext.jsx`.
- [ ] Login persists token (localStorage via `AuthContext`); protected pages redirect to `/login`; admin-only pages redirect patrons.

### Branch `feat/catalog-ui` (T21, P0) — depends on T11/T12
- Files: `client/src/pages/HomePage.jsx`, `components/SearchBar.jsx` (debounced), `BookCard.jsx`, `BookGrid.jsx`, `pages/BookDetail.jsx`.
- [ ] Browse, debounced search, genre filter, pagination, open detail.

### Branch `feat/reading-list-ui` (T22, P1) — depends on T13
- Files: `client/src/pages/ReadingListPage.jsx`, `context/ReadingListContext.jsx`.
- [ ] Add/remove from detail and list; empty/loading/error states.

### Branch `feat/borrow-ui` (T23, P0) — depends on T14
- Files: `client/src/pages/BorrowPage.jsx`, borrow action in `BookDetail.jsx`.
- [ ] Request to borrow; track status, due date, fine.

**Depends on:** Members 2 & 3's endpoints. **Coordinate with Member 5** on shared styles/components so admin and booking UIs match.

---

## Member 5 — Full-stack / QA Lead

**Goal:** spaces & bookings (API + UI) with **overlap prevention** (graded risky logic), admin screens, the **recommendation engine** (advanced feature) end-to-end, critical e2e tests, and deployment.

### Branch `feat/spaces-bookings` (T16, T17, P0) — depends on T07
- Files: `api/src/spaces/**`, `api/src/bookings/**`.
- [ ] List spaces + availability; create booking rejects overlaps (`existing.start < new.end AND existing.end > new.start`), allows adjacent slots; owner/admin can cancel.

### Branch `feat/recommendations` (T18-advanced, P1) — depends on T07, reading-list & borrow data
- Files: `api/src/recommendations/**` (service, controller, `recommendations.util.ts`).
- [ ] Genre-affinity scoring (reading list ×1, borrow ×2), exclude already-seen books, deterministic tie-break, cold-start → newest books.

### Branch `feat/booking-ui` (T24, P0) — depends on T16/T17
- Files: `client/src/pages/SpaceBookingPage.jsx`.
- [ ] Pick space/date/time, see existing bookings, conflicts surfaced clearly.

### Branch `feat/admin-ui` (T25, T26, P0/P1) — depends on T10/T11/T14/T17
- Files: `client/src/pages/admin/AdminBooks.jsx`, `AdminBorrowRequests.jsx`, `AdminBookings.jsx`.
- [ ] Admin manages catalog, borrow requests (approve/reject/return), bookings (cancel). Patrons blocked.

### Branch `feat/recommendations-ui` (T27, P1) — depends on T18
- Files: `client/src/pages/RecommendationsPage.jsx`.
- [ ] "For You" page shows recommendations with empty-state guidance.

### Branch `test/bookings` (T30) + `test/recommendations` (T31), P0/P1
- Files: `api/src/bookings/bookings.service.spec.ts`, `api/src/recommendations/recommendations.util.spec.ts`, e2e `api/test/booking.e2e-spec.ts`.
- [ ] Overlap, adjacency, different-space, bad time range; recommendation weighting, ordering, limit, exclusion.

### Branch `chore/deploy` (T34, T35, P0) — depends on T32/T33
- Follow `DEPLOYMENT.md`: deploy API + Postgres, deploy client, set `CLIENT_ORIGIN`, `VITE_API_URL`, SPA fallback, `prisma generate` + `migrate deploy` in the build. Record issues/fixes in `DEPLOYMENT.md`.

**Owns:** the QA/deploy checklist (T36 with all members). **Depends on:** nearly everyone — start the API-side booking/recommendation work early in parallel with Member 3.

---

## Shared / all-member tasks

| Issue | Task | Who |
|---|---|---|
| T36 | Production smoke + regression pass on the deployed app (every core flow) | All |
| T38 | Keep your own `CONTRIBUTIONS.md` entry current (dated, with PR/issue links) | All |
| Peer eval | Private 1–5 rating + comment per teammate | All |

Every member: write tests for the logic you implement, open PRs, review others, and test at least one flow owned by a teammate during regression.

---

## Definition of done (per PR)
- [ ] Linked to a backlog issue (`T##`).
- [ ] Follows `docs/API_CONTRACT.md` (contract updated first if the API changed).
- [ ] Tests added/updated for new logic; `npm test` green.
- [ ] Loading/error/empty states handled (frontend).
- [ ] Reviewed and approved by at least one teammate before merge to `main`.
- [ ] `CONTRIBUTIONS.md` entry updated.

## Milestone gates (from PROJECT_PLAN.md)
- **Gate 1 — Architecture agreed:** team size confirmed, feature chosen, schema + contract + branch rules done.
- **Gate 2 — Integrated baseline:** API + client run locally, one auth flow, one reading-list impl, shared error format.
- **Gate 3 — Feature complete:** all core flows + recommendations work through the UI.
- **Gate 4 — Submission ready:** tests pass, both URLs live, regression done, docs complete, demo rehearsed.
