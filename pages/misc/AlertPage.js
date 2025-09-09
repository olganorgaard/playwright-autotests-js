class AlertPage {
  constructor(page) {
    this.page = page;
    this.url = 'https://qa-practice.netlify.app/alerts';
    this.alertButton = page.locator('#alert-btn');
    this.confirmButton = page.locator('#confirm-btn');
  }

  async navigate() {
    await this.page.goto(this.url);
  }

  async triggerAlertAndAccept() {
    this.page.once('dialog', async (dialog) => {
      console.log(`Alert message: ${dialog.message()}`);
      await dialog.accept();
    });
    await this.alertButton.click();
  }

  async triggerConfirmAndAccept() {
    this.page.once('dialog', async (dialog) => {
      console.log(`Confirm message: ${dialog.message()}`);
      await dialog.accept();
    });
    await this.confirmButton.click();
  }

  async triggerConfirmAndDismiss() {
    this.page.once('dialog', async (dialog) => {
      console.log(`Confirm message: ${dialog.message()}`);
      await dialog.dismiss();
    });
    await this.confirmButton.click();
  }
}

module.exports = { AlertPage };
