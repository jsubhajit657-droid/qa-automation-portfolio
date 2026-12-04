# QA Test Strategy

## Purpose
Define a risk-based approach for manual, API, UI automation, and introductory performance testing.

## Scope
- Functional, smoke, regression, exploratory, negative, boundary, and UI testing.
- API status, response headers, JSON structure, required fields, and negative response validation.
- End-to-end journeys across login, inventory, cart, and checkout.
- Low-volume performance smoke checks against a public practice endpoint.

## Test design
Use equivalence partitioning, boundary-value analysis, positive and negative scenarios, decision-table thinking, and exploratory testing guided by risk.

## Defect workflow
New → Open → In Progress → Fixed → Retest → Closed. Reopen when the issue persists. Severity describes impact; priority describes urgency.

## Automation principles
- Automate stable, repeatable, high-value scenarios first.
- Prefer user-facing locators and web-first assertions.
- Keep page interactions in Page Objects and test data separate.
- Avoid fixed sleeps; wait for observable application states.
- Capture traces, screenshots, and reports for failures.
- Do not automate employer systems in this public sample.

## Performance safety
Run load tests only against systems you own or are explicitly authorized to test. The included k6 script is deliberately low-volume and is not a capacity certification.

## Reporting
Publish only actual execution results. Distinguish Passed, Failed, Blocked, and Not Executed. Never claim pass rates without reproducible execution evidence.
