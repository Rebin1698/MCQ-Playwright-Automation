import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login Setup', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
  'sara@gmail.com',
  'Sara@123'
);

await loginPage.verifyLoginSuccess();

await page.context().storageState({
  path: 'playwright/.auth/user.json'
});

});