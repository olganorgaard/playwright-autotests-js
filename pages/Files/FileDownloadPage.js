// pages/FileDownloadPage.js
const { expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

/**
 * POM for File Download Page
 */
class FileDownloadPage {
  constructor(page) {
    this.page = page;
    this.locators = {
      downloadBtn: page.locator('a:has-text("Download")')
    };
  }

  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/file-download');
    await expect(this.page).toHaveURL(/.*file-download/);
  }

  async downloadFile(downloadsPath, expectedFileName) {
    const [ download ] = await Promise.all([
      this.page.waitForEvent('download'),
      this.locators.downloadBtn.click()
    ]);

    const filePath = path.join(downloadsPath, expectedFileName);
    await download.saveAs(filePath);

    return filePath;
  }

  validateFileContent(filePath, expectedText) {
    const content = fs.readFileSync(filePath, 'utf-8');
    expect(content).toContain(expectedText);
  }
}

module.exports = { FileDownloadPage };
