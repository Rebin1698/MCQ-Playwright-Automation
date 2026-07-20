import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProfilePage } from '../pages/ProfilePage';

test.describe('Profile Functionality Tests', () => {
    
test('Profile - Personal Information', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const profilePage = new ProfilePage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    'sara@gmail.com',
    'Sara@123'
  );

  await loginPage.verifyLoginSuccess();

  // Open Profile

  await profilePage.openProfilePage();

  // Invalid Mobile Number

  await profilePage.updateMobileNumber('900368168');

  await expect(
    page.getByText('Enter a valid 10-digit mobile number')
  ).toBeVisible();

  // Reset page

  await page.reload();

  await profilePage.openProfilePage();

  // Already Registered Mobile Number

  await profilePage.updateMobileNumber('9944509784');

  await profilePage.saveChanges();

  await expect(
    page.getByText('Mobile number already registered')
  ).toBeVisible();

  // Reset page

  await page.reload();

  await profilePage.openProfilePage();

  // Valid Mobile Number

  await profilePage.updateMobileNumber('9003681681');

  // First Name

  await profilePage.updateFirstName('Rebin');

  // Last Name

  await profilePage.updateLastName('Test');

  // Gender

  await profilePage.updateGender('Male');

  // Date Of Birth

  await profilePage.updateDOB('1999-08-15');

  // Save once

  await profilePage.saveChanges();
  

  await expect(
    page.getByLabel('First Name')
  ).toHaveValue('Rebin');

  await expect(
    page.getByLabel('Last Name')
  ).toHaveValue('Test');

  await expect(
    page.getByRole('combobox')
  ).toContainText('Male');

  await expect(
    page.getByLabel('Mobile Number')
  ).toHaveValue('9003681681');

  await expect(
    page.getByLabel('Date of Birth')
  ).toHaveValue('1999-08-15');

});


test('Account Settings - Password Validations', async ({ page }) => {
    test.setTimeout(60000);

  const loginPage = new LoginPage(page);
  const profilePage = new ProfilePage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    'sara@gmail.com',
    'Sara@123'
  );

  await loginPage.verifyLoginSuccess();

  await profilePage.openAccountSettings();

  // Empty Current Password

  await profilePage.enterNewPassword('Sara@1234');
  await profilePage.enterConfirmPassword('Sara@1234');

  await profilePage.updateAccount();

  await expect(
    page.getByText('Current password is required')
  ).toBeVisible();

  // Valid current password

  await profilePage.enterCurrentPassword('Sara@123');

  // New Password validation

  await profilePage.enterNewPassword('S');

  await expect(
    page.getByText(
      'Password must be at least 8 characters'
    )
  ).toBeVisible();

  await profilePage.enterNewPassword('Sara@1234');

  

  // Confirm Password validation

  await profilePage.enterConfirmPassword('S');

  await expect(
    page.getByText('Passwords must match')
  ).toBeVisible();

  // Password mismatch

  await profilePage.enterConfirmPassword('Sara@4321');

  await expect(
    page.getByText('Passwords must match')
  ).toBeVisible();

  // Matching password

  await profilePage.enterConfirmPassword('Sara@1234');

  await expect(
    page.getByText('Passwords must match')
  ).toBeHidden();

  // Wrong Current Password

  await profilePage.enterCurrentPassword('Wrong@123');

  await profilePage.updateAccount();

const errorToast = page.getByText('Current password is incorrect');

await expect(errorToast).toBeVisible({
  timeout: 10000
});


  // Current Password

  await profilePage.enterCurrentPassword('Sara@123');

  await profilePage.clickCurrentPasswordEye();

  await expect(
    page.getByLabel('Current Password')
  ).toHaveAttribute('type', 'text');

  await profilePage.clickCurrentPasswordEye();

  await expect(
    page.getByLabel('Current Password')
  ).toHaveAttribute('type', 'password');

  // New Password

  await profilePage.enterNewPassword('Sara@1234');

  await profilePage.clickNewPasswordEye();

  await expect(
    page.getByLabel('New Password', {
      exact: true
    })
  ).toHaveAttribute('type', 'text');

  await profilePage.clickNewPasswordEye();

  await expect(
    page.getByLabel('New Password', {
      exact: true
    })
  ).toHaveAttribute('type', 'password');

  // Confirm Password

  await profilePage.enterConfirmPassword('Sara@1234');

  await profilePage.clickConfirmPasswordEye();

  await expect(
    page.getByLabel('Confirm New Password')
  ).toHaveAttribute('type', 'text');

  await profilePage.clickConfirmPasswordEye();

  await expect(
    page.getByLabel('Confirm New Password')
  ).toHaveAttribute('type', 'password');

});
});
