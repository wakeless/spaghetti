import { test, expect } from '@playwright/test';

test.describe('Simple Navigation', () => {
  test('should navigate to the app and take screenshot', async ({ page }) => {
    console.log('Navigating to app...');

    await page.goto('/');

    // Take a screenshot regardless of what loads
    await page.screenshot({ path: 'test-results/navigation-result.png', fullPage: true });

    // Check what actually loaded
    const title = await page.title();
    console.log('Page title:', title);

    const url = page.url();
    console.log('Current URL:', url);

    // Check if there are any elements on the page
    const bodyContent = await page.locator('body').textContent();
    console.log('Body content length:', bodyContent?.length || 0);

    // Check for any JavaScript errors
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.log('Console error:', msg.text());
      }
    });

    await page.waitForTimeout(3000);

    // This test should always pass to see what we get
    expect(true).toBe(true);
  });
});