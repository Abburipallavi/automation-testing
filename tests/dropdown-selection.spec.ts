// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Dropdown Selection', () => {
  test('Select country from dropdown', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify country dropdown is visible
    await expect(page.getByLabel('Country:')).toBeVisible();

    // Select 'Germany' from country dropdown
    await page.locator('#country').selectOption(['Germany']);

    // Verify Germany is displayed as selected
    await expect(page.locator('#country')).toHaveValue('germany');
  });

  test('Select color from colors dropdown', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Select 'Green' from colors dropdown
    await page.locator('#colors').selectOption(['Green']);

    // Verify Green is displayed as selected
    await expect(page.locator('#colors')).toHaveValue('green');
  });
});
