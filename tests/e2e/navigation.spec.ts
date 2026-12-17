import { test, expect } from '@playwright/test';

test.describe('Public pages', () => {
  test('home page loads and shows main content', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/WMSU|RDEC/i);
    await expect(page.locator('nav')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
  });

  test('navbar links are visible', async ({ page }) => {
    await page.goto('/');
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
  });

  test('home page is responsive', async ({ page }) => {
    await page.goto('/');
    await page.setViewportSize({ width: 375, height: 812 });
    await expect(page.locator('body')).toBeVisible();
    await page.setViewportSize({ width: 1920, height: 1080 });
    await expect(page.locator('body')).toBeVisible();
  });
});

test.describe('Auth pages', () => {
  test('login page loads', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('body')).toBeVisible();
  });

  test('register page loads', async ({ page }) => {
    await page.goto('/register');
    await expect(page.locator('body')).toBeVisible();
  });

  test('unauthenticated user cannot access proponent dashboard', async ({ page }) => {
    await page.goto('/proponent');
    await page.waitForURL(/login/);
    expect(page.url()).toContain('/login');
  });

  test('unauthenticated user cannot access admin dashboard', async ({ page }) => {
    await page.goto('/admin');
    await page.waitForURL(/login/);
    expect(page.url()).toContain('/login');
  });

  test('unauthenticated user cannot access rpdu dashboard', async ({ page }) => {
    await page.goto('/rpdu');
    await page.waitForURL(/login/);
    expect(page.url()).toContain('/login');
  });
});

test.describe('Accessibility basics', () => {
  test('home page has no accessibility violations in structure', async ({ page }) => {
    await page.goto('/');
    const main = page.locator('main');
    await expect(main).toBeVisible();

    const h1 = page.locator('h1').first();
    // The home page shows a loading skeleton (no h1) until the call-for-proposals
    // data fetch settles, so give this more room than the default 5s.
    await expect(h1).toBeVisible({ timeout: 15000 });
  });

  test('images have alt attributes', async ({ page }) => {
    await page.goto('/');
    const images = page.locator('img');
    const count = await images.count();
    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute('alt');
      expect(alt, `Image ${i} missing alt attribute`).not.toBeNull();
    }
  });
});
