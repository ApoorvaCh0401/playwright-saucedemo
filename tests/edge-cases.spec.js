const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { USERS, URLS } = require('../utils/testData');

test.describe('TC-EDGE | Edge Cases & Validations', () => {

  let loginPage;
  let productsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    await loginPage.navigate();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/.*inventory/);
  });

  test('TC-31 (Bonus) | Logout should redirect to login page and clear session', async ({ page }) => {
    await productsPage.logout();
    await expect(page).toHaveURL('/');
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });

  test('TC-32 (Bonus) | Accessing inventory URL directly without login should redirect to login', async ({ page }) => {
    // Logout first to clear session
    await productsPage.logout();
    // Try to access inventory directly
    await page.goto(URLS.inventory);
    await expect(page).toHaveURL('/');
  });

});
