

const { test, expect } = require('../../fixtures/auth.fixture');
const { env } = require('../../config/env');
const authData = require('../../data/auth.data.json');

test.describe('Admin Login - Authentication, Authorization & Session Management', () => {

  test('TC-ADM-LOGIN-044/054/110: signs in with valid Super Admin credentials and loads Platform Overview', async ({
    page,
    loginPage,
    sidebarNav,
  }) => {
    await loginPage.loginAndExpectDashboard();

    await expect(
      page.getByText(`Welcome back, ${authData.validAdmin.expectedGreeting}.`)
    ).toBeVisible();

    await expect(sidebarNav.clientsLink).toBeVisible();
    await expect(sidebarNav.applicationManagerLink).toBeVisible();
  });

  test('TC-ADM-LOGIN-051: submits login form using Enter key', async ({
    page,
    loginPage,
  }) => {
    await loginPage.loginAndExpectDashboard(
      env.credentials.email,
      env.credentials.password,
      { submitWithEnter: true }
    );

    await expect(page).toHaveURL(
      new RegExp(`${env.routes.dashboard}$`)
    );
  });

  test('TC-ADM-LOGIN-060: supports signing in with Remember me checked', async ({
    page,
    loginPage,
  }) => {
    await loginPage.loginAndExpectDashboard(
      env.credentials.email,
      env.credentials.password,
      { rememberMe: true }
    );

    await expect(page).toHaveURL(
      new RegExp(`${env.routes.dashboard}$`)
    );
  });

  test('TC-ADM-LOGIN-061: supports signing in with Remember me unchecked', async ({
    page,
    loginPage,
  }) => {
    await loginPage.loginAndExpectDashboard(
      env.credentials.email,
      env.credentials.password,
      { rememberMe: false }
    );

    await expect(page).toHaveURL(
      new RegExp(`${env.routes.dashboard}$`)
    );
  });

  test('TC-ADM-LOGIN-057: blocks unauthenticated access to protected routes', async ({
    page,
  }) => {
    for (const route of [
      env.routes.dashboard,
      env.routes.clients,
      env.routes.applications,
    ]) {
      await page.goto(route);

      await expect(page).toHaveURL(
        new RegExp(`${env.routes.login}(\\?.*)?$`)
      );
    }
  });

  test('TC-ADM-LOGIN-114: shares valid session across a second browser tab', async ({
    authenticatedPage,
  }) => {
    // Reuse the authenticated page's browser context.
    const secondTab = await authenticatedPage.context().newPage();

    try {
      // Open dashboard in the second tab.
      await secondTab.goto(env.routes.dashboard);

      // Verify dashboard URL.
      await expect(secondTab).toHaveURL(
        new RegExp(`${env.routes.dashboard}$`)
      );

      // Verify authenticated dashboard content.
      await expect(
        secondTab.getByRole('heading', {
          name: 'Platform Overview',
        })
      ).toBeVisible();

    } finally {
      await secondTab.close();
    }
  });

});
