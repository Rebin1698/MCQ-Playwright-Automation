import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProgressPage } from '../pages/ProgressPage';
test.setTimeout(60000);

test('Progress UI Test', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const progressPage = new ProgressPage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    'sara@gmail.com',
    'Sara@123'
  );

 await page.getByRole('button', {
  name: 'Progress',
  exact: true
}).click();

await page.waitForLoadState('networkidle');

await progressPage.verifyProgressUI();

});