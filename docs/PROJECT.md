# Product and architecture brief

## Goal
ThreadAxe is an India-first clothing brand. Build a Shopify-like operational console, with original UI, not a clone of any specific proprietary admin interface. Every business action should be managed centrally by authorized staff. Customer storefront must reflect approved published catalogue and CMS changes, not hardcoded data. Preserve future expansion beyond graphic tees/hoodies.

## Architecture
Three deployable Next.js apps in a pnpm/Turborepo monorepo. Fija owns both UI apps; Ahaitsham owns API and DB. Shared types decouple the UIs from internal persistence. API owns all writes, reads, auth and provider calls. API prefix /api/v1. Ports 3000 storefront, 3001 API, 3002 admin. One Neon PostgreSQL database per environment, Prisma ORM. Proposed Better Auth, Zod validation, TanStack Query, Zustand, Cloudinary, Razorpay, Shiprocket, Resend. Tailwind v4 and shadcn/ui if Fija chooses; brand kit is mandatory, UI choice belongs to Fija. Provider-specific implementation details to be confirmed against docs and test credentials before coding. Dedicated AI service later if needed.

## Storefront scope
Homepage (CMS-driven), collection/catalog listing, filters/search/sort, product detail with variant selection and product images/video, size guide, wishlist, cart, checkout (UPI/cards/COD as configured), account/order history/tracking, return/exchange request, support and policies. Mobile-first. Accessibility, SEO metadata, performant media. Actual stock, price and publish visibility from API.

## Admin scope
- Dashboard — orders, sales, stock alerts, returns, net revenue; clearly distinguish pending payments, refunds and gross vs net.
- Catalogue — products/drafts/publish/unpublish/archive, categories, collections, variants/SKUs, colour/size, descriptions, fabric/GSM, dimensions/weight, size guide, media (images + video, alt text, order, primary), SEO, pricing and cost.
- Inventory — variant-level physical stock, available-to-sell and reserved stock, adjustments with reason and audit journal, low-stock levels; prevent oversell. Initial single inventory location; expand only if agreed.
- Orders — search/filter, payment verification, order items with immutable price snapshots, packing, cancellation, fulfilment, labels and invoices (tax/invoice rules pending business/CA confirmation), customer notes.
- Shiprocket — serviceability and estimates, shipment create, courier/AWB, labels, pickup, tracking event ingestion, NDR/RTO and return shipping; reconciliation. Failure/retry visibility. Never create duplicate shipments.
- Payments — Razorpay test mode first; server-verified capture/refunds and webhook signatures, COD pending collection, reconciliation and accounting events. Never store raw card credentials.
- Customers — profile, verified contacts, addresses, order history, return/exchange requests; least-privilege access and audit.
- Returns/exchanges — requests, approvals, pickup, quality check, restock and refund/replacement; decisions reflect policy.
- CMS — homepage sections/reorder, hero media, nav/categories, menus, featured products/collections, announcement bar, promotional offers/popups, footer, contact, FAQs, policies and SEO; draft/publish with preview. No redeployment for routine business updates.
- Discounts, coupons, referral/affiliate later; explicit eligibility, expiry, limits.
- Roles — OWNER and STAFF initially proposed; customer accounts separate/role bounded. Role-based permissions server-side, audit for sensitive mutations; never show purchase cost or private data in public API.
- Settings — store info, contact, order rules, delivery/COD, notifications, policy config, integration health; credentials remain protected environment secrets.
- Future: AI Fit Check, virtual try-on, personalization; privacy/consent and actual costs need separate design.

## Business invariants
Money = integer paise, INR. No floating-point money math. SKU unique; product slug unique (handle redirects if changed). Variant stock quantities nonnegative; reserve stock atomically before accepting order; release on expiry/cancel and avoid double adjustments. Decide reservation TTL and deduction moment before implementation. Order snapshot includes fulfilled variant, name, price, discount/tax, billing/shipping snapshot; current product edits cannot change old orders. Payment, order, and shipment have independent state machines. Duplicate webhook events idempotent, out-of-order handled safely. Returns/restock only after physical QC; never automatically increase stock on refund alone.

Publication: only published products with valid media, price, variants and required fields reach public API; archive rather than destructive delete once referenced. CMS uses draft/publish state, validation and cache revalidation. No false product imagery: approved mockups are design references, actual product photos needed for real launch.

## Open decisions (not yet approved)
- Final catalogue taxonomy, product/size conventions, return/exchange policy, shipping fee/COD thresholds.
- Auth session strategy across domains, cookie scope and CSRF protection, role permissions.
- Order lifecycle/reservation TTL, stock decrement and restock workflow.
- Tax, invoice numbering, GST compliance, vendor/profit costing.
- Media upload limits and signed direct upload plan; domain, commercial hosting, environments.
- Dedicated AI providers and consent/retention policy before customer images are collected.

Record final decisions in docs/decisions (ADR) with approval. Plans are not implementation.
