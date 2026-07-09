import { expect, Page } from '@playwright/test';

export class ExamHistoryPage {

  constructor(private page: Page) {}

  async verifyExamHistoryUI() {

    await expect(
      this.page.getByRole('heading', {
        name: 'My Exam History'
      })
    ).toBeVisible();

    await expect(this.page.getByText('MCQ Portal')).toBeVisible();

    await expect(
      this.page.getByRole('button', { name: 'Dashboard' })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', { name: 'My Exams' })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', { name: 'PYQ Exams' })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', { name: 'Exam History' })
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
        name: 'MY PROGRESS'
      })
    ).toBeVisible();

    await expect(
      this.page.getByText('Sara ST')
    ).toBeVisible();

    await expect(
      this.page.getByText('Practice Exams')
    ).toBeVisible();

    await expect(
      this.page.getByText('[PYQ] Science & Technology')
    ).toBeVisible();

    await expect(
      this.page.getByText('120 min').first()
    ).toBeVisible();

    await expect(
      this.page.getByText('100 questions').first()
    ).toBeVisible();

    await expect(
      this.page.getByText('Completed:').first()
    ).toBeVisible();

    await expect(
      this.page.getByText('Score:').first()
    ).toBeVisible();

    await expect(
      this.page.getByText('Attempt:').first()
    ).toBeVisible();

    await expect(
      this.page.getByText('Completed').first()
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'Retake'
      }).first()
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'View Results'
      }).first()
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'Attempt History'
      }).first()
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