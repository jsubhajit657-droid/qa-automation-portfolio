# QA Portfolio Setup Guide

## Clone
```bash
git clone https://github.com/jsubhajit657-droid/qa-automation-portfolio.git
cd qa-automation-portfolio
```

## Playwright
Install Node.js 20 or newer:
```bash
cd playwright-automation
npm install
npx playwright install chromium
npm test
```

Run an individual suite:
```bash
npm run test:auth
npm run test:inventory
npm run test:checkout
npm run test:api
npm run test:e2e
```

Open the HTML report with npm run report after running tests.

## Postman
Import the collection from api-testing/postman-collections and the environment from api-testing/environments. Select the JSONPlaceholder environment and run the collection. JSONPlaceholder simulates writes; a POST response does not prove persistent storage.

## k6
Install k6, then run:
```bash
k6 run performance-testing/k6/smoke-test.js
```
Only run load tests against systems you own or are explicitly authorized to test. The included load is deliberately low.

## Manual execution
Use the 16-column CSV test-case format. Update Actual Result, Status, Defect ID, Tested By, and Execution Date only after executing each case. Use the execution report template and update traceability based on verified evidence.

## Security
Never add secrets, tokens, cookies, private URLs, customer data, or employer materials.
