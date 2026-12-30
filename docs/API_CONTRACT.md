# API contract — v1
Owner: Ahaitsham. Review: Fija. Prefix `/api/v1`. This file distinguishes implemented routes from proposed ones. Changes need coordination per WORKFLOW.

## Response conventions (starting contract)
Success JSON: `{ "data": ... }`. List: `{ "data": { "items": [], "nextCursor": null } }`.
Failure JSON: `{ "error": { "code": "VALIDATION_ERROR", "message": "...", "details": {}, "requestId": "..." } }`.
Expected HTTP: 400 invalid request, 401 unauthenticated, 403 forbidden, 404 missing/not visible, 409 conflicting state/stock, 422 semantically invalid, 429 throttled, 500 unexpected (no private stack details). Timestamps ISO 8601 UTC; IDs opaque; money in INR integer paise. Never expose purchase cost, internal staff notes or secret keys on storefront. Payloads validate server-side with schema; API errors stable for frontend localization.

## Implemented (build and local HTTP smoke check passed)
`GET /api/v1/health` (public, no auth; liveness only)
```json
{"data":{"service":"threadaxe-api","status":"ok","apiVersion":"v1"}}
```
No database or provider network call.

## BE-002 — Catalog read API (implemented, typechecked, built)
All routes are public, no auth. Requires DATABASE_URL (Neon) to serve data at runtime.

`GET /api/v1/catalog/products` — Paginated published product listing
- Query: `category` (GarmentCategory), `collection` (slug), `gender` (GenderFit), `search` (title/sku/description), `cursor`, `limit` (max 100)
- Response: `{ "data": { "items": [StorefrontProduct], "nextCursor": string|null } }`
- Only `status: "PUBLISHED"` products returned

`GET /api/v1/catalog/products/:slug` — Single published product by slug
- Response: `{ "data": StorefrontProduct }` or 404 `NOT_FOUND`

`GET /api/v1/catalog/categories` — Category list
- Response: `{ "data": CategoryDto[] }`

`GET /api/v1/catalog/collections` — Collection list
- Response: `{ "data": CollectionDto[] }`

## BE-002 — Admin product management (implemented, unauthenticated pending auth middleware)
Auth middleware TBD — routes currently unauthenticated until Better Auth + role checks are added.

`GET /api/v1/admin/products` — Admin product list (all statuses)
`POST /api/v1/admin/products` — Create product (CreateProductInput)
`GET /api/v1/admin/products/:id` — Admin product detail with variants/media/measurements
`PATCH /api/v1/admin/products/:id` — Partial product update
`POST /api/v1/admin/products/:id/publish` — Set status PUBLISHED
`POST /api/v1/admin/products/:id/archive` — Set status ARCHIVED

## Proposed route families — NOT implemented or final
| Route family | Client | Example operations / DTO decisions |
|---|---|---|
| /admin/categories, /admin/collections | Admin | CRUD for categories and collections |
| /admin/media | Admin | signed upload intents/metadata, media reorder/delete, validation |
| /admin/inventory | Admin | variant stock balances, ledger, adjustment, reasons, alerts |
| /cms, /admin/cms | Both | public published page layout, admin draft/reorder/preview/publish |
| /auth/* (exact Better Auth mount TBD) | Both | login/session/logout, account recovery, role-aware DTO |
| /cart, /checkout, /orders | Storefront | price quote / stock validation, order create, own order status |
| /admin/orders, /admin/orders/:id | Admin | search, confirm/pack/cancel/fulfill, payments, status |
| /admin/shipments, /orders/:id/tracking | Admin / owned public customer | shipment management, AWB, pickup, tracking |
| /webhooks/razorpay, /webhooks/shiprocket | Provider-only | verify provider auth/signature per official support; idempotent event handling |
| /returns, /admin/returns, /admin/customers, /admin/reports, /admin/discounts | Authenticated | scope/DTOs to agree and implement phase by phase |

## Proposed shared domain shapes (discussion only)
Product: opaque id, slug, title, description, categoryId, collectionIds, status, SEO, media[], variants[], sizeGuide.
Variant: opaque id, SKU, size, color, pricePaise, MRP optional, inventory status; admin-only cost and actual balances. Media: id, type=image/video, url, alt, sortOrder, primary flag. Use distinct public and admin DTOs.
Order: order id/number, customer and address snapshots, line items with immutable variant/price snapshots, totals, currency, order/payment/shipment states. No card data.
Define exact schemas/enums, filters, pagination, auth rules and examples in a coordinated PR **before implementing a route**. OpenAPI and shared TS types must match implementation. Avoid inventing final fields in frontend; use explicit fixture boundaries.

## Frontend/API integration
Local base `http://localhost:3001/api/v1`. Separate origins, use an approved cookie/CORS or same-origin BFF plan before auth. Never wildcard credentialed CORS. Server-side API calls allowed; public auth and cache strategy to be reviewed. Do not pass secrets through NEXT_PUBLIC_. Set mock mode explicitly for UI-only dev and disable for production.

## Shared types (packages/shared/src/index.ts)
Backend owns the contract; changes require both reviews. Catalog DTOs: StorefrontProduct, CategoryDto, CollectionDto, VariantDto, MediaDto, MeasurementDto, AdminProductDto, AdminProductListItem, CreateProductInput, CatalogQuery, ShoppableReel. Enums: GarmentCategory, GarmentColor, GarmentTone, StickerFinish, GenderFit, ProductStatus, GarmentSize.
