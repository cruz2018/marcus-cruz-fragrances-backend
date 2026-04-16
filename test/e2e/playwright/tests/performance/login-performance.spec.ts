import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import users from '../../data/users.json';

test('Login performance', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.fillEmail(users[0].email);
  await loginPage.fillPassword(users[0].password);

  const start = Date.now();
  await loginPage.submit();
  await loginPage.isWelcomeVisible();
  const end = Date.now();

  const duration = end - start;
  console.log(`Login took ${duration} ms`);
  // Sätt en gräns för acceptabel login-tid, t.ex. max 1500 ms
  expect(duration).toBeLessThan(1500);
});
