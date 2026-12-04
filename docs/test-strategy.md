# QA Test Strategy

## Purpose
Describe the practical, risk-based approach used in this portfolio's manual, API, and UI automation examples.

## Test levels and types
- **Functional:** verify user-visible behavior against expected outcomes.
- **Negative:** verify invalid, missing, and unauthorized inputs are handled safely.
- **UI:** verify controls, labels, visibility, and usability.
- **Regression:** rerun stable scenarios after changes.
- **API:** validate status codes, response structure, required fields, and error behavior.
- **Cross-browser:** extend to additional browser projects after the baseline suite is stable.

## Test design techniques
- Equivalence partitioning
- Boundary value analysis
- Decision table thinking for combinations of conditions
- Positive and negative scenario coverage
- Exploratory testing guided by risk

## Defect workflow
New → Open → In Progress → Fixed → Retest → Closed. Reopen when the issue persists. Severity describes impact; priority describes urgency.

## Automation principles
- Automate stable, repeatable, high-value scenarios first.
- Prefer user-facing locators and web-first assertions.
- Keep selectors and page interactions in Page Objects.
- Keep test data separate from test logic.
- Avoid fixed sleeps; wait for observable application states.
- Capture traces, screenshots, and reports for failures.
- Never automate against employer systems in this public sample.

## Reporting
Publish only results from actual executions. Distinguish Passed, Failed, and Not Executed. Do not claim coverage or pass percentages without a reproducible run.
