import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ExamHistoryPage } from '../pages/ExamHistoryPage';

test('Exam History UI Test', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const examHistoryPage = new ExamHistoryPage(page);

  await loginPage.openLoginPage();

  await loginPage.login(
    'sara@gmail.com',
    'Sara@123'
  );

  await page.getByRole('button', {
    name: 'Exam History'
  }).click();

  await examHistoryPage.verifyExamHistoryUI();

});