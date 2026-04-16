#!/bin/bash
# prisma-test-setup.sh
# Ensures test DB is used for migrations, client generation, and test runs

export DATABASE_URL="${DATABASE_URL_TEST:-$(grep DATABASE_URL_TEST .env | cut -d '=' -f2)}"

if [ -z "$DATABASE_URL" ]; then
  echo "DATABASE_URL_TEST not set. Exiting."
  exit 1
fi

# Run migrations with --skip-seed
npx prisma migrate reset --schema=prisma/schema.prisma --force --skip-seed

# Add a short delay to allow connection pooler to refresh
sleep 3

# Generate Prisma client
npx prisma generate --schema=prisma/schema.prisma

# Run tests
npx jest src/auth/__tests__/auth.integration.spec.ts
