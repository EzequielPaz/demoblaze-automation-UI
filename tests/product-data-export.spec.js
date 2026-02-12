import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { saveProductsToFile } from '../utils/fileWriter';

test('Should export product data from first two pages to text file', async ({ page }) => {
  // Initialize Home Page 
  const home = new HomePage(page);

  // Navigate to Demoblaze home page
  await home.goto();

  let allProducts = [];

  // --------------------
  // Page 1 - Get products
  // --------------------
  const page1Products = await home.getProductsData();

  // Validate that products were retrieved from page 1
  expect(page1Products.length).toBeGreaterThan(0);

  allProducts = allProducts.concat(page1Products);

  // --------------------
  // Navigate to page 2
  // --------------------
  await home.goToNextPage();

  // Wait for products to be visible before extracting
  await page.waitForSelector('.card');

  // Wait for products to be visible after pagination
  await page.locator('.card').first().waitFor();

  // --------------------
  // Page 2 - Get products
  // --------------------
  const page2Products = await home.getProductsData();

  // Validate that products were retrieved from page 2
  expect(page2Products.length).toBeGreaterThan(0);

  allProducts = allProducts.concat(page2Products);

  // --------------------
  // Final validations
  // --------------------

  // Validate total products collected from both pages
  expect(allProducts.length).toBeGreaterThan(
    page1Products.length
  );

  // Validate product structure
  allProducts.forEach(product => {
    expect(product.name).toBeTruthy();
    expect(product.price).toBeGreaterThan(0);
    expect(product.link).toContain('prod.html');
  });

  // --------------------
  // Export data to text file
  // --------------------
  saveProductsToFile(allProducts);
});
