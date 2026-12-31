# BE-002 Handoff — Catalog Read API (Backend → Frontend)

**From:** Ahaitsham (Backend)  
**To:** Fija (Frontend)  
**Date:** 2026-12-31  
**Status:** READY_FOR_REVIEW

## Summary
BE-002 catalog read API + auth middleware fully implemented, typechecked, built. All routes compile and return proper JSON. Requires Fija's review of the contract, then GitHub push + Neon DB provisioning before BE-003.

## Implemented Routes (all on `http://localhost:3001/api/v1`)

### Catalog (public, no auth)
| Route | Method | Description |
|---|---|---|
| `/catalog/products` | GET | Paginated published product listing |
| `/catalog/products/:slug` | GET | Single published product by slug |
| `/catalog/categories` | GET | Category list |
| `/catalog/collections` | GET | Collection list |

### Auth (Better Auth, cookie-based sessions)
| Route | Method | Description |
|---|---|---|
| `/auth/[...route]` | GET/POST/PUT/PATCH/DELETE | Better Auth endpoints (sign-in, sign-up, session, logout) |

### Admin product management (authenticated)
| Route | Method | Required Role |
|---|---|---|
| `/admin/products` | GET | OWNER or STAFF |
| `/admin/products` | POST | OWNER or STAFF |
| `/admin/products/:id` | GET/PATCH | OWNER or STAFF |
| `/admin/products/:id/publish` | POST | OWNER or STAFF |
| `/admin/products/:id/archive` | POST | OWNER only |

## Contract Files for Review
1. **docs/API_CONTRACT.md** — BE-002 section with route specs, query params, response shapes, auth role rules
2. **docs/openapi.json** — v0.2.0 with catalog paths, StorefrontProduct/CategoryDto/CollectionDto/AdminProductDto schemas
3. **packages/shared/src/index.ts** — Catalog DTO types (StorefrontProduct, etc.)

## StorefrontProduct Shape (matches frontend expectations)
Fields: id, slug, sku, title, subtitle, category (TEES/HOODIES/KNITS/DRESSES), color (Black/Charcoal/Bone/White), wardrobeCategory, fitTag, genderTags[], gsm, fabric, stickerFinish (MATTE_DTF/CHROME_FOIL), sigilId, imageUrl, gallery[], offerTags[], rating, reviewCount, topReview, pricePaise, mrpPaise, badge?, garmentTone (pitch/charcoal/washed), measurements, description

## Verification Done
- `pnpm --filter @threadaxe/api typecheck` — passes
- `pnpm --filter @threadaxe/api build` — all 10 routes compiled (incl. /auth/[...route])
- `GET /api/v1/health` — `{"data":{"service":"threadaxe-api","status":"ok","apiVersion":"v1"}}` (HTTP 200)
- Catalog/admin endpoints — return proper `INTERNAL_ERROR` JSON with `requestId` (expected — no Neon DATABASE_URL yet)

## Blockers
- No Neon dev database provisioned (DATABASE_URL empty) — endpoints return 500 until DB is configured

## Next Steps
1. Review contract files above — confirm StorefrontProduct shape matches your frontend needs
2. Push branch to GitHub: `git push origin feature/be-002-catalog-api` (commit f3213bf is local)
3. Open PR for review
4. Provision Neon dev database + set DATABASE_URL
5. Begin BE-003 (inventory ledger, reservations, atomic availability)

## Local Dev
Start API: `cd apps/api && pnpm dev` (port 3001)
Health check: `curl http://127.0.0.1:3001/api/v1/health`
