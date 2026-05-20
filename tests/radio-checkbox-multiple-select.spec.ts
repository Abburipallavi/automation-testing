// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Radio Buttons & Checkboxes', () => {
  test('Select multiple checkboxes', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify days checkboxes are visible and unchecked initially
    await expect(page.locator('#monday')).not.toBeChecked();
    await expect(page.locator('#wednesday')).not.toBeChecked();
    await expect(page.locator('#friday')).not.toBeChecked();

    // Check Monday checkbox
    await page.locator('#monday').click();

    // Check Wednesday checkbox
    await page.locator('#wednesday').click();

    // Check Friday checkbox
    await page.locator('#friday').click();

    // Verify all three checkboxes are checked
    await expect(page.locator('#monday')).toBeChecked();
    await expect(page.locator('#wednesday')).toBeChecked();
    await expect(page.locator('#friday')).toBeChecked();
  });
});
