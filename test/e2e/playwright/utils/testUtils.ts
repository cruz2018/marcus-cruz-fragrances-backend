import { expect } from '@playwright/test';

export async function expectWelcomeVisible(page) {
  await expect(page.locator('text=Välkommen')).toBeVisible();
}
