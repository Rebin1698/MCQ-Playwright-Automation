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

}