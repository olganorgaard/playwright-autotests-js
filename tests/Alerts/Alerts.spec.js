const { test, expect } = require('../../utils/fixtures/customFixtures');
const { AlertPage } = require('../../pages/Alerts/AlertPage');

test.describe('Alert & Confirm Dialogs', () => {
  let alertPage;

  test.beforeAll(async () => {
    console.log('Starting Alerts Dialog Test Suite');
  });

  test.beforeEach(async ({ page }) => {
    alertPage = new AlertPage(page);
    await alertPage.navigate();
    await expect(page).toHaveURL(/.*alerts/); // sanity check
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshotPath = testInfo.outputPath(`failure-${testInfo.title}.png`);
      await page.screenshot({ path: screenshotPath });
      await testInfo.attach('screenshot', { path: screenshotPath, contentType: 'image/png' });
    }
  });

  test.afterAll(async () => {
    console.log('Completed Alerts Dialog Test Suite');
  });

  test('Handle simple alert', async () => {
    await alertPage.triggerAlertAndAccept();
    await expect(alertPage.alertButton).toBeVisible();
  });

  test('Handle confirm dialog - accept', async () => {
    await alertPage.triggerConfirmAndAccept();
    await expect(alertPage.confirmButton).toBeVisible();
  });

  test('Handle confirm dialog - dismiss', async () => {
    await alertPage.triggerConfirmAndDismiss();
    await expect(alertPage.confirmButton).toBeVisible();
  });
});
