import { Page, Locator } from '@playwright/test';

import { BasePage } from '../../pages/BasePage';

export class InventoryPage extends BasePage {
  public readonly title: Locator;
  public readonly sortContainer: Locator;
  public readonly itemPrices: Locator;
  public readonly cartBadge: Locator;
  public readonly cartLink: Locator;
  public readonly firstItemAddButton: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator('.title');
    this.sortContainer = page.locator('.product_sort_container');
    this.itemPrices = page.locator('.inventory_item_price');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.firstItemAddButton = page.locator('.inventory_item').first().locator('.btn_inventory');
  }

  public async selectSort(value: string) {
    await this.sortContainer.selectOption(value);
  }

  public async getPrices(): Promise<number[]> {
    const prices = await this.itemPrices.allTextContents();
    return prices.map(price => parseFloat(price.replace('$', '')));
  }

  public async addFirstItemToCart() {
    await this.firstItemAddButton.click();
  }

  public async clickCart() {
    await this.cartLink.click();
  }
}
