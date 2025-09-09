// tests/Forms/Forms.spec.js
const { test, expect } = require('../../utils/fixtures/customFixtures');

const validData = {
  name: 'John Doe',
  email: 'john@example.com',
  age: 30,
  country: 'Canada',
  gender: 'male',
  newsletter: true
};

const invalidData = {
  name: '',
  email: 'invalid-email',
  age: '',
  country: 'USA',
  gender: 'female'
};

test.describe('Forms Playground', () => {
  test.beforeEach(async ({ formsPage }) => {
    await test.step('Navigate to Forms page', async () => {
      await formsPage.navigate();
    });
  });

  test('Valid form submission should succeed', async ({ formsPage }) => {
    await test.step('Fill form with valid data', async () => {
      await formsPage.fillForm(validData);
    });

    await test.step('Submit form', async () => {
      await formsPage.submit();
    });

    await test.step('Verify success message', async () => {
      await formsPage.expectSuccess();
    });
  });

  test('Invalid form submission should show error', async ({ formsPage }) => {
    await test.step('Fill form with invalid data', async () => {
      await formsPage.fillForm(invalidData);
    });

    await formsPage.submit();

    await test.step('Verify error message', async () => {
      await formsPage.expectError();
    });
  });

  test('Checkbox, radio, and dropdown validations', async ({ formsPage }) => {
    await formsPage.fillForm(validData);

    await test.step('Verify gender selected', async () => {
      await expect(formsPage.locators.genderMale).toBeChecked();
    });

    await test.step('Verify newsletter checkbox is checked', async () => {
      await expect(formsPage.locators.newsletter).toBeChecked();
    });

    await test.step('Verify dropdown selection', async () => {
      await expect(formsPage.locators.country).toHaveValue('Canada');
    });
  });
});
