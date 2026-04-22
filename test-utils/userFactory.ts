// test-utils/userFactory.ts
import { PrismaClient, User } from '@prisma/client';

const prisma = new PrismaClient();


import * as bcrypt from 'bcrypt';

export async function createUser(overrides: Partial<User> & { password?: string } = {}) {
  const password = overrides.password || 'Test1234';
  const passwordHash = await bcrypt.hash(password, 10);
  const { password: _pw, ...rest } = overrides;
  return prisma.user.create({
    data: {
      email: overrides.email || `user_${Date.now()}@example.com`,
      passwordHash,
      role: overrides.role || 'USER',
      ...rest,
    },
  });
}


export async function createAdmin(overrides: Partial<User> & { password?: string } = {}) {
  const password = overrides.password || 'AdminPass123';
  const passwordHash = await bcrypt.hash(password, 10);
  const { password: _pw, ...rest } = overrides;
  return prisma.user.create({
    data: {
      email: overrides.email || `admin_${Date.now()}@example.com`,
      passwordHash,
      role: 'ADMIN',
      ...rest,
    },
  });
}

export async function cleanupUsers() {
  await prisma.user.deleteMany({});
}
