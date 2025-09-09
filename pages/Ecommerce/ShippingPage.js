// pages/ShippingPage.js
const { expect } = require('@playwright/test');

/**
 * Page Object Model for Shipping / Checkout page
 * Covers form interactions, validations, and assertions
 */
class ShippingPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    //  Centralized selectors
    this.selectors = {
      phone: 'input[name="phone"]',
      street: 'input[name="street"]',
      city: 'input[name="city"]',
      country: 'select[name="country"]',
      submitOrder: 'button:has-text("Submit Order")',
      orderSummary: 'text=Shopping Cart',
      errorMsg: '.error-message' // assuming site shows errors with this class
    };

    // Locators
    this.phone = page.locator(this.selectors.phone);
    this.street = page.locator(this.selectors.street);
    this.city = page.locator(this.selectors.city);
    this.country = page.locator(this.selectors.country);
    this.submitOrder = page.locator(this.selectors.submitOrder);
    this.orderSummary = page.locator(this.selectors.orderSummary);
    this.errorMsg = page.locator(this.selectors.errorMsg);
  }

  /**
   * Fill out the shipping form
   */
  async fillShipping(data) {
    if (data.phone !== undefined) await this.phone.fill(data.phone);
    if (data.street !== undefined) await this.street.fill(data.street);
    if (data.city !== undefined) await this.city.fill(data.city);
    if (data.country !== undefined) {
      await this.country.selectOption({ label: data.country });
    }
  }

  /**
   * Submit order
   */
  async submit() {
    await expect(this.submitOrder).toBeEnabled();
    await this.submitOrder.click();
  }

  /**
   * Assertions
   */
  async expectOrderProcessed() {
    await expect(this.orderSummary).toBeVisible();
    await expect(this.page.locator('body')).toContainText('Shopping Cart');
  }

  async expectError(expectedText) {
    await expect(this.errorMsg).toBeVisible();
    if (expectedText) {
      await expect(this.errorMsg).toContainText(expectedText);
    }
  }
}

module.exports = { ShippingPage };
