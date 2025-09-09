// tests/BugsForm/BugsForm.spec.js
const { test, expect } = require('../../utils/fixtures/customFixtures');

test.describe('Bugs Form', () => {
  test.beforeAll(async () => {
    console.log('Starting Bugs Form Test Suite');
  });

  test.beforeEach(async ({ bugsFormPage }) => {
    await bugsFormPage.navigate();
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshotPath = testInfo.outputPath(`failure-${testInfo.title}.png`);
      await page.screenshot({ path: screenshotPath });
      await testInfo.attach('screenshot', { path: screenshotPath, contentType: 'image/png' });
    }
  });

  test.afterAll(async () => {
    console.log('Completed Bugs Form Test Suite');
  });

  test('Positive registration flow', async ({ bugsFormPage }) => {
    await test.step('Fill valid registration data', async () => {
      await bugsFormPage.fillForm({
        firstName: 'Alice',
        lastName: 'Tester',
        phone: '1234567890',
        country: 'United States of America',
        email: 'alice@test.com',
        password: 'password1',
        agree: true
      });
      await expect(bugsFormPage.registerButton).toBeEnabled();
    });

    await test.step('Submit and verify success', async () => {
      await bugsFormPage.submit();
      await bugsFormPage.expectSuccess();
    });
  });

  test('Should fail registration when phone is missing', async ({ bugsFormPage }) => {
    await test.step('Fill form without phone number', async () => {
      await bugsFormPage.fillForm({
        firstName: 'Bob',
        lastName: 'Tester',
        phone: '',
        country: 'Canada',
        email: 'bob@test.com',
        password: 'password2',
        agree: true
      });
      await expect(bugsFormPage.registerButton).toBeEnabled();
    });

    await test.step('Submit and verify error state', async () => {
      await bugsFormPage.submit();
      await bugsFormPage.expectError('Phone number is required');
      await expect(bugsFormPage.successMessage).toHaveCount(0);
    });
  });
});
