# Fragrances Flow (Confluence‑Style)

## Purpose
Explain public catalog browsing and admin CRUD for fragrances.

## Flow Overview
1) Client sends request to fragrance endpoints.
2) DTOs validate query/body.
3) Service applies filters and uses Prisma.
4) Response returns catalog data.

## 1) Public List (GET /api/fragrances)
**Goal:** browse fragrances with filters.

**Steps:**
1) Client sends query params.
2) `FragranceQueryDto` validates input.
3) `FragrancesService.listPublic()` builds filters.
4) Prisma returns matched items.

## 2) Public Detail (GET /api/fragrances/:slug)
**Goal:** view a single fragrance.

**Steps:**
1) Client requests a slug.
2) Service finds active item by slug.

## 3) Admin CRUD (GET/POST/PUT/DELETE /api/admin/fragrances)
**Goal:** manage catalog items.

**Steps:**
1) Admin sends request with token.
2) Guards validate admin role.
3) Service creates/updates/deletes fragrance.

## Where It Lives in Code
- Controllers: src/fragrances/fragrances.controller.ts, src/fragrances/admin-fragrances.controller.ts
- Service: src/fragrances/fragrances.service.ts
- DTOs: src/fragrances/dto/*.ts

## Real‑World Scenario (Car Dealership)
- Public list = showroom
- Admin CRUD = manager inventory system
