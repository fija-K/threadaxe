# ADR 0001 — Separate apps, shared repo, canonical brand kit
Date: 2026-12-25
Status: accepted direction from project discussion; implementation details pending verification.

## Context
Fija handles customer storefront and admin UI; Ahaitsham handles backend. Both use Next.js and need parallel work without interfering. The original prototype is dismissed; Fija has her own UI. Existing local kit is D:\threadaxe\threadAxe-brand-kit.

## Decision
One private monorepo: apps/storefront, apps/admin, apps/api; shared contracts and UI/integration/database packages. One central backend and DB. Use pnpm + Turborepo, TypeScript. Storefront/admin use only assets and tokens from threadAxe-brand-kit; generated copies never edited. The admin UI has an original design. Product, stock, order and admin CMS updates flow through API, not redeployment. Both review contract or shared path edits, with per-owner progress logs and unique handoffs.

## Consequences
Can develop and deploy independently, but cross-origin auth and contract compatibility need explicit design. Shared lockfile/brand kit require coordination. Do not overwrite the other owner's work.
