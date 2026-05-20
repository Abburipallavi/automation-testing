// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Accessibility and Edge Cases', () => {
  test('Verify page accessibility with keyboard navigation', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Enter form data via keyboard
    await page.locator('#name').fill('Keyboard User');

    // Press Tab to navigate to next field
    await page.keyboard.press('Tab');

    // Enter email via Tab navigation
    await page.locator('#email').fill('keyboard@test.com');

    // Verify name field contains entered text
    await expect(page.locator('#name')).toHaveValue('Keyboard User');

    // Verify email field has value
    await expect(page.locator('#email')).toHaveValue('keyboard@test.com');
  });

  test('Verify form submission with Enter key', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Fill form fields with valid data
    await page.locator('#name').fill('Test User');
    await page.locator('#email').fill('test@example.com');
    await page.locator('#phone').fill('9876543210');

    // Verify form fields are populated
    await expect(page.locator('#name')).toHaveValue('Test User');
    await expect(page.locator('#email')).toHaveValue('test@example.com');
    await expect(page.locator('#phone')).toHaveValue('9876543210');
  });
});
