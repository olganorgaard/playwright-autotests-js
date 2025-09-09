const base = require('@playwright/test');

// -------------------- Page Objects --------------------
const { RegisterPage } = require('../../pages/Auth/RegisterPage');
const { LoginPage } = require('../../pages/Auth/LoginPage');
const { RecoverPasswordPage } = require('../../pages/Auth/RecoveryPassword');

const { ProductPage } = require('../../pages/Ecommerce/ProductPage');
const { CartPage } = require('../../pages/Ecommerce/CartPage');
const { ShippingPage } = require('../../pages/Ecommerce/ShippingPage');

const { TablesPage } = require('../../pages/elements/TablesPage');
const { CheckboxesPage } = require('../../pages/elements/CheckboxesPage');
const { RadioButtonsPage } = require('../../pages/elements/RadioButtonsPage');

const { InputsPage } = require('../../pages/Forms/InputsPage');
const { FormsPage } = require('../../pages/Forms/FormsPage');

const { BugsFormPage } = require('../../pages/misc/BugsFormPage');
const { DynamicPage } = require('../../pages/misc/DynamicPage');

const { DragDropPage } = require('../../pages/Widgets/DragDropPage');
const { ModalPage } = require('../../pages/Widgets/ModalPage');
const { IframePage } = require('../../pages/Widgets/IframePage');
const { SliderPage } = require('../../pages/Widgets/SliderPage');

const { FileUploadPage } = require('../../pages/Files/FileUploadPage');
const { FileDownloadPage } = require('../../pages/Files/FileDownloadPage');

// -------------------- Custom Fixtures --------------------
exports.test = base.test.extend({

  // ------------------ Auth ------------------
  registerPage: async ({ page }, use) => await use(new RegisterPage(page)),
  loginPage: async ({ page }, use) => await use(new LoginPage(page)),
  recoverPasswordPage: async ({ page }, use) => await use(new RecoverPasswordPage(page)),

  // ------------------ Ecommerce ------------------
  productPage: async ({ page }, use) => await use(new ProductPage(page)),
  cartPage: async ({ page }, use) => await use(new CartPage(page)),
  shippingPage: async ({ page }, use) => await use(new ShippingPage(page)),

  // ------------------ Elements ------------------
  tablesPage: async ({ page }, use) => await use(new TablesPage(page)),
  checkboxesPage: async ({ page }, use) => await use(new CheckboxesPage(page)),
  radioButtonsPage: async ({ page }, use) => await use(new RadioButtonsPage(page)),

  // ------------------ Forms ------------------
  inputsPage: async ({ page }, use) => await use(new InputsPage(page)),
  formsPage: async ({ page }, use) => await use(new FormsPage(page)),

  // ------------------ Misc ------------------
  bugsFormPage: async ({ page }, use) => await use(new BugsFormPage(page)),
  dynamicPage: async ({ page }, use) => await use(new DynamicPage(page)),

  // ------------------ Widgets ------------------
  dragDropPage: async ({ page }, use) => await use(new DragDropPage(page)),
  modalPage: async ({ page }, use) => await use(new ModalPage(page)),
  iframePage: async ({ page }, use) => await use(new IframePage(page)),
  sliderPage: async ({ page }, use) => await use(new SliderPage(page)),

  // ------------------ Files ------------------
  fileUploadPage: async ({ page }, use) => await use(new FileUploadPage(page)),
  fileDownloadPage: async ({ page }, use) => await use(new FileDownloadPage(page)),

  // ------------------ Auto screenshot on failure ------------------
  page: async ({ page }, use, testInfo) => {
    // Attach screenshot automatically on failure
    page.on('pageerror', (err) => console.error('Page error:', err));

    await use(page);

    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshotPath = testInfo.outputPath(`failure-${testInfo.title}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      await testInfo.attach('screenshot', { path: screenshotPath, contentType: 'image/png' });
    }
  },

});

// ------------------ Re-export expect ------------------
exports.expect = base.expect;
