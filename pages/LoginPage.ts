import { expect, Page } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private get usernameInput() {
    return this.page.locator('[data-testid="username"]');
  }

  private get passwordInput() {
    return this.page.locator('[data-testid="password"]');
  }

  private get submitButton() {
    return this.page.locator('[data-testid="login-submit"]');
  }

  private get logoutButton() {
    return this.page.locator('[data-testid="logout"]');
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async assertLoggedIn() {
    await expect(this.logoutButton).toBeVisible();
  }
}
