class HomePage {
  constructor(page) {
    this.page = page;
    this.products = page.locator('.card');
    this.nextButton = page.locator('#next2');
  }

  
  async goto() {
    await this.page.goto('https://www.demoblaze.com/');
  }

  async getProductsData() {
    await this.page.locator('.card').first().waitFor({ state: 'visible' });
    const products = this.page.locator('.card');
    const count = await products.count();

    const productsData = [];

    for (let i = 0; i < count; i++) {
      const product = products.nth(i);

      const name = await product.locator('.hrefch').innerText();
      const priceRaw = await product.locator('h5').filter({ hasText: '$' }).innerText();
      const link = await product.locator('.hrefch').getAttribute('href');

      const price = priceRaw.split(' ')[0].replace('$', '');

      productsData.push({
        name: name.trim(),
        price: Number(price),
        link: `https://www.demoblaze.com/${link}`
      });
  }

  return productsData;
  
  }


  async goToNextPage() {
    await this.nextButton.click();
  }

  
}

module.exports = { HomePage };