import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProfilePage } from '../pages/ProfilePage';

test('Profile UI Test', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const profilePage = new ProfilePage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    'sara@gmail.com',
    'Sara@123'
  );

  await page.getByRole('button', {
    name: 'My Profile'
  }).click();

  await page.waitForURL('**/student-pages/profile_settings');

  await profilePage.verifyProfileUI();

});