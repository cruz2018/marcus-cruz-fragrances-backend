# Notes Flow (Confluence‑Style)

## Purpose
Explain note catalog management.

## Flow Overview
1) Public users can list notes.
2) Admins can manage notes.

## 1) Public List (GET /api/notes)
**Goal:** show available notes.

**Steps:**
1) Controller calls `NotesService.listPublic()`.
2) Prisma returns notes in name order.

## 2) Admin CRUD (GET/POST/PUT/DELETE /api/notes/admin)
**Goal:** manage notes.

**Steps:**
1) Admin request with JWT.
2) Guards verify ADMIN role.
3) Service performs create/update/delete.

## Where It Lives in Code
- Controller: src/notes/notes.controller.ts
- Service: src/notes/notes.service.ts
- DTOs: src/notes/dto/*.ts

## Real‑World Scenario (Kitchen Pantry)
- Notes = spices
- Admin = chef updating pantry list
