// ...existing code...
require('dotenv').config({ path: '.env' });
process.env.DATABASE_URL = process.env.DATABASE_URL_TEST || process.env.DATABASE_URL;
console.log('DB URL:', process.env.DATABASE_URL);

import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../../app.module';
import { PrismaService } from '../../../prisma/prisma.service';

describe('Auth Registration Integration', () => {
// ...existing code...
  let app: INestApplication;
  let prisma: PrismaService;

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

  it('registers a new user successfully', async () => {
    const response = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'newuser@example.com', password: 'Test1234' });

    expect(response.status).toBe(201);
    const users = await prisma.user.findMany({ where: { email: 'newuser@example.com' } });
    expect(users.length).toBe(1);
  });

  it('returns error for duplicate email registration', async () => {
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'duplicate@example.com', password: 'Test1234' });

    const response = await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'duplicate@example.com', password: 'Test1234' });

    expect(response.status).toBe(409);
    const users = await prisma.user.findMany({ where: { email: 'duplicate@example.com' } });
    expect(users.length).toBe(1);
  });
});
