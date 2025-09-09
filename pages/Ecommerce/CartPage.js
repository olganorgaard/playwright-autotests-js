const { expect } = require('@playwright/test');

/**
 * Page Object Model for Cart page
 * Covers cart validations and navigation to checkout
 */
class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.selectors = {
      cartTable: '#cart',
      cartItemRow: (productName) => `//td[contains(text(),"${productName}")]`,
      checkoutBtn: 'button:has-text("Checkout")',
      emptyCartMsg: 'text=Your cart is empty'
    };

    this.cartTable = page.locator(this.selectors.cartTable);
    this.checkoutButton = page.locator(this.selectors.checkoutBtn);
    this.emptyCartMessage = page.locator(this.selectors.emptyCartMsg);
  }

  /**
   * Assertion: Validate product exists in cart
   */
  async expectProductInCart(productName) {
    await expect(this.page.locator(this.selectors.cartItemRow(productName))).toBeVisible();
  }

  /**
   * Assertion: Validate cart is empty
   */
  async expectCartEmpty() {
    await expect(this.emptyCartMessage).toBeVisible();
  }

  /**
   * Proceed to checkout
   */
  async checkout() {
    await expect(this.checkoutButton).toBeEnabled();
    await this.checkoutButton.click();
    await expect(this.page).toHaveURL(/.*shipping/);
  }
}

module.exports = { CartPage };
