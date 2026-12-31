import { expect, test } from '@playwright/test';

test('loading presentation has a deliberate minimum duration and title menu fits landscape', async ({ page }) => {
  const navigationStartedAt = Date.now();
  await page.goto('/');
  await expect(page.locator('#boot-screen')).toHaveClass(/is-ready/, { timeout: 12_000 });
  expect(Date.now() - navigationStartedAt).toBeGreaterThanOrEqual(5800);

  const boot = page.locator('#boot-screen');
  await expect(boot.locator('.boot-game-logo')).toBeVisible();
  await expect(boot.locator('[data-menu-character-stage]')).toHaveCount(0);
  await expect(boot.locator('.boot-coastal-art')).toHaveCount(0);

  const title = page.locator('#title-screen');
  await expect(title).toBeVisible();
  await expect(title.locator('[data-menu-character-stage]')).toHaveCount(0);
  await expect(title.locator('.title-world-art')).toHaveCount(0);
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
