const { expect } = require('@playwright/test');

class CheckboxesPage {
  constructor(page) {
    this.page = page;
    this.checkboxes = page.locator('input[type="checkbox"]');
  }

  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/checkboxes');
    await expect(this.page).toHaveURL(/.*checkboxes/);
  }

  async selectCheckbox(index) {
    const checkbox = this.checkboxes.nth(index);
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }

  async unselectCheckbox(index) {
    const checkbox = this.checkboxes.nth(index);
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
  }
}

module.exports = { CheckboxesPage };
