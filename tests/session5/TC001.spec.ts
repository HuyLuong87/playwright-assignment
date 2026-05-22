import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

test('TC001 - Verify error message appear when login with invalid user', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto('https://www.saucedemo.com/inventory.html');
  await loginPage.enterUsername('locked_out_user');
  await loginPage.enterPassword('secret_sauce');
  await loginPage.clickLogin();
  await loginPage.assertErrorMessage('Epic sadface: Sorry, this user has been locked out.');
});
