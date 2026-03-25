const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { USERS, MESSAGES, URLS } = require('../utils/testData');

test.describe('TC-LOGIN | Login Scenarios', () => {

  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('TC-01 | Valid login with standard_user should redirect to inventory', async ({ page }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/.*inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('TC-02 | Login with locked_out_user should show locked error', async () => {
    await loginPage.login(USERS.locked.username, USERS.locked.password);
    expect(await loginPage.isErrorVisible()).toBeTruthy();
    expect(await loginPage.getErrorMessage()).toContain(MESSAGES.lockedError);
  });

  test('TC-03 | Login with invalid username and password should show error', async () => {
    await loginPage.login(USERS.invalid.username, USERS.invalid.password);
    expect(await loginPage.isErrorVisible()).toBeTruthy();
    expect(await loginPage.getErrorMessage()).toContain(MESSAGES.invalidCredentials);
  });

  test('TC-04 | Login with empty username should show username required error', async () => {
    await loginPage.login('', USERS.standard.password);
    expect(await loginPage.isErrorVisible()).toBeTruthy();
    expect(await loginPage.getErrorMessage()).toContain(MESSAGES.usernameRequired);
  });

  test('TC-05 | Login with empty password should show password required error', async () => {
    await loginPage.login(USERS.standard.username, '');
    expect(await loginPage.isErrorVisible()).toBeTruthy();
    expect(await loginPage.getErrorMessage()).toContain(MESSAGES.passwordRequired);
  });

  test('TC-06 | Login with empty credentials should show username required error', async () => {
    await loginPage.login('', '');
    expect(await loginPage.isErrorVisible()).toBeTruthy();
    expect(await loginPage.getErrorMessage()).toContain(MESSAGES.usernameRequired);
  });

  test('TC-07 | Error message should be dismissible via close button', async () => {
    await loginPage.login(USERS.invalid.username, USERS.invalid.password);
    expect(await loginPage.isErrorVisible()).toBeTruthy();
    await loginPage.closeError();
    expect(await loginPage.isErrorVisible()).toBeFalsy();
  });

});
