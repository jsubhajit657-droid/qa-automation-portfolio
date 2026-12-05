# Contributing

Thank you for taking the time to review this QA portfolio.

## Scope

Contributions should improve the clarity, correctness, maintainability, or educational value of the sample testing assets.

## Before proposing a change

1. Keep examples independent of employer or client systems.
2. Use public practice applications and synthetic test data only.
3. Never add passwords, API tokens, private URLs, customer data, or confidential screenshots.
4. Keep test cases reproducible and expected results objectively verifiable.
5. Update relevant documentation when commands, framework behavior, or test coverage change.

## Playwright changes

- Follow the existing Page Object and fixture structure.
- Prefer accessible, user-facing locators.
- Use Playwright web-first assertions.
- Avoid fixed waits when an observable state can be awaited.
- Give tests descriptive names and isolate test data.
- Run the relevant suite, then run `npm test` before submitting when practical.

## Manual test documentation

Use the established 16-column test-case format. Do not invent actual results, execution dates, defect IDs, or pass status. Keep unexecuted cases marked **Not Executed**.

## Pull requests

Describe the reason for the change, list the files or test areas affected, include the commands executed, and report the actual outcome. Include screenshots or reports only when they contain no sensitive information.
