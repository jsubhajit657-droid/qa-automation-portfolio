# API Testing Portfolio

Postman and Playwright examples target JSONPlaceholder, a public practice API. Its write endpoints simulate responses and do not persist changes.

## Contents

- [Postman collections](./postman-collections/): importable API smoke collection.
- [Environments](./environments/): safe sample environment with no credentials.
- [Test data](./test-data/): synthetic request payloads.
- [API test cases](./test-cases/api-test-cases.csv): positive, negative, and simulated-write scenarios.
- [Execution notes](./reports/API-EXECUTION-NOTES.md): verified Playwright API checks and separate Postman execution status.

## How to run the Postman collection

1. Import the collection from `postman-collections/`.
2. Import the environment from `environments/`.
3. Select the JSONPlaceholder environment.
4. Run the collection and inspect status, response schema, required fields, and response-time assertions.
5. Record actual results and execution date only after a real run.

The Playwright API checks are included in the [dated CI execution report](../manual-testing/test-execution-reports/PLAYWRIGHT-CI-EXECUTION-2026-12-04.md). The Postman collection itself is not claimed as executed by that report.

Never commit real tokens, private endpoints, or personal/customer data.
