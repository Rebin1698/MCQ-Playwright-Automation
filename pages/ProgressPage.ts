import { expect, Page } from '@playwright/test';

export class ProgressPage {

  constructor(private page: Page) {}

  async verifyProgressUI() {

   await expect(this.page).toHaveURL(/student_progress/);

await expect(
  this.page.getByRole('heading', {
    name: 'Student Progress'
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
      this.page.getByText('Average Score')
    ).toBeVisible();

    await expect(
      this.page.getByText('Overall Accuracy')
    ).toBeVisible();

    await expect(
      this.page.getByText('Exams Taken')
    ).toBeVisible();

    await expect(
      this.page.getByText('Passed Exams')
    ).toBeVisible();

    await expect(
      this.page.getByText('Failed Exams')
    ).toBeVisible();

    await expect(
      this.page.getByRole('heading', {
        name: 'Performance Trend'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'ALL'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'PRACTICE'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'MOCK'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'LIVE'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'LAST 7 DAYS'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'LAST 30 DAYS'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'RESET'
      })
    ).toBeVisible();

    await this.page.waitForTimeout(500);

    for (let i = 0; i < 5; i++) {
      await this.page.mouse.wheel(0, 350);
      await this.page.waitForTimeout(150);
    }

    await expect(
      this.page.getByRole('heading', {
        name: 'Subject Performance'
      })
    ).toBeVisible();

    await expect(
      this.page.getByText('Strongest Subject:')
    ).toBeVisible();

    await expect(
      this.page.getByText('Weakest Subject:')
    ).toBeVisible();

    await expect(
      this.page.getByRole('heading', {
        name: 'Recent Exam History'
      })
    ).toBeVisible();

    await expect(
  this.page.getByRole('columnheader', {
    name: 'Exam'
  })
).toBeVisible();

await expect(
  this.page.getByRole('columnheader', {
    name: 'Type'
  })
).toBeVisible();

await expect(
  this.page.getByRole('columnheader', {
    name: 'Date'
  })
).toBeVisible();

await expect(
  this.page.getByRole('columnheader', {
    name: 'Score'
  })
).toBeVisible();

await expect(
  this.page.getByRole('columnheader', {
    name: 'Time Taken'
  })
).toBeVisible();

await expect(
  this.page.getByRole('columnheader', {
    name: 'Status'
  })
).toBeVisible();

await expect(
  this.page.getByRole('columnheader', {
    name: 'Action'
  })
).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'REVIEW'
      }).first()
    ).toBeVisible();


  }

}