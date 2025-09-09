const { expect } = require('@playwright/test');

class RegisterPage {
  constructor(page) {
    this.page = page;
    this.selectors = {
      firstName: '#firstName',
      lastName: '#lastName',
      email: '#email',
      password: '#password',
      registerBtn: 'button[type="submit"]',
      successMsg: '#successMessage',
      errorMsg: '#errorMessage',
    };

    this.firstNameInput = page.locator(this.selectors.firstName);
    this.lastNameInput = page.locator(this.selectors.lastName);
    this.emailInput = page.locator(this.selectors.email);
    this.passwordInput = page.locator(this.selectors.password);
    this.registerButton = page.locator(this.selectors.registerBtn);
    this.successMessage = page.locator(this.selectors.successMsg);
    this.errorMessage = page.locator(this.selectors.errorMsg);
  }

  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/register');
    await expect(this.page).toHaveURL(/.*register/);
  }

  async fillRegistrationForm(user) {
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
  }

  async submitForm() {
    await this.registerButton.click();
  }

  async expectSuccess(expectedText) {
    await expect(this.successMessage).toBeVisible();
    if (expectedText) await expect(this.successMessage).toHaveText(expectedText);
  }

  async expectError(expectedText) {
    await expect(this.errorMessage).toBeVisible();
    if (expectedText) await expect(this.errorMessage).toHaveText(expectedText);
  }
}

module.exports = { RegisterPage };
