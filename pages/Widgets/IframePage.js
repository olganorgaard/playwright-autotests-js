// pages/IframePage.js
const { expect } = require('@playwright/test');

/**
 * POM for Iframe Page
 */
class IframePage {
  constructor(page) {
    this.page = page;
    this.locators = {
      iframe: page.frameLocator('#iframe'),
      inputInsideIframe: (name) => this.page.frameLocator('#iframe').locator(`input[name="${name}"]`),
      submitBtn: this.page.frameLocator('#iframe').locator('button[type="submit"]'),
      successMsg: this.page.frameLocator('#iframe').locator('#message')
    };
  }

  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/iframe');
    await expect(this.page).toHaveURL(/.*iframe/);
  }

  async fillFormInsideIframe(name, email) {
    await this.locators.inputInsideIframe('name').fill(name);
    await this.locators.inputInsideIframe('email').fill(email);
  }

  async submitForm() {
    await this.locators.submitBtn.click();
  }

  async expectSuccessMessage() {
    await expect(this.locators.successMsg).toBeVisible();
  }
}

module.exports = { IframePage };
