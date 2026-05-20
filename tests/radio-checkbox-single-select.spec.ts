// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Radio Buttons & Checkboxes', () => {
  test('Select single radio button option', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify Male and Female radio buttons are visible
    await expect(page.getByRole('radio', { name: 'Male', exact: true })).toBeVisible();
    await expect(page.getByRole('radio', { name: 'Female' })).toBeVisible();

    // Click Male radio button
    await page.locator('#male').click();

    // Verify Male radio button is selected and Female is not selected
    await expect(page.locator('#male')).toBeChecked();
    await expect(page.locator('#female')).not.toBeChecked();
  });
});
