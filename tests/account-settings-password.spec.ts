import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProfilePage } from '../pages/ProfilePage';

test('Account Settings - Update Password', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const profilePage = new ProfilePage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    'sara@gmail.com',
    'Sara@123'
  );

  await loginPage.verifyLoginSuccess();

  await profilePage.openAccountSettings();

  await profilePage.enterCurrentPassword('Sara@123');

  await profilePage.enterNewPassword('Sara@1234');

  await profilePage.enterConfirmPassword('Sara@1234');

  await profilePage.updateAccount();

  const successMessage = page.getByText(
    'Password updated successfully!'
  );

  await expect(successMessage).toBeVisible({
    timeout: 10000
  });


});
