const { expect } = require('@playwright/test');

class DragDropPage {
  constructor(page) {
    this.page = page;
    this.selectors = {
      dragItem: '#drag-item',
      dropZone: '#drop-zone'
    };

    this.dragItem = page.locator(this.selectors.dragItem);
    this.dropZone = page.locator(this.selectors.dropZone);
  }

  async navigate() {
    await this.page.goto('https://qa-practice.netlify.app/drag-and-drop');
    await expect(this.page).toHaveURL(/.*drag-and-drop/);
  }

  async performDragDrop() {
    await this.dragItem.dragTo(this.dropZone);
  }

  async assertDropped() {
    await expect(this.dropZone).toContainText('Dropped!');
  }
}

module.exports = { DragDropPage };
