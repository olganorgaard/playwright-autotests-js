// tests/Forms/Inputs.spec.js
const { test, expect } = require('../../utils/fixtures/customFixtures');

test.describe('Inputs: Checkboxes & Radios', () => {
  test('should allow single & multiple checkbox selection', async ({ inputsPage }) => {
    await inputsPage.navigateToCheckboxes();

    await test.step('Check first two checkboxes', async () => {
      await inputsPage.toggleCheckbox(0, true);
      await inputsPage.toggleCheckbox(1, true);
    });

    await test.step('Uncheck the first checkbox', async () => {
      await inputsPage.toggleCheckbox(0, false);
    });
  });

  test('should allow only one radio button to be selected at a time', async ({ inputsPage }) => {
    await inputsPage.navigateToRadios();

    await test.step('Select first radio button', async () => {
      await inputsPage.selectRadio(0);
    });

    await test.step('Select second radio button (ensures first is unselected)', async () => {
      await inputsPage.selectRadio(1);
    });
  });
});
