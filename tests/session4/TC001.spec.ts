import { test, expect } from '@playwright/test';
import { LoginPage } from '../session5/pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';

test('TC001 - Verify sort by price', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto('https://www.saucedemo.com/');
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(inventoryPage.title).toHaveText('Products');

  await inventoryPage.selectSort('lohi');

  const priceNumbers = await inventoryPage.getPrices();

  let isSorted = true;
  for (let i = 0; i < priceNumbers.length - 1; i++) {
    if (priceNumbers[i] > priceNumbers[i + 1]) {
      console.log(`There is an issue with Sort by low to high at item ${i + 1}: $${priceNumbers[i]} should be after $${priceNumbers[i + 1]}`);
      isSorted = false;
      break;
    }
  }
  if (isSorted) {
    console.log('All product prices are sorted by low to high');
  }

  expect(isSorted).toBe(true);
});