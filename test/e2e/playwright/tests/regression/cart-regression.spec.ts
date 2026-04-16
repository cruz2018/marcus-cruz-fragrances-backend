import { test, expect } from '@playwright/test';

test.describe('Cart Regression', () => {
  test('should add and remove items from cart', async ({ page }) => {
    await page.goto('/');
    await page.click('text=Add to Cart');
    await expect(page.locator('text=Cart (1)')).toBeVisible();
    await page.click('text=Remove');
    await expect(page.locator('text=Cart (0)')).toBeVisible();
  });
});
