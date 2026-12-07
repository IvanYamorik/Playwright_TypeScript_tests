import test, { test as setup, expect } from '@playwright/test';

//Data-driven approach to test negative scenarios in 1 test using different test data

[
  {
    username: '12',
    errorMessage: 'username is too short (minimum is 3 characters)',
    isErrorDisplayed: true,
  },
  {
    username: '123',
    errorMessage: 'username',
    isErrorDisplayed: false,
  },
  {
    username: '12345678901234567890',
    errorMessage: 'username',
    isErrorDisplayed: false,
  }, //20 chars
  {
    username: '123456789012345678901',
    errorMessage: 'username is too long (maximum is 20 characters)',
    isErrorDisplayed: true,
  }, //21 chars
].forEach(({ username, errorMessage, isErrorDisplayed }) => {
  test(`Error message test during sign up ${username}`, async ({ page }) => {
    // Perform authentication steps. Replace these actions with your own.
    await page.goto('https://conduit.bondaracademy.com/');
    await page.getByRole('link', { name: ' Sign up ' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill(username);
    await page.getByRole('textbox', { name: 'Email' }).fill('12');
    await page.getByRole('textbox', { name: 'Password' }).fill('12');
    await page.getByRole('button', { name: 'Sign up' }).click();
    if (isErrorDisplayed) {
      await expect(page.locator('.error-messages')).toContainText(errorMessage);
    } else {
      await expect(page.locator('.error-messages')).not.toContainText(errorMessage);
    }
  });
});

// email is invalid
// username is too short (minimum is 3 characters)
// password is too short (minimum is 8 characters)
// username is too long (maximum is 20 characters)
[
  {
    email: '12',
    errorMessage: 'email is invalid',
    isErrorDisplayed: true,
  },
  {
    email: '12345678',
    errorMessage: 'email is invalid',
    isErrorDisplayed: true,
  },
  {
    email: '_',
    errorMessage: 'email is invalid',
    isErrorDisplayed: true,
  },
  {
    email: '@',
    errorMessage: 'email',
    isErrorDisplayed: false,
  }, //@ valid char
  {
    email: 'asdfgh$!%#',
    errorMessage: 'email is invalid',
    isErrorDisplayed: true,
  }, //special chars without @
].forEach(({ email, errorMessage, isErrorDisplayed }) => {
  test(`Error message sign up test email ${email}`, async ({ page }) => {
    await page.goto('https://conduit.bondaracademy.com/');
    await page.getByRole('link', { name: ' Sign up ' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('123'); //valid
    await page.getByRole('textbox', { name: 'Email' }).fill(email);
    await page.getByRole('textbox', { name: 'Password' }).fill('12');
    await page.getByRole('button', { name: 'Sign up' }).click();
    if (isErrorDisplayed) {
      await expect(page.locator('.error-messages')).toContainText(errorMessage);
    } else {
      await expect(page.locator('.error-messages')).not.toContainText(errorMessage);
    }
  });
});

[
  {
    password: '1',
    errorMessage: 'password is too short (minimum is 8 characters)',
    isErrorDisplayed: true,
  },
  {
    password: '!@#4',
    errorMessage: 'password is too short (minimum is 8 characters)',
    isErrorDisplayed: true,
  },
  {
    password: '1234567',
    errorMessage: 'password is too short (minimum is 8 characters)',
    isErrorDisplayed: true,
  }, //7 chars
  {
    password: '12345678',
    errorMessage: 'password',
    isErrorDisplayed: false,
  }, //8 chars
  {
    password: '123456789',
    errorMessage: 'password',
    isErrorDisplayed: false,
  }, //9 chars
].forEach(({ password, errorMessage, isErrorDisplayed }) => {
  test(`Error message test during sign up input ${password}`, async ({ page }) => {
    await page.goto('https://conduit.bondaracademy.com/');
    await page.getByRole('link', { name: ' Sign up ' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('123');
    await page.getByRole('textbox', { name: 'Email' }).fill('12');
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByRole('button', { name: 'Sign up' }).click();
    if (isErrorDisplayed) {
      await expect(page.locator('.error-messages')).toContainText(errorMessage);
    } else {
      await expect(page.locator('.error-messages')).not.toContainText(errorMessage);
    }
  });
});
