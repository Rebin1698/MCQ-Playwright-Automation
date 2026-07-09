import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { MyExamsPage } from '../pages/MyExamsPage';

test('My Exams UI Test', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const myExamsPage = new MyExamsPage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    'sara@gmail.com',
    'Sara@123'
  );

  await page.getByRole('button', {
    name: 'My Exams'
  }).click();

  await myExamsPage.verifyMyExamsUI();

});