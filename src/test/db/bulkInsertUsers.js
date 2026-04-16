// Script: bulkInsertUsers.js
// Purpose: Bulk insert 1,000 users for performance testing
// Usage: node bulkInsertUsers.js

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function bulkInsert() {
  const users = [];
  for (let i = 1; i <= 1000; i++) {
    users.push({
      email: `bulkuser${i}@example.com`,
      passwordHash: '$2b$10$Iz8kXW6BFZdjFymFa2KHceffTHjSSE0kmvgD2ECndelUUl6XeRRsy',
      firstName: 'Bulk',
      lastName: 'User',
      role: 'USER',
      isActive: true,
    });
  }
  await prisma.user.createMany({ data: users });
  console.log('Bulk insert of 1,000 users complete');
}

bulkInsert().catch(console.error).finally(() => prisma.$disconnect());
