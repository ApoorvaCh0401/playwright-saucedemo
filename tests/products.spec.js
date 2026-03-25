const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { USERS, SORT_OPTIONS } = require('../utils/testData');

test.describe('TC-PRODUCTS | Product Interactions', () => {

  let loginPage;
  let productsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    await loginPage.navigate();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/.*inventory/);
  });

  test('TC-08 | Products page should display 6 products after login', async () => {
    const count = await productsPage.getProductCount();
    expect(count).toBe(6);
  });

  test('TC-09 | Sort by Name A-Z should display products in ascending order', async () => {
    await productsPage.sortBy(SORT_OPTIONS.nameAZ);
    const names = await productsPage.getProductNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test('TC-10 | Sort by Name Z-A should display products in descending order', async () => {
    await productsPage.sortBy(SORT_OPTIONS.nameZA);
    const names = await productsPage.getProductNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  test('TC-11 | Sort by Price Low to High should display products in ascending price order', async () => {
    await productsPage.sortBy(SORT_OPTIONS.priceLowHigh);
    const prices = await productsPage.getProductPrices();
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
  });

  test('TC-12 | Sort by Price High to Low should display products in descending price order', async () => {
    await productsPage.sortBy(SORT_OPTIONS.priceHighLow);
    const prices = await productsPage.getProductPrices();
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
    }
  });

  test('TC-13 | Clicking on a product should navigate to its detail page', async ({ page }) => {
    await productsPage.clickProductByIndex(0);
    await expect(page).toHaveURL(/.*inventory-item/);
    await expect(page.locator('.inventory_details_name')).toBeVisible();
  });

  test('TC-14 | Add to cart from product listing should update cart badge', async () => {
    await productsPage.addFirstProductToCart();
    const badgeCount = await productsPage.getCartBadgeCount();
    expect(badgeCount).toBe(1);
  });

  test('TC-15 | Add to cart from product detail page should update cart badge', async ({ page }) => {
    await productsPage.clickProductByIndex(0);
    await page.locator('[data-test^="add-to-cart"]').click();
    const badge = page.locator('.shopping_cart_badge');
    await expect(badge).toHaveText('1');
  });

});
