class ProductPage {
  constructor(page) {
    this.page = page;
    this.addToCartButton = page.getByRole('link', { name: 'Add to cart' });
  }

  async addToCart() {
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.addToCartButton.click();
    const dialog = await dialogPromise;
    await dialog.accept();
  }
}

module.exports = { ProductPage };