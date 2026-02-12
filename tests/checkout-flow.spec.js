const { test,expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');

test('Successful purchase', async ({ page }) => {
  // Initialize Page Objects
  const home = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  // Navigate to the base URL
  await home.goto();

  //Selection of the product.
  await page.locator('.hrefch').first().click();

  // Handle product addition and potential browser alerts
  await productPage.addToCart();

  // Navigate to the shopping cart view
  await cartPage.goToCart();

  // Trigger the 'Place Order' modal
  await cartPage.placeOrder();

  // Fill out the checkout form 
  await cartPage.fillPurchaseForm({
    name: 'Test User',
    country: 'Argentina',
    city: 'Buenos Aires',
    card: '123456789',
    month: '07',
    year: '2026'
  });

  // Execute the final purchase button
  await cartPage.confirmPurchase();

  // Assert that the success message and checkmark are visible
  await cartPage.validatePurchaseSuccess();
});