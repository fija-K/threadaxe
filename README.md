# ThreadAxe — Commerce Platform

A custom commerce platform operated entirely from a central admin console. The storefront and admin panel use the same API and data; no day-to-day product, price, stock, shipment or CMS edit should require deployment.

## Team
- **Fija** — storefront and admin frontend, UI components, frontend integrations and accessible/responsive design.
- **Ahaitsham** — API, database, authentication, authorization, inventory/order logic, payments, fulfillment, media and backend integrations.

This is the initial development scaffold, not an implemented commerce application. Fija has her own UI design; previous storefront concepts are deliberately excluded.

## Start here (every session)
1. Read [AGENTS.md](AGENTS.md) and [docs/PROJECT.md](docs/PROJECT.md).
2. Read your progress log and the other owner's latest handoff: [frontend](docs/progress/frontend.md) • [backend](docs/progress/backend.md).
3. Check [ROADMAP](docs/ROADMAP.md), [API contract](docs/API_CONTRACT.md), and open handoffs before changing any file.
4. Follow [WORKFLOW](docs/WORKFLOW.md). Work in a task branch and update your log before ending a session.
5. Fija: read [brand kit](threadAxe-brand-kit/README.md) and [frontend instructions](apps/storefront/AGENTS.md). Use your own design, the kit's logos, colours, tokens and fonts.

## Repository layout

```
apps/storefront/          Fija (Next.js, port 3000)
apps/admin/               Fija (Next.js, port 3002)
apps/api/                 Ahaitsham (Next.js, port 3001)
packages/shared/          API contracts, shared DTOs; coordinated
packages/database/        Ahaitsham (Prisma/PostgreSQL)
packages/integrations/    Ahaitsham (provider adapters)
packages/ui/              Fija (shared UI)
threadAxe-brand-kit/      Canonical brand asset system (both approve edits)
docs/                     Project context, decisions, logs, handoffs
scripts/                  Shared automation; coordinated
```

## Local setup
Requirements: Git, Node 22+, pnpm (root package.json pins 11.25.0). Use a current supported Node patch.

Windows existing project: `D:\threadaxe`. The brand folder must be `D:\threadaxe\threadAxe-brand-kit`. Extract the starter in a temporary folder; copy all starter root files/folders into your project (including hidden ones), **retain your existing brand kit folder** if already present. Do not overwrite your own uncommitted work. The included kit is a snapshot from the saved original archive.

```powershell
cd D:\threadaxe
corepack enable
corepack prepare pnpm@11.25.0 --activate
pnpm install --frozen-lockfile
pnpm brand:sync
Copy-Item apps/storefront/.env.example apps/storefront/.env.local
Copy-Item apps/admin/.env.example apps/admin/.env.local
Copy-Item apps/api/.env.example apps/api/.env.local
pnpm dev
```

If Corepack is unavailable, install/enable pnpm using your approved Node setup. The included pnpm-lock.yaml was resolved from the manifests; commit it with the initial repository and use frozen installs. Do not regenerate it independently.
- Storefront: http://localhost:3000
- Admin: http://localhost:3002
- API health: http://localhost:3001/api/v1/health
- Run one: `pnpm dev:storefront`, `pnpm dev:admin`, `pnpm dev:api`.
- Run `pnpm check` before PR. API health checks app liveness, not database/integration readiness.

No database or provider access needed for UI shells or liveness endpoint. Fill local test keys only when the corresponding backend module is implemented. Never use production credentials locally.

## Initial Git setup (one owner only)
Create a **private** empty GitHub repo, then from the project root:
```bash
git init -b main
git add .
git commit -m "chore: initialize ThreadAxe monorepo"
git remote add origin <YOUR_PRIVATE_GITHUB_REPO_URL>
git push -u origin main
git switch -c develop
git push -u origin develop
```
Invite Fija as collaborator; enable PR-only merge and CI checks on main/develop if supported by the GitHub plan. Fija clones this repository rather than creating an independent project. If the repo is already initialized, use the existing Git history; do not re-init or force push. See [WORKFLOW](docs/WORKFLOW.md).

## Status
The scaffold has been installed, typechecked, built and smoke-tested. Only starter routes and planned commerce contracts exist. No auth, real catalogue, database models, orders, media upload, payments/shipping or production deployment has been implemented. See per-owner logs for verified progress. See backend progress for actual installation/build verification.
