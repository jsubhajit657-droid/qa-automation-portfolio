# Test Plan — Sauce Demo Login

## 1. Objective
Validate the authentication experience of the public Sauce Demo practice application from a user's perspective.

## 2. Scope
**In scope:** login page availability, required-field validation, valid login, invalid credentials, locked-out account handling, password masking, and navigation to the inventory page.

**Out of scope:** production authentication systems, payment processing, third-party identity providers, and load/security penetration testing.

## 3. Test approach
- Functional testing
- Positive and negative testing
- UI validation
- Boundary and exploratory checks where applicable
- Automated regression using Playwright

## 4. Test environment
- Application: https://www.saucedemo.com/
- Browser: Chromium (Playwright)
- Test accounts: public practice accounts documented by the demo application
- Test data: synthetic/demo-only values

## 5. Entry criteria
- Application is reachable.
- Test browser is installed.
- Test data is available.

## 6. Exit criteria
- Planned scenarios have an execution status.
- Failed scenarios have reproducible evidence and a defect record where appropriate.
- No unresolved critical issue is misrepresented as passed.

## 7. Risks and assumptions
- This is a third-party practice site; availability and UI changes are outside the portfolio owner's control.
- Test accounts and behavior may change.
- Results must be recorded from an actual run; no pass rate is claimed before execution.

## 8. Deliverables
- Test cases
- Execution results
- Defect reports (only for issues actually reproduced)
- Playwright HTML and JUnit reports
