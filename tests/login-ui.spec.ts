import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login page UI test', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await page.waitForTimeout(2000);

  await loginPage.verifyLoginPageUI();

  await page.waitForTimeout(3000);

});