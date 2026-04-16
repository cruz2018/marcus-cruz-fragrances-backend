// Integration E2E: role-based access + orders + catalog.
// These tests exercise the real HTTP pipeline + Prisma DB (no mocks).
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../../../src/app.module';
import { HttpExceptionFilter } from '../../../src/common/filters/http-exception.filter';
import { PrismaService } from '../../../src/prisma/prisma.service';
import { Role } from '@prisma/client';

describe('Catalog + Orders + Roles (integration)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;

  beforeAll(async () => {
    // Build a real Nest app instance with the same global setup as production.
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
    );
    app.useGlobalFilters(new HttpExceptionFilter());

    // Initialize the app so HTTP requests can be issued.
    await app.init();

    // Grab Prisma for direct DB setup when needed (e.g., admin promotion).
    prisma = app.get(PrismaService);
  });

  afterAll(async () => {
    await app.close();
  });

  // Helper: register a user through the API (DB write via Prisma).
  const register = async (email: string, password: string) => {
    await request(app.getHttpServer())
      .post('/api/auth/register')
      .send({ email, password })
      .expect(201);
  };

  // Helper: login and return the JWT token for subsequent calls.
  const login = async (email: string, password: string) => {
    const res = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ email, password })
      .expect(201);
    return res.body.accessToken as string;
  };

  // Helper: create a user, then elevate to ADMIN and log in.
  // This proves RolesGuard works with real DB roles.
  const createAdminToken = async () => {
    const email = `e2e_admin_${Date.now()}@marcuscruz.com`;
    const password = 'StrongPass123!';
    await register(email, password);

    await prisma.user.update({
      where: { email },
      data: { role: Role.ADMIN },
    });

    return login(email, password);
  };

  // Helper: create a standard USER token.
  const createUserToken = async () => {
    const email = `e2e_user_${Date.now()}@marcuscruz.com`;
    const password = 'StrongPass123!';
    await register(email, password);
    return login(email, password);
  };

  // Helper: insert a fragrance directly to avoid admin API setup overhead.
  const createFragrance = async () => {
    const slug = `e2e-fragrance-${Date.now()}`;
    return prisma.fragrance.create({
      data: {
        name: 'E2E Test Fragrance',
        slug,
        description: 'Integration test scent',
        priceCents: 12000,
        currency: 'USD',
        sizeMl: 50,
        concentration: 'EDP',
        isActive: true,
        isFeatured: false,
      },
    });
  };

  it('blocks non-admin users endpoints and allows admin', async () => {
    // Verifies RolesGuard: USER should be 403, ADMIN should be 200.
    const userToken = await createUserToken();
    const adminToken = await createAdminToken();

    await request(app.getHttpServer())
      .get('/api/users/admin')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(403);

    await request(app.getHttpServer())
      .get('/api/users/admin')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
  }, 20000);

  it('blocks non-admin catalog management and allows admin', async () => {
    // Validates admin-only access for collections/notes/fragrances management.
    const userToken = await createUserToken();
    const adminToken = await createAdminToken();

    // Non-admin user must be blocked from collections admin list.
    await request(app.getHttpServer())
      .get('/api/collections/admin')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(403);

    await request(app.getHttpServer())
      .get('/api/notes/admin')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(403);

    await request(app.getHttpServer())
      .get('/api/admin/fragrances')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(403);

    await request(app.getHttpServer())
      .get('/api/collections/admin')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    await request(app.getHttpServer())
      .get('/api/notes/admin')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    await request(app.getHttpServer())
      .get('/api/admin/fragrances')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
  }, 20000);

  it('creates an order and lists it for the user', async () => {
    // End-to-end order flow: create order -> verify it appears in /me.
    const userToken = await createUserToken();
    const fragrance = await createFragrance();

    const createRes = await request(app.getHttpServer())
      .post('/api/orders')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        items: [{ fragranceId: fragrance.id, quantity: 1 }],
        notes: 'Leave at concierge',
      })
      .expect(201);

    expect(createRes.body.items?.length).toBe(1);

    const listRes = await request(app.getHttpServer())
      .get('/api/orders/me')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(200);

    expect(Array.isArray(listRes.body)).toBe(true);
    expect(listRes.body.length).toBeGreaterThan(0);
  }, 20000);

  it('allows admin to list all orders', async () => {
    // Admin can see all orders across users.
    const adminToken = await createAdminToken();

    await request(app.getHttpServer())
      .get('/api/admin/orders')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);
  }, 20000);

  it('returns public fragrances list and detail', async () => {
    // Public catalog endpoints should be accessible without auth.
    const fragrance = await createFragrance();

    const listRes = await request(app.getHttpServer())
      .get('/api/fragrances')
      .expect(200);

    expect(Array.isArray(listRes.body)).toBe(true);

    const detailRes = await request(app.getHttpServer())
      .get(`/api/fragrances/${fragrance.slug}`)
      .expect(200);

    expect(detailRes.body?.slug).toBe(fragrance.slug);
  }, 20000);
});
