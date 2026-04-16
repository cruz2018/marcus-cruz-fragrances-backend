# Collections Flow (Confluence‑Style)

## Purpose
Explain collection browsing and admin management.

## Flow Overview
1) Public users list collections.
2) Admins manage collections.

## 1) Public List (GET /api/collections)
**Goal:** show collections to shoppers.

**Steps:**
1) Controller calls `CollectionsService.listPublic()`.
2) Prisma returns active collections.

## 2) Admin CRUD (GET/POST/PUT/DELETE /api/collections/admin)
**Goal:** manage collections.

**Steps:**
1) Admin request with JWT.
2) Guards verify ADMIN role.
3) Service creates/updates/deletes collections.

## Where It Lives in Code
- Controller: src/collections/collections.controller.ts
- Service: src/collections/collections.service.ts
- DTOs: src/collections/dto/*.ts

## Real‑World Scenario (Store Sections)
- Collections = themed store sections
- Admin = merchandiser updating sections
