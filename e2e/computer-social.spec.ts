import { expect, test, type Locator, type Page } from '@playwright/test';

async function activate(locator: Locator): Promise<void> {
  if (test.info().project.name === 'chromium-realme-p4-pro-viewport') await locator.tap();
  else await locator.click();
}

async function openTownline(page: Page): Promise<void> {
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
  await drawer.locator('#dev-flag').fill('met-ananya');
  await activate(drawer.locator('#dev-add-flag'));
  await drawer.locator('#dev-scene').selectOption('sunday-end');
  await activate(drawer.locator('#dev-jump'));
  // The developer drawer overlays the dialogue controls; close it before advancing.
  await drawer.evaluate(element => { (element as HTMLElement).hidden = true; });
  const endingNext = page.locator('#next-button');
  if ((await endingNext.textContent())?.includes('SKIP TEXT')) await activate(endingNext);
  await expect(page.locator('#chapter-complete')).toBeVisible();
  await activate(page.locator('#start-free-roam'));
  await expect(page.locator('#daily-life-screen')).toBeVisible();

  await activate(page.getByRole('button', { name: /EXPLORE THE HOUSE/ }));
  await activate(page.locator('#home-room-nav').getByRole('button', { name: /bedroom/i }));
  await activate(page.locator('#home-room-hotspots').getByRole('button', { name: /desk and computer/i }));
  await activate(page.locator('#home-hotspot-actions').getByRole('button', { name: 'SIT AT THE COMPUTER' }));
  await expect(page.locator('#computer-modal')).toBeVisible();
  await activate(page.locator('#computer-desktop').getByRole('button', { name: /BROWSER/ }));
  const townline = page.locator('#computer-app-content .computer-content-card').filter({ hasText: 'Townline' });
  await expect(townline).toBeVisible();
  await activate(townline.getByRole('button', { name: 'VISIT WEBSITE' }));
}

test('Townline shares feed interactions and player updates with the phone', async ({ page }) => {
  await openTownline(page);

  const post = page.locator('#computer-app-content [data-computer-social-post="ananya-room-principle-01"]');
  await expect(post).toContainText('A room does not always need another piece of furniture.');
  await activate(post.getByRole('button', { name: '♡ LIKE' }));
  await expect(post.getByRole('button', { name: '♥ LIKED' })).toBeVisible();

  const comment = post.locator('.computer-social-comment-form');
  await comment.locator('textarea').fill('A small change can make a room feel different.');
  await activate(comment.getByRole('button', { name: 'POST COMMENT' }));
  await expect(post).toContainText('A small change can make a room feel different.');

  const composer = page.locator('#computer-app-content .computer-social-composer');
  await composer.locator('textarea').fill('I noticed the rain settling along the lane today.');
  await activate(composer.getByRole('button', { name: 'POST UPDATE' }));
  await expect(page.locator('#computer-app-content [data-computer-social-post="player-post-1"]')).toContainText('I noticed the rain settling along the lane today.');

  await activate(page.locator('#computer-modal [data-close="computer-modal"]').first());
  await activate(page.getByRole('button', { name: /EXPLORE THE HOUSE/ }));
  await activate(page.locator('#home-room-nav').getByRole('button', { name: /bedroom/i }));
  await activate(page.locator('#home-room-hotspots').getByRole('button', { name: /your phone/i }));
  await activate(page.locator('#home-hotspot-actions').getByRole('button', { name: 'PICK UP YOUR PHONE' }));
  await expect(page.locator('#phone-modal')).toBeVisible();
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'NEIGHBOURHOOD' }));

  const phonePost = page.locator('[data-phone-target="ananya-room-principle-01"]');
  await expect(phonePost).toContainText('A small change can make a room feel different.');
  await expect(phonePost.locator('[data-social-post-like="ananya-room-principle-01"]')).toHaveAttribute('aria-pressed', 'true');
  await activate(page.locator('#phone-feed-posts').getByRole('button', { name: 'YOUR PROFILE' }));
  await expect(page.locator('#phone-feed-posts .phone-feed-profile-post').filter({ hasText: 'I noticed the rain settling along the lane today.' })).toBeVisible();
});
