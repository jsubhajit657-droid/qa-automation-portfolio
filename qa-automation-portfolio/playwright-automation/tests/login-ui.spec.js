const { test, expect } = require('../../fixtures/auth.fixture');
const { env } = require('../../config/env');
const authData = require('../../data/auth.data.json');

test.describe('Admin Login - UI, Branding, Accessibility & Password Toggle', () => {
  test('TC-ADM-LOGIN-001/002: loads login page without errors and survives page refresh', async ({
    page,
    loginPage,
  }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await loginPage.goto();
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));
    await expect(loginPage.heading).toBeVisible();

    await page.reload();
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));
    await expect(loginPage.emailInput).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test('TC-ADM-LOGIN-003 to 011: displays branding, verticals, SSO buttons, form controls, and security footer', async ({
    loginPage,
    page,
  }) => {
    await loginPage.goto();

    await expect(loginPage.logo).toBeVisible();
    await expect(loginPage.leftHeroHeading).toBeVisible();
    for (const vertical of loginPage.verticalLabels) {
      await expect(page.getByText(vertical, { exact: true })).toBeVisible();
    }

    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.subtitle).toBeVisible();
    await expect(loginPage.googleSsoButton).toBeVisible();
    await expect(loginPage.microsoftSsoButton).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.rememberMeCheckbox).toBeVisible();
    await expect(loginPage.forgotPasswordButton).toBeVisible();
    await expect(loginPage.signInButton).toBeVisible();
    await expect(loginPage.securityFooter).toBeVisible();
  });

  for (const vp of authData.viewports.desktop) {
    test(`TC-ADM-LOGIN-012: fits cleanly at desktop resolution ${vp.name} without horizontal overflow`, async ({
      page,
      loginPage,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await loginPage.goto();

      const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasHorizontalOverflow).toBe(false);
      await expect(loginPage.signInButton).toBeInViewport();
    });
  }

  test('TC-ADM-LOGIN-016/018: exposes accessible control names and supports keyboard navigation', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();

    await loginPage.emailInput.focus();
    await expect(loginPage.emailInput).toBeFocused();

    await page.keyboard.press('Tab');
    await expect(loginPage.passwordInput).toBeFocused();

    await expect(loginPage.signInButton).toBeEnabled();
  });

  test('TC-ADM-LOGIN-033/034/035: masks password by default and toggles visibility repeatedly', async ({
    loginPage,
  }) => {
    await loginPage.goto();
    await loginPage.passwordInput.fill('SampleSecret123');

    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

    await loginPage.togglePasswordButton.click();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');

    await loginPage.togglePasswordButton.click();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });
});
