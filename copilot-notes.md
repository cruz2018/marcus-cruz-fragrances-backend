# Copilot Notes & Testing Guide

## What this file is for
This file contains important instructions, code snippets, and summaries from your Copilot chat sessions. Use it to keep track of your testing strategy, troubleshooting steps, and best practices. Update it as you work!

---

## Integration Testing Strategy
- Use a dedicated test database (DATABASE_URL_TEST).
- Clean up users and logs before each test for isolation.
- Centralize user/admin creation with factories/utilities.
- Use getAdminToken utility to fetch a fresh JWT for admin authentication in tests.
- No hardcoded secrets in code; use environment variables (ADMIN_EMAIL, ADMIN_PASSWORD).
- Cover positive, negative, edge, and security scenarios in tests.
- Use jest-html-reporter for web-based test results.

## How to Resume After Restart
1. Reopen your project in VS Code.
2. Reopen this chat or start a new one.
3. Tell Copilot what you were working on, or paste these notes.
4. Copilot will review your code and context to continue helping you seamlessly.

## Example: Using getAdminToken in a Test
```typescript
import { getAdminToken } from '../../../../test-utils/auth';
const token = await getAdminToken(app);
await request(app.getHttpServer())
  .get('/admin/login-loggar')
  .set('Authorization', `Bearer ${token}`);
```

## Troubleshooting
- If a test fails to retrieve a JWT token, check your .env for ADMIN_EMAIL and ADMIN_PASSWORD.
- Add console.log statements to debug test failures.
- Make sure your test DB is running and migrations are up to date.

---

Update this file with any new instructions or important context as you work!
