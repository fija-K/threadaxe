# Collaboration workflow

## Git model
One private GitHub repository. main = releasable; develop = integration. Create short-lived, task-specific branches off up-to-date develop:
- Fija: `feature/fe-<task>-<slug>` e.g. `feature/fe-002-catalog-ui`
- Ahaitsham: `feature/be-<task>-<slug>` e.g. `feature/be-002-catalog-api`
- Cross-cutting: `chore/shared-<task>-<slug>` only after agreement.

Before starting, ensure your working tree has no unexpected changes; stop if someone else has modifications. Ordinary example from clean state:
```bash
git switch develop
git pull --ff-only origin develop
git switch -c feature/fe-001-storefront-shell
```
When done, run relevant checks, update own progress log, stage only specific files, commit, push your task branch and open a PR to develop. Review contract and root changes with both owners. Release via reviewed PR develop → main. No direct pushes, force push, blanket checkout/reset or changes to other owner's uncommitted work. If using one physical computer, make separate clones/worktrees with separate local .env files and avoid sharing working directories.

## No-interference policy
Use root AGENTS.md file ownership. Avoid touching root package/lock files casually. A required dependency addition needs coordination; one designated owner runs lockfile updates, then both pull. Fija may add app-specific frontend dependencies after notifying Ahaitsham and coordinating lockfile. Backend may do the same for backend. Do not bump versions, rename shared app paths or change ports without review. Configure actual GitHub branch protection and CODEOWNERS using real usernames after repo creation; none assumed.

## Contract-first development
1. Agree task and product spec (acceptance criteria).
2. Backend proposes route, auth/permission, DTO, error states, sample response and state transitions in API_CONTRACT.md/OpenAPI/shared package (coordination required).
3. Frontend reviews and freezes agreed contract. Frontend builds against mock fixtures shaped exactly like contract; mock data lives inside Fija's app.
4. Backend implements/test routes; marks READY_FOR_INTEGRATION in own log and creates unique handoff.
5. Frontend switches to real API, verifies error cases and updates its log. Both verify end-to-end on development environment before shipping.
6. Changes to released response shapes require new version/deprecation or backward-compatible extension and a tracked ADR. Never silently adjust a consumer or change backend signatures.

## Session start/checkpoint
- Read root instructions, progress logs, relevant ADRs/contracts/handoffs.
- Record active task / branch in your own progress log. If another owner is blocked, acknowledge via a new handoff file or PR comment. Don't overwrite their log or handoff.
- Before stopping: record actual paths and commits, tests, status, blockers, next exact step. A future agent with no chat history should be able to resume.
- Make small commits and include task ID in message e.g. `feat(api): FE/BE task ID ...`; no large unrelated refactors.
- Handoff format: copy docs/handoffs/TEMPLATE.md to unique date-task-owner file; use immutable requests plus follow-up files if needed. Important decisions become ADRs after approval.
- Status vocabulary: PLANNED, IN_PROGRESS, BLOCKED, READY_FOR_REVIEW, READY_FOR_INTEGRATION, VERIFIED. VERIFIED requires successful relevant checks; production/live integrations must be marked separately. Date UTC or explicit timezone.

## Review checklist
Schema changes have migration plan; contract matches code; role tests (public/customer/staff/owner); invalid input, errors, race/retry considered; frontend loading/empty/error states; mobile and keyboard QA; no secret leakage, real payments, shipments or emails during tests. Record what couldn't run. Protect main and develop in GitHub.

## Production safety
Use sandbox Razorpay, Cloudinary dev folder and separate Shiprocket testing approach; if Shiprocket lacks adequate sandbox, use mocked adapter and do manual staging with explicit permission. Never process real transactions, send customer communications or ship parcels during automated tests. Production database and provider keys always server-side; backups, migrations and rollback require explicit approval.
