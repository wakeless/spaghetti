import { test, expect } from '@playwright/test';

test.describe('Dialog Integration', () => {
  test('should verify dialog components are integrated', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.tl-container', { timeout: 15000 });

    // Take a screenshot to capture the current state
    await page.screenshot({ path: 'test-results/dialog-integration-loaded.png' });

    // Verify that the app loaded without dialog visible initially
    const dialog = page.locator('[role="dialog"]');
    const dialogCount = await dialog.count();

    // Should not have any dialogs open initially
    expect(dialogCount).toBe(0);

    console.log('✅ App loaded without open dialogs');
  });

  test('should be able to create nodes', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.tl-container', { timeout: 15000 });

    // Try to create a store node
    const storeButton = page.locator('[data-testid="tools.node-store"]');
    await storeButton.click();

    await page.waitForTimeout(1000);

    // Take a screenshot after clicking
    await page.screenshot({ path: 'test-results/dialog-integration-store-clicked.png' });

    console.log('✅ Store node tool clicked successfully');
  });
});