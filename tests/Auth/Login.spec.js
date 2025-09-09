const { test, expect } = require('../../utils/fixtures/customFixtures');
const { validUser, invalidUser, edgeCases } = require('../../utils/data/users');

test.describe('Authentication → Login Flow', () => {
  test('Login with valid user', async ({ loginPage, registerPage }) => {
    const user = validUser();

    await test.step('Register user', async () => {
      await registerPage.navigate();
      await registerPage.fillRegistrationForm(user);
      await registerPage.submitForm();
      await registerPage.expectSuccess();
    });

    await test.step('Login user', async () => {
      await loginPage.navigate();
      await loginPage.login({ email: user.email, password: user.password });
      await loginPage.expectLoginSuccess();
    });
  });

  test('Login with invalid credentials', async ({ loginPage }) => {
    const user = invalidUser();

    await loginPage.navigate();
    await loginPage.login({ email: user.email, password: user.password });
    await loginPage.expectLoginFailure();
    await expect(loginPage.getErrorMessageLocator()).toContainText('Bad credentials!');
  });

  test('Login with unregistered email', async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login({
      email: edgeCases.unregisteredEmail,
      password: 'SomePassword123!'
    });
    await loginPage.expectLoginFailure();
  });
});
