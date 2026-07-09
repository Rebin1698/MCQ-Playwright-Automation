import { expect, Page } from '@playwright/test';

export class DashboardPage {

  constructor(private page: Page) {}

  async verifyDashboardUI() {

  await expect(
    this.page.getByRole('heading', {
      name: 'Student Dashboard'
    })
  ).toBeVisible();

  await expect(
    this.page.getByRole('heading', {
      name: 'MCQ Portal'
    })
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
      name: /My Progress/i
    })
  ).toBeVisible();

  await expect(
    this.page.getByText('Sara ST')
  ).toBeVisible();

  await expect(
    this.page.getByText('Available Exams').first()
  ).toBeVisible();

  await expect(
    this.page.getByText('Completed Exams').first()
  ).toBeVisible();

  await expect(
    this.page.getByText('Upcoming Live Exams').first()
  ).toBeVisible();

  await expect(
    this.page.getByText('Overall Accuracy')
  ).toBeVisible();

  await expect(
    this.page.getByRole('heading', {
      name: 'Previous Year Questions'
    })
  ).toBeVisible();

  await expect(
    this.page.getByRole('button', {
      name: 'Start Practice'
    })
  ).toBeVisible();

  await expect(
    this.page.getByRole('button', {
      name: 'View All'
    }).first()
  ).toBeVisible();

  await expect(
    this.page.getByRole('button', {
      name: 'View All'
    }).nth(1)
  ).toBeVisible();

  await expect(
    this.page.getByRole('button', {
      name: 'View All'
    }).nth(2)
  ).toBeVisible();
  await this.page.waitForTimeout(1000);

for (let i = 0; i < 8; i++) {
  await this.page.mouse.wheel(0, 250);
  await this.page.waitForTimeout(300);
}

await this.page.waitForTimeout(1000);

for (let i = 0; i < 8; i++) {
  await this.page.mouse.wheel(0, -250);
  await this.page.waitForTimeout(300);
}

await this.page.waitForTimeout(2000);

}

}