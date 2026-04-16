# Next Steps (Post‑Testing)

## 1) Raise Coverage Thresholds (package.json)
**Goal:** enforce higher test quality in CI.

**What to change:**
- Increase `coverageThreshold.global` from 5% to realistic targets.

**Suggested targets:**
- branches: 60–70%
- functions: 70–80%
- lines: 70–80%
- statements: 70–80%

**Why:** ensures coverage doesn’t regress as the codebase grows.

## 2) Integration Tests (Guards + Prisma)
**Goal:** verify components work together with the real DB.

**What to add:**
- Tests that hit controllers + guards + Prisma + database.
- Example flows:
  - Auth‑protected endpoint rejects missing token.
  - Admin endpoint rejects non‑admin.
  - Prisma query returns expected data with real DB.

**Why:** unit tests don’t catch integration bugs (routing + auth + DB).

## 3) Seed/Admin Utilities + Sample Data Docs
**Goal:** make it easy to bootstrap environments.

**What to add:**
- Idempotent seed script (create admin, collections, notes, sample fragrances).
- Admin user creation instructions.
- Sample data reference in docs.

**Why:** consistent setup across dev/test/prod.

## 4) Polish API Docs + User Guide
**Goal:** make the API easy for others to use.

**What to improve:**
- Swagger descriptions, examples, and response schemas.
- User guide flows with real‑world scenarios.
- Ensure every public/admin endpoint is documented.

**Why:** reduces onboarding time and support questions.

## 5) Production Config Checklist
**Goal:** avoid deployment surprises.

**Checklist:**
- `DATABASE_URL`
- `DIRECT_URL`
- `JWT_SECRET`
- `NODE_ENV=production`
- `CORS_ORIGIN`
- Run `prisma migrate deploy`
- Health check `/api/health`

**Why:** standardizes production readiness.
