// Script: createUser.js
// Purpose: Securely create a new user with hashed password and insert into the database using Prisma

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function createUser({ email, password, firstName, lastName, role = 'USER', isActive = true }) {
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      firstName,
      lastName,
      role,
      isActive,
    },
  });
  console.log('User created:', user);
}

// Example usage:
createUser({
  email: 'validuser@example.com',
  password: 'MySecurePassword123',
  firstName: 'Valid',
  lastName: 'User',
  role: 'USER',
  isActive: true,
}).catch(e => {
  console.error(e);
  process.exit(1);
}).finally(() => {
  prisma.$disconnect();
});
