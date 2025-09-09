const { expect } = require('@playwright/test');

/**
 * Page Object Model for Product Listing page
 * Handles product selection, adding to cart, and related assertions
 */
class ProductPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // ✅ Centralized selectors
    this.selectors = {
      productCard: '.card',
      productTitle: (name) => `//h5[contains(text(),"${name}")]`,
      addToCartButton: (name) => `//h5[contains(text(),"${name}")]/following-sibling::button`,
      cartLink: 'a[href*="cart"]',
      toastMessage: '#toast-container' // assuming site shows confirmation toast
    };
  }

  /**
   * Navigate to products page
   */
  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/ecommerce');
    await expect(this.page).toHaveURL(/.*ecommerce/);
  }

  /**
   * Add product to cart by name
   * @param {string} productName
   */
  async addProductToCart(productName) {
    await expect(this.page.locator(this.selectors.productTitle(productName))).toBeVisible();
    await this.page.locator(this.selectors.addToCartButton(productName)).click();
    // Optional: validate toast
    await expect(this.page.locator(this.selectors.toastMessage)).toBeVisible();
  }

  /**
   * Go to cart page
   */
  async goToCart() {
    await this.page.locator(this.selectors.cartLink).click();
    await expect(this.page).toHaveURL(/.*cart/);
  }
}

module.exports = { ProductPage };
