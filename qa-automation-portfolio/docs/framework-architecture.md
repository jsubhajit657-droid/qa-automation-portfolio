# Playwright Framework Architecture

The sample framework uses JavaScript and Playwright Test with a lightweight Page Object Model.

```text
playwright-automation/
├── fixtures/
│   └── test.fixture.js
├── pages/
│   └── LoginPage.js
├── test-data/
│   └── users.json
├── tests/
│   └── auth/
│       └── login.spec.js
├── package.json
└── playwright.config.js
```

## Responsibilities
- **Config:** browser project, base URL, retries, reporters, timeouts, and artifacts.
- **Fixture:** creates reusable page objects for tests.
- **Page Object:** owns login-page locators and user actions.
- **Test data:** stores public demo credentials separately from test logic.
- **Specs:** express scenarios and expected outcomes.

## Execution lifecycle
1. Playwright starts a browser context and page.
2. The fixture creates the LoginPage object.
3. The test opens the demo application and performs an action.
4. Web-first assertions verify the observable result.
5. Playwright writes HTML/JUnit reports and failure artifacts.

## Design decisions
The example intentionally uses a single Chromium project first. Additional browsers and CI parallelism can be introduced after stable baseline execution.
