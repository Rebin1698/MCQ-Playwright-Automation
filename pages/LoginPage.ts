import { expect, Page } from '@playwright/test';

export class LoginPage {

  constructor(private page: Page) {}

  async openLoginPage() {
    await this.page.goto('/login');
  }

  async verifyLoginPageUI() {

    await expect(
  this.page.getByRole('heading', {
    name: 'MCQ Exam Portal'
  }).nth(1)
).toBeVisible();

await expect(
  this.page.getByLabel('Enter Email Id')
).toBeVisible();

await expect(
  this.page.getByLabel('Password')
).toBeVisible();

await expect(
  this.page.getByRole('button', {
    name: 'LOGIN'
  })
).toBeVisible();

await expect(
  this.page.getByRole('link', {
    name: 'Forgot Password?'
  })
).toBeVisible();

await expect(
  this.page.getByRole('link', {
    name: 'Register here'
  })
).toBeVisible();

  }
  async login(email: string, password: string) {

  await this.page.getByLabel('Enter Email Id').fill(email);

  await this.page.getByLabel('Password').fill(password);

  await this.page.getByRole('button', {
    name: 'LOGIN'
  }).click();
   await this.page.waitForLoadState('networkidle');

}
async verifyLoginSuccess() {

  await expect(this.page).toHaveURL(/student-pages/);

  await expect(
    this.page.getByText('Student Dashboard')
  ).toBeVisible();

}
async verifyInvalidLogin() {

  await expect(
    this.page.getByText('Invalid email or password')
  ).toBeVisible();

  await expect(this.page).toHaveURL(/login/);

}
async verifyEmptyFields() {

  await expect(
    this.page.getByText('Enter a valid email address')
  ).toBeVisible();

  await expect(
    this.page.getByText('Password is required')
  ).toBeVisible();

}
async verifyEmptyEmail() {

  await expect(
    this.page.getByText('Enter a valid email address')
  ).toBeVisible();

}
async verifyEmptyPassword() {

  await expect(
    this.page.getByText('Password is required')
  ).toBeVisible();

}
async showPassword() {

  await this.page.getByRole('button').nth(0).click();

  await expect(
    this.page.getByLabel('Password')
  ).toHaveAttribute('type', 'text');

}

async hidePassword() {

  await this.page.getByRole('button').nth(0).click();

  await expect(
    this.page.getByLabel('Password')
  ).toHaveAttribute('type', 'password');

}
async verifyRegisterPage() {

  await expect(this.page).toHaveURL(/register/);

  await expect(
    this.page.getByText('Student Registration')
  ).toBeVisible();

}
async verifyForgotPasswordPage() {

  await expect(this.page).toHaveURL(/forgot-password/);

  await expect(
    this.page.getByText('Forgot Password')
  ).toBeVisible();

}

}