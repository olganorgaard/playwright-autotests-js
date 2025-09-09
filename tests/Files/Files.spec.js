// tests/Files/Files.spec.js
const { test } = require('../../utils/fixtures/customFixtures');

test.describe('File Operations (Upload + Download)', () => {
  test.beforeAll(async () => {
    console.log('📂 Starting File Operations Suite');
  });

  test.afterAll(async () => {
    console.log('✅ Completed File Operations Suite');
  });

  test('Upload file and validate success', async ({ fileUploadPage }) => {
    await fileUploadPage.navigate();

    await test.step('Upload sample file', async () => {
      await fileUploadPage.uploadFile('sample.txt');
    });

    await test.step('Validate success message', async () => {
      await fileUploadPage.expectUploadSuccess('File uploaded successfully');
    });
  });

  test('Download file and validate content', async ({ fileDownloadPage, tmpDir }) => {
    await fileDownloadPage.navigate();

    let filePath;
    await test.step('Download file', async () => {
      filePath = await fileDownloadPage.downloadFile(tmpDir, 'download.txt');
    });

    await test.step('Validate file content', async () => {
      fileDownloadPage.validateFileContent(filePath, 'This is a sample file');
    });
  });
});
