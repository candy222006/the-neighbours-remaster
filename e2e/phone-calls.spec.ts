import { expect, test, type Locator, type Page } from '@playwright/test';

async function activate(locator: Locator): Promise<void> {
  if (test.info().project.name === 'chromium-realme-p4-pro-viewport') await locator.tap();
  else await locator.click();
}

async function openPhoneSandbox(page: Page): Promise<void> {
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
  await drawer.evaluate(element => { (element as HTMLElement).hidden = true; });
  await activate(page.locator('#phone-button'));
  await expect(page.locator('#phone-modal')).toBeVisible();
}

async function openCalls(page: Page): Promise<void> {
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'CALLS' }));
}

test('an interrupted family call resumes the exact selected response and completes one history record', async ({ page }) => {
  await openPhoneSandbox(page);
  await openCalls(page);
  const arjun = page.locator('.phone-call-contact').filter({ hasText: 'Arjun Rao' });
  await activate(arjun.getByRole('button', { name: 'VOICE CALL' }));
  const callModal = page.locator('#personal-activity-modal');
  await expect(callModal).toBeVisible();
  await expect(page.locator('#family-call-status')).toContainText('CONNECTED');
  await expect(page.locator('#family-call-hangup')).toBeVisible();
  await expect(page.locator('#personal-activity-text')).toContainText('It has been a little while since you spoke properly.');

  // Closing the presentation is an interruption, not a completed call.
  await activate(callModal.locator('[data-close="personal-activity-modal"]'));
  await expect(callModal).toBeHidden();
  await expect(arjun.getByRole('button', { name: 'RESUME CALL' })).toBeVisible();
  await activate(arjun.getByRole('button', { name: 'RESUME CALL' }));

  await activate(page.locator('#personal-activity-choices').getByRole('button', { name: 'Call Arjun.' }));
  await expect(page.locator('#personal-activity-text')).toContainText('You tell him you\'re getting used to the familiar bits');
  await expect(page.locator('#personal-activity-choices').getByRole('button', { name: 'END CALL' })).toBeVisible();

  // The selected response is also resumable; it must not return to the choice list.
  await activate(callModal.locator('[data-close="personal-activity-modal"]'));
  await activate(arjun.getByRole('button', { name: 'RESUME CALL' }));
  await expect(page.locator('#personal-activity-text')).toContainText('You tell him you\'re getting used to the familiar bits');
  await expect(page.locator('#personal-activity-choices').getByRole('button', { name: 'END CALL' })).toBeVisible();
  await activate(page.locator('#personal-activity-choices').getByRole('button', { name: 'END CALL' }));

  await expect(callModal).toBeHidden();
  const completed = page.locator('.phone-call-record').filter({ hasText: 'A call with Arjun' });
  await expect(completed).toBeVisible();
  await expect(completed).toHaveCount(1);
  await expect(arjun.getByRole('button', { name: 'VOICE CALL' })).toBeVisible();
});

test('hanging up before a response creates no completed call history and consumes no call outcome', async ({ page }) => {
  await openPhoneSandbox(page);
  await openCalls(page);
  const amma = page.locator('.phone-call-contact').filter({ hasText: 'Amma · Lakshmi' });
  await activate(amma.getByRole('button', { name: 'VOICE CALL' }));
  await expect(page.locator('#family-call-hangup')).toBeVisible();
  await activate(page.locator('#family-call-hangup'));
  await expect(page.locator('#personal-activity-modal')).toBeHidden();
  await expect(page.locator('.phone-call-record')).toHaveCount(0);
  await expect(amma.getByRole('button', { name: 'VOICE CALL' })).toBeVisible();
});
