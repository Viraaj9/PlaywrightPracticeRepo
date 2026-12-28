import { test, expect } from '@playwright/test';

// spec: test-plans/demo-request.plan.md
// seed: seed.spec.ts

test.describe('Demo request form', () => {
  test('Submit a demo request from Time Tracking', async ({ page }) => {
    // 1. Navigate to the actiTIME demo request page.
    await page.goto('https://www.actitime.com/demo-request');
    await expect(page.getByRole('heading', { name: 'Book Your Demo to Learn How actiTIME Can Benefit Your Team' })).toBeVisible();

    // 2. Open the Product menu and wait three seconds.
    await page.getByText('Product Capabilities Time').click();
    await new Promise(resolve => setTimeout(resolve, 3_000));
    await expect(page.getByRole('link', { name: 'time-tracking Time Tracking' })).toBeVisible();

    // 3. Select Time Tracking.
    await page.getByRole('link', { name: 'time-tracking Time Tracking' }).click();
    await expect(page.getByRole('heading', { name: 'Simple time tracking software for teams' })).toBeVisible();

    // 4. Select Book a demo.
    await page.getByRole('link', { name: 'Book a demo' }).first().click();
    await expect(page.getByRole('textbox', { name: 'First Name *' })).toBeVisible();

    // 5. Enter the planned synthetic details and verify each value.
    const firstName = page.getByRole('textbox', { name: 'First Name *' });
    const lastName = page.getByRole('textbox', { name: 'Last Name *' });
    const email = page.getByRole('textbox', { name: 'Email *' });
    const company = page.getByRole('textbox', { name: 'Company' });
    const requirements = page.getByRole('textbox', {
      name: "Tell us what you're looking for - features, team size, current challenges...",
    });

    await firstName.fill('Demo');
    await lastName.fill('Tester');
    await email.fill('demo.tester@example.com');
    await company.fill('Example QA Company');
    await requirements.fill('QA test request only; evaluating time tracking for a sample 5-person team. No contact is expected.');

    await expect(firstName).toHaveValue('Demo');
    await expect(lastName).toHaveValue('Tester');
    await expect(email).toHaveValue('demo.tester@example.com');
    await expect(company).toHaveValue('Example QA Company');
    await expect(requirements).toHaveValue('QA test request only; evaluating time tracking for a sample 5-person team. No contact is expected.');

    // 6. Submit the demo request and verify the confirmation.
    await page.getByRole('button', { name: 'Send Request' }).click();
    await expect(page.getByRole('heading', { name: 'Thank You for Requesting actiTIME Demo' })).toBeVisible();
    await expect(page.getByText('Our team will get back to you within one working day')).toBeVisible();
  });
});