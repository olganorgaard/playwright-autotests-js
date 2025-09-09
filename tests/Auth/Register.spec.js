// tests/Auth/Register.spec.js
const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../../pages/Auth/RegisterPage');
const { validUser, invalidUser } = require('../../utils/data/users');

test.describe('User Registration Flow - Senior QA Automation', () => {
  let registerPage;
  let user;

  test.beforeAll(async () => {
    console.log('📝 Starting Registration Test Suite');
  });

  test.beforeEach(async ({ page }) => {
    registerPage = new RegisterPage(page);

    // fresh user data for each run
    user = validUser();

    await test.step('Navigate to Registration page', async () => {
      await registerPage.navigate();
    });
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshotPath = testInfo.outputPath(`register-fail-${testInfo.title}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      await testInfo.attach('failure-screenshot', {
        path: screenshotPath,
        contentType: 'image/png',
      });
    }
  });

  test.afterAll(async () => {
    console.log('✅ Completed Registration Test Suite');
  });

  // ------------------------------
  // Positive: Valid registration
  // ------------------------------
  test('Should register successfully with valid data', async () => {
    await test.step('Fill registration form with valid user data', async () => {
      await registerPage.fillRegistrationForm(user);
      await registerPage.submitForm();
    });

    await test.step('Verify success response', async () => {
      await registerPage.expectSuccess('Registration successful. Please login.');
    });
  });

  // ------------------------------
  // Negative: Missing required fields
  // ------------------------------
  test('Should show errors when required fields are missing', async () => {
    await test.step('Fill registration form with empty data', async () => {
      await registerPage.fillRegistrationForm(invalidUser);
      await registerPage.submitForm();
    });

    await test.step('Verify error messages', async () => {
      await registerPage.expectError('First Name is required');
      await registerPage.expectError('Last Name is required');
      await registerPage.expectError('Email is required');
    });
  });

  // ------------------------------
  // Negative: Invalid email format
  // ------------------------------
  test('Should show validation error for invalid email format', async () => {
    await test.step('Fill form with invalid email format', async () => {
      const userData = { ...user, email: invalidUser.email };
      await registerPage.fillRegistrationForm(userData);
      await registerPage.submitForm();
    });

    await test.step('Verify invalid email error', async () => {
      await registerPage.expectError('Invalid email');
    });
  });

  // ------------------------------
  // Edge Case: Weak password
  // ------------------------------
  test('Should show validation error for weak password', async () => {
    await test.step('Fill form with weak password', async () => {
      const userData = { ...user, password: '123' }; // weak password
      await registerPage.fillRegistrationForm(userData);
      await registerPage.submitForm();
    });

    await test.step('Verify weak password error', async () => {
      await registerPage.expectError('Password must be at least 6 characters');
    });
  });
});
