// Script: createUser.js
// Purpose: Securely create a new user with hashed password and insert into the database using Prisma
// Usage: node createUser.js --email user@example.com --password MySecurePassword123 --firstName First --lastName Last --role USER --isActive true

const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

function parseArgs() {
  const args = process.argv.slice(2);
  const result = {};
  args.forEach((arg, idx) => {
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const value = args[idx + 1];
      result[key] = value;
    }
  });
  return result;
}

async function createUser({ email, password, firstName, lastName, role = 'USER', isActive = 'true' }) {
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      firstName,
      lastName,
      role,
      isActive: isActive === 'true',
    },
  });
  console.log('User created:', user);
}

const args = parseArgs();

if (!args.email || !args.password || !args.firstName || !args.lastName) {
  console.error('Missing required arguments. Usage: node createUser.js --email user@example.com --password MySecurePassword123 --firstName First --lastName Last --role USER --isActive true');
  process.exit(1);
}

createUser(args)
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    prisma.$disconnect();
  });
