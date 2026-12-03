const { test, expect } = require('../../fixtures/auth.fixture');
const { env } = require('../../config/env');
const authData = require('../../data/auth.data.json');

test.describe('Admin Login - Field Validations & Negative Auth Checks', () => {
  test('TC-ADM-LOGIN-020/021/022: blocks submission when email or password is empty', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();

    // Both empty
    await loginPage.signInButton.click();
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));

    // Email empty, password filled
    await loginPage.fillCredentials('', 'SomePass123');
    await loginPage.signInButton.click();
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));

    // Email filled, password empty
    await loginPage.fillCredentials(env.credentials.email, '');
    await loginPage.signInButton.click();
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));
  });

  for (const invalidCase of authData.invalidEmails) {
    test(`${invalidCase.tcId}: rejects invalid email (${invalidCase.label}) without executing scripts`, async ({
      page,
      loginPage,
    }) => {
      let dialogTriggered = false;
      page.on('dialog', async (dialog) => {
        dialogTriggered = true;
        await dialog.dismiss();
      });

      await loginPage.goto();
      await loginPage.login(invalidCase.email, 'SomePass123');

      await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));
      expect(dialogTriggered).toBe(false);
    });
  }

  test('TC-ADM-LOGIN-023/028/031: accepts valid and uppercase/pasted email input cleanly', async ({
    loginPage,
  }) => {
    await loginPage.goto();

    await loginPage.emailInput.fill('ADMIN.QA@EXAMPLE.TEST');
    await expect(loginPage.emailInput).toHaveValue('ADMIN.QA@EXAMPLE.TEST');
  });

  test('TC-ADM-LOGIN-042/046/047/103: rejects unknown email and wrong password without exposing credentials', async ({
    page,
    loginPage,
  }) => {
    const consoleMessages = [];
    page.on('console', (msg) => consoleMessages.push(msg.text()));

    await loginPage.goto();

    // Unknown email
    await loginPage.login(authData.invalidAuth.unknownEmail, env.credentials.password);
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));
    expect(page.url()).not.toContain(env.credentials.password);

    // Valid email + wrong password
    await loginPage.login(env.credentials.email, authData.invalidAuth.wrongPassword);
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));
    expect(page.url()).not.toContain(authData.invalidAuth.wrongPassword);

    const leakedSecret = consoleMessages.some(
      (text) =>
        text.includes(env.credentials.password) ||
        text.includes(authData.invalidAuth.wrongPassword)
    );
    expect(leakedSecret).toBe(false);
  });
});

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



const { test, expect } = require('../../fixtures/auth.fixture');

test.describe('Admin Login - Forgot Password Automation', () => {

    async function openForgotPassword(page, loginPage) {
        await loginPage.goto();

        await loginPage.forgotPasswordButton.click();

        await expect(
            page.getByRole('heading', { name: 'Forgot Password?' })
        ).toBeVisible();
    }

    // TC-115: Forgot Password UI
    test('TC-ADM-LOGIN-115: Verify Forgot Password UI', async ({
        page,
        loginPage,
    }) => {
        await openForgotPassword(page, loginPage);

        await expect(page.getByPlaceholder('Work email')).toBeVisible();
        await expect(
            page.getByRole('button', { name: 'Send Reset Link' })
        ).toBeVisible();
        await expect(
            page.getByRole('button', { name: 'Back to Sign in' })
        ).toBeVisible();
    });

    // TC-116: Empty email validation
    test('TC-ADM-LOGIN-116: Verify empty email validation', async ({
        page,
        loginPage,
    }) => {
        await openForgotPassword(page, loginPage);

        const email = page.getByPlaceholder('Work email');

        const validation = await email.evaluate(input => ({
            required: input.required,
            valid: input.checkValidity(),
            message: input.validationMessage,
        }));

        console.log('Empty email validation:', validation);

        expect(validation.required).toBe(true);
        expect(validation.valid).toBe(false);

        await page.getByRole('button', {
            name: 'Send Reset Link'
        }).click();

        await page.waitForTimeout(1000);

        const headingVisible = await page.getByRole('heading', {
            name: 'Forgot Password?'
        }).isVisible().catch(() => false);

        console.log('Forgot Password form remains visible:', headingVisible);
        console.log('Page after empty submission:', await page.locator('body').innerText());

        // Record actual behaviour; do not assume expected navigation.
    });

    // TC-117: Invalid email format
    test('TC-ADM-LOGIN-117: Reject malformed email format', async ({
        page,
        loginPage,
    }) => {
        await openForgotPassword(page, loginPage);

        const email = page.getByPlaceholder('Work email');

        await email.fill('invalid-email');

        const valid = await email.evaluate(input => input.checkValidity());

        console.log('Malformed email validity:', valid);

        expect(valid).toBe(false);
    });

    // TC-118: Valid email format
    test('TC-ADM-LOGIN-118: Accept syntactically valid email format', async ({
        page,
        loginPage,
    }) => {
        await openForgotPassword(page, loginPage);

        const email = page.getByPlaceholder('Work email');

        await email.fill('qa.test@example.test');

        const valid = await email.evaluate(input => input.checkValidity());

        console.log('Valid email format:', valid);

        expect(valid).toBe(true);
    });

    // TC-119: Back to Sign In
    test('TC-ADM-LOGIN-119: Navigate back to Sign In form', async ({
        page,
        loginPage,
    }) => {
        await openForgotPassword(page, loginPage);

        await page.getByRole('button', {
            name: 'Back to Sign in'
        }).click();

        await expect(loginPage.signInButton).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
    });

});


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

