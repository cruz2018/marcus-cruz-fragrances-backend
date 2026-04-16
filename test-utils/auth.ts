import request from 'supertest';
import { INestApplication } from '@nestjs/common';
import { PrismaService } from '../src/prisma/prisma.service';

/**
 * Logs in as admin and returns a fresh JWT token.
 * Ensures the admin user exists before login.
 */

export async function getAdminToken(app: INestApplication): Promise<string> {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in the environment');
  }

  // Register admin if not already present (ignore errors if already exists)
  await request(app.getHttpServer())
    .post('/auth/register')
    .send({ email: adminEmail, password: adminPassword });

  // Ensure admin user has correct role in DB
  const prisma = app.get(PrismaService);
  await prisma.user.updateMany({
    where: { email: adminEmail },
    data: { role: 'ADMIN' },
  });

  // Login as admin
  const res = await request(app.getHttpServer())
    .post('/auth/login')
    .send({ email: adminEmail, password: adminPassword });

  const token = res.body.access_token || res.body.accessToken;
  if (!token) {
    console.error('Admin login failed. Response body:', res.body);
    throw new Error('Failed to retrieve admin JWT token');
  }
  return token;
}