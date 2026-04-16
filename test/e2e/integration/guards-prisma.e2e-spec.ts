// Integration-style E2E: guards + Prisma working together.
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../../../src/app.module';
import { HttpExceptionFilter } from '../../../src/common/filters/http-exception.filter';

describe('Guards + Prisma (integration)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    // Build a NestJS app instance for integration‑style E2E.
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
    );
    app.useGlobalFilters(new HttpExceptionFilter());

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  // Guards should block requests without a token.
  it('rejects /api/users/me without token', async () => {
    await request(app.getHttpServer()).get('/api/users/me').expect(401);
  });

  // Prisma + Auth + Guards working together.
  it('allows /api/users/me with valid token', async () => {
    const email = `e2e_integration_${Date.now()}@marcuscruz.com`;
    const password = 'StrongPass123!';

    // Register user (writes to DB via Prisma).
    await request(app.getHttpServer())
      .post('/api/auth/register')
      .send({ email, password })
      .expect(201);

    // Login and get token.
    const loginRes = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ email, password })
      .expect(201);

    const token = loginRes.body.accessToken as string;

    // Call protected endpoint with token.
    const meRes = await request(app.getHttpServer())
      .get('/api/users/me')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(meRes.body.email).toBe(email);
  });

  // Non‑admin should be blocked by RolesGuard.
  it('rejects /api/users/admin for non‑admin user', async () => {
    const email = `e2e_user_${Date.now()}@marcuscruz.com`;
    const password = 'StrongPass123!';

    await request(app.getHttpServer())
      .post('/api/auth/register')
      .send({ email, password })
      .expect(201);

    const loginRes = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ email, password })
      .expect(201);

    const token = loginRes.body.accessToken as string;

    await request(app.getHttpServer())
      .get('/api/users/admin')
      .set('Authorization', `Bearer ${token}`)
      .expect(403);
  });
});
