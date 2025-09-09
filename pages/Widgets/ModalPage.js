const { expect } = require('@playwright/test');

class ModalPage {
  constructor(page) {
    this.page = page;
    this.selectors = {
      openBtn: '#open-modal',
      modal: '.modal-content',
      closeX: '.modal-header button.close',
      closeBtn: '.modal-footer button:has-text("Close")',
      title: '.modal-title',
      body: '.modal-body'
    };

    this.openBtn = page.locator(this.selectors.openBtn);
    this.modal = page.locator(this.selectors.modal);
    this.closeX = page.locator(this.selectors.closeX);
    this.closeBtn = page.locator(this.selectors.closeBtn);
    this.title = page.locator(this.selectors.title);
    this.body = page.locator(this.selectors.body);
  }

  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/modal');
    await expect(this.page).toHaveURL(/.*modal/);
  }

  async openModal() {
    await expect(this.openBtn).toBeVisible();
    await this.openBtn.click();
    await expect(this.modal).toBeVisible();
  }

  async assertContent({ title, body }) {
    if (title) await expect(this.title).toHaveText(title);
    if (body) await expect(this.body).toContainText(body);
  }

  async closeWithX() {
    await this.closeX.click();
    await expect(this.modal).toBeHidden();
  }

  async closeWithButton() {
    await this.closeBtn.click();
    await expect(this.modal).toBeHidden();
  }
}

module.exports = { ModalPage };
