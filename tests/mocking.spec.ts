import { test, expect } from '@playwright/test';
import tags from '../mocks/tags.json';

//url = https://conduit-api.bondaracademy.com/api/tags

test('Mocking APIs', async ({ page }) => {
  await page.route('**/*/api/tags', async (route) => {
    if (route.request().method().includes('GET')) {
      await route.fulfill({
        body: JSON.stringify(tags),
      });
    } else {
      await route.continue();
    }

    //mocked json object (tags list) is imported from mocks folder
  });

  await page.goto('https://conduit.bondaracademy.com/');
  await expect(page.locator('.tag-list')).toContainText('Ivan');
});
