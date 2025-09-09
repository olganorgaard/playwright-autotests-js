// tests/Ecommerce/Shipping.spec.js
const { test, expect } = require('../../utils/fixtures/customFixtures');
const { validUser, edgeCases } = require('../../utils/data/users');
const { laptopName, phoneName } = require('../../utils/data/products');

test.describe('Shipping / Checkout Flow', () => {
  test.beforeAll(async () => {
    console.log('Starting Shipping Flow Test Suite');
  });

  test.afterAll(async () => {
    console.log('Completed Shipping Flow Test Suite');
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshotPath = testInfo.outputPath(`shipping-fail-${testInfo.title}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      await testInfo.attach('failure-screenshot', {
        path: screenshotPath,
        contentType: 'image/png',
      });
    }
  });

  // -------------------------------------------
  // Positive: Successful checkout
  // -------------------------------------------
  test('Should complete shipping with valid details', async ({ shippingPage, productPage, cartPage }) => {
    const user = validUser();

    await test.step('Add product to cart', async () => {
      await productPage.navigate();
      await productPage.addProductToCart(laptopName);
      await cartPage.expectProductInCart(laptopName);
    });

    await test.step('Fill shipping form', async () => {
      await shippingPage.navigate();
      await shippingPage.fillShipping({
        phone: user.phone,
        street: '221B Baker Street',
        city: 'London',
        country: user.country,
      });
    });

    await test.step('Submit and verify order summary', async () => {
      await shippingPage.submit();
      await shippingPage.expectOrderProcessed();
    });
  });

  // -------------------------------------------
  // Negative: Missing phone
  // -------------------------------------------
  test('Should show error when phone is missing', async ({ shippingPage }) => {
    await shippingPage.navigate();
    await shippingPage.fillShipping({
      phone: '',
      street: '742 Evergreen Terrace',
      city: 'Springfield',
      country: 'United States of America',
    });

    await shippingPage.submit();
    await shippingPage.expectError('Phone number is required');
  });

  // -------------------------------------------
  // Negative: Invalid phone number
  // -------------------------------------------
  test('Should reject invalid phone number format', async ({ shippingPage }) => {
    await shippingPage.navigate();
    await shippingPage.fillShipping({
      phone: edgeCases.weakPassword, // reusing invalid short string as phone
      street: 'Wall Street',
      city: 'New York',
      country: 'United States of America',
    });

    await shippingPage.submit();
    await shippingPage.expectError('Invalid phone number');
  });

  // -------------------------------------------
  // Edge Case: Empty city
  // -------------------------------------------
  test('Should display error when city is not provided', async ({ shippingPage }) => {
    const user = validUser();

    await shippingPage.navigate();
    await shippingPage.fillShipping({
      phone: user.phone,
      street: 'Random Street',
      city: '',
      country: 'Canada',
    });

    await shippingPage.submit();
    await shippingPage.expectError('City is required');
  });
});
