// tests/Ecommerce/EcommerceFlow.spec.js
const { test, expect } = require('../../utils/fixtures/customFixtures');
const { validUser } = require('../../utils/data/users');
const { laptopName } = require('../../utils/data/products');

test.describe('E2E - Ecommerce Flow', () => {
  test('Register → Login → Add to Cart → Checkout', async ({
    registerPage,
    loginPage,
    productPage,
    cartPage,
    shippingPage
  }) => {
    const user = validUser();

    // --- Step 1: Register
    await test.step('Register new user', async () => {
      await registerPage.navigate();
      await registerPage.fillRegistrationForm(user);
      await registerPage.submitForm();
      await registerPage.expectSuccess('User registered successfully!');
    });

    // --- Step 2: Login
    await test.step('Login with new user', async () => {
      await loginPage.navigate();
      await loginPage.login({ email: user.email, password: user.password });
      await loginPage.expectLoginSuccess();
    });

    // --- Step 3: Add product to cart
    await test.step(`Add ${laptopName} to cart`, async () => {
      await productPage.navigate();
      await productPage.addProductToCart(laptopName);
      await productPage.goToCart();
      await cartPage.expectProductInCart(laptopName);
    });

    // --- Step 4: Checkout
    await test.step('Checkout with shipping details', async () => {
      await cartPage.checkout();
      await shippingPage.fillShipping({
        phone: user.phone,
        street: 'Main St 123',
        city: 'Warsaw',
        country: user.country
      });
      await shippingPage.submit();
      await shippingPage.expectOrderProcessed();
    });
  });
});
