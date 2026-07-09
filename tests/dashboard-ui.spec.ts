import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
test.setTimeout(60000);

test('Dashboard UI Test', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    'sara@gmail.com',
    'Sara@123'
  );

  await dashboardPage.verifyDashboardUI();

});