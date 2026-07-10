import { test, expect } from '@playwright/test';

// ==========================
// TC001 - PASS
// ==========================
test('TC001 - Verify Google Home Page', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await page.waitForTimeout(1000);
  await expect(page).toHaveTitle(/Playwright/);
});

// ==========================
// TC002 - PASS
// ==========================
test('TC002 - Verify URL', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await page.waitForTimeout(2000);
  await expect(page).toHaveURL('https://playwright.dev/');
});

// ==========================
// TC003 - PASS
// ==========================
test('TC003 - Verify Get Started Button Exists', async ({ page }) => {
  await page.goto('https://playwright.dev');
  await page.waitForTimeout(1500);

  await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
});

// ==========================
// TC004 - PASS
// ==========================
test('TC004 - Verify Docs Link', async ({ page }) => {
  await page.goto('https://playwright.dev');

  await expect(page.getByRole('link', { name: 'Docs' })).toBeVisible();
});

// ==========================
// TC005 - PASS
// ==========================
test('TC005 - Verify Search Button', async ({ page }) => {
  await page.goto('https://playwright.dev');

  await expect(page.locator('button[aria-label="Search"]')).toBeVisible();
});

// ==========================
// TC006 - FAIL
// ==========================
test('TC006 - Login Page Validation', async ({ page }) => {

  test.info().annotations.push({
    type: 'Defect',
    description: 'BUG-101'
  });

  await page.goto('https://playwright.dev');

  await expect(page).toHaveTitle('Google');
});

// ==========================
// TC007 - FAIL
// ==========================
test('TC007 - Invalid Dashboard Title', async ({ page }) => {

  test.info().annotations.push({
    type: 'Severity',
    description: 'Critical'
  });

  await page.goto('https://playwright.dev');

  await expect(page.locator('text=Dashboard')).toBeVisible();
});

// ==========================
// TC008 - FAIL
// ==========================
test('TC008 - Payment Module', async ({ page }) => {

  test.info().annotations.push({
    type: 'Defect',
    description: 'BUG-205'
  });

  await page.goto('https://playwright.dev');

  expect(5).toBe(10);
});

// ==========================
// TC009 - FAIL
// ==========================
test('TC009 - Search Product', async ({ page }) => {

  await page.goto('https://playwright.dev');

  await page.waitForTimeout(2500);

  expect(true).toBeFalsy();
});

// ==========================
// TC010 - SKIPPED
// ==========================
test.skip('TC010 - Feature Under Development', async ({ page }) => {

});

// ==========================
// TC011 - SKIPPED
// ==========================
test.skip('TC011 - API Not Ready', async ({ page }) => {

});

// ==========================
// TC012 - PASS
// ==========================
test('TC012 - Verify Installation Page', async ({ page }) => {

  await page.goto('https://playwright.dev/docs/intro');

  await page.waitForTimeout(3000);

  await expect(page).toHaveTitle(/Playwright/);
});

// ==========================
// TC013 - PASS
// ==========================
test('TC013 - Verify API Docs', async ({ page }) => {

  await page.goto('https://playwright.dev/docs/api/class-playwright');

  await page.waitForTimeout(1200);

  await expect(page.locator('h1')).toContainText('Playwright');
});

// ==========================
// TC014 - PASS
// ==========================
test('TC014 - Verify Page Logo', async ({ page }) => {

  await page.goto('https://playwright.dev');

  await page.waitForTimeout(1800);

  await expect(page.locator('img')).toBeVisible();
});

// ==========================
// TC015 - FAIL
// ==========================
test('TC015 - Invalid Footer Validation', async ({ page }) => {

  test.info().annotations.push({
    type: 'Defect',
    description: 'BUG-305'
  });

  await page.goto('https://playwright.dev');

  await expect(page.locator('text=Facebook Login')).toBeVisible();
});