// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Alerts & Popup Handling', () => {
  test('Handle simple alert', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify Simple Alert button is visible
    await expect(page.getByRole('button', { name: 'Simple Alert' })).toBeVisible();

    // Setup dialog handler
    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toContain('alert');
      await dialog.accept();
    });

    // Click Simple Alert button
    await page.locator('#alertBtn').click();

    // Verify page returns to normal state
    await expect(page.getByRole('button', { name: 'Simple Alert' })).toBeVisible();
  });

  test('Handle confirmation alert', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify Confirmation Alert button is visible
    await expect(page.getByRole('button', { name: 'Confirmation Alert' })).toBeVisible();

    // Setup dialog handler
    page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('confirm');
      await dialog.accept();
    });

    // Click Confirmation Alert button
    await page.locator('#confirmBtn').click();

    // Verify page returns to normal state after accepting
    await expect(page.getByRole('button', { name: 'Confirmation Alert' })).toBeVisible();
  });
});
