# Playwright Automation

Self-contained JavaScript + Playwright Test framework using the public Sauce Demo practice application.

## Install and execute
Requirements: Node.js 20+ and npm.

From this directory:
1. Run npm install.
2. Run npx playwright install chromium.
3. Run npm test.

Useful commands: npm run test:smoke, npm run test:regression, npm run test:headed, npm run test:ui, npm run report.

## Test areas
- auth: valid, invalid, empty, locked-user, and password-masking checks.
- inventory: product list, sorting, and cart interaction.
- checkout: required customer-information validation.
- api: JSONPlaceholder smoke checks using Playwright APIRequestContext.
- e2e: complete login-to-order journey.

HTML and JUnit reports are generated locally. Test results and reports are ignored by Git; README placeholders preserve the requested folder structure. Run tests to generate fresh evidence.
