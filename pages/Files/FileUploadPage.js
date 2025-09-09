// pages/FileUploadPage.js
const { expect } = require('@playwright/test');
const path = require('path');

/**
 * POM for File Upload Page
 */
class FileUploadPage {
  constructor(page) {
    this.page = page;
    this.locators = {
      fileInput: page.locator('input[type="file"]'),
      uploadBtn: page.locator('button:has-text("Upload")'),
      successMsg: page.locator('#message')
    };
  }

  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/file-upload');
    await expect(this.page).toHaveURL(/.*file-upload/);
  }

  async uploadFile(fileName) {
    const filePath = path.resolve(__dirname, `../resources/${fileName}`);
    await this.locators.fileInput.setInputFiles(filePath);
    await this.locators.uploadBtn.click();
  }

  async expectUploadSuccess(expectedText) {
    await expect(this.locators.successMsg).toBeVisible();
    if (expectedText) {
      await expect(this.locators.successMsg).toHaveText(expectedText);
    }
  }
}

module.exports = { FileUploadPage };
