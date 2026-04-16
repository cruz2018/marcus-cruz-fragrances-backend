# Phase 8 — Deployment (Technical Notes)

- Create Dockerfile and docker-compose for local testing.
- Configure Render/Railway/Fly env vars.
- Run prisma migrate deploy in production.
- Seed production data if needed.

## Deployment Documentation (Deep Explanation)

### 1) Environment Variables (Render/Railway/Fly)
These values control how the app connects to the database and runs in production.

Required:
- `DATABASE_URL`: Prisma connection string used by the app at runtime.
- `DIRECT_URL`: Direct connection string used by Prisma migrations.
- `NODE_ENV`: Set to `production`.

Optional/Recommended:
- `JWT_SECRET`: Secret used to sign JWT tokens. Must be long and random.
- `CORS_ORIGIN`: Allowed frontend origins (comma‑separated).
- `PORT`: Provided by the platform (don’t hardcode).

Why it matters:
- `DATABASE_URL` is used by Prisma Client for all queries.
- `DIRECT_URL` is used by Prisma during migrations. Some providers require a direct DB connection.
- Wrong values will cause the app to fail at boot or during migrations.

### 2) Production Migrations
Command:
- `npx prisma migrate deploy`

What it does:
- Applies all committed migration files (in order) to the production database.
- It is **safe and repeatable** — only new migrations are applied.

Why not `migrate dev` in production:
- `migrate dev` can reset or prompt for changes; it’s meant for local development.

### 3) Seeding Production Data
Only seed if you need initial data (e.g., admin user, starter collections).

Options:
- Use a dedicated seed script and run it once after migrations.
- Keep it idempotent so it can be safely re‑run.

Example approach:
- Check if the admin user exists before creating it.
- Check if default collections exist before inserting.

### 4) Deployment Flow (Recommended)
1) Set env vars in the platform dashboard.
2) Deploy the container or build command.
3) Run `prisma migrate deploy` during release/startup.
4) (Optional) Run seed script once.
5) Verify health: `GET /api/health`.

### 5) Common Failure Cases
- **Auth failures**: `JWT_SECRET` missing or changed.
- **DB connection errors**: wrong `DATABASE_URL` or IP not allowed.
- **Migrations fail**: schema mismatch or missing `DIRECT_URL`.
- **CORS issues**: frontend origin not in `CORS_ORIGIN`.
