// tests/Auth/RecoveryPassword.spec.js
const { test } = require('../../utils/fixtures/customFixtures');
const { RecoverPasswordPage } = require('../../pages/Auth/RecoveryPassword');

test.describe('Password Recovery Flow', () => {
  test('Recover password successfully with valid email', async ({ page }) => {
    const recoverPage = new RecoverPasswordPage(page);

    await recoverPage.navigate();
    await recoverPage.fillForm('validuser@test.com');
    await recoverPage.submit();

    await recoverPage.expectSuccess('Password recovery email sent successfully');
  });

  test('Show validation error when email is missing', async ({ page }) => {
    const recoverPage = new RecoverPasswordPage(page);

    await recoverPage.navigate();
    await recoverPage.fillForm('');
    await recoverPage.submit();

    await recoverPage.expectError('Email is required');
  });

  test('Display error for invalid email format', async ({ page }) => {
    const recoverPage = new RecoverPasswordPage(page);

    await recoverPage.navigate();
    await recoverPage.fillForm('not-an-email');
    await recoverPage.submit();

    await recoverPage.expectError('Invalid email');
  });

  test('Show error for unregistered email', async ({ page }) => {
    const recoverPage = new RecoverPasswordPage(page);

    await recoverPage.navigate();
    await recoverPage.fillForm('unknown@test.com');
    await recoverPage.submit();

    await recoverPage.expectError('Email not found');
  });
});
