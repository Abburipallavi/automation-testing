// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Link Navigation Tests', () => {
  test('Verify menu navigation links are visible', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify navigation links are visible
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Blog' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Online Trainings' })).toBeVisible();
  });

  test('Verify GUI Elements link navigation', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify GUI Elements link is visible
    await expect(page.getByRole('link', { name: 'GUI Elements' })).toBeVisible();

    // Click GUI Elements link
    const [popup] = await Promise.all([
      page.waitForEvent('popup'),
      page.getByRole('link', { name: 'GUI Elements' }).click(),
    ]);

    // Verify navigation occurred
    expect(popup.url()).toContain('automation-form');
  });
});
