// pages/BugsFormPage.js
const { expect } = require('@playwright/test');

/**
 * Page Object Model for the Bugs Form page.
 * Encapsulates selectors, actions, and assertions for robust automation.
 */
class BugsFormPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // ✅ Centralized selectors
    this.selectors = {
      firstName: 'input[name="firstName"]',
      lastName: 'input[name="lastName"]',
      phone: 'input[name="phone"]',
      country: 'select[name="country"]',
      email: 'input[name="email"]',
      password: 'input[name="password"]',
      terms: 'input[type="checkbox"]',
      registerBtn: 'button[type="submit"]',
      successMsg: 'text=Thank you',
      errorMsg: '#errorMessage', // hypothetical error placeholder
    };

    // ✅ Locators
    this.firstNameInput = page.locator(this.selectors.firstName);
    this.lastNameInput = page.locator(this.selectors.lastName);
    this.phoneInput = page.locator(this.selectors.phone);
    this.countryDropdown = page.locator(this.selectors.country);
    this.emailInput = page.locator(this.selectors.email);
    this.passwordInput = page.locator(this.selectors.password);
    this.termsCheckbox = page.locator(this.selectors.terms);
    this.registerButton = page.locator(this.selectors.registerBtn);
    this.successMessage = page.locator(this.selectors.successMsg);
    this.errorMessage = page.locator(this.selectors.errorMsg);
  }

  /**
   * Navigate to the Bugs Form page
   */
  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/bugs-form');
    await expect(this.page).toHaveURL(/.*bugs-form/); // ✅ sanity check
  }

  /**
   * Fill the form with provided data
   * @param {Object} data - User details
   */
  async fillForm(data) {
    await this.firstNameInput.fill(data.firstName ?? '');
    await this.lastNameInput.fill(data.lastName ?? '');
    await this.phoneInput.fill(data.phone ?? '');
    await this.countryDropdown.selectOption({ label: data.country ?? '' });
    await this.emailInput.fill(data.email ?? '');
    await this.passwordInput.fill(data.password ?? '');

    if (data.agree) {
      await this.termsCheckbox.check();
    }
  }

  /**
   * Submit the form
   */
  async submit() {
    await expect(this.registerButton).toBeEnabled();
    await this.registerButton.click();
  }

  /**
   * Assertion: Verify success message is displayed
   */
  async expectSuccess(expectedText) {
    await expect(this.successMessage).toBeVisible();
    if (expectedText) {
      await expect(this.successMessage).toHaveText(expectedText);
    }
  }

  /**
   * Assertion: Verify error message is displayed
   */
  async expectError(expectedError) {
    await expect(this.errorMessage).toBeVisible();
    if (expectedError) {
      await expect(this.errorMessage).toContainText(expectedError);
    }
  }
}

module.exports = { BugsFormPage };
