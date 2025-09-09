// tests/Widgets/WidgetsFlow.spec.js
const { test, expect } = require('../../utils/fixtures/customFixtures');

test.describe('Widgets Suite: Drag & Drop, Modal, Iframe, Slider', () => {

  test.beforeAll(() => {
    console.log('Starting Widgets Test Suite');
  });

  test.beforeEach(async ({ page }) => {
    // Global beforeEach can be used for any page-level setup if needed
    // Screenshot on failure is handled automatically in Playwright Reporter
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshotPath = testInfo.outputPath(`widgets-failure-${testInfo.title}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      await testInfo.attach('screenshot', { path: screenshotPath, contentType: 'image/png' });
    }
  });

  test.afterAll(() => {
    console.log('Completed Widgets Test Suite');
  });

  // ------------------ Drag & Drop ------------------
  test('Drag & Drop item into drop zone', async ({ dragDropPage }) => {
    await dragDropPage.navigate();
    await test.step('Perform drag & drop', async () => {
      await dragDropPage.performDragDrop();
    });
    await test.step('Verify item dropped', async () => {
      await dragDropPage.assertDropped();
    });
  });

  // ------------------ Modal ------------------
  test('Open modal and verify content', async ({ modalPage }) => {
    await modalPage.navigate();
    await test.step('Open modal', async () => {
      await modalPage.openModal();
    });
    await test.step('Verify modal title and body', async () => {
      await modalPage.assertContent({
        title: 'Modal Title',
        body: 'This is a modal example'
      });
    });
  });

  test('Close modal using X button', async ({ modalPage }) => {
    await modalPage.navigate();
    await modalPage.openModal();
    await modalPage.closeWithX();
  });

  test('Close modal using footer button', async ({ modalPage }) => {
    await modalPage.navigate();
    await modalPage.openModal();
    await modalPage.closeWithButton();
  });

  // ------------------ Iframe ------------------
  test('Fill and submit form inside iframe', async ({ iframePage }) => {
    await iframePage.navigate();
    await test.step('Fill form inside iframe', async () => {
      await iframePage.fillFormInsideIframe('Alice Tester', 'alice@example.com');
    });
    await test.step('Submit form and verify success', async () => {
      await iframePage.submitForm();
      await iframePage.expectSuccessMessage();
    });
  });

  // ------------------ Slider ------------------
  test('Move slider and verify value', async ({ sliderPage }) => {
    await sliderPage.navigate();
    await test.step('Set slider value', async () => {
      await sliderPage.setSliderValue(42);
    });
    await test.step('Verify slider value', async () => {
      await sliderPage.expectSliderValue(42);
    });
  });

});
