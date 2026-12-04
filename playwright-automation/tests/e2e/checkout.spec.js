const { test, expect } = require('../../fixtures/test.fixture');
const users = require('../../test-data/users.json');
const customer = require('../../test-data/customer.json');
const { InventoryPage } = require('../../pages/InventoryPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');

test.describe('Sauce Demo | Shopping journey @regression', () => {
  test('E2E-001: user adds an item to cart and completes checkout', async ({ page, loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.validUser.username, users.validUser.password);
    await expect(page).toHaveURL(/inventory\.html$/);

    const inventory = new InventoryPage(page);
    await expect(inventory.pageTitle).toBeVisible();
    await inventory.addBackpackToCart();
    await expect(inventory.cartBadge).toHaveText('1');
    await inventory.openCart();

    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    const checkout = new CheckoutPage(page);
    await checkout.completeOrder(customer);
    await expect(checkout.completeMessage).toBeVisible();
    await expect(page).toHaveURL(/checkout-complete\.html$/);
  });
});
