# SQL Commands for Database Testing

This file contains essential SQL commands for testing and validating your PostgreSQL/Prisma database. Use these commands as part of your testing strategy.

---

## 1. List All Tables
```
\dt
```

## 2. Describe Table Structure
```
\d "User"
```

## 3. Select Data
```
SELECT * FROM "User" LIMIT 10;
SELECT * FROM "LoginLog" LIMIT 10;
```

## 4. Insert Data (with all required fields)
```
INSERT INTO "User" (
  id,
  email,
  "passwordHash",
  "firstName",
  "lastName",
  role,
  "isActive",
  "createdAt",
  "updatedAt"
) VALUES (
  gen_random_uuid(),
  'new@example.com',
  'your_bcrypt_hash_here',
  'First',
  'Last',
  'USER',
  true,
  now(),
  now()
);
```

## 5. Update Data
```
UPDATE "User" SET "lastName" = 'Smith', "updatedAt" = now() WHERE email = 'new@example.com';
```

## 6. Delete Data
```
DELETE FROM "User" WHERE email = 'new@example.com';
```

## 7. Check Constraints
```
SELECT * FROM information_schema.table_constraints WHERE table_name = 'User';
```

## 8. List Indexes
```
\di "User"*
```

## 9. Migration Rollback (Prisma)
```
npx prisma migrate reset
```

## 10. Backup Database
```
pg_dump neondb_test > backup.sql
```

## 11. Restore Database
```
psql neondb_test < backup.sql
```

## 12. Performance Test (Example)
```
EXPLAIN ANALYZE SELECT * FROM "User" WHERE email = 'new@example.com';
```

## 13. Security: List Roles
```
\du
```

## 14. Clear Screen in psql
```
\! clear
```

---

Replace 'your_bcrypt_hash_here' with the actual hash generated from your Node.js script.

Use these commands for manual testing, validation, and troubleshooting.
