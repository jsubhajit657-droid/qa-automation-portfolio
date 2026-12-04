const { test, expect } = require('../../fixtures/test.fixture');
const users = require('../../test-data/users.json');
const { InventoryPage } = require('../../pages/InventoryPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');

test.describe('Sauce Demo | Checkout validation @regression', () => {
  test.beforeEach(async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.validUser.username, users.validUser.password);
    const inventory = new InventoryPage(page);
    await inventory.addBackpackToCart();
    await inventory.openCart();
  });

  test('CHK-001: checkout requires first name', async ({ page }) => {
    const checkout = new CheckoutPage(page);
    await checkout.startCheckout();
    await checkout.lastName.fill('Tester');
    await checkout.postalCode.fill('700001');
    await checkout.continueButton.click();
    await expect(checkout.errorMessage).toContainText('First Name is required');
  });
});
