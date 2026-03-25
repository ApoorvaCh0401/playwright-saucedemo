/**
 * CartPage - Page Object Model
 * Encapsulates all shopping cart interactions
 */
class CartPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = page.locator('.inventory_item_name');
    this.removeButtons = page.locator('[data-test^="remove"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async getCartItemNames() {
    return await this.cartItemNames.allTextContents();
  }

  async removeItemByIndex(index) {
    await this.removeButtons.nth(index).click();
  }

  async removeAllItems() {
    const count = await this.removeButtons.count();
    for (let i = 0; i < count; i++) {
      await this.removeButtons.first().click();
    }
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async isCartEmpty() {
    return (await this.cartItems.count()) === 0;
  }

  async isBadgeVisible() {
    return await this.cartBadge.isVisible();
  }
}

module.exports = { CartPage };
