import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';

test('Register Functionality Test', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await expect(page).toHaveURL(/.*register/);

});
test('Register with invalid email', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01',
    'rebin_test01',
    'Rebin@123',
    'Rebin@123'
  );

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await expect(
    page.getByText(/Enter a valid email/i)
  ).toBeVisible();

  await expect(page).toHaveURL(/register/);

});
test('Register with empty email', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    '',
    'rebin_test01',
    'Rebin@123',
    'Rebin@123'
  );

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await expect(
    page.getByText(/Enter a valid email/i)
  ).toBeVisible();

  await expect(page).toHaveURL(/register/);

});
test('Register with empty username', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01@gmail.com',
    '',
    'Rebin@123',
    'Rebin@123'
  );

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await expect(
    page.getByText('Username is required')
  ).toBeVisible();

  await expect(page).toHaveURL(/register/);

});
test('Register with invalid username', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01@gmail.com',
    'reb',
    'Rebin@123',
    'Rebin@123'
  );

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await expect(
    page.getByText('Username must be at least 4 characters')
  ).toBeVisible();

  await expect(page).toHaveURL(/register/);

});
test('Register - Empty Password', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01@gmail.com',
    'rebin_test01',
    '',
    ''
  );

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await expect(
    page.getByText('Password is required')
  ).toBeVisible();

});
test('Register - Password Without Number', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01@gmail.com',
    'rebin_test01',
    'Rebin@',
    ''
  );

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await expect(
    page.getByText('Password must contain at least one number')
  ).toBeVisible();

});
test('Register - Password Without Special Character', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01@gmail.com',
    'rebin_test01',
    'Rebin123',
    ''
  );

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await expect(
    page.getByText('Password must contain at least one special character')
  ).toBeVisible();

});
test('Register - Password Mismatch', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01@gmail.com',
    'rebin_test01',
    'Rebin@123',
    'Rebin@321'
  );

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await expect(
    page.getByText('Passwords do not match')
  ).toBeVisible();

});
test('Register - All Fields Empty', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await expect(
    page.getByText('Enter a valid email with proper domain')
  ).toBeVisible();

  await expect(
    page.getByText('Username is required')
  ).toBeVisible();

  await expect(
    page.getByText('Password must contain at least one special character')
  ).toBeVisible();

  await expect(
    page.getByText('Confirm password is required')
  ).toBeVisible();

});
test('Register - Password Eye Icon', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  const password = page.getByRole('textbox', {
    name: 'Password',
    exact: true
  });

  await password.fill('Rebin@123');

  await expect(password).toHaveValue('Rebin@123');

  await page.getByRole('button', {
    name: 'toggle password visibility'
  }).click();

  await expect(password).toHaveAttribute('type', 'text');

  await page.getByRole('button', {
    name: 'toggle password visibility'
  }).click();

  await expect(password).toHaveAttribute('type', 'password');

});
test('Register - Confirm Password Eye Icon', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  const confirmPassword = page.getByRole('textbox', {
    name: 'Confirm Password'
  });

  await confirmPassword.fill('Rebin@123');

  await expect(confirmPassword).toHaveValue('Rebin@123');

  await page.getByRole('button', {
    name: 'toggle confirm password'
  }).click();

  await expect(confirmPassword).toHaveAttribute('type', 'text');

  await page.getByRole('button', {
    name: 'toggle confirm password'
  }).click();

  await expect(confirmPassword).toHaveAttribute('type', 'password');

});
test('Register - Valid Account Details', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await page.getByRole('textbox', {
    name: 'Email'
  }).fill('rebin.test01@gmail.com');

  await page.getByRole('textbox', {
    name: 'Username'
  }).fill('rebin_test01');

  await page.getByRole('textbox', {
    name: 'Password',
    exact: true
  }).fill('Rebin@123');

  await page.getByRole('textbox', {
    name: 'Confirm Password'
  }).fill('Rebin@123');

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await expect(
    page.getByRole('textbox', {
      name: 'First Name'
    })
  ).toBeVisible();

  await expect(
    page.getByRole('textbox', {
      name: 'Last Name'
    })
  ).toBeVisible();

  await expect(
    page.getByRole('textbox', {
      name: 'Mobile Number'
    })
  ).toBeVisible();

  await expect(
    page.getByRole('textbox', {
      name: 'Date of Birth'
    })
  ).toBeVisible();

  await expect(
    page.getByRole('combobox')
  ).toBeVisible();

});
test('Register - Empty First Name and Last Name', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01@gmail.com',
    'rebin_test01',
    'Rebin@123',
    'Rebin@123'
  );

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await page.getByRole('textbox', {
    name: 'Mobile Number'
  }).fill('9944509784');

  await page.getByRole('textbox', {
  name: 'Date of Birth'
}).fill('1989-12-12');

  await page.getByRole('combobox').click();

  await page.getByRole('option', {
  name: 'Male',
  exact: true
}).click();

  await page.getByRole('checkbox').check();

  await page.getByRole('button', {
    name: 'COMPLETE REGISTRATION'
  }).click();

  await expect(
    page.getByText('First name is required')
  ).toBeVisible();

  await expect(
    page.getByText('Last name is required')
  ).toBeVisible();

});
test('Register - Empty Mobile Number', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01@gmail.com',
    'rebin_test01',
    'Rebin@123',
    'Rebin@123'
  );

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await page.getByRole('textbox', {
    name: 'First Name'
  }).fill('Rebin');

  await page.getByRole('textbox', {
    name: 'Last Name'
  }).fill('test');

  await page.getByRole('textbox', {
    name: 'Date of Birth'
  }).fill('1989-12-12');

  await page.getByRole('combobox').click();

  await page.getByRole('option', {
    name: 'Male',
    exact: true
  }).click();

  await page.getByRole('checkbox').check();

  await page.getByRole('button', {
    name: 'COMPLETE REGISTRATION'
  }).click();

  await expect(
    page.getByText('Mobile number is required')
  ).toBeVisible();

});
test('Register - Invalid Mobile Number', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01@gmail.com',
    'rebin_test01',
    'Rebin@123',
    'Rebin@123'
  );

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await page.getByRole('textbox', {
    name: 'First Name'
  }).fill('Rebin');

  await page.getByRole('textbox', {
    name: 'Last Name'
  }).fill('test');

  await page.getByRole('textbox', {
    name: 'Mobile Number'
  }).fill('9944509');

  await page.getByRole('textbox', {
    name: 'Date of Birth'
  }).fill('1989-12-12');

  await page.getByRole('combobox').click();

  await page.getByRole('option', {
    name: 'Male',
    exact: true
  }).click();

  await page.getByRole('checkbox').check();

  await page.getByRole('button', {
    name: 'COMPLETE REGISTRATION'
  }).click();

  await expect(
    page.getByText('Enter a valid 10-digit mobile number')
  ).toBeVisible();

});
test('Register - Empty Date Of Birth', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01@gmail.com',
    'rebin_test01',
    'Rebin@123',
    'Rebin@123'
  );

  await page.getByRole('button', {
    name: 'Next'
  }).click();

  await page.getByRole('textbox', {
    name: 'First Name'
  }).fill('Rebin');

  await page.getByRole('textbox', {
    name: 'Last Name'
  }).fill('test');

  await page.getByRole('textbox', {
    name: 'Mobile Number'
  }).fill('9944509784');

  await page.getByRole('combobox').click();

  await page.getByRole('option', {
    name: 'Male',
    exact: true
  }).click();

  await page.getByRole('checkbox').check();

  await page.getByRole('button', {
    name: 'COMPLETE REGISTRATION'
  }).click();

  await expect(
    page.getByText('Date of Birth is required')
  ).toBeVisible();

});
test('Register - Empty Gender', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01@gmail.com',
    'rebin_test01',
    'Rebin@123',
    'Rebin@123'
  );

  await registerPage.clickNext();

  await page.getByRole('textbox', {
    name: 'First Name'
  }).fill('Rebin');

  await page.getByRole('textbox', {
    name: 'Last Name'
  }).fill('test');

  await page.getByRole('textbox', {
    name: 'Mobile Number'
  }).fill('9944509784');

  await page.getByRole('textbox', {
    name: 'Date of Birth'
  }).fill('1989-12-12');

  await page.getByRole('checkbox').check();

  await page.getByRole('button', {
    name: 'COMPLETE REGISTRATION'
  }).click();

  await expect(
    page.getByText('Gender is required')
  ).toBeVisible();

});
test('Register - Back Button', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01@gmail.com',
    'rebin_test01',
    'Rebin@123',
    'Rebin@123'
  );

  await registerPage.clickNext();

  await registerPage.clickBack();

  await expect(
    page.getByRole('textbox', {
      name: 'Email'
    })
  ).toBeVisible();

  await expect(
    page.getByRole('textbox', {
      name: 'Username'
    })
  ).toBeVisible();

  await expect(
    page.getByRole('textbox', {
      name: 'Password',
      exact: true
    })
  ).toBeVisible();

  await expect(
    page.getByRole('textbox', {
      name: 'Confirm Password'
    })
  ).toBeVisible();

});
test('Register - Terms Not Accepted', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  await registerPage.enterAccountDetails(
    'rebin.test01@gmail.com',
    'rebin_test01',
    'Rebin@123',
    'Rebin@123'
  );

  await registerPage.clickNext();

  await page.getByRole('textbox', {
    name: 'First Name'
  }).fill('Rebin');

  await page.getByRole('textbox', {
    name: 'Last Name'
  }).fill('test');

  await page.getByRole('textbox', {
    name: 'Mobile Number'
  }).fill('9944509784');

  await page.getByRole('textbox', {
    name: 'Date of Birth'
  }).fill('1989-12-12');

  await page.getByRole('combobox').click();

  await page.getByRole('option', {
    name: /^Male$/,
    exact: true
  }).click();

  await page.getByRole('button', {
    name: 'COMPLETE REGISTRATION'
  }).click();

  await expect(
    page.getByText('You must agree to terms')
  ).toBeVisible();

});
test('Register - Complete Registration', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  await loginPage.openLoginPage();

  await page.getByRole('link', {
    name: 'Register here'
  }).click();

  const number = Date.now();

  await registerPage.enterAccountDetails(
    `rebin${number}@gmail.com`,
    `rebin${number}`,
    'Rebin@123',
    'Rebin@123'
  );

  await registerPage.clickNext();

  await page.getByRole('textbox', {
    name: 'First Name'
  }).fill('Rebin');

  await page.getByRole('textbox', {
    name: 'Last Name'
  }).fill('Test');

  const mobile =
  '9' + Math.floor(100000000 + Math.random() * 900000000);

await page.getByRole('textbox', {
  name: 'Mobile Number'
}).fill(mobile);

  await page.getByRole('textbox', {
    name: 'Date of Birth'
  }).fill('1989-12-12');

  await page.getByRole('combobox').click();

  await page.getByRole('option', {
    name: /^Male$/,
    exact: true
  }).click();

  await page.getByRole('checkbox').check();

  await page.getByRole('button', {
  name: 'COMPLETE REGISTRATION'
}).click();

await page.waitForURL(
  'https://mcq-exam-portal-v1.vercel.app/',
  {
    timeout: 30000
  }
);

await expect(page).toHaveURL(
  'https://mcq-exam-portal-v1.vercel.app/'
);

});