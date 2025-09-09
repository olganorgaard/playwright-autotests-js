// pages/SliderPage.js
const { expect } = require('@playwright/test');

/**
 * POM for Slider Page
 */
class SliderPage {
  constructor(page) {
    this.page = page;
    this.locators = {
      slider: page.locator('input[type="range"]'),
      value: page.locator('#value')
    };
  }

  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/slider');
    await expect(this.page).toHaveURL(/.*slider/);
  }

  async setSliderValue(value) {
    await this.locators.slider.fill(String(value));
  }

  async expectSliderValue(expectedValue) {
    await expect(this.locators.value).toHaveText(String(expectedValue));
  }
}

module.exports = { SliderPage };
