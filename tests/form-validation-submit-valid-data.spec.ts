// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Form Validation & Text Input', () => {
  test('Submit form with valid data', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Enter 'John Doe' in the Name field
    await page.locator('#name').fill('John Doe');

    // Enter 'john@example.com' in the Email field
    await page.locator('#email').fill('john@example.com');

    // Enter '1234567890' in the Phone field
    await page.locator('#phone').fill('1234567890');

    // Select 'Male' radio button
    await page.locator('#male').click();

    // Select Monday, Wednesday, Friday checkboxes
    await page.locator('#monday').click();
    await page.locator('#wednesday').click();
    await page.locator('#friday').click();

    // Select 'Canada' from country dropdown
    await page.locator('#country').selectOption(['Canada']);

    // Select 'Blue' from colors dropdown
    await page.locator('#colors').selectOption(['Blue']);

    // Select 'Lion' from animals dropdown
    await page.locator('#animals').selectOption(['Lion']);

    // Enter 'Test message' in textarea
    await page.locator('#textarea').fill('Test message');

    // Click Submit button
    await page.locator('.submit-btn').click();

    // Verify form fields contain the entered data
    await expect(page.locator('#name')).toHaveValue('John Doe');
    await expect(page.locator('#email')).toHaveValue('john@example.com');
    await expect(page.locator('#phone')).toHaveValue('1234567890');
    await expect(page.locator('#monday')).toBeChecked();
    await expect(page.locator('#wednesday')).toBeChecked();
    await expect(page.locator('#friday')).toBeChecked();
    await expect(page.locator('#country')).toHaveValue('Canada');
    await expect(page.locator('#colors')).toHaveValue('Blue');
    await expect(page.locator('#animals')).toHaveValue('Lion');
    await expect(page.locator('#textarea')).toHaveValue('Test message');
  });
});
