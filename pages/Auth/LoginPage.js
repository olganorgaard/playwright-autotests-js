// pages/Auth/LoginPage.js
const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.url = '/auth_ecommerce'; // adjust to your app’s login URL
    this.emailField = page.locator('#email');      // adjust selectors
    this.passwordField = page.locator('#password');
    this.submitButton = page.locator('#login-btn');
    this.errorMessage = page.locator('.error-message'); // adjust selector
  }

  async navigate() {
    await this.page.goto(this.url);
  }

  async login({ email, password }) {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.submitButton.click();
  }

  async expectLoginSuccess() {
    await this.page.waitForURL(/dashboard|home/); // adjust to your success URL
  }

  async expectLoginFailure() {
    await expect(this.errorMessage).toBeVisible();
  }

  getErrorMessageLocator() {
    return this.errorMessage;
  }
}

module.exports = { LoginPage };
