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
