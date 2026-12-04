const { test, expect } = require('../../fixtures/test.fixture');
const users = require('../../test-data/users.json');
const { InventoryPage } = require('../../pages/InventoryPage');

test.describe('Sauce Demo | Inventory @regression', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(users.validUser.username, users.validUser.password);
  });

  test('INV-001: inventory page displays products', async ({ page }) => {
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
  });

  test('INV-002: user can add and remove a product', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.addBackpackToCart();
    await expect(inventory.cartBadge).toHaveText('1');
    await inventory.removeBackpackFromCart();
    await expect(inventory.cartBadge).toHaveCount(0);
  });

  test('INV-003: products can be sorted by name ascending', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await inventory.sortBy('az');
    const names = await page.locator('[data-test="inventory-item-name"]').allTextContents();
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });
});
