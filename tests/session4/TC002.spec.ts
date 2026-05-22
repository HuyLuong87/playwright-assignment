import { test, expect } from '@playwright/test';
import { LoginPage } from '../session5/pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';

test('TC002 - Verify user can order product', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto('https://www.saucedemo.com/');
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(inventoryPage.title).toHaveText('Products');

  await inventoryPage.addFirstItemToCart();

  await expect(inventoryPage.firstItemAddButton).toHaveText('Remove');
  await expect(inventoryPage.cartBadge).toHaveText('1');

  await inventoryPage.clickCart();

  await expect(cartPage.cartItem).toBeVisible();

  await cartPage.clickCheckout();

  await checkoutPage.fillForm('John', 'Doe', '12345');

  await expect(checkoutPage.firstNameInput).toHaveValue('John');
  await expect(checkoutPage.lastNameInput).toHaveValue('Doe');
  await expect(checkoutPage.postalCodeInput).toHaveValue('12345');

  await checkoutPage.clickContinue();

  await expect(checkoutPage.cartItem).toBeVisible();

  await checkoutPage.clickFinish();

  await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  await expect(checkoutPage.completeText).toHaveText('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
});