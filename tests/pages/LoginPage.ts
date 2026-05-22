import { Page, Locator, expect } from '@playwright/test';

import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  public readonly usernameInput: Locator;
  public readonly passwordInput: Locator;
  public readonly loginButton: Locator;
  public readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  public async goto(url: string = 'https://www.saucedemo.com/inventory.html') {
    await this.page.goto(url);
  }

  public async enterUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  public async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  public async clickLogin() {
    await this.loginButton.click();
  }

  public async login(username: string, password: string) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  public async assertErrorMessage(expectedMessage: string) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(expectedMessage);
  }
}
