# Phase 6 — Integration Next Steps (Confluence‑Style)

## Purpose
Expand integration coverage across role‑based flows and critical order/catalog paths.

## Scope
- Orders integration (create + history).
- Fragrances integration (public list + detail).
- Role‑based access checks for users/collections/notes.

## Out of Scope
- Frontend UI tests.
- Performance/load testing.

## Tasks
1) Add Orders integration tests (user + admin).
2) Add Fragrances integration tests (public + admin).
3) Add role‑based E2E coverage for users/collections/notes.
4) Validate status codes and error responses for 401/403.

## Acceptance Criteria
- New integration tests pass in CI.
- Coverage remains at or above current thresholds.
- Clear fixtures/seeds for repeatable tests.

## Files to Touch
- test/e2e/orders/
- test/e2e/fragrances/
- test/e2e/integration/
- prisma/seed.ts (if new fixtures needed)

## Notes
Keep tests isolated: create data per test suite and clean up if needed.
