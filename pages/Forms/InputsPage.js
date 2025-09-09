const { expect } = require('@playwright/test');

class InputsPage {
  constructor(page) {
    this.page = page;
    this.selectors = {
      checkboxes: 'input[type="checkbox"]',
      radios: 'input[type="radio"]'
    };

    this.checkboxes = page.locator(this.selectors.checkboxes);
    this.radios = page.locator(this.selectors.radios);
  }

  async navigateToCheckboxes() {
    await this.page.goto('https://qa-practice.netlify.app/checkboxes');
    await expect(this.page).toHaveURL(/.*checkboxes/);
  }

  async navigateToRadios() {
    await this.page.goto('https://qa-practice.netlify.app/radio-buttons');
    await expect(this.page).toHaveURL(/.*radio-buttons/);
  }

  async toggleCheckbox(index, shouldCheck = true) {
    const checkbox = this.checkboxes.nth(index);
    shouldCheck ? await checkbox.check() : await checkbox.uncheck();
    await expect(checkbox).toHaveJSProperty('checked', shouldCheck);
  }

  async selectRadio(index) {
    const radio = this.radios.nth(index);
    await radio.check();
    await expect(radio).toBeChecked();

    const checkedCount = await this.radios.evaluateAll(
      els => els.filter(e => e.checked).length
    );
    expect(checkedCount).toBe(1);
  }
}

module.exports = { InputsPage };
