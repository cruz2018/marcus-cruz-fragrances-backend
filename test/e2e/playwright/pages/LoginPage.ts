import { Page } from '@playwright/test';
import { loginSelectors } from '../locators/loginSelectors';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('http://localhost:3000/login');
  }

  async fillEmail(email: string) {
    await this.page.locator(loginSelectors.emailInput).fill(email);
  }

  async submit() {
    await this.page.click(loginSelectors.submitButton);
  }

  async isWelcomeVisible() {
    return this.page.locator(loginSelectors.welcomeMessage).isVisible();
  }
}
