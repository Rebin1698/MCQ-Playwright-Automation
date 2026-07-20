import { expect, Page } from '@playwright/test';

export class ProfilePage {

  constructor(private page: Page) {}

  async verifyProfileUI() {

    await expect(
      this.page.getByRole('heading', {
        name: 'Profile Settings'
      })
    ).toBeVisible();

    await expect(
      this.page.getByText('MCQ Portal')
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'Dashboard'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'My Exams'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'PYQ Exams'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'Exam History'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'Progress',
        exact: true
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'My Profile'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'Logout'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'My Progress'
      })
    ).toBeVisible();

    await expect(
      this.page.getByText('Sara ST')
    ).toBeVisible();

    await expect(
  this.page.getByRole('button', {
    name: 'Personal Information'
  })
).toBeVisible();

await expect(
  this.page.getByRole('button', {
    name: 'Account Settings'
  })
).toBeVisible();

    await expect(
      this.page.getByRole('heading', {
        name: 'Personal Information'
      })
    ).toBeVisible();

    await expect(
      this.page.getByLabel('Email Address')
    ).toBeVisible();

    await expect(
      this.page.getByLabel('Mobile Number')
    ).toBeVisible();

    await expect(
      this.page.getByLabel('First Name')
    ).toBeVisible();

    await expect(
      this.page.getByLabel('Last Name')
    ).toBeVisible();

    await expect(
      this.page.getByLabel('Date of Birth')
    ).toBeVisible();

    await expect(
  this.page.getByRole('combobox')
).toBeVisible();
    await expect(
      this.page.getByRole('button', {
        name: 'Save Changes'
      })
    ).toBeVisible();

    await this.page.getByRole('button', {
  name: 'Account Settings'
}).click();

    await expect(
      this.page.getByRole('heading', {
        name: 'Account Settings'
      })
    ).toBeVisible();

    await expect(
      this.page.getByLabel('Username')
    ).toBeVisible();

    await expect(
      this.page.getByLabel('Current Password')
    ).toBeVisible();

    await expect(
  this.page.getByLabel('New Password', {
    exact: true
  })
).toBeVisible();

await expect(
  this.page.getByLabel('Confirm New Password')
).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'Update Account'
      })
    ).toBeVisible();

    await this.page.waitForTimeout(500);

    for (let i = 0; i < 5; i++) {
      await this.page.mouse.wheel(0, 300);
      await this.page.waitForTimeout(150);
    }

    await this.page.waitForTimeout(500);

    for (let i = 0; i < 5; i++) {
      await this.page.mouse.wheel(0, -300);
      await this.page.waitForTimeout(150);
    }

    await this.page.waitForTimeout(1000);

  }
  async openProfilePage() {

  await this.page.getByRole('button', {
    name: 'My Profile'
  }).click();

}

async updateFirstName(firstName: string) {

  await this.page.getByLabel('First Name').clear();

  await this.page.getByLabel('First Name').fill(firstName);

}

async saveChanges() {

  await this.page.getByRole('button', {
    name: 'Save Changes'
  }).click();
  
  

}
async updateLastName(lastName: string) {

  await this.page.getByLabel('Last Name').clear();

  await this.page.getByLabel('Last Name').fill(lastName);

}
async updateGender(gender: string) {

  await this.page.getByRole('combobox').click();

  await this.page.getByRole('option', {
    name: gender,
    exact: true
  }).click();

}
async updateMobileNumber(number: string) {

  await this.page.getByLabel('Mobile Number').clear();

  await this.page.getByLabel('Mobile Number').fill(number);

}
async updateDOB(date: string) {

  await this.page.getByLabel('Date of Birth').fill(date);

}
async openAccountSettings() {

  await this.openProfilePage();

  await this.page.getByRole('button', {
    name: 'Account Settings'
  }).click();

}

async enterCurrentPassword(password: string) {

  const currentPassword = this.page.getByLabel('Current Password');

  await currentPassword.clear();

  await currentPassword.fill(password);

}

async enterNewPassword(password: string) {

  const newPassword = this.page.getByRole('textbox', {
    name: 'New Password',
    exact: true
  });

  await newPassword.clear();

  await newPassword.fill(password);

}

async enterConfirmPassword(password: string) {

  const confirmPassword = this.page.getByRole('textbox', {
    name: 'Confirm New Password'
  });

  await confirmPassword.clear();

  await confirmPassword.fill(password);

}

async updateAccount() {

  await this.page.getByRole('button', {
    name: 'UPDATE ACCOUNT'
  }).click();

}
async clickCurrentPasswordEye() {

  await this.page.getByLabel('Current Password')
    .locator('..')
    .getByRole('button')
    .click();

}
async clickNewPasswordEye() {

  await this.page.getByLabel('New Password', {
    exact: true
  })
    .locator('..')
    .getByRole('button')
    .last()
    .click();

}

async clickConfirmPasswordEye() {

  await this.page.getByLabel('Confirm New Password')
    .locator('..')
    .getByRole('button')
    .click();

}
async logout() {

  await this.page.getByRole('button', {
    name: 'Logout'
  }).click();

}

}
