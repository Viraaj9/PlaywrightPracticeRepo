import { test, expect } from '@playwright/test';

test.describe('Project Manager role navigation', () => {
  test('Verify Project Manager heading text', async ({ page }) => {
    await page.goto('https://www.actitime.com/');
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();

    await page.getByText('Solutions Capabilities Time').click();
    const projectManagerLink = page.locator('a[href="/project-manager"]:visible').last();
    await expect(projectManagerLink).toBeVisible();
    await projectManagerLink.click();

    await expect(page).toHaveURL('https://www.actitime.com/project-manager');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      /Streamline project management\s*for better results/,
    );
  });
});
