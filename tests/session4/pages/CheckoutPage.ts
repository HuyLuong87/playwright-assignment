import { Page, Locator } from '@playwright/test';

import { BasePage } from '../../pages/BasePage';

export class CheckoutPage extends BasePage {
  public readonly firstNameInput: Locator;
  public readonly lastNameInput: Locator;
  public readonly postalCodeInput: Locator;
  public readonly continueButton: Locator;
  public readonly finishButton: Locator;
  public readonly cartItem: Locator;
  public readonly completeHeader: Locator;
  public readonly completeText: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('#first-name');
    this.lastNameInput = page.locator('#last-name');
    this.postalCodeInput = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');
    this.finishButton = page.locator('#finish');
    this.cartItem = page.locator('.cart_item');
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
  }

  public async fillForm(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  public async clickContinue() {
    await this.continueButton.click();
  }

  public async clickFinish() {
    await this.finishButton.click();
  }
}
