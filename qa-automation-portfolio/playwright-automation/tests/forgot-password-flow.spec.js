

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
