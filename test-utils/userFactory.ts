// test-utils/userFactory.ts
import { PrismaClient, User } from '@prisma/client';

const prisma = new PrismaClient();

export async function createUser(overrides: Partial<User> = {}) {
  return prisma.user.create({
    data: {
      email: overrides.email || `user_${Date.now()}@example.com`,
      password: overrides.password || 'Test1234',
      role: overrides.role || 'USER',
      ...overrides,
    },
  });
}

export async function createAdmin(overrides: Partial<User> = {}) {
  return prisma.user.create({
    data: {
      email: overrides.email || `admin_${Date.now()}@example.com`,
      password: overrides.password || 'AdminPass123',
      role: 'ADMIN',
      ...overrides,
    },
  });
}

export async function cleanupUsers() {
  await prisma.user.deleteMany({});
}
