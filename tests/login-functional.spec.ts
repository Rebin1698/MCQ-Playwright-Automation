import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Valid login', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await page.waitForTimeout(2000);

  await loginPage.login(
  'sara@gmail.com',
  'Sara@123'
);

await loginPage.verifyLoginSuccess();


});
test('Invalid Email + Valid Password', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    'wrong@gmail.com',
    'Sara@123'
  );

  await loginPage.verifyInvalidLogin();

});
test('Valid Email + Invalid Password', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    'sara@gmail.com',
    'Wrong@123'
  );

  await loginPage.verifyInvalidLogin();

});
test('Invalid Email + Invalid Password', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    'wrong@gmail.com',
    'Wrong@123'
  );

  await loginPage.verifyInvalidLogin();

});
test('Empty Email & Password', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('button', {
    name: 'LOGIN'
  }).click();

  await loginPage.verifyEmptyFields();

});
test('Empty Email', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    '',
    'Sara@123'
  );

  await loginPage.verifyEmptyEmail();

});
test('Empty Password', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    'sara@gmail.com',
    ''
  );

  await loginPage.verifyEmptyPassword();

});
test('Password Eye Icon', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await page.getByLabel('Password').fill('Sara@123');

  await loginPage.showPassword();

  await loginPage.hidePassword();

});
test('Register Here Link', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await loginPage.verifyRegisterPage();

});
test('Forgot Password Link', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Forgot Password?'
  }).click();

  await loginPage.verifyForgotPasswordPage();

});