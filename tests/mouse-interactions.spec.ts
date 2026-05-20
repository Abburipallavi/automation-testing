// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Mouse Interactions', () => {
  test('Hover over element to reveal hidden content', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify Point Me button is visible
    await expect(page.getByRole('button', { name: 'Point Me' })).toBeVisible();

    // Hover over Point Me button to reveal hidden content
    await page.locator('button:has-text(\'Point Me\')').hover();

    // Verify element still exists after hover
    await expect(page.getByRole('button', { name: 'Point Me' })).toBeVisible();
  });

  test('Double click element', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify Copy Text button is visible
    await expect(page.getByRole('button', { name: 'Copy Text' })).toBeVisible();

    // Double-click Copy Text button
    await page.locator('button:has-text(\'Copy Text\')').dblclick();

    // Verify button is still visible after double-click
    await expect(page.getByRole('button', { name: 'Copy Text' })).toBeVisible();
  });
});
