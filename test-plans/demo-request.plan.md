# actiTIME Demo Request Verification

## Application Overview

Verify the actiTIME demo request journey from the Time Tracking product page through the demo form, including successful submission and key form validation scenarios. The happy path was executed with synthetic data; validation cases are planned but not executed.

## Test Scenarios

### 1. Demo request form

**Seed:** `tests/seed.spec.ts`

#### 1.1. Submit a demo request from Time Tracking

**File:** `tests/demo-request/successful-demo-request.spec.ts`

**Steps:**
  1. Navigate to https://www.actitime.com/demo-request.
    - expect: The Request a Demo page loads.
  2. Open the Product menu and wait three seconds.
    - expect: The Products menu displays its available product links.
  3. Select Time Tracking.
    - expect: The Time Tracking product page loads.
  4. Select Book a demo.
    - expect: The demo request page and form load.
  5. Enter First Name: Demo; Last Name: Tester; Email: demo.tester@example.com; Company: Example QA Company; and the message: QA test request only; evaluating time tracking for a sample 5-person team. No contact is expected.
    - expect: All entered values appear in their corresponding fields.
  6. Select Send Request.
    - expect: A confirmation page appears with the heading “Thank You for Requesting actiTIME Demo” and states that the team will get back within one working day.

#### 1.2. Reject submission when required fields are missing

**File:** `tests/demo-request/required-fields.spec.ts`

**Steps:**
  1. Open the demo request form in a fresh browser state and leave the required fields blank.
    - expect: The form is available with First Name, Last Name, and Email marked required.
  2. Select Send Request.
    - expect: The request is not submitted and validation identifies the missing required fields.

#### 1.3. Reject an invalid email address

**File:** `tests/demo-request/invalid-email.spec.ts`

**Steps:**
  1. Open the demo request form in a fresh browser state. Enter a first name and last name, and enter an invalid email such as “not-an-email”.
    - expect: The entered values appear in their respective fields.
  2. Select Send Request.
    - expect: The request is not submitted and the email field shows a validation error.
