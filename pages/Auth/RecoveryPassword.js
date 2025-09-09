// pages/RecoverPasswordPage.js
const { expect } = require('@playwright/test');

/**
 * Page Object Model for the Recover Password page.
 * Handles actions and assertions for password recovery.
 */
class RecoverPasswordPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // ✅ Centralized selectors
    this.selectors = {
      email: '#email',
      recoverBtn: '[class*="btn btn-primary"]',
      successMsg: '#message',
      errorMsg: '#errorMessage'
    };

    // ✅ Locators
    this.emailInput = page.locator(this.selectors.email);
    this.recoverPasswordButton = page.locator(this.selectors.recoverBtn);
    this.successMessage = page.locator(this.selectors.successMsg);
    this.errorMessage = page.locator(this.selectors.errorMsg);
  }

  /**
   * Navigate to the recover password page
   */
  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/recover-password');
    await expect(this.page).toHaveURL(/.*recover-password/); // ✅ sanity check
  }

  /**
   * Fill the recover password form
   * @param {string} email - user email
   */
  async fillForm(email) {
    await this.emailInput.fill(email ?? '');
  }

  /**
   * Submit recovery request
   */
  async submit() {
    await expect(this.recoverPasswordButton).toBeEnabled();
    await this.recoverPasswordButton.click();
  }

  /**
   * Assertion: Verify success message
   */
  async expectSuccess(expectedText) {
    await expect(this.successMessage).toBeVisible();
    if (expectedText) {
      await expect(this.successMessage).toHaveText(expectedText);
    }
  }

  /**
   * Assertion: Verify error message
   */
  async expectError(expectedText) {
    await expect(this.errorMessage).toBeVisible();
    if (expectedText) {
      await expect(this.errorMessage).toContainText(expectedText);
    }
  }
}

module.exports = { RecoverPasswordPage };
