import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PYQExamsPage } from '../pages/PYQExamsPage';

test.setTimeout(60000);

test('PYQ Exams UI Test', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const pyqExamsPage = new PYQExamsPage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    'sara@gmail.com',
    'Sara@123'
  );

  await page.getByRole('button', {
    name: 'PYQ Exams'
  }).click();

  await pyqExamsPage.verifyPYQExamsUI();

});