import { expect, test, type Locator, type Page } from '@playwright/test';

async function activate(locator: Locator): Promise<void> {
  if (test.info().project.name === 'chromium-realme-p4-pro-viewport') await locator.tap();
  else await locator.click();
}

async function openPhoneSandbox(page: Page, flags: string[]): Promise<void> {
  await page.goto('/');
  await activate(page.locator('#start-button'));
  await expect(page.locator('#save-slots-modal')).toBeVisible();
  await activate(page.locator('.save-slot-card').first().getByRole('button', { name: 'START NEW GAME HERE' }));
  await expect(page.locator('#dialogue-wrap')).toBeVisible();
  const skipCutscene = page.locator('#cutscene-skip');
  if (await skipCutscene.isVisible()) await activate(skipCutscene);

  const nextButton = page.locator('#next-button');
  await expect(nextButton).toBeVisible();
  if ((await nextButton.textContent())?.includes('SKIP TEXT')) {
    await activate(nextButton);
    await expect(nextButton).toContainText('CONTINUE');
  }

  const drawer = page.locator('#neighbours-dev-drawer');
  for (let attempt = 0; attempt < 30 && !(await drawer.isVisible()); attempt += 1) {
    await page.keyboard.press('F2');
    await page.waitForTimeout(300);
  }
  await expect(drawer).toBeVisible();
  for (const flag of flags) {
    await page.locator('#dev-flag').fill(flag);
    await activate(page.locator('#dev-add-flag'));
  }
  await drawer.evaluate(element => { (element as HTMLElement).hidden = true; });
  await activate(page.locator('#phone-button'));
  await expect(page.locator('#phone-modal')).toBeVisible();
}

async function openNeighbourhoodFeed(page: Page): Promise<void> {
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'NEIGHBOURHOOD' }));
}

test('Ananya post shows only comments whose own context and parent reply are eligible', async ({ page }) => {
  await openPhoneSandbox(page, ['met-ananya']);
  await openNeighbourhoodFeed(page);

  const post = page.locator('[data-phone-target="ananya-room-principle-01"]');
  await expect(post).toBeVisible();
  await expect(post).toContainText('A room does not always need another piece of furniture.');
  await expect(post.locator('[data-social-comment-id="ananya-room-devika-comment"]')).toHaveCount(0);
  await expect(post.locator('[data-social-comment-id="ananya-room-ananya-reply"]')).toHaveCount(0);
  await expect(post.locator('[data-social-comment-id="ananya-room-devika-followup"]')).toHaveCount(0);
  await expect(post.locator('header span')).toContainText('·');
});

test('the Devika → Ananya → Devika exchange appears in order after both knowledge gates', async ({ page }) => {
  await openPhoneSandbox(page, ['met-ananya', 'returned-devika-folder']);
  await openNeighbourhoodFeed(page);

  const post = page.locator('[data-phone-target="ananya-room-principle-01"]');
  await expect(post.locator('[data-social-comment-id="ananya-room-devika-comment"]')).toContainText('A useful principle for documents, too.');
  await expect(post.locator('[data-social-comment-id="ananya-room-ananya-reply"]')).toContainText('Only if I am allowed to move the headings around.');
  await expect(post.locator('[data-social-comment-id="ananya-room-devika-followup"]')).toContainText("Please don't.");
  const order = await post.locator('[data-social-comment-id]').evaluateAll(items => items.map(item => item.getAttribute('data-social-comment-id')));
  expect(order).toEqual([
    'ananya-room-devika-comment',
    'ananya-room-ananya-reply',
    'ananya-room-devika-followup'
  ]);
});

test('player comments attach to the authored post without creating an NPC reply', async ({ page }) => {
  await openPhoneSandbox(page, ['met-ananya', 'returned-devika-folder']);
  await openNeighbourhoodFeed(page);

  const post = page.locator('[data-phone-target="ananya-room-principle-01"]');
  const composer = post.locator('form.phone-player-message-composer');
  await composer.locator('textarea').fill('One thoughtful change can make a room feel easier.');
  await activate(composer.getByRole('button', { name: 'POST COMMENT' }));

  await expect(post).toContainText('YOUR COMMENTS');
  await expect(post).toContainText('One thoughtful change can make a room feel easier.');
  await expect(post).toContainText('Comments do not create automatic replies or relationship changes.');
  await expect(post.locator('[data-social-comment-id]')).toHaveCount(3);
});

test('a new-post alert opens the exact authored feed post', async ({ page }) => {
  await openPhoneSandbox(page, ['met-ananya', 'returned-devika-folder']);
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'ALERTS' }));

  const alert = page.locator('.phone-notification').filter({ hasText: 'A room does not always need another piece of furniture.' });
  await expect(alert).toBeVisible();
  await activate(alert.getByRole('button', { name: 'OPEN' }));

  const post = page.locator('[data-phone-target="ananya-room-principle-01"]');
  await expect(post).toBeVisible();
  await expect(post).toBeFocused();
});


test('a late save publishes only one newly eligible authored post on the current game day', async ({ page }) => {
  await openPhoneSandbox(page, [
    'met-meera', 'c2-47-complete', 'c2-47-consent-respected',
    'met-ananya', 'returned-devika-folder', 'c2-45-complete', 'c2-81-complete',
    'met-tara', 'c2-48-complete', 'met-rohan', 'c2-26-complete', 'met-isha', 'c2-60-complete'
  ]);
  await openNeighbourhoodFeed(page);
  await expect(page.locator('.phone-feed-post-authored')).toHaveCount(1);
  await expect(page.locator('[data-phone-target="meera-rain-line-01"]')).toBeVisible();
});


test('visible feed authors open text-only profiles and the player can save a local update', async ({ page }) => {
  await openPhoneSandbox(page, ['met-ananya', 'returned-devika-folder']);
  await openNeighbourhoodFeed(page);

  await activate(page.locator('.phone-feed-post').filter({ hasText: 'A room does not always need another piece of furniture.' }).getByRole('button', { name: 'Ananya Rao' }).first());
  await expect(page.locator('#phone-feed-posts')).toContainText('Ananya Rao');
  await expect(page.locator('#phone-feed-posts')).toContainText('Interior designer');
  await expect(page.locator('#phone-feed-posts')).toContainText('I like a room that knows what it is for.');

  await activate(page.locator('#phone-feed-posts').getByRole('button', { name: 'BACK TO FEED' }));
  const composer = page.locator('form[data-player-feed-composer="true"]');
  await composer.locator('textarea').fill('The lane is quieter after the rain.');
  await activate(composer.getByRole('button', { name: 'POST UPDATE' }));

  const ownPost = page.locator('[data-player-feed-post="player-post-1"]');
  await expect(ownPost).toContainText('The lane is quieter after the rain.');
  await expect(ownPost).toContainText('LOCAL TO THIS SAVE');
  await expect(ownPost).not.toContainText('NEIGHBOUR COMMENTS');
  await expect(ownPost).not.toContainText('REPLY');

  await activate(page.locator('#phone-feed-posts').getByRole('button', { name: 'You', exact: true }));
  await expect(page.locator('#phone-feed-posts')).toContainText('Your updates, saved only in this save.');
  await expect(page.locator('#phone-feed-posts')).toContainText('The lane is quieter after the rain.');
  await activate(page.locator('#phone-feed-posts').getByRole('button', { name: 'DELETE POST' }));
  await expect(page.locator('#phone-feed-posts')).toContainText('You have not shared an update in this save yet.');
});
