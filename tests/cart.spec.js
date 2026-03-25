const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { USERS, URLS } = require('../utils/testData');

test.describe('TC-CART | Cart Flows', () => {

  let loginPage;
  let productsPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    await loginPage.navigate();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/.*inventory/);
  });

  test('TC-16 | Adding a single item should show 1 item in cart', async ({ page }) => {
    await productsPage.addProductToCartByIndex(0);
    await productsPage.goToCart();
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(1);
  });

  test('TC-17 | Adding multiple items should show correct count in cart', async ({ page }) => {
    await productsPage.addProductToCartByIndex(0);
    await productsPage.addProductToCartByIndex(1);
    await productsPage.addProductToCartByIndex(2);
    await productsPage.goToCart();
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(3);
  });

  test('TC-18 | Cart badge should reflect correct item count', async () => {
    await productsPage.addProductToCartByIndex(0);
    await productsPage.addProductToCartByIndex(1);
    const badge = await productsPage.getCartBadgeCount();
    expect(badge).toBe(2);
  });

  test('TC-19 | Removing an item from cart should decrease count', async () => {
    await productsPage.addProductToCartByIndex(0);
    await productsPage.addProductToCartByIndex(1);
    await productsPage.goToCart();
    await cartPage.removeItemByIndex(0);
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(1);
  });

  test('TC-20 | Cart should be empty after removing all items', async () => {
    await productsPage.addProductToCartByIndex(0);
    await productsPage.addProductToCartByIndex(1);
    await productsPage.goToCart();
    await cartPage.removeAllItems();
    expect(await cartPage.isCartEmpty()).toBeTruthy();
    expect(await cartPage.isBadgeVisible()).toBeFalsy();
  });

  test('TC-21 | Cart items should persist when navigating back to products', async ({ page }) => {
    await productsPage.addProductToCartByIndex(0);
    await productsPage.goToCart();
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/.*inventory/);
    const badge = await productsPage.getCartBadgeCount();
    expect(badge).toBe(1);
  });

  test('TC-22 | Continue Shopping button should redirect to inventory page', async ({ page }) => {
    await productsPage.addProductToCartByIndex(0);
    await productsPage.goToCart();
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/.*inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('TC-23 | Cart page should display correct product names', async ({ page }) => {
    await productsPage.addProductToCartByIndex(0);
    const productNames = await productsPage.getProductNames();
    const firstProduct = productNames[0];
    await productsPage.goToCart();
    const cartNames = await cartPage.getCartItemNames();
    expect(cartNames[0]).toBe(firstProduct);
  });

});
