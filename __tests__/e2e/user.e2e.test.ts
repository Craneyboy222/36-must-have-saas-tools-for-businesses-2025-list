import { test, expect } from '@playwright/test';

test.describe('User Management', () => {
  test('User can update profile', async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'securepassword');
    await page.click('button[type="submit"]');
    await page.goto('https://example.com/profile');
    await page.fill('#name', 'Updated User');
    await page.click('button[type="submit"]');
    await expect(page.locator('.success')).toHaveText('Profile updated successfully');
  });

  test('User can delete account', async ({ page }) => {
    await page.goto('https://example.com/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'securepassword');
    await page.click('button[type="submit"]');
    await page.goto('https://example.com/settings');
    await page.click('button#delete-account');
    await page.click('button#confirm-delete');
    await expect(page).toHaveURL('https://example.com/goodbye');
  });
});