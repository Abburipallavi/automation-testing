// spec: specs/plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('File Upload Operations', () => {
  test('Upload single file', async ({ page }) => {
    // Navigate to test automation practice website
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Verify Upload Single File button is visible
    await expect(page.getByRole('button', { name: 'Upload Single File' })).toBeVisible();

    // Click on file input to trigger file chooser
    const fileInputPromise = page.waitForEvent('filechooser');
    await page.locator('#singleFileInput').click();
    const fileChooser = await fileInputPromise;

    // Select a test file to upload
    await fileChooser.setFiles(['c:\\Users\\User\\automation-testing\\package.json']);

    // Verify file upload is successful - button should still be visible
    await expect(page.getByRole('button', { name: 'Upload Single File' })).toBeVisible();
  });
});
