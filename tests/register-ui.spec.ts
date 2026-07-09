import { test } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';

test('Register Page UI', async ({ page }) => {

  const registerPage = new RegisterPage(page);

  await registerPage.openRegisterPage();

  await registerPage.verifyRegisterPageUI();
  await page.getByRole('textbox', {
  name: 'Email'
}).fill('rebin.test01@gmail.com');

await page.getByRole('textbox', {
  name: 'Username'
}).fill('RebinTest01');

await page.getByRole('textbox', {
  name: 'Password',
  exact: true
}).fill('Test@123');

await page.getByRole('textbox', {
  name: 'Confirm Password'
}).fill('Test@123');
await page.getByRole('button', {
  name: 'Next'
}).click();

await registerPage.verifyPersonalPageUI();

});