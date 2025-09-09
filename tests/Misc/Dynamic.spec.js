// tests/misc/Dynamic.spec.js
const { test } = require('../../utils/fixtures/customFixtures');

test.describe('Dynamic Elements', () => {
  test.beforeEach(async ({ dynamicPage }) => {
    await dynamicPage.navigate();
  });

  test('should wait until dynamic element appears after load', async ({ dynamicPage }) => {
    await dynamicPage.triggerLoad();
    await dynamicPage.waitForDynamicContent();
  });

  test('should verify spinner disappears after load completes', async ({ dynamicPage }) => {
    await dynamicPage.triggerLoad();
    await dynamicPage.assertSpinnerGone();
  });
});
