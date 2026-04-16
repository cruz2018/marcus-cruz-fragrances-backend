import { test, expect } from '@playwright/test';

test.describe('Homepage UI', () => {
  test('should display main elements', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
    await expect(page.locator('text=Cart')).toBeVisible();
    await expect(page.locator('text=HeroBanner')).toBeVisible();
    await expect(page.locator('text=ProductCard')).toBeVisible();
  });
});
