const { test, expect } = require('../../fixtures/test.fixture');
const users = require('../../test-data/users.json');

test.describe('Sauce Demo | Authentication @smoke @regression', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('AUTH-001: valid user can sign in', async ({ page, loginPage }) => {
    await loginPage.login(users.validUser.username, users.validUser.password);

    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('AUTH-002: invalid credentials show an error', async ({ loginPage }) => {
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match'
    );
  });

  test('AUTH-003: empty credentials are rejected', async ({ loginPage }) => {
    await loginPage.loginButton.click();

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('Username is required');
  });

  test('AUTH-004: locked-out user cannot sign in', async ({ loginPage }) => {
    await loginPage.login(users.lockedUser.username, users.lockedUser.password);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('locked out');
  });

  test('AUTH-005: password field masks entered characters', async ({ loginPage }) => {
    await loginPage.passwordInput.fill(users.validUser.password);

    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });
});
