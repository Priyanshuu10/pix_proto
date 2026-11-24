# Saurene Admin Backend

Production backend for the Saurene Admin Panel (React + Vite frontend).
Node.js / Express / MongoDB / Mongoose.

## Status: Phase 3 complete — Products & Categories

### Phase 1 — Project Setup
See git history / prior handoff. Folder structure, env config, DB
connection, logger, standard response envelope, global error handler,
security middleware, health endpoint, graceful shutdown, Jest+ESLint
baseline.

### Phase 2 — Authentication, Roles, Sessions

**Models**
- `Admin` — email/password (bcryptjs, 12 salt rounds), role reference,
  active flag, avatar placeholder (wired to Cloudinary in Phase 3).
  `passwordHash` is `select: false` and stripped from JSON output.
- `Role` — name, description, `permissions: [String]`, `isSystem` flag.
  System roles (Super Admin, Store Manager, Support) are seeded on
  first run and can't be edited or deleted via the API.
- `Session` — one document per logged-in device/browser. Stores a
  **bcrypt hash of an opaque refresh-token secret**, never the raw
  token. TTL-indexed on `expiresAt` for automatic cleanup.

**Auth flow**
- Access tokens are short-lived JWTs (15 min default) containing only
  `{ sub: adminId, sid: sessionId }` — no permissions baked in.
- Refresh tokens are **opaque**, not JWTs: `"<sessionId>.<secret>"`,
  delivered only via an httpOnly, signed, `SameSite` cookie scoped to
  `/api/v1/auth`. The secret is rotated on every refresh (old one is
  immediately invalidated), and if a stale/already-used refresh token
  is ever replayed, the whole session is revoked as a theft signal.
- `authenticate` middleware re-checks the admin's active status and
  the session's validity **on every request** (not just at token
  issuance) — a deliberate security-over-micro-performance tradeoff
  appropriate for an admin panel's traffic level. This means
  deactivating an admin or revoking one session takes effect
  immediately, not after a 15-minute token expiry window.
- `authorize(...permissions)` middleware does RBAC checks against the
  admin's role, loaded fresh each request. Supports "require all" (default)
  and "require any" (`{ any: true }` as the last arg) modes.

