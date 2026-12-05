# Library Management System

A full-stack library platform: catalog browsing and search, authentication, reading lists, borrow-request tracking with fines, study-space booking with conflict prevention, admin management, and a personalized **book recommendation engine** (advanced feature).

Capstone project — team of five, built by combining each member's Weeks 1–5 work into one shared codebase.

## Features

- **Catalog & search** — browse, search by title/author, filter by genre, paginated.
- **Authentication** — register/login with JWT; role-based access (PATRON / ADMIN).
- **Reading list** — save and remove books (per user, no duplicates).
- **Borrow tracking** — request → approve/reject → return lifecycle, 14-day due dates, authoritative overdue fine calculation.
- **Space booking** — reserve study rooms; overlapping bookings are rejected.
- **Admin routes** — manage catalog, borrow requests, and bookings.
- **Recommendation engine** *(advanced)* — personalized suggestions from each user's genre affinity (reading list + borrow history).

## Tech stack

| Layer | Technology |
|---|---|
| Backend | NestJS 10, TypeScript, Prisma ORM |
| Database | PostgreSQL |
| Auth | JWT (`@nestjs/jwt`, Passport), bcrypt |
| Frontend | React 18, Vite, React Router, Axios |
| Testing | Jest, Supertest (unit + e2e) |

## Repository layout

```
library-management-system/
├── api/      NestJS backend (Prisma, auth, books, borrow, spaces, bookings, recommendations)
├── client/   React + Vite frontend
├── docs/     API contract, Postman collection
├── README.md
├── DEPLOYMENT.md
└── CONTRIBUTIONS.md
```

## Local setup

### Prerequisites
- Node.js 20+
- A PostgreSQL database (local or hosted — e.g. Neon, Railway, Supabase)

### 1. Backend (`api/`)
```bash
cd api
cp .env.example .env            # fill in DATABASE_URL and JWT_SECRET
npm install
npx prisma migrate dev          # create tables
npm run prisma:seed             # optional: demo data + admin/patron accounts
npm run start:dev               # http://localhost:3000
```

Seeded accounts: `admin@library.test` / `admin1234` and `patron@library.test` / `patron1234`.

### 2. Frontend (`client/`)
```bash
cd client
cp .env.example .env            # set VITE_API_URL=http://localhost:3000
npm install
npm run dev                     # http://localhost:5173
```

## Tests

```bash
cd api
npm test            # unit tests (auth, fines, borrow transitions, bookings, recommendations)
npm run test:e2e    # e2e tests (requires a reachable test DATABASE_URL)
```

## Live URLs

- Frontend: https://library-management-system-capstone-eight.vercel.app
- Backend:  https://library-api-wtxs.onrender.com

## Screenshots

| Catalog & search | Book detail |
|---|---|
| ![Catalog](docs/screenshots/catalog.png) | ![Book detail](docs/screenshots/book-detail.png) |

| Reading list | Study-space booking |
|---|---|
| ![Reading list](docs/screenshots/reading-list.png) | ![Study spaces](docs/screenshots/booking.png) |

| Recommendations (for you) | Admin — Librarian desk |
|---|---|
| ![Recommendations](docs/screenshots/recommendations.png) | ![Admin](docs/screenshots/admin.png) |

## Documentation

- [API contract](docs/API_CONTRACT.md)
- [Deployment guide](DEPLOYMENT.md)
- [Contribution log](CONTRIBUTIONS.md)
