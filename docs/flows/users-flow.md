# Users Flow (Confluence‑Style)

## Purpose
Explain how user profile access and admin listing work.

## Flow Overview
1) Client sends request to Users endpoints.
2) Guards validate JWT and role (if required).
3) Controller calls UsersService.
4) Prisma fetches user data.

## 1) Profile Flow (GET /api/users/me)
**Goal:** return the current user's profile.

**Steps:**
1) Client sends request with `Authorization: Bearer <token>`.
2) `JwtAuthGuard` validates the token.
3) `UsersController.me()` reads user id from token.
4) `UsersService.findById()` fetches user fields.

**Errors:**
- 401 if no/invalid token.

## 2) Admin List (GET /api/users/admin)
**Goal:** list all users (admin only).

**Steps:**
1) Client sends request with admin token.
2) `JwtAuthGuard` validates token.
3) `RolesGuard` checks `ADMIN` role.
4) `UsersService.listAll()` returns user list.

**Errors:**
- 401 if no/invalid token.
- 403 if not admin.

## Where It Lives in Code
- Controller: src/users/users.controller.ts
- Service: src/users/users.service.ts
- Guards: src/common/guards/jwt-auth.guard.ts, src/common/guards/roles.guard.ts

## Real‑World Scenario (Store Membership Desk)
- `/me` = staff checks your membership card and reads your profile.
- `/admin` = manager gets the full customer list.
