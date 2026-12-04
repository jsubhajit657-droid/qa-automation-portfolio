# Playwright Automation

A self-contained JavaScript + Playwright framework using the public Sauce Demo practice application. It contains no employer code, internal URLs, or private test data.

## Coverage
| Test ID | Scenario |
|---|---|
| AUTH-001 | Valid login |
| AUTH-002 | Invalid credentials |
| AUTH-003 | Empty credentials |
| AUTH-004 | Locked-out user |
| AUTH-005 | Password field masking |
| E2E-001 | Login, add backpack to cart, verify cart, complete checkout |

## Setup
Requirements: Node.js 18+, npm, and internet access.

From this folder:
```bash
npm install
npx playwright install chromium
npm test
```

## Useful commands
```bash
npm run test:headed
npm run test:ui
npm run test:smoke
npm run test:regression
npm run report
```

## Structure
- `pages/`: Page Object Model classes for login, inventory, and checkout.
- `fixtures/`: reusable Playwright fixtures.
- `test-data/`: public demo credentials and synthetic checkout data.
- `tests/auth/`: authentication tests.
- `tests/e2e/`: end-to-end shopping journey.
- `playwright.config.js`: Chromium, retries, HTML/JUnit reporters, traces, screenshots, and videos.

The practice website may change or become unavailable. Run the suite to generate current results; test outcomes are not assumed. Reports and generated artifacts are ignored by Git.
