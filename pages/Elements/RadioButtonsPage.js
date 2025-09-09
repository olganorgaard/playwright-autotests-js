const { expect } = require('@playwright/test');

class RadioButtonsPage {
  constructor(page) {
    this.page = page;
    this.radios = page.locator('input[type="radio"]');
  }

  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/radio-buttons');
    await expect(this.page).toHaveURL(/.*radio-buttons/);
  }

  async selectRadio(index) {
    const radio = this.radios.nth(index);
    await radio.check();
    await expect(radio).toBeChecked();

    // Verify only one radio is active
    const countChecked = await this.radios.evaluateAll(
      (els) => els.filter((e) => e.checked).length
    );
    expect(countChecked).toBe(1);
  }
}

module.exports = { RadioButtonsPage };
