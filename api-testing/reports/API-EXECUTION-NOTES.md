# API Testing Execution Notes

## Verified automation evidence

The Playwright API suite ran as part of GitHub Actions run [#47352291095](https://github.com/jsubhajit657-droid/qa-automation-portfolio/actions/runs/47352291095) on 04 December 2026.

| Test ID | Scenario | Expected | Verified result |
|---|---|---|---|
| API-GET-001 | Retrieve existing post | HTTP 200 and expected JSON fields | Passed |
| API-GET-002 | Retrieve unknown post | HTTP 404 | Passed |

These two checks are part of the 12-test Playwright CI execution. See the [full execution report](../../manual-testing/test-execution-reports/PLAYWRIGHT-CI-EXECUTION-2026-12-04.md).

## Postman collection status

The Postman collection also includes a simulated POST scenario (API-POST-001). It is **Not Executed** in this report. Import and run the collection in Postman to produce a fresh result before updating its status.

JSONPlaceholder is a public practice API. Its POST endpoint returns a simulated creation response; it does not persist the created resource. A 201 response must not be presented as proof of database persistence.

## How to execute

1. Import `postman-collections/jsonplaceholder-smoke.postman_collection.json`.
2. Import `environments/JSONPlaceholder.postman_environment.json`.
3. Select the environment.
4. Run the collection and review each assertion.
5. Export or capture the actual run result, remove any sensitive information, and record the execution date and tool version.

Do not add real tokens, private endpoints, or personal/customer data to this repository.
