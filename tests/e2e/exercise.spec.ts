import { expect, test } from '@playwright/test';

test('exercise page displays beginner prompt text', async ({ page }) => {
  await page.goto('/exercise?level=beginner');

  const prompt = page.locator('div.bg-black');
  await expect(prompt).toBeVisible();
  await expect(prompt).toContainText(/[a-z]+ [a-z]+/);
});
