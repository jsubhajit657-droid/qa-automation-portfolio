# BUG-001 — Incorrect Login Message for Inactive User

## Bug Details

| Field | Details |
|---|---|
| Test Case ID | TC_AUTH_001 |
| Requirement / User Story ID | N/A |
| Module | Client Management / Authentication |
| Feature / Scenario | Inactive User Login Validation |
| Test Type | Functional / UI |
| Priority | High |
| Preconditions | Client account is created, activated, and subsequently deactivated by Admin |
| Test Data | Valid client email and password |

## Test Steps
1. Log in as Admin.
2. Create and activate a client account.
3. Deactivate the client account.
4. Open the client login page.
5. Enter the valid email and password.
6. Click Sign In.

## Expected Result
The inactive user should be prevented from logging in, and the system should display:

"Your account has been disabled. Please contact your administrator."

## Actual Result
The login page displays:

"Account is not activated. Please check your email."

## Status
Open

## Defect ID
BUG-001

## Tested By
Subhajit Jana

## Execution Date
03-12-2026

## Comments
The account was already activated before Admin deactivated it. The displayed message does not correctly reflect the current account status.
