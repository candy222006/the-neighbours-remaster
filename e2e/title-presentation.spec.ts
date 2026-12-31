import { expect, test } from '@playwright/test';

test('loading and title artwork resolve in the landscape game layout', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#boot-screen')).toHaveClass(/is-ready/, { timeout: 15_000 });

  const bootArt = page.locator('.boot-coastal-art');
  const bootLogo = page.locator('.boot-game-logo');
  const bootPortraits = page.locator('.boot-character-stage img');
  for (const image of [bootArt, bootLogo, ...await bootPortraits.all()]) {
    await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);
  }

  const title = page.locator('#title-screen');
  await expect(title).toBeVisible();
  const titleArt = page.locator('.title-world-art');
  const titlePortrait = page.locator('.title-character-stage img');
  await expect.poll(() => titleArt.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);
  await expect.poll(() => titlePortrait.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);

  await expect(page.locator('#start-button')).toBeVisible();
  await expect(page.locator('#title-settings-button')).toBeVisible();

  const panel = await page.locator('.title-menu-panel').boundingBox();
  const viewport = page.viewportSize();
  expect(panel).not.toBeNull();
  expect(viewport).not.toBeNull();
  expect(panel!.x).toBeGreaterThanOrEqual(0);
  expect(panel!.y).toBeGreaterThanOrEqual(0);
  expect(panel!.x + panel!.width).toBeLessThanOrEqual(viewport!.width + 1);
  expect(panel!.y + panel!.height).toBeLessThanOrEqual(viewport!.height + 1);
});
