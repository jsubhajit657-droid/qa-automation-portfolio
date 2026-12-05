# Example Bug Report — Training Example Only

> **Important:** This is a fictional example to demonstrate defect documentation. It is not a real or observed defect in Sauce Demo and must not be counted as an actual portfolio finding.

## Summary

[Training example] Checkout form accepts an invalid postal-code format.

## Defect details

| Field | Example value |
|---|---|
| Defect ID | EXAMPLE-BUG-001 (not a real tracker ID) |
| Related Test Case | EXAMPLE-CHK-POSTAL-001 |
| Module | Checkout |
| Environment | Hypothetical test environment |
| Severity | Medium (illustrative only) |
| Priority | Medium (illustrative only) |
| Status | Example — Not Filed |

## Preconditions

A hypothetical user is signed in and has at least one item in the cart.

## Synthetic test data

Postal code: `ABC@@@`

## Steps to reproduce

1. Open the cart and proceed to checkout.
2. Enter a first name and last name.
3. Enter the invalid postal-code value shown above.
4. Select Continue.

## Expected result

The form should validate the postal-code format according to the documented product requirements and provide a clear validation message.

## Actual result

Not observed. This field is intentionally left unverified because the scenario is fictional.

## Evidence

No screenshot, recording, or application evidence exists for this training example.

## Learning note

A real defect must be reproduced, checked against requirements, and supported by sanitized evidence before it is submitted or assigned a real defect ID.
