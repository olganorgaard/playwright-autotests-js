const { expect } = require('@playwright/test');

class DynamicPage {
  constructor(page) {
    this.page = page;
    this.selectors = {
      loadBtn: '#load-btn',
      dynamicText: '#loaded-text',
      spinner: '#loading-spinner'
    };

    this.loadBtn = page.locator(this.selectors.loadBtn);
    this.dynamicText = page.locator(this.selectors.dynamicText);
    this.spinner = page.locator(this.selectors.spinner);
  }

  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/dynamic');
    await expect(this.page).toHaveURL(/.*dynamic/);
  }

  async triggerLoad() {
    await this.loadBtn.click();
    await expect(this.spinner).toBeVisible();
  }

  async waitForDynamicContent() {
    await expect(this.dynamicText).toBeVisible({ timeout: 5000 });
  }

  async assertSpinnerGone() {
    await expect(this.spinner).toBeHidden({ timeout: 5000 });
  }
}

module.exports = { DynamicPage };
