# Roadmap / work allocation
Static planning baseline; the live source of progress is each owner's log, not this table. Update this file only via coordinated PR. IDs are stable.

| ID | Frontend (Fija) | Backend (Ahaitsham) | Dependency / acceptance |
|---|---|---|---|
| FE-001 / BE-001 | Own UIs, route/shell layout, brand kit, query/provider setup | Confirm runtime, lockfile, auth/domain model, dev DB, CI | Both run locally; root workspace check; no prior preview imported |
| FE-002 / BE-002 | Product/variant/catalog admin forms and storefront listing/PDP | Product/category/collection CRUD, publish, public read API, search/filter, validation, media | Product changes reflected in storefront, drafts hidden, variant/media metadata persisted |
| FE-003 / BE-003 | Inventory UI, adjustments, variant availability | Ledger, reservations, atomic availability, audit, stock queries | Cannot oversell; concurrent purchase tests |
| FE-004 / BE-004 | CMS editor/preview and homepage dynamic sections | Draft/publish CMS, ordered sections/nav/policies, cache invalidation | Admin publishes and storefront refreshes without deploy |
| FE-005 / BE-005 | Account/auth/admin login and role-aware navigation | Better Auth, roles, sessions, CSRF/cors strategy, user rights | Unauthorized requests rejected; no public data leaks |
| FE-006 / BE-006 | Cart, checkout, address, order confirmation | Cart validation, pricing, reservation, immutable order snapshots, COD + Razorpay test | Price/stock server verified; webhook replay and cancellation safe |
| FE-007 / BE-007 | Order management, shipping/label/tracking UI | Shiprocket adapter, serviceability, shipment/AWB/pickup, tracking/retries | Test/mocked fulfillment end-to-end with no duplicate shipment |
| FE-008 / BE-008 | Customer profile, order history, returns/exchange UI | Customer/order access, return policy flow, QC, refund/restock, ledger | User accesses own order only; returns reconciled |
| FE-009 / BE-009 | Admin dashboards, reports, filters; promo UI | Metrics/discounts, audit, exports, financial event definitions | Correct net/gross/returns; discount validation; no cross-role leakage |
| FE-010 / BE-010 | Accessibility + SEO + QA, UAT | Security/observability, backup/recovery, deploy staging, E2E | Launch checklist signed off; live keys only with owner approval |
| FE-011 / BE-011 | Future AI fit check and affiliate UI | Future AI and referral adapters | Separate approved specification, consent, budget |

## Start
Both start FE-001 / BE-001 in separate branches. API contract v1 is only approved for liveness at the moment; other route families are proposed. Agree catalogue/auth contracts before large implementation. Fija can work on original UI system and mock layouts independently.
