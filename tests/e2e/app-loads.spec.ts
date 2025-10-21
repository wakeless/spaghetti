import { test, expect } from '@playwright/test';

test.describe('App Loading', () => {
  test('should load the application successfully', async ({ page }) => {
    await page.goto('/');

    // Wait for the main tldraw container to appear
    await page.waitForSelector('.tl-container', { timeout: 15000 });

    // Verify the container is visible
    const container = page.locator('.tl-container');
    await expect(container).toBeVisible();

    // Verify we have some toolbar elements
    const toolbar = page.locator('[role="toolbar"]');
    await expect(toolbar.first()).toBeVisible();

    console.log('✅ App loaded successfully with tldraw interface');
  });

  test('should have custom node tools available', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.tl-container', { timeout: 15000 });

    // Look for our custom Store and Generator tools
    const storeButton = page.locator('[data-testid="tools.node-store"]');
    const generatorButton = page.locator('[data-testid="tools.node-generator"]');

    await expect(storeButton).toBeVisible();
    await expect(generatorButton).toBeVisible();

    console.log('✅ Custom node tools are available');
  });
});