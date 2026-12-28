# actiTIME Project Manager Heading Verification

## Application Overview

Verify that the Solutions menu can be navigated to the Project Manager role page and that the page displays the expected heading text.

## Test Scenarios

### 1. Project Manager role navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Verify Project Manager heading text

**File:** `tests/project-manager-heading.spec.ts`

**Steps:**
  1. Navigate to https://www.actitime.com/.
    - expect: The actiTIME home page loads and the navigation bar is visible.
  2. Open the Solutions menu from the main navigation.
    - expect: The Solutions menu opens and displays Role links, including Project Manager.
  3. Select Project Manager from the Role section.
    - expect: The browser navigates to https://www.actitime.com/project-manager and the Project Manager page loads.
  4. Check the main heading on the page.
    - expect: The heading text is exactly “Streamline project management for better results”.