**Endpoints** (`/api/v1/auth`)
| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/login` | rate-limited | sets refresh cookie, returns access token + admin |
| POST | `/refresh` | refresh cookie | rotates refresh token, returns new access token |
| POST | `/logout` | refresh cookie | revokes session, clears cookie |
| GET | `/me` | access token | current admin profile |
| PATCH | `/me` | access token | update name |
| POST | `/change-password` | access token | revokes all other sessions on success |
| GET | `/sessions` | access token | list this admin's active sessions |
| DELETE | `/sessions/:id` | access token | revoke one session (e.g. remote logout) |
| DELETE | `/sessions/others` | access token | revoke every session except the current one |

**Endpoints** (`/api/v1/roles`, all require `roles:manage` permission)
`GET /`, `GET /:id`, `POST /`, `PATCH /:id`, `DELETE /:id`

**Seeding**: `npm run seed` — idempotent. Creates the three default
system roles, and (only if zero admins exist yet) an initial Super
Admin from `INITIAL_ADMIN_NAME` / `INITIAL_ADMIN_EMAIL` /
`INITIAL_ADMIN_PASSWORD` in `.env`. Change that password after first
login.

### Phase 3 — Products & Categories

**Models**
- `Category` — `name`, auto-generated unique `slug`, `type` (scoped to
  `'product'` for now so the same collection can back CMS categories
  later without a migration), `description`, `isActive`, `sortOrder`.
- `Product` — matches the nested body shape from `API_REQUIREMENTS.md`
  exactly: `pricing`, `inventory`, `variants` (`sizes[]`,
  `colors[{name,hex}]`), `shipping`, `seo`, plus up to 6 `images`
  (`{url, publicId, order}`, one Cloudinary asset each). `category` is
  a ref to `Category`.
  - `stockState` (`in_stock` / `low_stock` / `out_of_stock`) is
    **derived and stored**, not admin-settable — computed from
    `inventory.stock` vs `inventory.lowStockThreshold` on every save so
    it stays indexable/filterable via `?stockState=` without an
    in-memory scan. Running out of stock never silently unpublishes a
    product the admin marked `active`; that's a separate `status`
    field the admin controls directly (`draft` / `active` / `archived`).
  - `seo.slug` auto-generates from `name` if not supplied.
  - Soft delete only (`isDeleted`/`deletedAt`) — `DELETE` never hard-
    removes a product, since Orders (Phase 5) will reference products
    by id and shouldn't break on a past purchase.

**Image uploads**: `multer` (memory storage, 5MB/file, JPEG/PNG/WEBP/
AVIF only) streams straight to Cloudinary — nothing touches local
disk. Requires `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` /
`CLOUDINARY_API_SECRET` in `.env`; upload endpoints return a clear 500
if they're unset rather than failing obscurely mid-upload.

**Endpoints** (`/api/v1/products`, require `products:read` or
`products:write`)
| Method | Path | Notes |
|---|---|---|
| GET | `/` | `search`, `categoryId`, `status`, `stockState`, `sort`, `page`, `limit` |
| GET | `/:productId` | — |
| POST | `/` | create |
| PUT | `/:productId` | partial update — merges with the existing document rather than requiring every field on every save |
| PATCH | `/:productId/status` | `{ status: 'draft'\|'active'\|'archived' }` |
| PATCH | `/:productId/inventory` | `{ stock, lowStockThreshold }` |
| DELETE | `/:productId` | soft delete |
| POST | `/bulk` | `{ ids: [], action: 'mark_active'\|'mark_draft'\|'delete' }` |
| POST | `/:productId/images` | multipart, field name `images`, max 6 total per product |
| DELETE | `/:productId/images/:imageId` | removes one image (Cloudinary + doc) |
| PUT | `/:productId/images/reorder` | `{ imageIds: [] }` — must contain exactly the product's current image ids |

**Endpoints** (`/api/v1/categories`, require `categories:read` or
`categories:write`)
`GET /` (`?type=product&activeOnly=true`), `GET /:id`, `POST /`,
`PATCH /:id`, `DELETE /:id` (blocked while any non-deleted product
still references the category — same guard pattern as Role deletion
in Phase 2).

**Seeding**: `npm run seed` now also idempotently creates the six
default product categories the existing frontend already hardcodes
into its selects (Tops, Bottoms, Dresses, Kurtas, Co-ords,
Accessories), so Phase 3 has real `categoryId`s to test against
immediately without a manual setup step.

**Permissions**: `products:read`, `products:write`, `categories:read`,
`categories:write` were already reserved in Phase 2's `permissions.js`
constants file, so no `Role` schema/data migration was needed — the
default `Store Manager` role already grants all four.

### Setup

```bash
npm install
cp .env.example .env    # fill in real secrets + initial admin credentials
npm run seed             # requires a running MongoDB
npm run dev
```

### Verify

```bash
npm run lint     # 0 problems
npm test         # all passing
curl http://localhost:5000/api/v1/health
```

### Testing notes

**Phase 2** (prior session): package-registry-only network, no live
Mongo. Tests covered everything reachable without a DB, and `npm
install` / `npm run lint` / `npm test` were run clean before delivery.

**Phase 3** (this session): the sandbox's outbound network was fully
disabled this time — `npm install` couldn't reach the registry at all
(403 on every request), so I was **not able to run `npm install`,
`npm run lint`, or `npm test`** here. What I did instead:
- Verified every new/changed file parses with `node --check` (catches
  syntax errors, not logic errors).
- Manually re-read every file for the kind of thing lint/tests would
  normally catch — unused imports, shadowed variables (renamed one:
  `update()` had a local `const update` that shadowed the function
  name), Mongoose subdocument `.toObject()` behavior I wasn't 100%
  certain about (rewrote to use the parent document's `.toObject()`
  instead, which is unambiguous), route-ordering conflicts (`/bulk` vs
  `/:productId`), and validator/service/route field-name consistency
  end to end.
- Added the same style of DB-independent tests as Phase 2 (auth
  guards, validation) *plus* pure in-memory Mongoose model tests for
  `Product`'s derived logic (`stockState`, auto-slug, SKU
  uppercasing, discount-vs-original-price validation, 6-image cap) —
  these don't need a DB connection at all, just `mongoose`'s own
  schema validation, so they're worth running even here if `npm
  install` succeeds in your environment.

**Please run `npm install && npm run lint && npm test` yourself
before treating this as verified** — that didn't happen this session,
which is a real gap from how Phase 1/2 were delivered. Full CRUD +
image-upload flows against a real MongoDB + real Cloudinary
credentials still need a smoke test either way, same as Phase 2's
auth flow.

### Dependency notes (carried from Phase 1)
- **bcryptjs** instead of native `bcrypt` (avoids node-gyp build
  failures across deploy targets).
- **multer 2.x** instead of 1.x (1.x has known CVEs) — now wired up
  (Phase 3) for product image uploads: memory storage, streamed
  directly to Cloudinary, never written to local disk.

### Not yet implemented (upcoming phases)

Dashboard, Orders, Customers, Payments, Coupons, Shipping, CMS,
Analytics, Settings/Admin-management UI, Instagram integration,
Notifications, Swagger docs.

