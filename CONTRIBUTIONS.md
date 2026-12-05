# Contributions

One section per team member, attributed from the project's git history and GitHub
contributor list. Each entry lists the member's role, GitHub handle, and dated notes
tied to the commits that prove the work.

> Dates are commit dates (`git log`). Repository: `Katee-Fidel/LibraryManagementSystem-Capstone`.

---

## Fidel Katee — Team Lead / Integrator & Full-stack
Fidel Katee · [@Katee-Fidel](https://github.com/Katee-Fidel)

Owns: repo & project board, architecture, API contract, integration, UI redesign,
testing, release, and deployment.

- 2026-12-04 — Initialized the repository: project docs, CI workflow, and the API contract (`docs/API_CONTRACT.md`).
- 2026-12-04 — Scaffolded the NestJS API (Prisma schema + modules) and the React + Vite client shell with shared infrastructure.
- 2026-12-04 — Authored unit + e2e tests for the risky logic (auth, fines, borrow transitions, bookings, recommendations).
- 2026-12-05 — Wired up integration routing across the app and committed the initial Prisma migration.
- 2026-12-05 — Redesigned the full UI with shadcn/ui and a library-grounded theme: core pages, then reading list, borrows, spaces, recommendations, and the admin screens.
- 2026-12-05 — Set up deployment: Render Blueprint + Vercel SPA config, fixed the production build output path (`dist/main.js`), wired CORS, and seeded the production database.

## Sawau Doris — Backend Lead (Auth & RBAC)
Sawau Doris · [@sawau-dev](https://github.com/sawau-dev)

Owns: authentication module, JWT strategy, role-based access control, roles guard.

- 2026-12-05 — Implemented authentication and RBAC: JWT login/registration, the JWT strategy, and role-based guards (PATRON / ADMIN).
- 2026-12-05 — Cleaned up `app.module.ts` import wiring during integration.

## Trizah Biwott — Backend Feature Developer (Catalog & Borrowing)
Trizah Biwott · [@TrizahT](https://github.com/TrizahT)

Owns: books & genres, catalog search & pagination, reading list, borrow lifecycle, fine calculation.

- 2026-12-04 — Added the catalog and borrowing features: books, genres, search/pagination, reading list, and the borrow request lifecycle with overdue-fine calculation.

## Tambo Prince — Frontend Lead
Tambo Prince · [@Oneal-Prince](https://github.com/Oneal-Prince)

Owns: React pages — catalog/home, book detail, auth screens, reading list, borrow UI.

- 2026-12-04 — Built the HomePage with the book catalog and the BookDetail view.
- 2026-12-04 — Built the LoginPage and registration page.
- 2026-12-04 — Built the ReadingListPage and the BorrowPage for viewing borrow requests.

## Emmanuel Kipchumba Sigei — Backend Feature Developer (Spaces, Bookings & Recommendations)
Emmanuel Kipchumba Sigei · _GitHub handle: TODO (commit email not linked to a GitHub account)_

Owns: study spaces & bookings with overlap prevention, book recommendation engine (advanced feature).

- 2026-12-05 — Implemented study spaces and bookings with overlap prevention, plus the recommendation engine.
