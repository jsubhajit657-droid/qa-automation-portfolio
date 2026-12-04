# Playwright Framework Architecture

The project uses JavaScript, Playwright Test, Page Object Model, reusable fixtures, and separate test suites.

```text
playwright-automation/
├── fixtures/
├── pages/
├── utils/
├── test-data/
├── tests/
│   ├── auth/
│   ├── inventory/
│   ├── checkout/
│   ├── api/
│   └── e2e/
├── test-results/
├── playwright-report/
├── package.json
└── playwright.config.js
```

## Responsibilities
- Config: browser project, base URL, retries, reporters, timeouts, and artifacts.
- Fixtures: reusable page objects and setup.
- Pages: locators and user actions grouped by application page.
- Utils: reusable test-data and helper functions.
- Test data: synthetic customer information and public demo accounts.
- Tests: independent auth, inventory, checkout, API, and end-to-end scenarios.
- Reports: generated HTML, JUnit, traces, screenshots, and videos; outputs are ignored by Git.

## Execution lifecycle
1. Playwright creates an isolated browser context and page.
2. Fixtures initialize required page objects.
3. Tests perform user-facing actions.
4. Web-first assertions validate observable outcomes.
5. Reporters save execution summaries and failure artifacts.

The initial CI project targets Chromium. Add other browsers after baseline stability and verify results before reporting.
