// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Form Validation & Text Input', () => {
  test('Submit form with empty fields', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify all form fields are empty
    await expect(page.locator('#name')).toHaveValue('');
    await expect(page.locator('#email')).toHaveValue('');
    await expect(page.locator('#phone')).toHaveValue('');

    // Click Submit button without filling any fields
    await page.locator('.submit-btn').click();

    // Verify form fields remain empty after submission attempt
    await expect(page.locator('#name')).toHaveValue('');
    await expect(page.locator('#email')).toHaveValue('');
    await expect(page.locator('#phone')).toHaveValue('');
  });
});
