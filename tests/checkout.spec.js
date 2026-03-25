const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { USERS, CHECKOUT_INFO, MESSAGES, URLS } = require('../utils/testData');

test.describe('TC-CHECKOUT | Checkout Flows', () => {

  let loginPage;
  let productsPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Common setup: login and add a product to cart
    await loginPage.navigate();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await productsPage.addFirstProductToCart();
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();
  });

  test('TC-24 | Checkout with missing first name should show error', async () => {
    await checkoutPage.fillCustomerInfo(
      CHECKOUT_INFO.missingFirstName.firstName,
      CHECKOUT_INFO.missingFirstName.lastName,
      CHECKOUT_INFO.missingFirstName.postalCode
    );
    await checkoutPage.clickContinue();
    expect(await checkoutPage.isErrorVisible()).toBeTruthy();
    expect(await checkoutPage.getErrorMessage()).toContain(MESSAGES.checkoutFirstNameError);
  });

  test('TC-25 | Checkout with missing last name should show error', async () => {
    await checkoutPage.fillCustomerInfo(
      CHECKOUT_INFO.missingLastName.firstName,
      CHECKOUT_INFO.missingLastName.lastName,
      CHECKOUT_INFO.missingLastName.postalCode
    );
    await checkoutPage.clickContinue();
    expect(await checkoutPage.isErrorVisible()).toBeTruthy();
    expect(await checkoutPage.getErrorMessage()).toContain(MESSAGES.checkoutLastNameError);
  });

  test('TC-26 | Checkout with missing postal code should show error', async () => {
    await checkoutPage.fillCustomerInfo(
      CHECKOUT_INFO.missingPostalCode.firstName,
      CHECKOUT_INFO.missingPostalCode.lastName,
      CHECKOUT_INFO.missingPostalCode.postalCode
    );
    await checkoutPage.clickContinue();
    expect(await checkoutPage.isErrorVisible()).toBeTruthy();
    expect(await checkoutPage.getErrorMessage()).toContain(MESSAGES.checkoutPostalCodeError);
  });

  test('TC-27 | Checkout step 2 should show order summary with correct item count', async ({ page }) => {
    await checkoutPage.fillCustomerInfo(
      CHECKOUT_INFO.valid.firstName,
      CHECKOUT_INFO.valid.lastName,
      CHECKOUT_INFO.valid.postalCode
    );
    await checkoutPage.clickContinue();
    await expect(page).toHaveURL(/.*checkout-step-two/);
    const itemCount = await checkoutPage.getSummaryItemCount();
    expect(itemCount).toBeGreaterThan(0);
  });

  test('TC-28 | Checkout step 2 should display subtotal, tax and total', async ({ page }) => {
    await checkoutPage.fillCustomerInfo(
      CHECKOUT_INFO.valid.firstName,
      CHECKOUT_INFO.valid.lastName,
      CHECKOUT_INFO.valid.postalCode
    );
    await checkoutPage.clickContinue();
    await expect(page).toHaveURL(/.*checkout-step-two/);
    await expect(page.locator('.summary_subtotal_label')).toBeVisible();
    await expect(page.locator('.summary_tax_label')).toBeVisible();
    await expect(page.locator('.summary_total_label')).toBeVisible();
  });

  test('TC-29 | Completing checkout should show order confirmation message', async ({ page }) => {
    await checkoutPage.fillCustomerInfo(
      CHECKOUT_INFO.valid.firstName,
      CHECKOUT_INFO.valid.lastName,
      CHECKOUT_INFO.valid.postalCode
    );
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();
    await expect(page).toHaveURL(/.*checkout-complete/);
    expect(await checkoutPage.getCompleteHeaderText()).toContain(MESSAGES.orderComplete);
  });

  test('TC-30 | Back Home button on order complete should redirect to products page', async ({ page }) => {
    await checkoutPage.fillCustomerInfo(
      CHECKOUT_INFO.valid.firstName,
      CHECKOUT_INFO.valid.lastName,
      CHECKOUT_INFO.valid.postalCode
    );
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();
    await checkoutPage.clickBackHome();
    await expect(page).toHaveURL(/.*inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

});
