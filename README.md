# Subhajit Jana | Quality Assurance Portfolio

[![Playwright CI](https://github.com/jsubhajit657-droid/qa-automation-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/jsubhajit657-droid/qa-automation-portfolio/actions/workflows/playwright.yml)
[![Last Commit](https://img.shields.io/github/last-commit/jsubhajit657-droid/qa-automation-portfolio)](https://github.com/jsubhajit657-droid/qa-automation-portfolio/commits/main)
[![Repository Size](https://img.shields.io/github/repo-size/jsubhajit657-droid/qa-automation-portfolio)](https://github.com/jsubhajit657-droid/qa-automation-portfolio)

**Manual QA | Automation QA | API Testing | UI/UX Awareness**

A hands-on quality engineering portfolio demonstrating structured test design, clear defect documentation, API validation, browser automation, and introductory performance testing. The examples are built around public practice applications and synthetic data.

## Portfolio at a glance

| Area | What you can review |
|---|---|
| [Manual testing](./manual-testing/) | Test plans, detailed test cases, defect template, execution reporting, and traceability matrix |
| [API testing](./api-testing/) | Importable Postman collection, sample environment, synthetic payloads, and execution guidance |
| [Playwright automation](./playwright-automation/) | JavaScript framework, Page Object Model, fixtures, reusable utilities, and automated suites |
| [Performance testing](./performance-testing/k6/) | Low-volume k6 smoke-test example and safe execution notes |
| [Engineering documentation](./docs/) | Framework architecture, test strategy, setup guide, and quality standards |

## Technical toolkit

- **Testing:** Functional, smoke, regression, exploratory, positive/negative, boundary-value, UI, API, and end-to-end testing
- **Automation:** Playwright Test, JavaScript, Page Object Model, fixtures, assertions, and browser debugging
- **API & performance:** Postman, REST validation, JSONPlaceholder, k6 fundamentals
- **QA delivery:** Test planning, test design, defect lifecycle, traceability, execution reporting
- **Tools:** Jira, Git, GitHub, Excel

## Automation quick start

Requirements: Node.js 20+ and npm.

```bash
cd playwright-automation
npm install
npx playwright install chromium
npm test
```

For suite-specific commands, configuration details, and report generation, see the [Playwright Automation Guide](./playwright-automation/README.md).

## Continuous integration

Every relevant push or pull request runs the Playwright suite in GitHub Actions on Chromium. The workflow installs dependencies and the browser, executes the tests, and uploads HTML/JUnit results and failure artifacts when available.

- [View workflow runs](https://github.com/jsubhajit657-droid/qa-automation-portfolio/actions)
- [View workflow definition](./.github/workflows/playwright.yml)

A successful CI run is evidence for that specific commit and environment; it is not a guarantee that every browser or production environment has been tested.

## Repository map

```text
.
├── .github/workflows/       # CI pipeline
├── manual-testing/          # Test plans, cases, defects, reports, traceability
├── api-testing/             # Postman assets and API test data
├── playwright-automation/   # Playwright framework and test suites
├── performance-testing/     # k6 examples
└── docs/                    # QA and framework documentation
```

## Quality principles

- Keep test data synthetic and credentials out of source control.
- Write reproducible test steps with observable expected results.
- Separate test logic, page interactions, configuration, and test data.
- Report only verified execution outcomes; leave unexecuted manual cases as **Not Executed**.
- Use severity for impact and priority for urgency.
- Run performance checks only against systems you own or are explicitly authorized to test.

## Confidentiality

This is a public learning portfolio. It must contain only personal sample work, public practice applications, and synthetic data. Do not publish employer source code, internal URLs, credentials, tokens, customer information, screenshots, or confidential business documents.

## Feedback

Suggestions and constructive feedback are welcome through [GitHub Issues](https://github.com/jsubhajit657-droid/qa-automation-portfolio/issues).
