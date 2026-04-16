# Auth Flow (Confluence‑Style)

## Purpose
Explain how registration and login work end‑to‑end in the API.

## Flow Overview
1) Client sends request to Auth endpoints.
2) Controller validates input via DTOs.
3) Service performs business logic.
4) Prisma reads/writes user data.
5) JWT token is returned to the client.

## 1) Register Flow (POST /api/auth/register)
**Goal:** create a new user account and return a JWT.

**Steps:**
1) Client sends `email` + `password`.
2) `AuthController.register()` receives the request.
3) `RegisterDto` validates input.
4) `AuthService.register()` checks if the email already exists.
5) Password is hashed with bcrypt.
6) Prisma creates the user record.
7) JWT is signed and returned.

**Success Response:**
- `{ accessToken: "<jwt>" }`

**Errors:**
- 409 if email already exists.

## 2) Login Flow (POST /api/auth/login)
**Goal:** authenticate a user and return a JWT.

**Steps:**
1) Client sends `email` + `password`.
2) `AuthController.login()` receives the request.
3) `LoginDto` validates input.
4) `AuthService.login()` finds the user by email.
5) bcrypt compares password with stored hash.
6) JWT is signed and returned.

**Success Response:**
- `{ accessToken: "<jwt>" }`

**Errors:**
- 401 if credentials are invalid.

## Where It Lives in Code
- Controller: src/auth/auth.controller.ts
- Service: src/auth/auth.service.ts
- DTOs: src/auth/dto/register.dto.ts, src/auth/dto/login.dto.ts
- JWT strategy: src/auth/jwt.strategy.ts
- Prisma user model: prisma/schema.prisma

## Real‑World Scenario (Perfume Shop)
- Register = creating a store account.
- Login = showing your account ID at checkout.
- JWT token = your membership card used for future purchases.
