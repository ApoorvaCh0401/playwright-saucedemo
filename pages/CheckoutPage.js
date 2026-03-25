/**
 * CheckoutPage - Page Object Model
 * Encapsulates checkout step 1, step 2, and completion interactions
 */
class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Step 1 — Customer Info
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');

    // Step 2 — Order Summary
    this.summaryItems = page.locator('.cart_item');
    this.summaryTotal = page.locator('.summary_total_label');
    this.summarySubtotal = page.locator('.summary_subtotal_label');
    this.summaryTax = page.locator('.summary_tax_label');
    this.finishButton = page.locator('[data-test="finish"]');

    // Complete
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async fillCustomerInfo(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async clickFinish() {
    await this.finishButton.click();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async isErrorVisible() {
    return await this.errorMessage.isVisible();
  }

  async getOrderTotal() {
    return await this.summaryTotal.textContent();
  }

  async getCompleteHeaderText() {
    return await this.completeHeader.textContent();
  }

  async getSummaryItemCount() {
    return await this.summaryItems.count();
  }

  async clickBackHome() {
    await this.backHomeButton.click();
  }
}

module.exports = { CheckoutPage };
