# SQL Database Tutorial for Beginners

This guide covers essential SQL concepts and commands for working with relational databases like PostgreSQL.

---

## 1. What is SQL?
SQL (Structured Query Language) is used to manage and query relational databases.

---

## 2. Basic SQL Commands
- **SELECT**: Retrieve data
  ```sql
  SELECT * FROM "User";
  SELECT email, firstName FROM "User" WHERE isActive = true;
  ```
- **INSERT**: Add new data
  ```sql
  INSERT INTO "User" (email, passwordHash, firstName, lastName) VALUES ('user@example.com', 'hash', 'First', 'Last');
  ```
- **UPDATE**: Modify data
  ```sql
  UPDATE "User" SET lastName = 'Smith' WHERE email = 'user@example.com';
  ```
- **DELETE**: Remove data
  ```sql
  DELETE FROM "User" WHERE email = 'user@example.com';
  ```

---

## 3. Table Design & Relationships
- **Primary Key**: Unique identifier for each row
- **Foreign Key**: Links to another table
- **One-to-Many**: One user, many orders
- **Many-to-Many**: Fragrance ↔ Note via FragranceNote

---

## 4. Normalization
- **1NF**: No duplicate columns, atomic values
- **2NF**: Remove partial dependencies
- **3NF**: Remove transitive dependencies

---

## 5. Indexes & Performance
- Use indexes to speed up queries:
  ```sql
  CREATE INDEX idx_email ON "User"(email);
  EXPLAIN SELECT * FROM "User" WHERE email = 'user@example.com';
  ```

---

## 6. Constraints
- **UNIQUE**: No duplicate values
- **NOT NULL**: Value must be present
- **CHECK**: Custom rule
- **DEFAULT**: Default value

---

## 7. Joins
- **INNER JOIN**: Only matching rows
  ```sql
  SELECT u.email, o.id FROM "User" u INNER JOIN "Order" o ON u.id = o.userId;
  ```
- **LEFT JOIN**: All from left, matching from right

---

## 8. Transactions
- Ensure safe data changes:
  ```sql
  BEGIN;
  UPDATE "User" SET isActive = false WHERE email = 'user@example.com';
  COMMIT;
  ```

---

## 9. Security
- Manage user roles and permissions:
  ```sql
  \du
  ```

---

## 10. Backup & Restore
- Backup:
  ```bash
  pg_dump mydb > backup.sql
  ```
- Restore:
  ```bash
  psql mydb < backup.sql
  ```

---

## 11. Useful Resources
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [SQL Tutorial](https://www.w3schools.com/sql/)

---

Use this guide as a reference for your database learning and testing.
