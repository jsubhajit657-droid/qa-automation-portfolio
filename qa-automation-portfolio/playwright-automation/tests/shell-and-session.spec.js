const { test, expect } = require('../../fixtures/auth.fixture');
const { env } = require('../../config/env');
const { SidebarNav } = require('../../pages/SidebarNav');
const authData = require('../../data/auth.data.json');
const { attachErrorCollectors } = require('../../utils/testHelpers');

test.describe('Platform Shell, Navigation & Session Security @regression', () => {
  test('TC-ADM-LOGIN-057b: blocks unauthenticated direct access to all protected module routes @critical', async ({
    page,
  }) => {
    const protectedRoutes = [
      env.routes.dashboard,
      env.routes.clients,
      env.routes.clientsNew,
      env.routes.applications,
      env.routes.applicationsNew,
      env.routes.users,
      env.routes.groups,
      env.routes.roles,
      env.routes.permissions,
      env.routes.subscriptions,
      env.routes.plans,
      env.routes.notifications,
    ];

    for (const route of protectedRoutes) {
      await page.goto(route);
      await expect(page).toHaveURL(new RegExp(`${env.routes.login}(\\?.*)?$`));
    }
  });

  test('TC-SHELL-001: sidebar displays all enabled modules and navigates across each @smoke @critical', async ({
    authenticatedPage,
  }) => {
    const { pageErrors } = attachErrorCollectors(authenticatedPage);
    const sidebar = new SidebarNav(authenticatedPage);

    await sidebar.openClients();
    await sidebar.openApplicationManager();
    await sidebar.openIam();
    await sidebar.openSubscriptions();
    await sidebar.openNotifications();
    await sidebar.openDashboard();

    expect(pageErrors).toEqual([]);
  });

  test('TC-SHELL-002: unreleased sidebar modules remain disabled/non-navigable @high', async ({
    authenticatedPage,
  }) => {
    const sidebar = new SidebarNav(authenticatedPage);

    for (const [key, btn] of Object.entries(sidebar.disabledModuleButtons)) {
      await expect(btn, `Sidebar button "${key}" should be visible`).toBeVisible();
      await expect(btn, `Sidebar button "${key}" should be disabled`).toBeDisabled();
    }
  });

  test('TC-SHELL-003: sidebar Collapse and Expand toggle works cleanly', async ({
    authenticatedPage,
  }) => {
    const sidebar = new SidebarNav(authenticatedPage);

    await expect(sidebar.collapseSidebarButton).toBeVisible();
    await sidebar.collapseSidebarButton.click();

    // Nav links remain in DOM while text labels collapse
    await expect(sidebar.dashboardLink).toBeVisible();

    // Expand back
    await sidebar.collapseSidebarButton.click();
    await expect(sidebar.clientsLink).toContainText('Clients');
  });

  test('TC-SHELL-004: header displays authenticated user identity, notifications bell, and global search', async ({
    authenticatedPage,
  }) => {
    const sidebar = new SidebarNav(authenticatedPage);

    await expect(sidebar.headerSearchBox).toBeVisible();
    await expect(sidebar.headerNotificationsButton).toBeVisible();
    await expect(sidebar.userMenuButton).toBeVisible();
    await expect(sidebar.userMenuButton).toContainText(authData.validAdmin.expectedGreeting);
    await expect(sidebar.userMenuButton).toContainText(authData.validAdmin.role);

    // Notifications bell opens popover
    await sidebar.headerNotificationsButton.click();
    await expect(authenticatedPage.getByRole('banner').getByText(/Notifications/i).first()).toBeVisible();
    // Click the transparent backdrop to close popover
    const backdrop = authenticatedPage.locator('div.fixed.inset-0.z-40').first();
    if (await backdrop.isVisible().catch(() => false)) {
      await backdrop.click();
    }

    // User menu opens and shows email & Logout
    await sidebar.userMenuButton.click();
    await expect(authenticatedPage.getByText(env.credentials.email)).toBeVisible();
    await expect(sidebar.logoutButton).toBeVisible();
  });

  test('TC-ADM-LOGIN-101/115: Logout invalidates session across tabs and blocks protected route reentry @critical @smoke', async ({
    browser,
  }) => {
    // Use an isolated context so workerAuthState is not mutated for subsequent tests
    const context = await browser.newContext({ baseURL: env.baseUrl });
    const page1 = await context.newPage();
    const { LoginPage } = require('../../pages/LoginPage');
    const loginPage = new LoginPage(page1);
    await loginPage.loginAndExpectDashboard();

    const page2 = await context.newPage();
    await page2.goto(env.routes.clients);
    await expect(page2).toHaveURL(new RegExp(`${env.routes.clients}$`));

    const sidebar = new SidebarNav(page1);
    await sidebar.logout();
    await expect(page1).toHaveURL(new RegExp(`${env.routes.login}(\\?.*)?$`));

    // Re-visiting protected URL in page1 and page2 must redirect to login
    await page1.goto(env.routes.dashboard);
    await expect(page1).toHaveURL(new RegExp(`${env.routes.login}(\\?.*)?$`));

    await page2.reload();
    await expect(page2).toHaveURL(new RegExp(`${env.routes.login}(\\?.*)?$`));

    await context.close();
  });
});