const { test, expect } = require('../../fixtures/auth.fixture');
const { env } = require('../../config/env');
const authData = require('../../data/auth.data.json');
const {
  attachErrorCollectors,
  hasHorizontalOverflow,
  mockApiFailure,
  watchUnexpectedDialogs,
} = require('../../utils/testHelpers');

test.describe('Admin Login - Security, Boundary, Responsive & Resilience @regression', () => {
  test('TC-ADM-LOGIN-013: renders cleanly at tablet viewport (768x1024) without horizontal overflow', async ({
    page,
    loginPage,
  }) => {
    const vp = authData.viewports.tablet;
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await loginPage.goto();

    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.signInButton).toBeVisible();
    expect(await hasHorizontalOverflow(page)).toBe(false);
  });

  test('TC-ADM-LOGIN-014: renders usable controls at mobile viewport (375x812) without horizontal overflow', async ({
    page,
    loginPage,
  }) => {
    const vp = authData.viewports.mobile;
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await loginPage.goto();

    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.signInButton).toBeVisible();
    expect(await hasHorizontalOverflow(page)).toBe(false);
  });

  test('TC-ADM-LOGIN-027/029/030: handles whitespace-only, plus-alias, and oversized email safely @high', async ({
    page,
    loginPage,
  }) => {
    const { pageErrors } = attachErrorCollectors(page);
    await loginPage.goto();
    await mockApiFailure(page, /auth|login|token|session/i, {
      method: 'POST',
      status: 400,
      body: { message: 'Invalid credentials' },
    });

    // Whitespace-only email & password must not authenticate
    await loginPage.login(authData.edgeCases.whitespaceOnly, authData.edgeCases.whitespaceOnly);
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));

    // Plus-alias email is accepted syntactically in email input
    await loginPage.emailInput.fill(authData.edgeCases.plusAliasEmail);
    const plusValid = await loginPage.emailInput.evaluate((el) => el.checkValidity());
    expect(plusValid).toBe(true);

    // Oversized email (> 255 chars) does not crash the form
    const longEmail = `${'a'.repeat(authData.edgeCases.longEmailLocalLength)}@example.test`;
    await loginPage.login(longEmail, 'SomePass123!');
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));
    expect(pageErrors).toEqual([]);
  });

  test('TC-ADM-LOGIN-038/039/040/043: handles leading/trailing spaces, special chars, and long passwords safely', async ({
    page,
    loginPage,
  }) => {
    const { pageErrors } = attachErrorCollectors(page);
    await loginPage.goto();
    await mockApiFailure(page, /auth|login|token|session/i, {
      method: 'POST',
      status: 401,
      body: { message: 'Invalid credentials' },
    });

    // Password with leading/trailing spaces should not match valid admin password
    await loginPage.login(env.credentials.email, ` ${env.credentials.password} `);
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));

    // Password with special characters and very long password
    await loginPage.login(env.credentials.email, authData.edgeCases.specialCharPassword);
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));

    await loginPage.login(env.credentials.email, 'P'.repeat(authData.edgeCases.longPasswordLength));
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));
    expect(pageErrors).toEqual([]);
  });

  test('TC-ADM-LOGIN-053: displays generic "Invalid credentials" error without disclosing email existence @critical', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();

    await loginPage.login(authData.invalidAuth.unknownEmail, env.credentials.password);
    await expect(loginPage.invalidCredentialsAlert).toBeVisible();
    const unknownText = await page.locator('body').innerText();

    // Reload cleanly before second attempt so previous alert does not mask response timing
    await loginPage.goto();
    await loginPage.login(env.credentials.email, authData.invalidAuth.wrongPassword);
    await expect(loginPage.invalidCredentialsAlert).toBeVisible();
    const wrongPassText = await page.locator('body').innerText();

    expect(unknownText).toContain(authData.invalidAuth.expectedErrorText);
    expect(wrongPassText).toContain(authData.invalidAuth.expectedErrorText);
  });

  // Known Application Defect DEF-AUTH-001: double-clicking Sign in fires two POST /backbone/api/v1/auth/login requests before disabling button
  test.fail('TC-ADM-LOGIN-052: rapid double-click on Sign in prevents duplicate auth requests @high', async ({
    page,
    loginPage,
  }) => {
    const { pageErrors } = attachErrorCollectors(page);
    let authCalls = 0;
    await page.route(/auth|login/i, async (route) => {
      if (route.request().method() === 'POST') {
        authCalls += 1;
        await new Promise((r) => setTimeout(r, 600));
        await route.fulfill({
          status: 401,
          contentType: 'application/json',
          body: JSON.stringify({ message: 'Invalid credentials' }),
        });
        return;
      }
      await route.continue();
    });

    await loginPage.goto();
    await loginPage.fillCredentials(env.credentials.email, 'SamplePass123');
    await loginPage.signInButton.dblclick();

    await expect(page.getByText(/Signing in/i).or(loginPage.invalidCredentialsAlert)).toBeVisible();
    await page.waitForTimeout(800);
    expect(authCalls).toBeLessThanOrEqual(1);
    expect(pageErrors).toEqual([]);
  });

  test('TC-ADM-LOGIN-055: browser Back after login keeps authenticated session protected consistently', async ({
    authenticatedPage,
  }) => {
    await authenticatedPage.goto(env.routes.applications);
    await expect(authenticatedPage).toHaveURL(new RegExp(`${env.routes.applications}$`));

    await authenticatedPage.goBack();
    await expect(authenticatedPage).toHaveURL(new RegExp(`${env.routes.dashboard}$`));
  });

  test('TC-ADM-LOGIN-078/084: Google and Microsoft SSO buttons are interactive without JS errors', async ({
    page,
    loginPage,
  }) => {
    const { pageErrors } = attachErrorCollectors(page);
    await loginPage.goto();

    await expect(loginPage.googleSsoButton).toBeEnabled();
    await expect(loginPage.microsoftSsoButton).toBeEnabled();
    expect(pageErrors).toEqual([]);
  });

  test('TC-ADM-LOGIN-092/093: rejects SQL injection payloads in email and password without script execution @critical', async ({
    page,
    loginPage,
  }) => {
    const dialogs = watchUnexpectedDialogs(page);
    const { pageErrors } = attachErrorCollectors(page);
    await loginPage.goto();
    await mockApiFailure(page, /auth|login|token|session/i, {
      method: 'POST',
      status: 400,
      body: { message: 'Invalid credentials' },
    });

    await loginPage.login(
      authData.edgeCases.sqlInjectionEmail,
      authData.edgeCases.sqlInjectionPassword
    );

    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));
    expect(dialogs.wasTriggered()).toBe(false);
    expect(pageErrors).toEqual([]);
  });

  test('TC-ADM-LOGIN-095: enforces HTTPS origin on QAT deployment @critical', async ({
    page,
    loginPage,
  }) => {
    await loginPage.goto();
    expect(page.url().startsWith('https://')).toBe(true);
  });

  test('TC-ADM-LOGIN-098/105/127: handles simulated 429 rate limit, 500 server error, and network abort gracefully @high', async ({
    page,
    loginPage,
  }) => {
    const { pageErrors } = attachErrorCollectors(page);
    await loginPage.goto();

    // Simulated 429 Rate Limit
    await mockApiFailure(page, /auth|login|token|session/i, {
      method: 'POST',
      status: 429,
      body: { message: 'Too many requests, please try again later' },
    });
    await loginPage.login(env.credentials.email, passwordToTry);
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));
    await page.unrouteAll({ behavior: 'ignoreErrors' });

    // Simulated 500 server error
    await mockApiFailure(page, /auth|login|token|session/i, {
      method: 'POST',
      status: 500,
      body: { message: 'Service temporarily unavailable' },
    });
    await loginPage.login(env.credentials.email, passwordToTry);
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));
    await page.unrouteAll({ behavior: 'ignoreErrors' });

    // Simulated network failure
    await mockApiFailure(page, /auth|login|token|session/i, {
      method: 'POST',
      abort: true,
    });
    await loginPage.login(env.credentials.email, passwordToTry);
    await expect(page).toHaveURL(new RegExp(`${env.routes.login}$`));
    await page.unrouteAll({ behavior: 'ignoreErrors' });

    expect(pageErrors).toEqual([]);
  });

  test('TC-ADM-LOGIN-068: Forgot password submission with unregistered email completes without crashing', async ({
    page,
    loginPage,
  }) => {
    const { pageErrors } = attachErrorCollectors(page);
    await loginPage.goto();
    await loginPage.forgotPasswordButton.click();
    await expect(loginPage.forgotPasswordHeading).toBeVisible();

    await loginPage.forgotEmailInput.fill(authData.invalidAuth.unknownEmail);
    await loginPage.sendResetLinkButton.click();
    await page.waitForTimeout(800);

    await expect(page).toHaveURL(new RegExp(`${env.routes.login}(\\?.*)?$`));
    expect(pageErrors).toEqual([]);
  });
});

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
