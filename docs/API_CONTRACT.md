# API contract — v1
Owner: Ahaitsham. Review: Fija. Prefix `/api/v1`. This file distinguishes implemented routes from proposed ones. Changes need coordination per WORKFLOW.

## Response conventions (starting contract)
Success JSON: `{ "data": ... }`. List: `{ "data": { "items": [], "nextCursor": null } }`.
Failure JSON: `{ "error": { "code": "VALIDATION_ERROR", "message": "...", "details": {}, "requestId": "..." } }`.
Expected HTTP: 400 invalid request, 401 unauthenticated, 403 forbidden, 404 missing/not visible, 409 conflicting state/stock, 422 semantically invalid, 429 throttled, 500 unexpected (no private stack details). Timestamps ISO 8601 UTC; IDs opaque; money in INR integer paise. Never expose purchase cost, internal staff notes or secret keys on storefront. Payloads validate server-side with schema; API errors stable for frontend localization.

## Implemented in starter (build and local HTTP smoke check passed)
`GET /api/v1/health` (public, no auth; liveness only)
```json
{"data":{"service":"threadaxe-api","status":"ok","apiVersion":"v1"}}
```
No database or provider network call. Shared public TypeScript types in packages/shared/src/index.ts; machine-readable OpenAPI file includes only this route.

## Implemented in BE-002 (catalog read API)
`GET /api/v1/catalog/products` — public, paginated published product listing. Query: `cursor`, `limit`, `category`, `collection`, `gender`, `search`. Response: `Paginated<StorefrontProduct>`.
`GET /api/v1/catalog/products/:slug` — public, single published product by slug. Response: `StorefrontProduct`.
`GET /api/v1/catalog/categories` — public, category list. Response: `Paginated<CategoryDto>`.
`GET /api/v1/catalog/collections` — public, collection list. Response: `Paginated<CollectionDto>`.

Backend implementation uses Prisma (`packages/database/prisma/schema.prisma`) and requires a `DATABASE_URL` (Neon dev DB) to be configured before routes can serve data. Routes compile and typecheck without a DB connection.

## Proposed route families — NOT implemented or final
| Route family | Client | Example operations / DTO decisions |
|---|---|---|
| /admin/products, /admin/products/:id | Admin | CRUD, archive, draft/publish, variants, actual stock and internal costs permission filtered |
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

## Proposed route families — NOT implemented or final
| Route family | Client | Example operations / DTO decisions |
|---|---|---|
| /catalog/products, /catalog/products/:slug, /catalog/categories, /catalog/collections | Storefront, public | paginated published listing, visible variants, public stock status, gallery media, SEO |
| /admin/products, /admin/products/:id, /admin/categories, /admin/collections | Admin | CRUD, archive, draft/publish, variants, actual stock and internal costs permission filtered |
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
