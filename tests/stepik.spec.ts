import { test, expect } from '@playwright/test';

test('button Profile visibility', async ({ page }) => {
  await page.goto('https://stepik.org/catalog');
  await expect(page.getByRole('button', { name: 'Профиль' })).toBeVisible();
});

test('snapshot testing', async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/pages/forms/layouts');

  const usingTheGridForm = page.locator('nb-card', { hasText: 'Using the Grid' });
  await usingTheGridForm.getByRole('radio', { name: 'Option 2' }).check({ force: true });

  await expect(usingTheGridForm).toHaveScreenshot({ maxDiffPixels: 50 });
});

//

test('has title', async ({ page }) => {
  await page.goto('https://conduit.bondaracademy.com/');
  const titleLocator = page.locator('.banner h1');

  //Generic assertion
  const text = await titleLocator.textContent();
  expect(text).toEqual('conduit');

  //Locator assertion
  await expect(titleLocator).toHaveText('conduit');

  const listOfArticles = page.locator('app-article-list');
  // const allText = await listOfArticles.textContent();
  // expect(allText).toContain('Bondar Academy');

  await expect(listOfArticles).toContainText('Bondar Academy');
});

test('Simple Get Request', async ({ request }) => {
  const response = await request.get('https://api.realworld.show/api/tags');
  const responseObject = await response.json();
  console.log(responseObject);
  expect(responseObject.tags[0]).toEqual('ai');
  expect(responseObject.tags).toHaveLength(15);
});

test('Simple PUT Request', async ({ request }) => {
  const response = await request.put('https://stepik.org/api/profiles/1244156443', {
    headers: {
      Cookie:
        '_ym_uid=1775663829792909309; _ym_d=1793952345; csrftoken=uObDkl9qUIGo33BJtOR4JV3tevvdlwzYMav2tRmrOLhlMG12kOASlq1w4N9zGvPC; sessionid=cx447dqt67t1d61uu9np34q7nu6jug6b; _ym_isad=2; mdd=0',
      Referer: 'https://stepik.org/',
    },
    data: {
      profile: {
        bit_field: 0,
        can_add_course: true,
        can_add_group: false,
        can_add_lesson: true,
        can_submit: true,
        details: 'BEST QA on the site',
        first_name: '',
        full_name: 'User 1244156443',
        has_password: true,
        is_creator: false,
        is_email_verified: true,
        avatar:
          'https://stepik.org/users/1244156443/b014705482f7ee4f0974ddc3987d7c7c95f58fde/avatar.svg',
        is_guest: false,
        is_private: false,
        is_staff: false,
        is_beta: false,
        language: 'ru',
        last_name: '',
        level_abilities: [],
        notification_email_delay: '5m',
        subscribed_for_mail: true,
        short_bio: '',
        is_vote_notifications_enabled: true,
        subscribed_for_marketing: true,
        telegram_bot_url: null,
        allowed_pro_courses_count: 0,
        last_login: '2026-11-27T17:46:09.000Z',
        is_trusted: true,
        user: '1244156443',
        notification_status: '1244156443',
        subscription_plan: null,
        social_accounts: [],
      },
    },
  });
  const responseObject = await response.json();
  console.log(responseObject);
});
