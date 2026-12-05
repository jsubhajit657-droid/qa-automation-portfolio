# Playwright Automation Framework

A JavaScript-based browser and API automation project using **Playwright Test** and the public [Sauce Demo](https://www.saucedemo.com/) practice application.

## Prerequisites

- Node.js 20 or later
- npm
- Git (optional, for cloning and version control)

## Setup

Run these commands from the `playwright-automation` directory:

```powershell
npm install
npx playwright install chromium
npm test
```

## Test suites

| Suite | Coverage |
|---|---|
| `tests/auth` | Login behavior, invalid/empty credentials, locked user, and password visibility |
| `tests/inventory` | Product listing, sorting, and cart operations |
| `tests/checkout` | Required customer-information validation |
| `tests/api` | JSONPlaceholder response and negative-path checks |
| `tests/e2e` | Login-to-order end-to-end journey |

## Common commands

| Command | Purpose |
|---|---|
| `npm test` | Run the complete suite |
| `npm run test:auth` | Run authentication tests |
| `npm run test:inventory` | Run inventory tests |
| `npm run test:checkout` | Run checkout validation |
| `npm run test:api` | Run API checks |
| `npm run test:e2e` | Run the end-to-end journey |
| `npm run test:headed` | Run with a visible browser |
| `npm run test:ui` | Open Playwright UI mode |
| `npm run report` | Open the latest HTML report |

## Framework design

- **Page Objects:** locators and page-level actions are grouped in `pages/`.
- **Fixtures:** shared setup and reusable page objects live in `fixtures/`.
- **Utilities:** reusable test-data helpers live in `utils/`.
- **Test data:** synthetic user and checkout data live in `test-data/`.
- **Configuration:** browser, timeouts, retries, reporters, and artifacts are configured in `playwright.config.js`.

See [Framework Architecture](../docs/framework-architecture.md) for the component overview.

## Reports and debugging

The framework generates an HTML report, JUnit XML, and failure artifacts (trace, screenshot, and video when captured). Output folders are ignored by Git to keep the repository focused on source files. Run the suite locally to generate fresh reports; do not treat an old report as the result of a new run.

## CI

The [GitHub Actions workflow](../.github/workflows/playwright.yml) runs the suite on Chromium for relevant pushes and pull requests. Review the exact commit and run result in [Actions](https://github.com/jsubhajit657-droid/qa-automation-portfolio/actions).

## Scope and limitations

This is a portfolio demonstration, not a production certification. Browser coverage currently targets Chromium. API examples use JSONPlaceholder; its write operations simulate responses and do not persist data. Test results can vary if public demo services change or become unavailable.
