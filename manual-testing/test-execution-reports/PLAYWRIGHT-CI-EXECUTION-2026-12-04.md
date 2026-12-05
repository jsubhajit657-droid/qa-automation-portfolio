# Playwright CI Execution Report

<sub>Verified automated execution record · Public portfolio sample</sub>

## Execution details

| Field | Value |
|---|---|
| Project | QA Automation Portfolio |
| Application under test | Sauce Demo practice application + JSONPlaceholder API |
| Test framework | Playwright Test |
| Language | JavaScript |
| Execution environment | GitHub Actions, Ubuntu hosted runner |
| Browser project | Chromium |
| Node.js | 20 |
| Execution date | 04 December 2026 (UTC workflow timestamp) |
| Branch | `main` |
| Tested commit | `2bdc1f9374cd19f2006d2187d470c40a055a283b` |
| Workflow run | [Run #47352291095](https://github.com/jsubhajit657-droid/qa-automation-portfolio/actions/runs/47352291095) |

## Execution summary

| Metric | Count |
|---|---:|
| Total automated tests | 12 |
| Passed | 12 |
| Failed | 0 |
| Skipped | 0 |
| Result | **Passed** |

The GitHub Actions job log records: `Running 12 tests using 2 workers` and `12 passed (4.6s)`. The workflow job and report-upload step completed successfully.

## Coverage executed

| Suite | Test cases | Result |
|---|---:|---|
| Authentication | 5 | Passed |
| Inventory | 3 | Passed |
| Checkout validation | 1 | Passed |
| API smoke / negative path | 2 | Passed |
| End-to-end checkout | 1 | Passed |
| **Total** | **12** | **Passed** |

## Scope and limitations

- This result applies only to the commit, test set, Chromium project, and hosted environment identified above.
- It does not represent manual execution of the CSV test cases.
- The Postman collection and k6 script are separate portfolio examples; this report does not claim they were executed.
- A successful run is not a production certification or cross-browser sign-off.

## Evidence

- [GitHub Actions workflow run](https://github.com/jsubhajit657-droid/qa-automation-portfolio/actions/runs/47352291095)
- [Playwright test sources](../../playwright-automation/tests/)
- [Execution report template](./TEST-EXECUTION-REPORT-TEMPLATE.md)
