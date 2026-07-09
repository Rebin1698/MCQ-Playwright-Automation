import { expect, Page } from '@playwright/test';

export class PYQExamsPage {

  constructor(private page: Page) {}

  async verifyPYQExamsUI() {

    await expect(
      this.page.getByRole('heading', {
        name: 'Previous Year Questions'
      }).first()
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
      this.page.getByText('Select your criteria to view specialized papers')
    ).toBeVisible();

    await expect(
      this.page.getByText('Economics')
    ).toBeVisible();

    await expect(
      this.page.getByText('Environment')
    ).toBeVisible();

    await expect(
      this.page.getByText('Geography')
    ).toBeVisible();

    await expect(
      this.page.getByText('Polity')
    ).toBeVisible();

  await expect(
  this.page.getByText('History', {
    exact: true
  })
).toBeVisible();

    await expect(
      this.page.getByText('Science & Technology')
    ).toBeVisible();

    await this.page.waitForTimeout(500);

    for (let i = 0; i < 5; i++) {
      await this.page.mouse.wheel(0, 350);
      await this.page.waitForTimeout(150);
    }

    await this.page.waitForTimeout(500);

    for (let i = 0; i < 5; i++) {
      await this.page.mouse.wheel(0, -350);
      await this.page.waitForTimeout(150);
    }

    await this.page.waitForTimeout(1000);

  }

}