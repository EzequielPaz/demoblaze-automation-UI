const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
    this.cartLink = page.locator('#cartur');
    this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
    this.purchaseButton = page.getByRole('button', { name: 'Purchase' });
    this.successModal = page.locator('.sweet-alert');
  }

  async goToCart() {
    await this.cartLink.click();
    await this.page.locator('.success').first().waitFor();
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }

  async fillPurchaseForm(data) {
    await this.page.fill('#name', data.name);
    await this.page.fill('#country', data.country);
    await this.page.fill('#city', data.city);
    await this.page.fill('#card', data.card);
    await this.page.fill('#month', data.month);
    await this.page.fill('#year', data.year);
  }

  async confirmPurchase() {
    await this.purchaseButton.click();
  }

  async validatePurchaseSuccess() {
    await expect(this.successModal).toContainText('Thank you for your purchase!');
  }
}

module.exports = { CartPage };