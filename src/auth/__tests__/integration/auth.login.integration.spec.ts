
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../../app.module';
import { PrismaService } from '../../../prisma/prisma.service';
import { jwtDecode } from 'jwt-decode';
import { createUser, createAdmin } from '../../../../test-utils/userFactory';
import { getAdminToken } from '../../../../test-utils/auth';

require('dotenv').config({ path: '.env' });
process.env.DATABASE_URL = process.env.DATABASE_URL_TEST || process.env.DATABASE_URL;
console.log('DB URL:', process.env.DATABASE_URL);

describe('Auth Login Integration', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  it('returns 404 when fetching a non-existent login log by ID', async () => {
    const token = await getAdminToken(app);
    expect(token).toBeDefined();
    const nonExistentId = '99999999-9999-9999-9999-999999999999';
    const res = await request(app.getHttpServer())
      .get(`/admin/login-loggar/${nonExistentId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(404);
    expect(res.body.message || res.body.error).toMatch(/not found|does not exist/i);
  });

  beforeEach(async () => {
    const dbNameResult = await prisma.$queryRaw<{ current_database: string }[]>`SELECT current_database();`;
    console.log('Connected to database:', dbNameResult[0]?.current_database || dbNameResult[0]);
    await prisma.loginLog.deleteMany({});
    await prisma.user.deleteMany({});
  });
  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
    prisma = app.get(PrismaService);
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  it('logs login attempt to database', async () => {
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'test@example.com', password: 'Test1234' });

    await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'test@example.com', password: 'Test1234' });

    const logs = await prisma.loginLog.findMany({ where: { email: 'test@example.com' } });
    expect(logs.length).toBeGreaterThan(0);
    expect(logs[0]).toHaveProperty('success', true);
  });

  it('logs failed login attempt with incorrect password', async () => {
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'failtest@example.com', password: 'Test1234' });

    await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'failtest@example.com', password: 'WrongPassword123' });

    const logs = await prisma.loginLog.findMany({ where: { email: 'failtest@example.com' } });
    expect(logs.length).toBeGreaterThan(0);
    expect(logs[0]).toHaveProperty('success', false);
  });

  it('registers and logs in a user successfully', async () => {
    const email = `user${Date.now()}@example.com`;
    const password = 'Test1234';

    // Register
    const registerRes = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email, password });
    expect(registerRes.status).toBe(201);

    // Login
    const loginRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email, password });
    expect(loginRes.status).toBe(200);
    expect(loginRes.body).toHaveProperty('access_token');
  });

  it('returns a valid JWT token on login', async () => {
    const email = `jwtuser${Date.now()}@example.com`;
    const password = 'Test1234';

    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email, password });

    const loginRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email, password });

    const token = loginRes.body.access_token;
    expect(token).toBeDefined();

    const decoded: any = jwtDecode(token);
    expect(decoded).toHaveProperty('email', email);
    expect(decoded).toHaveProperty('sub'); // user id
  });

  it('rejects access to protected endpoint without token', async () => {
    const res = await request(app.getHttpServer())
      .get('/admin/login-loggar');
    expect(res.status).toBe(401);
  });

  it('rejects access to protected endpoint with invalid token', async () => {
    const res = await request(app.getHttpServer())
      .get('/admin/login-loggar')
      .set('Authorization', 'Bearer invalidtoken');
    expect(res.status).toBe(401);
  });

  it('ignores extra fields on login', async () => {
    const email = `extrafield${Date.now()}@example.com`;
    const password = 'Test1234';

    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email, password });

    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email, password, extra: 'shouldBeIgnored' });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('access_token');
  });

  it('rejects SQL injection attempts', async () => {
    const res = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: "' OR 1=1; --", password: 'irrelevant' });
    expect(res.status).toBeGreaterThanOrEqual(400);
  });

  it('forbids non-admin user from accessing admin endpoint', async () => {
    const email = `user${Date.now()}@example.com`;
    const password = 'Test1234';

    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email, password });

    const loginRes = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email, password });

    const token = loginRes.body.access_token;

    const res = await request(app.getHttpServer())
      .get('/admin/login-loggar')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(403);
  });
  it('fetches a specific login log by valid ID', async () => {
    // Register and login to create a log
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'fetchlog@example.com', password: 'Test1234' });

    await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'fetchlog@example.com', password: 'Test1234' });

    // Get the log ID from the database
    const logs = await prisma.loginLog.findMany({ where: { email: 'fetchlog@example.com' } });
    expect(logs.length).toBeGreaterThan(0);
    const logId = logs[0].id;

    // Use admin token to fetch the log
    const token = await getAdminToken(app);
    const res = await request(app.getHttpServer())
      .get(`/admin/login-loggar/${logId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(res.body).toHaveProperty('id', logId);
    expect(res.body).toHaveProperty('email', 'fetchlog@example.com');
    expect(res.body).toHaveProperty('success', true);
  });
});
