import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'test/e2e/playwright/tests',
  testMatch: ['**/*.spec.{ts,js}'],
  testIgnore: [
    '**/frontend/**',
    '**/src/**',
    '**/__tests__/**',
    '**/integration/**',
    '**/modules/**',
    '**/components/**',
    '**/pages/**',
    '**/public/**',
    '**/node_modules/**',
  ],
  timeout: 30000,
  expect: {
    timeout: 5000,
  },
  fullyParallel: true,
  retries: 1,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'http://localhost:3001',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: false, // Always run tests in headless mode
  },
  projects: [
    {
      name: 'Desktop Chrome',
      use: { ...devices['Desktop Chrome'] },
    }
  ],
  outputDir: 'test/e2e/playwright/results',
});
