import { expect, Page } from '@playwright/test';

export class RegisterPage {

  constructor(private page: Page) {}

  async openRegisterPage() {
    await this.page.goto('/register');
  }

  async verifyRegisterPageUI() {

    await expect(
      this.page.getByRole('heading', {
        name: 'Join Our Learning Community'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('heading', {
        name: 'MCQ Exam Portal'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('heading', {
        name: 'Student Registration'
      })
    ).toBeVisible();

    await expect(
      this.page.getByText('Account', {
        exact: true
      })
    ).toBeVisible();

    await expect(
      this.page.getByText('Personal', {
        exact: true
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('textbox', {
        name: 'Email'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('textbox', {
        name: 'Username'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('textbox', {
        name: 'Password',
        exact: true
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('textbox', {
        name: 'Confirm Password'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'toggle password visibility'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'toggle confirm password'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'Back'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('button', {
        name: 'Next'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('link', {
        name: 'Log in here'
      })
    ).toBeVisible();

  }

  async verifyPersonalPageUI() {

    await expect(
      this.page.getByRole('heading', {
        name: 'Join Our Learning Community'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('heading', {
        name: 'MCQ Exam Portal'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('heading', {
        name: 'Student Registration'
      })
    ).toBeVisible();

    await expect(
      this.page.getByText('Account', {
        exact: true
      })
    ).toBeVisible();

    await expect(
      this.page.getByText('Personal', {
        exact: true
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('textbox', {
        name: 'First Name'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('textbox', {
        name: 'Last Name'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('textbox', {
        name: 'Mobile Number'
      })
    ).toBeVisible();

    await expect(
      this.page.getByText('+91')
    ).toBeVisible();

    await expect(
      this.page.getByRole('textbox', {
        name: 'Date of Birth'
      })
    ).toBeVisible();

await expect(
  this.page.getByRole('textbox', {
    name: 'Date of Birth'
  })
).toBeVisible();
    await expect(
      this.page.getByRole('combobox')
    ).toBeVisible();

    await expect(
      this.page.getByText('Terms of Service')
    ).toBeVisible();

    await expect(
      this.page.getByText('Privacy Policy')
    ).toBeVisible();

    await expect(
      this.page.getByRole('checkbox', {
        name: 'I agree to the Terms of'
      })
    ).not.toBeChecked();

    await expect(
      this.page.getByRole('button', {
        name: 'BACK'
      })
    ).toBeEnabled();

    await expect(
      this.page.getByRole('button', {
        name: 'COMPLETE REGISTRATION'
      })
    ).toBeVisible();

    await expect(
      this.page.getByRole('link', {
        name: 'Log in here'
      })
    ).toBeVisible();

  }
  async enterAccountDetails(email: string, username: string, password: string, confirmPassword: string) {

  await this.page.getByRole('textbox', {
    name: 'Email'
  }).fill(email);

  await this.page.getByRole('textbox', {
    name: 'Username'
  }).fill(username);

  await this.page.getByRole('textbox', {
    name: 'Password',
    exact: true
  }).fill(password);

  await this.page.getByRole('textbox', {
    name: 'Confirm Password'
  }).fill(confirmPassword);

}
async clickNext() {

  await this.page.getByRole('button', {
    name: 'Next'
  }).click();

}

async clickBack() {

  await this.page.getByRole('button', {
    name: 'BACK'
  }).click();

}

async clickLoginLink() {

  await this.page.getByRole('link', {
    name: 'Log in here'
  }).click();

}

async togglePassword() {

  await this.page.getByRole('button', {
    name: 'toggle password visibility'
  }).click();

}

async toggleConfirmPassword() {

  await this.page.getByRole('button', {
    name: 'toggle confirm password'
  }).click();

}

}