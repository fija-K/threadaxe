# Handoff: BE-002 Catalog Read API — Ready for Fija Review

**From:** Ahaitsham (backend)  
**To:** Fija (frontend)  
**Date:** 2026-12-29  
**Status:** READY_FOR_REVIEW  
**Branch:** `feature/be-002-catalog-api`

## What's implemented

All catalog read endpoints are implemented and typechecked. Build passes. Routes are dynamic (server-rendered on demand) and require a `DATABASE_URL` to serve data — no DB is provisioned yet, so routes compile but will return errors at runtime until a Neon dev database is connected.

### Endpoints

| Method | Path | Response | Auth |
|--------|------|----------|------|
| GET | `/api/v1/catalog/products` | `Paginated<StorefrontProduct>` | Public |
| GET | `/api/v1/catalog/products/:slug` | `StorefrontProduct` | Public |
| GET | `/api/v1/catalog/categories` | `Paginated<CategoryDto>` | Public |
| GET | `/api/v1/catalog/collections` | `Paginated<CollectionDto>` | Public |
| GET | `/api/v1/admin/products` | `Paginated<AdminProductListItem>` | Admin (pending auth) |
| POST | `/api/v1/admin/products` | `Product` (201) | Admin (pending auth) |
| GET | `/api/v1/admin/products/:id` | `Product` | Admin (pending auth) |
| PATCH | `/api/v1/admin/products/:id` | `Product` | Admin (pending auth) |
| POST | `/api/v1/admin/products/:id/publish` | `Product` | Admin (pending auth) |
| POST | `/api/v1/admin/products/:id/archive` | `Product` | Admin (pending auth) |

### Response conventions

- Success: `{ "data": ... }`
- Error: `{ "error": { "code", "message", "details?", "requestId" } }`
- HTTP: 200, 201, 400, 401, 403, 404, 409, 422, 429, 500
- Money: integer paise, INR
- Timestamps: ISO 8601 UTC

## What you can consume now (storefront)

Your storefront's `api-client.ts` already calls these exact paths:

- `fetchProducts()` → `GET /catalog/products` → returns `data.items` ✅
- `fetchProductBySlug(slug)` → `GET /catalog/products/:slug` ✅
- `fetchProductReels()` → `GET /cms/reels` ⬅️ not yet implemented (BE-004 CMS)

The `StorefrontProduct` type in `packages/shared/src/index.ts` matches your `catalog.ts` shape (id, slug, sku, title, subtitle, category, color, fitTag, genderTags[], gsm, fabric, stickerFinish, pricePaise, mrpPaise, rating, reviewCount, measurements, gallery, media[], variants[], categoryDto, collection).

## What's still needed from you

1. **Review the contract** — Check `docs/API_CONTRACT.md` (BE-002 section added) and `docs/openapi.json` (catalog paths added). Confirm the DTO shapes match what your storefront expects.
2. **Auth strategy** — Admin routes (`/admin/*`) currently have no auth middleware. We need to agree on Better Auth session verification before admin writes work. Storefront read routes are public by design.
3. **`/cms/reels`** — Not yet implemented (that's BE-004 CMS). Let me know if you need it earlier.

## Files changed (backend only)

- `packages/database/prisma/schema.prisma` — full domain model (Product, Category, Collection, Variant, Media, Measurement)
- `packages/shared/src/index.ts` — catalog DTO types (StorefrontProduct, CategoryDto, CollectionDto, VariantDto, MediaDto, MeasurementDto, ShoppableReel, AdminProductDto, etc.)
- `apps/api/lib/db.ts` — lazy PrismaClient singleton
- `apps/api/app/api/v1/catalog/products/route.ts` — GET list
- `apps/api/app/api/v1/catalog/products/[slug]/route.ts` — GET by slug
- `apps/api/app/api/v1/catalog/categories/route.ts` — GET list
- `apps/api/app/api/v1/catalog/collections/route.ts` — GET list
- `apps/api/app/api/v1/admin/products/route.ts` — GET list, POST create
- `apps/api/app/api/v1/admin/products/[id]/route.ts` — GET, PATCH
- `apps/api/app/api/v1/admin/products/[id]/publish/route.ts` — POST
- `apps/api/app/api/v1/admin/products/[id]/archive/route.ts` — POST
- `apps/api/package.json` — added `@prisma/client` dependency
- `docs/API_CONTRACT.md` — BE-002 contract section
- `docs/openapi.json` — catalog paths and schemas

## Verification

- `pnpm typecheck` — 6/6 packages pass
- `pnpm --filter @threadaxe/api build` — build succeeds, all 9 routes compiled
- `GET /api/v1/health` — verified at `127.0.0.1:3001/api/v1/health`

## Blocked on

- `DATABASE_URL` / Neon dev database — routes compile but can't serve data without a DB
- Auth middleware for `/admin/*` routes — needs Better Auth + role check (OWNER/STAFF)

Please review the contract and let me know if any DTO fields need adjusting before I proceed with BE-003 (inventory) or auth middleware.
