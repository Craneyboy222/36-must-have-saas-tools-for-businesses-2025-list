import { test, expect } from '@playwright/test';

test('end-to-end project management', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.click('text=Create Project');
  await page.fill('input[name="projectName"]', 'E2E Test Project');
  await page.fill('textarea[name="description"]', 'End-to-end project description');
  await page.click('text=Submit');

  await expect(page.locator('text=E2E Test Project')).toBeVisible();

  await page.click('text=E2E Test Project');
  await page.click('text=Delete');
  await expect(page.locator('text=E2E Test Project')).toBeHidden();
});