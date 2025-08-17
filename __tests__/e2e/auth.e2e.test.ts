import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('User can log in successfully', async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'securepassword');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('https://example.com/dashboard');
  });

  test('User cannot log in with invalid credentials', async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.fill('#email', 'invalid@example.com');
    await page.fill('#password', 'wrongpassword');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error')).toHaveText('Invalid email or password');
  });
});