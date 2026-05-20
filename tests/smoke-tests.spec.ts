// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Smoke Tests - Quick Validation', () => {
  test('Verify page loads successfully', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify page title
    await expect(page).toHaveTitle('Automation Testing Practice');

    // Verify main heading is visible
    await expect(page.getByRole('heading', { name: 'Automation Testing Practice', level: 1 })).toBeVisible();
  });

  test('Verify all form input fields are visible', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify all input fields are visible
    await expect(page.locator('#name')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('#phone')).toBeVisible();
    await expect(page.locator('#textarea')).toBeVisible();
  });

  test('Verify all dropdowns are visible', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify all dropdown elements are visible
    await expect(page.locator('#country')).toBeVisible();
    await expect(page.locator('#colors')).toBeVisible();
    await expect(page.locator('#animals')).toBeVisible();
  });
});
