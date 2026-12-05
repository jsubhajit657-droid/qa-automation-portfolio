# Subhajit Jana | Quality Assurance Portfolio

[![Playwright CI](https://github.com/jsubhajit657-droid/qa-automation-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/jsubhajit657-droid/qa-automation-portfolio/actions/workflows/playwright.yml)
[![Last Commit](https://img.shields.io/github/last-commit/jsubhajit657-droid/qa-automation-portfolio)](https://github.com/jsubhajit657-droid/qa-automation-portfolio/commits/main)
[![Repository Size](https://img.shields.io/github/repo-size/jsubhajit657-droid/qa-automation-portfolio)](https://github.com/jsubhajit657-droid/qa-automation-portfolio)

**Manual QA | Automation QA | API Testing | UI/UX Awareness**

A hands-on quality engineering portfolio demonstrating structured test design, clear defect documentation, API validation, browser automation, and introductory performance testing. The examples use public practice applications and synthetic data.

## Portfolio at a glance

| Area | What you can review |
|---|---|
| [Manual testing](./manual-testing/) | Test plans, detailed test cases, defect examples, execution reporting, and traceability |
| [API testing](./api-testing/) | Importable Postman collection, sample environment, API test cases, and execution notes |
| [Playwright automation](./playwright-automation/) | JavaScript framework, Page Object Model, fixtures, utilities, and automated suites |
| [Performance testing](./performance-testing/k6/) | Low-volume k6 smoke-test example and safe execution notes |
| [Engineering documentation](./docs/) | Framework architecture, test strategy, setup guide, and quality standards |

## Technical toolkit

- **Testing:** Functional, smoke, regression, exploratory, positive/negative, boundary-value, UI, API, and end-to-end testing
- **Automation:** Playwright Test, JavaScript, Page Object Model, fixtures, assertions, and browser debugging
- **API & performance:** Postman, REST validation, JSONPlaceholder, k6 fundamentals
- **QA delivery:** Test planning, test design, defect lifecycle, traceability, execution reporting
- **Tools:** Jira, Git, GitHub, Excel

## Verified execution evidence

The [04 December 2026 Playwright CI report](./manual-testing/test-execution-reports/PLAYWRIGHT-CI-EXECUTION-2026-12-04.md) documents **12 passed / 12 total** on the exact tested commit and Chromium CI environment. [Open the workflow run](https://github.com/jsubhajit657-droid/qa-automation-portfolio/actions/runs/47352291095).

This is a dated result for that specific run, not a claim that manual CSV cases, Postman collection runs, k6 tests, other browsers, or production systems have been tested.

## Automation quick start

Requirements: Node.js 20+ and npm.

```bash
cd playwright-automation
npm install
npx playwright install chromium
npm test
```

See the [Playwright Automation Guide](./playwright-automation/README.md) for suite-specific commands and reports.

## Continuous integration

Relevant Playwright changes run the suite in GitHub Actions on Chromium. The workflow installs dependencies and the browser, executes tests, and uploads HTML/JUnit reports and failure artifacts when available.

- [View workflow runs](https://github.com/jsubhajit657-droid/qa-automation-portfolio/actions)
- [View workflow definition](./.github/workflows/playwright.yml)

## Repository map

```text
.
├── .github/workflows/       # CI pipeline
├── manual-testing/          # Test plans, cases, defects, reports, traceability
├── api-testing/             # Postman assets, API cases, test data
├── playwright-automation/   # Playwright framework and test suites
├── performance-testing/     # k6 examples
└── docs/                    # QA and framework documentation
```

## Quality and confidentiality

- Use synthetic data and keep credentials out of source control.
- Write reproducible steps and observable expected results.
- Report only verified execution outcomes; leave unexecuted manual cases as **Not Executed**.
- Use severity for impact and priority for urgency.
- Run performance tests only against systems you own or are explicitly authorized to test.
- Never publish employer source code, internal URLs, tokens, customer information, or confidential business material.

## Feedback

Suggestions and constructive feedback are welcome through [GitHub Issues](https://github.com/jsubhajit657-droid/qa-automation-portfolio/issues).
