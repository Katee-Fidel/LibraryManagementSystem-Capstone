# Deployment

The app deploys as two services: the NestJS API and the React (Vite) client. Any host works; the steps below use **Render** (API + managed Postgres) and **Vercel** (client) as the reference setup. Adjust names to your chosen hosts.

Two config files make this close to one-click:
- [`render.yaml`](render.yaml) — Render Blueprint that provisions the Postgres database + API service and wires `DATABASE_URL` and a generated `JWT_SECRET`. The build runs `prisma generate` + `migrate deploy`.
- [`client/vercel.json`](client/vercel.json) — Vite framework preset + the SPA rewrite so deep links don't 404.

**Quick path:** (1) Render → New → Blueprint → this repo → apply. (2) Vercel → New Project → this repo, Root Directory `client`, add `VITE_API_URL` = the Render API URL → deploy. (3) Back on Render, set the API's `CLIENT_ORIGIN` to the Vercel URL. Then run the verification checklist below.

## Prerequisites

- Production PostgreSQL database (Render/Neon/Railway/Supabase).
- A long random `JWT_SECRET` (identical everywhere tokens are issued and verified).

## 1. Database

1. Provision a PostgreSQL instance and copy its connection string.
2. It becomes the API's `DATABASE_URL`.

## 2. Backend (`api/`)

Environment variables:

| Var | Value |
|---|---|
| `DATABASE_URL` | production Postgres connection string |
| `JWT_SECRET` | long random string (same across environments) |
| `JWT_EXPIRES_IN` | e.g. `1d` |
| `CLIENT_ORIGIN` | the deployed frontend URL (exact origin, for CORS) |
| `PORT` | provided by the host, or `3000` |

Build & start commands:

```bash
# Build — MUST regenerate the Prisma client and apply migrations
npm install && npx prisma generate && npx prisma migrate deploy && npm run build

# Start
npm run start:prod
```

> **Why `prisma generate` in the build**: the Prisma Client is generated code and is not committed to git. Without it the deployed app crashes on startup. (See Troubleshooting Appendix B.)

Seed production: the Render Blueprint runs `npm run prisma:seed` at the end of the
build, so demo data is created automatically on each deploy (the seed is idempotent).
To seed a non-Blueprint host manually, run once:
```bash
npm run prisma:seed
```

## 3. Frontend (`client/`)

Environment variable:

| Var | Value |
|---|---|
| `VITE_API_URL` | the deployed backend URL (no trailing slash) |

Build command: `npm install && npm run build` — output in `client/dist`.

### SPA fallback (deep links)
Refreshing a deep link like `/books/3` must serve `index.html`, not 404. Configure a rewrite:

- **Vercel** — `vercel.json`:
  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
  ```
- **Netlify** — `public/_redirects`:
  ```
  /*  /index.html  200
  ```

## 4. CORS

`main.ts` calls `app.enableCors({ origin: CLIENT_ORIGIN })`. In production set `CLIENT_ORIGIN` to the **exact** deployed frontend origin (comma-separate if more than one). A CORS error in the browser console almost always means this is wrong or missing.

## 5. Post-deploy verification

- [ ] `GET /books` on the API URL returns data.
- [ ] Frontend loads and the catalog renders from the live API.
- [ ] Register + login work against production.
- [ ] A deep link refresh (e.g. `/reading-list`) does not 404.
- [ ] Admin login reaches `/admin/*`; patron is redirected.
- [ ] Deployed version matches the submitted repository commit.

## Issues resolved

_Record real problems and fixes here as they happen (owner: Member 5):_
- 2026-12-05 Render crashed with `Cannot find module '/opt/render/project/src/api/dist/main'` → `nest build` was compiling `prisma/seed.ts`, which rooted output at `api/` and emitted `dist/src/main.js`. Fixed in [`api/tsconfig.build.json`](api/tsconfig.build.json) by pinning `rootDir: ./src` and excluding `prisma`, so the build emits `dist/main.js`.
- 2026-12-05 CORS blocked the Vercel frontend → set `CLIENT_ORIGIN` on the API service to the exact Vercel origin (`https://library-management-system-capstone-eight.vercel.app`, no trailing slash).
- 2026-12-05 Could not seed production (free tier has no Render Shell) → appended `npm run prisma:seed` to the Blueprint `buildCommand`. The seed uses `upsert`, so it is idempotent and safe to run on every deploy.
