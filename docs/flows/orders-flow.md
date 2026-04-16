# Orders Flow (Confluence‑Style)

## Purpose
Explain order creation and history.

## Flow Overview
1) User creates an order with items.
2) Service validates items and computes totals.
3) Order and items saved in DB.

## 1) Create Order (POST /api/orders)
**Goal:** place a new order.

**Steps:**
1) Authenticated user sends order items.
2) Service loads fragrances and validates.
3) Total calculated and order created.

## 2) List My Orders (GET /api/orders/me)
**Goal:** return order history.

**Steps:**
1) Authenticated user requests `/me`.
2) Service returns orders for that user.

## 3) Admin List (GET /api/admin/orders)
**Goal:** admin sees all orders.

**Steps:**
1) Admin request with JWT.
2) Guards verify ADMIN role.
3) Service returns all orders.

## Where It Lives in Code
- Controllers: src/orders/orders.controller.ts, src/orders/admin-orders.controller.ts
- Service: src/orders/orders.service.ts
- DTOs: src/orders/dto/*.ts

## Real‑World Scenario (Perfume Shop Checkout)
- Order = receipt
- Items = perfumes purchased
- Admin = store manager reviewing sales
