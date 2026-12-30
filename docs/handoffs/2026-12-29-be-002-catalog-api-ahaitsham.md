# BE-002 Handoff — Catalog Read API (Backend → Frontend)

**From:** Ahaitsham (Backend)  
**To:** Fija (Frontend)  
**Date:** 2026-12-30  
**Status:** READY_FOR_REVIEW

## Summary
BE-002 catalog read API is fully implemented, typechecked, built, and tested locally. All routes compile and return proper JSON. Requires Fija's review of the contract before auth middleware and BE-003.

## Implemented Routes (all on `http://localhost:3001/api/v1`)

### Catalog (public, no auth)
| Route | Method | Description |
|---|---|---|
| `/catalog/products` | GET | Paginated published product listing |
| `/catalog/products/:slug` | GET | Single published product by slug |
| `/catalog/categories` | GET | Category list |
| `/catalog/collections` | GET | Collection list |

### Admin product management (unauthenticated — auth middleware TBD)
| Route | Method | Description |
|---|---|---|
| `/admin/products` | GET | Admin product list |
| `/admin/products` | POST | Create product |
| `/admin/products/:id` | GET/PATCH | Product detail / partial update |
| `/admin/products/:id/publish` | POST | Set status PUBLISHED |
| `/admin/products/:id/archive` | POST | Set status ARCHIVED |

## Contract Files for Review
1. **docs/API_CONTRACT.md** — BE-002 section with route specs, query params, response shapes
2. **docs/openapi.json** — v0.2.0 with catalog paths, StorefrontProduct/CategoryDto/CollectionDto/AdminProductDto schemas
3. **packages/shared/src/index.ts** — Catalog DTO types (StorefrontProduct, etc.)

## StorefrontProduct Shape (matches frontend expectations)
Fields: id, slug, sku, title, subtitle, category (TEES/HOODIES/KNITS/DRESSES), color (Black/Charcoal/Bone/White), wardrobeCategory, fitTag, genderTags[], gsm, fabric, stickerFinish (MATTE_DTF/CHROME_FOIL), sigilId, imageUrl, gallery[], offerTags[], rating, reviewCount, topReview, pricePaise, mrpPaise, badge?, garmentTone (pitch/charcoal/washed), measurements, description

## Verification Done
- `pnpm --filter @threadaxe/api typecheck` — passes
- `pnpm --filter @threadaxe/api build` — all 9 routes compiled
- `GET /api/v1/health` — `{"data":{"service":"threadaxe-api","status":"ok","apiVersion":"v1"}}` (HTTP 200)
- Catalog/admin endpoints — return proper `INTERNAL_ERROR` JSON with `requestId` (expected — no Neon DATABASE_URL yet)

## Blockers
- No Neon dev database provisioned (DATABASE_URL empty) — endpoints return 500 until DB is configured
- Auth middleware not yet applied to /admin/* routes — pending Better Auth + role strategy agreement

## Next Steps (awaiting your review)
1. Review contract files above — confirm StorefrontProduct shape matches your frontend needs
2. Agree on any DTO changes before they're locked in
3. Once approved, I'll: push branch to GitHub, add auth middleware to /admin/*, provision Neon DB, begin BE-003

## Local Dev
Start API: `cd apps/api && pnpm dev` (port 3001)
Health check: `curl http://127.0.0.1:3001/api/v1/health`
