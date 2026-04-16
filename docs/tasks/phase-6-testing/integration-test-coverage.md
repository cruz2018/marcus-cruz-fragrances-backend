# Phase 6 — Integration Test Coverage (Confluence‑Style)

## Purpose
Document the integration E2E coverage for role‑based access, catalog, and orders.

## Scope
- Role‑based access (USER vs ADMIN).
- Catalog management access control.
- Orders create + list flow.
- Public fragrances list/detail.

## Tests Covered
- Guard + Prisma integration (token required, role enforcement).
- Admin access to protected endpoints.
- User access restrictions (403 on admin routes).

## Test File(s)
- test/e2e/integration/catalog-orders-role.e2e-spec.ts
- test/e2e/integration/guards-prisma.e2e-spec.ts

## Scenarios (Summary)
1) Non‑admin blocked from admin endpoints (403).
2) Admin allowed on same endpoints (200).
3) User can create an order and see it in `/api/orders/me`.
4) Admin can list all orders.
5) Public fragrances list and detail are accessible without auth.

## Notes
- Uses real HTTP pipeline + Prisma (no mocks).
- Tokens are created via `/api/auth/register` + `/api/auth/login`.
- Admin token is created by promoting a user in Prisma.
