// pages/FormsPage.js
const { expect } = require('@playwright/test');

/**
 * POM for Forms Playground page
 * Handles form interactions and validations.
 */
class FormsPage {
  constructor(page) {
    this.page = page;
    this.locators = {
      name: page.locator('#name'),
      email: page.locator('#email'),
      age: page.locator('#age'),
      country: page.locator('#country'),
      genderMale: page.locator('#male'),
      genderFemale: page.locator('#female'),
      newsletter: page.locator('#newsletter'),
      submit: page.locator('button[type="submit"]'),
      successMsg: page.locator('#successMessage'),
      errorMsg: page.locator('#errorMessage')
    };
  }

  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/forms');
    await expect(this.page).toHaveURL(/.*forms/);
  }

  async fillForm({ name, email, age, country, gender, newsletter }) {
    if (name !== undefined) await this.locators.name.fill(name);
    if (email !== undefined) await this.locators.email.fill(email);
    if (age !== undefined) await this.locators.age.fill(String(age));
    if (country !== undefined) await this.locators.country.selectOption({ label: country });
    if (gender === 'male') await this.locators.genderMale.check();
    if (gender === 'female') await this.locators.genderFemale.check();
    if (newsletter) await this.locators.newsletter.check();
  }

  async submit() {
    await expect(this.locators.submit).toBeEnabled();
    await this.locators.submit.click();
  }

  async expectSuccess() {
    await expect(this.locators.successMsg).toBeVisible();
  }

  async expectError() {
    await expect(this.locators.errorMsg).toBeVisible();
  }
}

module.exports = { FormsPage };
