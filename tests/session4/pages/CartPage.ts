import { Page, Locator } from '@playwright/test';

import { BasePage } from '../../pages/BasePage';

export class CartPage extends BasePage {
  public readonly cartItem: Locator;
  public readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItem = page.locator('.cart_item');
    this.checkoutButton = page.locator('#checkout');
  }

  public async clickCheckout() {
    await this.checkoutButton.click();
  }
}
