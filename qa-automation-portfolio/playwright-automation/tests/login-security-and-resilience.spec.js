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
