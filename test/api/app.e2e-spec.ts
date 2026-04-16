// app.e2e-spec.ts
// Integration tests for API endpoints using Supertest and Jest.
// This file verifies that the backend responds correctly to HTTP requests.

import request from 'supertest';
// Adjust the import below to your actual app entry point (NestJS: import { app } from '../../src/main';)
import app from '../../src/main';

describe('API Integration', () => {
  // Health check endpoint example
  it('GET /api/health should return 200 and status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  // Add more endpoint tests below as needed
});
