import { expect, test, type Locator, type Page } from '@playwright/test';

async function activate(locator: Locator): Promise<void> {
  if (test.info().project.name === 'chromium-realme-p4-pro-viewport') await locator.tap();
  else await locator.click();
}

async function openPhoneSandbox(
  page: Page,
  flags: string[],
  clock: { dayIndex: number; periodIndex: number }
): Promise<void> {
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
    await drawer.locator('#dev-flag').fill(flag);
    await activate(drawer.locator('#dev-add-flag'));
  }
  await drawer.locator('#dev-day').fill(String(clock.dayIndex));
  await drawer.locator('#dev-period').selectOption(String(clock.periodIndex));
  await activate(drawer.locator('#dev-set-clock'));
  await drawer.evaluate(element => { (element as HTMLElement).hidden = true; });
  await activate(page.locator('#phone-button'));
  await expect(page.locator('#phone-modal')).toBeVisible();
}

async function openPhoneTab(page: Page, label: string): Promise<void> {
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: label }));
}

test('Ananya invitation persists through My Plans, the phone calendar and its exact due alert', async ({ page }) => {
  await openPhoneSandbox(page, ['met-ananya'], { dayIndex: 12, periodIndex: 0 });

  await openPhoneTab(page, 'MY PLANS');
  const plan = page.locator('.phone-objective-card').filter({ hasText: 'Saturday lane clean-up' });
  await expect(plan).toBeVisible();
  await expect(plan).toContainText('INVITATION');
  await activate(plan.getByRole('button', { name: 'ACCEPT INVITATION' }));
  await expect(plan).toContainText('ACCEPTED');
  await expect(plan).toContainText('Go to the lane on Saturday morning');

  await openPhoneTab(page, 'CALENDAR');
  await activate(page.locator('#phone-calendar-content').getByRole('button', { name: 'SAT' }));
  const calendarPlan = page.locator('.phone-calendar-objective[data-phone-target="objective:ananya-lane-cleanup"]');
  await expect(calendarPlan).toBeVisible();
  await expect(calendarPlan).toContainText('SATURDAY, 20 JUNE · MORNING · THE NEIGHBOURHOOD LANE');
  await expect(calendarPlan.getByRole('button', { name: 'VIEW LOCATION ON MAP' })).toBeVisible();

  await openPhoneTab(page, 'ALERTS');
  const alert = page.locator('.phone-notification').filter({ hasText: 'Plan today · Saturday lane clean-up' });
  await expect(alert).toBeVisible();
  await activate(alert.getByRole('button', { name: 'OPEN' }));
  await expect(calendarPlan).toBeVisible();
  await expect(calendarPlan).toBeFocused();
});

test('Camera clearly explains that it saves an illustrated scene memory without device-camera access', async ({ page }) => {
  await openPhoneSandbox(page, [], { dayIndex: 2, periodIndex: 1 });
  await openPhoneTab(page, 'CAMERA');
  await expect(page.locator('#phone-camera-content')).toContainText('does not access your device camera');
  await expect(page.locator('#phone-camera-content').getByRole('button', { name: 'TAKE PHOTO' })).toBeVisible();
  await activate(page.locator('#phone-camera-content').getByRole('button', { name: 'TAKE PHOTO' }));
  await expect(page.locator('#phone-camera-content')).toContainText('PHOTO SAVED FOR THIS MOMENT');

  await openPhoneTab(page, 'GALLERY');
  await expect(page.locator('#phone-gallery-content')).toContainText('Saved moments');
  await expect(page.locator('#phone-gallery-content')).toContainText('SAVED MOMENT');
});
