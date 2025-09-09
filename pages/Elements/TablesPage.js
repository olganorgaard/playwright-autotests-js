// pages/elements/TablesPage.js
const { expect } = require('@playwright/test');

/**
 * Page Object Model for Tables Page
 * Provides actions and assertions for sorting, filtering, and validation.
 */
class TablesPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.locators = {
      table: page.locator('table'),
      rows: page.locator('table tbody tr'),
      searchInput: page.locator('#searchBox'),
      columnHeader: (colName) => page.locator(`th:has-text("${colName}")`),
      cell: (row, col) =>
        page.locator(`table tbody tr:nth-child(${row}) td:nth-child(${col})`),
    };
  }

  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/table');
    await expect(this.page).toHaveURL(/.*table/);
    await expect(this.locators.table).toBeVisible();
  }

  async rowCount() {
    return await this.locators.rows.count();
  }

  async filter(searchText) {
    await this.locators.searchInput.fill(searchText);
  }

  async sortByColumn(colName) {
    await this.locators.columnHeader(colName).click();
  }

  async getCellText(rowIndex, colIndex) {
    return (await this.locators.cell(rowIndex, colIndex).textContent()).trim();
  }

  // ----------------------
  // Assertions
  // ----------------------
  async expectRowContains(text) {
    await expect(this.locators.rows).toContainText(text);
  }

  async expectSortedBy(colIndex) {
    const rowCount = await this.rowCount();
    if (rowCount < 2) return;

    const first = await this.getCellText(1, colIndex);
    const second = await this.getCellText(2, colIndex);
    expect(first.localeCompare(second)).toBeLessThanOrEqual(0);
  }

  async expectFilteredRowCountLessOrEqual(before) {
    const after = await this.rowCount();
    expect(after).toBeLessThanOrEqual(before);
  }

  async expectNoRows() {
    await expect(this.locators.rows).toHaveCount(0);
  }
}

module.exports = { TablesPage };
