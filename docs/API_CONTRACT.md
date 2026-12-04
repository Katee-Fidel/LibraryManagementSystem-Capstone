# API contract

Base URL (local): `http://localhost:3000`
All request/response bodies are JSON. Protected routes require `Authorization: Bearer <token>`.

## Conventions

- **Auth token**: JWT returned by `/auth/register` and `/auth/login` as `accessToken`. Payload: `{ sub, email, role }`.
- **Roles**: `PATRON` (default) and `ADMIN`.
- **Errors**: Nest default shape — `{ "statusCode": number, "message": string | string[], "error": string }`.
- **Validation**: global `ValidationPipe({ whitelist: true })` strips unknown fields and 400s on invalid input.
- **Pagination**: list endpoints return `{ items, total, page, pageSize, totalPages }`.

## Auth

| Method | Path | Auth | Body | Returns |
|---|---|---|---|---|
| POST | `/auth/register` | — | `{ email, password(≥8), name }` | `{ accessToken, user }` |
| POST | `/auth/login` | — | `{ email, password }` | `{ accessToken, user }` |
| GET | `/auth/me` | JWT | — | `{ id, email, role }` |

## Books & genres

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/books` | — | Query: `search`, `genreId`, `page`, `pageSize`. Paginated. |
| GET | `/books/:id` | — | Includes `genre`. |
| POST | `/books` | ADMIN | `{ title, author, isbn, genreId, totalCopies, description?, coverUrl? }` |
| GET | `/genres` | — | List all genres. |
| POST | `/genres` | ADMIN | `{ name }` |

## Reading list

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/reading-list` | JWT | Current user's saved books. |
| POST | `/reading-list` | JWT | `{ bookId }`. Idempotent (no duplicates). |
| DELETE | `/reading-list/:bookId` | JWT | Removes if present. |

## Borrow requests

| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/borrow-requests` | JWT | `{ bookId }`. 409 if no copies available. |
| GET | `/borrow-requests/mine` | JWT | Current user's requests. |
| GET | `/borrow-requests` | ADMIN | All requests. |
| PATCH | `/borrow-requests/:id/status` | ADMIN | `{ status: APPROVED \| REJECTED \| RETURNED }`. |

**Lifecycle**: `REQUESTED → APPROVED → RETURNED`, or `REQUESTED → REJECTED`. APPROVED sets a 14-day `dueAt` and decrements `availableCopies`. RETURNED computes `fineAmount` ($0.50/day late, ceil) and increments copies. Invalid transitions return 400.

## Spaces & bookings

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/spaces` | — | List spaces. |
| GET | `/spaces/:id/availability?date=YYYY-MM-DD` | — | Confirmed bookings that day. |
| POST | `/spaces` | ADMIN | `{ name, capacity }` |
| POST | `/bookings` | JWT | `{ spaceId, startTime(ISO), endTime(ISO) }`. 409 on overlap. |
| GET | `/bookings/mine` | JWT | Current user's bookings. |
| GET | `/bookings` | ADMIN | All bookings. |
| DELETE | `/bookings/:id` | JWT | Owner or admin; sets status CANCELLED. |

**Overlap rule**: a new booking conflicts with any CONFIRMED booking on the same space where `existing.startTime < new.endTime AND existing.endTime > new.startTime`. Adjacent slots (end == next start) are allowed.

## Recommendations (advanced feature)

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/recommendations` | JWT | Up to 8 books ranked by the user's genre affinity (reading list ×1, borrow history ×2), excluding books already seen. Cold start → newest available books. |

## Change policy

Any endpoint or payload change must be recorded here **before** the frontend relies on it. Member 1 owns this file; changes go through a PR tagged `api-contract`.
