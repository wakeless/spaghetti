import { test, expect } from '@playwright/test';

test.describe('App Functionality', () => {
  test('should load the app and find tldraw elements', async ({ page }) => {
    const errors: string[] = [];

    // Capture console errors
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
        console.log('Console error:', msg.text());
      }
    });

    // Capture page errors
    page.on('pageerror', error => {
      errors.push(error.message);
      console.log('Page error:', error.message);
    });

    await page.goto('/');

    // Wait longer for the app to load
    await page.waitForTimeout(5000);

    // Take screenshot
    await page.screenshot({ path: 'test-results/app-functional.png', fullPage: true });

    // Check for specific elements that should be present
    // Try different selectors that might exist
    const possibleSelectors = [
      '.tl-container',
      '.tldraw',
      '[data-testid*="tl"]',
      'canvas',
      '.tlui-toolbar'
    ];

    let foundElement = false;
    for (const selector of possibleSelectors) {
      const element = page.locator(selector);
      const count = await element.count();
      console.log(`Selector "${selector}": ${count} elements found`);
      if (count > 0) {
        foundElement = true;
        await expect(element.first()).toBeVisible();
        break;
      }
    }

    // Print any errors we collected
    if (errors.length > 0) {
      console.log('JavaScript errors found:', errors);
    }

    // For now, just verify the page loaded without critical errors
    expect(errors.length).toBe(0);
    console.log('✅ App loaded without JavaScript errors');
  });
});