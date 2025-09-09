// tests/Ecommerce/AuthShipping.spec.js
const { test, expect } = require('../../utils/fixtures/customFixtures');
const { invalidUser } = require('../../utils/data/users');

test.describe('E-commerce Auth & Shipping Flow', () => {
  test.beforeAll(async () => {
    console.log('Starting E-commerce Auth & Shipping Suite');
  });

  test.afterAll(async () => {
    console.log('Completed E-commerce Auth & Shipping Suite');
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshotPath = testInfo.outputPath(`failure-${testInfo.title}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      await testInfo.attach('failure-screenshot', {
        path: screenshotPath,
        contentType: 'image/png',
      });
    }
  });

  // --------------------------------------------------
  // Positive: Admin user logs in and completes shipping
  // --------------------------------------------------
  test('Login with valid admin and complete shipping form', async ({ loginPage, shippingPage }) => {
    await test.step('Login as admin', async () => {
      await loginPage.navigate();
      await loginPage.login({ email: 'admin@admin.com', password: 'admin123' });
      await loginPage.expectLoginSuccess();
    });

    await test.step('Fill shipping form and submit order', async () => {
      await shippingPage.navigate();
      await shippingPage.fillShipping({
        phone: '0987654321',
        street: '123 Main St',
        city: 'Metropolis',
        country: 'Canada'
      });
      await shippingPage.submit();
      await shippingPage.expectOrderProcessed();
    });
  });

  // --------------------------------------------------
  // Negative: Login should fail with invalid credentials
  // --------------------------------------------------
  test('Login should fail with invalid credentials', async ({ loginPage }) => {
    const badUser = invalidUser();

    await test.step('Attempt login with wrong credentials', async () => {
      await loginPage.navigate();
      await loginPage.login({ email: 'admin@admin.com', password: badUser.password });
    });

    await test.step('Verify login failure', async () => {
      await loginPage.expectLoginFailure();
      await expect(loginPage.getErrorMessageLocator()).toContainText('Bad credentials!');
    });
  });
});
