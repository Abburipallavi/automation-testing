// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Data Input and Calculation', () => {
  test('Enter numerical values in calculation fields', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Enter '100' in field1
    await page.locator('#field1').fill('100');

    // Enter '200' in field2
    await page.locator('#field2').fill('200');

    // Verify field1 contains 100
    await expect(page.locator('#field1')).toHaveValue('100');

    // Verify field2 contains 200
    await expect(page.locator('#field2')).toHaveValue('200');
  });

  test('Test combobox with autocomplete', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Enter 'Lion' in combobox field
    await page.locator('#comboBox').fill('Lion');

    // Verify combobox contains Lion
    await expect(page.locator('#comboBox')).toHaveValue('Lion');
  });
});
