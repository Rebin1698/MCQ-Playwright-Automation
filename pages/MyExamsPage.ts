import { expect, Page } from '@playwright/test';

export class MyExamsPage {

  constructor(private page: Page) {}

  async verifyMyExamsUI() {

    await expect(
      this.page.getByRole('heading', {
        name: 'My Exams'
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
      this.page.getByText('Total Exams Available')
    ).toBeVisible();

    await expect(
      this.page.getByText('Practice Exams').first()
    ).toBeVisible();

    await expect(
      this.page.getByText('Mock Exams')
    ).toBeVisible();

    await expect(
      this.page.getByText('Live Exams')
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