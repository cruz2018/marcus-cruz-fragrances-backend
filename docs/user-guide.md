# Marcus Cruz Fragrances — User Guide

## Purpose
This app is the backend for a premium perfume shop. It powers:
- Public catalog browsing
- User accounts and authentication
- Admin management of fragrances, notes, collections
- Order creation and order history

## Who Uses It
- **Shoppers (Public):** browse fragrances, view details
- **Users:** create accounts, place orders, view order history
- **Admins:** manage catalog and view all orders

## How It Works (Simple View)
1) Users register or log in and receive a JWT token.
2) Public endpoints show the fragrance catalog.
3) Admin endpoints let staff manage catalog data.
4) Orders can be created by authenticated users.

## Authentication
- Authentication uses JWT.
- After login, pass the token in `Authorization: Bearer <token>`.
- Public endpoints do not require a token.
- Admin endpoints require a user with `ADMIN` role.

## Core Features

### 1) Health Check
Use this to verify the API is running.
- GET /api/health

### 2) Auth (Register / Login)
- POST /api/auth/register
- POST /api/auth/login

Why it matters: returns an access token used to call protected endpoints.

### 3) Users
- GET /api/users/me — view current user profile
- GET /api/users/admin — list all users (admin only)

### 4) Fragrances (Public)
- GET /api/fragrances — list public fragrances
- GET /api/fragrances/:slug — fragrance detail

Filters supported on the list endpoint:
- search, collectionId, noteId, concentration, sizeMl, featured,
  minPriceCents, maxPriceCents, page, limit

### 5) Fragrances (Admin)
- GET /api/admin/fragrances
- POST /api/admin/fragrances
- PUT /api/admin/fragrances/:id
- DELETE /api/admin/fragrances/:id

### 6) Notes (Public + Admin)
- GET /api/notes — list notes (public)
- GET /api/notes/admin — list notes (admin)
- POST /api/notes/admin — create note (admin)
- PUT /api/notes/admin/:id — update note (admin)
- DELETE /api/notes/admin/:id — delete note (admin)

### 7) Collections (Public + Admin)
- GET /api/collections — list collections (public)
- GET /api/collections/admin — list collections (admin)
- POST /api/collections/admin — create collection (admin)
- PUT /api/collections/admin/:id — update collection (admin)
- DELETE /api/collections/admin/:id — delete collection (admin)

### 8) Orders
- POST /api/orders — create order (authenticated)
- GET /api/orders/me — list current user orders
- GET /api/admin/orders — list all orders (admin)

## Typical User Journey (Perfume Shop)
1) Visitor opens the catalog to browse scents.
2) Visitor registers and logs in to get a token.
3) Customer creates an order with selected fragrances.
4) Customer checks order history.
5) Admin updates collections and notes to curate the catalog.

## Error Handling (What to Expect)
- 400: validation error (bad input)
- 401: not authenticated
- 403: authenticated but not allowed (non‑admin)
- 404: resource not found

## Where to Learn More
- API docs: /api/docs (Swagger)
- Module docs: docs/auth.md, docs/fragrances.md, docs/orders.md, etc.
- Testing: docs/testing-strategy.md
