import * as dotenv from 'dotenv';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../../app.module';
import { PrismaService } from '../../prisma/prisma.service';

dotenv.config({ path: '.env' });
process.env.DATABASE_URL = process.env.DATABASE_URL_TEST || process.env.DATABASE_URL;
console.log('DB URL:', process.env.DATABASE_URL);

describe('Auth Integration', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
    );
    await app.init();
    prisma = app.get(PrismaService);
  });

  beforeEach(async () => {
    const dbNameResult = await prisma.$queryRaw<{ current_database: string }[]>`SELECT current_database();`;
    console.log('Connected to database:', dbNameResult[0]?.current_database || dbNameResult[0]);
    await prisma.loginLog.deleteMany({});
    await prisma.user.deleteMany({});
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

  it('returns error and does not create user or log when registering without email', async () => {
    const response = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ password: 'Test1234' });

    expect(response.status).toBeGreaterThanOrEqual(400);
    const users = await prisma.user.findMany();
    expect(users.length).toBe(0);
    const logs = await prisma.loginLog.findMany();
    expect(logs.length).toBe(0);
  });

  it('returns error and does not create user or log when registering without password', async () => {
    const response = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'missingpass@example.com' });

    expect(response.status).toBeGreaterThanOrEqual(400);
    const users = await prisma.user.findMany({ where: { email: 'missingpass@example.com' } });
    expect(users.length).toBe(0);
    const logs = await prisma.loginLog.findMany({ where: { email: 'missingpass@example.com' } });
    expect(logs.length).toBe(0);
  });

  it('returns error and does not log when logging in without email', async () => {
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'loginmissingemail@example.com', password: 'Test1234' });

    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ password: 'Test1234' });

    expect(response.status).toBeGreaterThanOrEqual(400);
    const logs = await prisma.loginLog.findMany();
    expect(logs.length).toBe(0);
  });

  it('returns error and does not log when logging in without password', async () => {
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'loginmissingpass@example.com', password: 'Test1234' });

    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'loginmissingpass@example.com' });

    expect(response.status).toBeGreaterThanOrEqual(400);
    const logs = await prisma.loginLog.findMany({ where: { email: 'loginmissingpass@example.com' } });
    expect(logs.length).toBe(0);
  });
});
