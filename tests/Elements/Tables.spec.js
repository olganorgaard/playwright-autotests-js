// tests/Tables/Tables.spec.js
const { test } = require('../../utils/fixtures/customFixtures');

test.describe('Tables - Data Validation', () => {
  test.beforeAll(async () => {
    console.log('📊 Starting Tables Test Suite');
  });

  test.afterAll(async () => {
    console.log('✅ Completed Tables Test Suite');
  });

  // -------------------------------------------
  // Sorting
  // -------------------------------------------
  test('Verify sorting by Name column', async ({ tablesPage }) => {
    await tablesPage.navigate();

    await test.step('Sort by Name column', async () => {
      await tablesPage.sortByColumn('Name');
    });

    await test.step('Validate rows are sorted', async () => {
      await tablesPage.expectSortedBy(1); // column index 1 = "Name"
    });
  });

  // -------------------------------------------
  // Filtering reduces rows
  // -------------------------------------------
  test('Verify filtering reduces row count', async ({ tablesPage }) => {
    await tablesPage.navigate();
    const before = await tablesPage.rowCount();

    await test.step('Apply filter "John"', async () => {
      await tablesPage.filter('John');
    });

    await test.step('Row count should be less or equal', async () => {
      await tablesPage.expectFilteredRowCountLessOrEqual(before);
    });
  });

  // -------------------------------------------
  // Filtering shows specific row
  // -------------------------------------------
  test('Validate specific row exists after filtering', async ({ tablesPage }) => {
    await tablesPage.navigate();

    await test.step('Apply filter "Jane"', async () => {
      await tablesPage.filter('Jane');
    });

    await test.step('Row with "Jane" should exist', async () => {
      await tablesPage.expectRowContains('Jane');
    });
  });

  // -------------------------------------------
  // Filtering with invalid term shows 0 rows
  // -------------------------------------------
  test('Row count should be 0 when filtering non-existing value', async ({ tablesPage }) => {
    await tablesPage.navigate();
    const before = await tablesPage.rowCount();

    await test.step('Apply filter with non-existing value', async () => {
      await tablesPage.filter('NotExistingUserXYZ');
    });

    await test.step('Expect no rows', async () => {
      await tablesPage.expectNoRows();
      const after = await tablesPage.rowCount();
      expect(after).not.toBe(before);
    });
  });
});
