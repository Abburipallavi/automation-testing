// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Date Picker Operations', () => {
  test('Select date from date picker', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Click date picker field to open calendar
    await page.locator('#datepicker').click();

    // Enter date manually in date picker field
    await page.locator('#datepicker').fill('05/20/2026');

    // Verify date was entered in date picker
    await expect(page.locator('#datepicker')).toHaveValue('05/20/2026');
  });

  test('Select start and end dates', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Click start date field for date range test
    await page.locator('#start-date').click();

    // Enter start date in correct format for HTML date input
    await page.locator('#start-date').fill('2026-05-15');

    // Verify start date was entered
    await expect(page.locator('#start-date')).toHaveValue('2026-05-15');

    // Click end date field
    await page.locator('#end-date').click();

    // Enter end date
    await page.locator('#end-date').fill('2026-05-25');

    // Verify both dates are set
    await expect(page.locator('#end-date')).toHaveValue('2026-05-25');
  });
});
