import { expect, test, type Locator, type Page } from '@playwright/test';

async function activate(locator: Locator): Promise<void> {
  if (test.info().project.name === 'chromium-realme-p4-pro-viewport') await locator.tap();
  else await locator.click();
}

async function openPhoneSandbox(page: Page, flags: string[], clock?: { dayIndex: number; periodIndex: number }): Promise<void> {
  await page.goto('/');
  await activate(page.locator('#start-button'));
  await expect(page.locator('#save-slots-modal')).toBeVisible();
  await activate(page.locator('.save-slot-card').first().getByRole('button', { name: 'START NEW GAME HERE' }));
  await expect(page.locator('#dialogue-wrap')).toBeVisible();
  const skipCutscene = page.locator('#cutscene-skip');
  if (await skipCutscene.isVisible()) await activate(skipCutscene);

  // The developer sandbox deliberately refuses to start while dialogue is
  // still typing. Finish the opening narration without advancing its beat.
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
  if (clock) {
    await page.locator('#dev-day').fill(String(clock.dayIndex));
    await page.locator('#dev-period').selectOption(String(clock.periodIndex));
    await activate(page.locator('#dev-set-clock'));
  }

  // Keep the temporary sandbox state active while exposing the actual game UI.
  await drawer.evaluate(element => { (element as HTMLElement).hidden = true; });
  await activate(page.locator('#phone-button'));
  await expect(page.locator('#phone-modal')).toBeVisible();
}

test('Meera C2-47 follow-up delivers one contextual response in the visible thread', async ({ page }) => {
  await openPhoneSandbox(page, [
    'met-meera',
    'c2-47-complete',
    'c2-47-consent-respected',
    'c2-47-private-folder'
  ]);
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'PRIVATE' }));

  const conversation = page.locator('[data-phone-target="meera-c2-47"]');
  await expect(conversation).toBeVisible();
  await expect(conversation).toContainText('I thought about that folder again. The uncertain print is still out of the public selection.');
  const reply = page.locator('[data-phone-response="reassure"]');
  await expect(reply).toBeVisible();
  await activate(reply);

  await expect(conversation).toContainText('You didn\'t owe anyone an answer on the spot.');
  await expect(conversation).toContainText('I think I needed to hear someone say it plainly. The uncertain print can stay out of the public selection until I am sure.');
  await expect(conversation.locator('[data-phone-response]')).toHaveCount(0);
});

test('the support-time response produces its distinct authored acknowledgement', async ({ page }) => {
  await openPhoneSandbox(page, [
    'met-meera',
    'c2-47-complete',
    'c2-47-consent-respected',
    'c2-47-crop-review'
  ]);
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'PRIVATE' }));
  const conversation = page.locator('[data-phone-target="meera-c2-47"]');
  await expect(conversation).toBeVisible();
  await activate(page.locator('[data-phone-response="support-time"]'));
  await expect(conversation).toContainText('Thank you. I am glad I let the decision wait until it felt like mine. That is enough for today.');
  await expect(conversation.locator('[data-phone-response]')).toHaveCount(0);
});

test('a missed C2-47 scene does not produce Meera’s follow-up message', async ({ page }) => {
  await openPhoneSandbox(page, ['met-meera', 'c2-47-missed']);
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'PRIVATE' }));
  await expect(page.locator('[data-phone-target="meera-c2-47"]')).toHaveCount(0);
  await expect(page.getByText('I thought about that folder again.')).toHaveCount(0);
});

test('the exact unread message alert opens the Meera conversation on a narrow phone viewport', async ({ page }) => {
  await openPhoneSandbox(page, [
    'met-meera',
    'c2-47-complete',
    'c2-47-consent-respected',
    'c2-47-hold-unpublished'
  ]);
  await expect(page.locator('#phone-unread')).toBeVisible();
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'ALERTS' }));
  const alert = page.locator('.phone-notification').filter({ hasText: 'I thought about that folder again.' });
  await expect(alert).toBeVisible();
  await activate(alert.getByRole('button', { name: 'OPEN' }));

  const conversation = page.locator('[data-phone-target="meera-c2-47"]');
  await expect(conversation).toBeVisible();
  await expect(conversation).toBeFocused();
});


async function moveSandboxClockAndReopenPhone(page: Page, dayIndex: number, periodIndex: number): Promise<void> {
  await activate(page.locator('#phone-modal button[aria-label="Close phone"]'));
  const drawer = page.locator('#neighbours-dev-drawer');
  await drawer.evaluate(element => { (element as HTMLElement).hidden = false; });
  await page.locator('#dev-day').fill(String(dayIndex));
  await page.locator('#dev-period').selectOption(String(periodIndex));
  await activate(page.locator('#dev-set-clock'));
  await drawer.evaluate(element => { (element as HTMLElement).hidden = true; });
  await activate(page.locator('#phone-button'));
  await expect(page.locator('#phone-modal')).toBeVisible();
}

const meeraMessagingPrerequisites = [
  'met-meera',
  'c2-47-complete',
  'c2-47-consent-respected',
  'c2-47-private-folder',
  'phone-conversation:v1:meera-c2-47:reply:reassure'
];

test('Meera player-originated message waits for her next around window and completes a two-turn transcript', async ({ page }) => {
  await openPhoneSandbox(page, meeraMessagingPrerequisites, { dayIndex: 0, periodIndex: 0 });
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'PRIVATE' }));
  const conversation = page.locator('[data-phone-target="meera-c2-47-player-followup-01"]');
  await expect(conversation).toBeVisible();
  await activate(conversation.locator('[data-phone-player-choice="ask-selection"]'));
  await expect(conversation).toContainText('Did the rest of the selection feel easier after you stepped away from it?');
  await expect(conversation).toContainText('Meera will reply in her next available window. Expected: MONDAY · EVENING.');
  await expect(conversation).not.toContainText('A little. I stopped asking');

  // Tuesday afternoon is not Meera's authored around window; the reply stays pending.
  await moveSandboxClockAndReopenPhone(page, 0, 1);
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'PRIVATE' }));
  await expect(conversation).toContainText('Meera will reply in her next available window.');
  await expect(conversation).not.toContainText('A little. I stopped asking');

  // Her existing Monday-evening around window materialises the exact authored reply.
  await moveSandboxClockAndReopenPhone(page, 0, 2);
  await expect(page.locator('#phone-unread')).toBeVisible();
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'ALERTS' }));
  const firstAlert = page.locator('.phone-notification').filter({
    hasText: 'A little. I stopped asking which frame would make the strongest impression'
  });
  await expect(firstAlert).toBeVisible();
  await activate(firstAlert.getByRole('button', { name: 'OPEN' }));
  const firstReply = conversation.locator('[data-phone-target="meera-c2-47-player-followup-01:first-reply"]');
  await expect(firstReply).toBeFocused();
  await expect(firstReply).toContainText('DELIVERED');
  await activate(conversation.locator('[data-phone-player-choice="better-way"]'));
  await expect(conversation).toContainText('That sounds like a better way to look at it.');
  await expect(conversation).toContainText('Meera will reply in her next available window. Expected: TUESDAY · EVENING.');
  await expect(conversation).not.toContainText('It is, at least for now.');

  // Tuesday afternoon is still a busy window; the final acknowledgement remains pending.
  await moveSandboxClockAndReopenPhone(page, 1, 1);
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'PRIVATE' }));
  await expect(conversation).toContainText('Meera will reply in her next available window.');
  await expect(conversation).not.toContainText('It is, at least for now.');
  await moveSandboxClockAndReopenPhone(page, 1, 2);
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'ALERTS' }));
  const finalAlert = page.locator('.phone-notification').filter({
    hasText: 'It is, at least for now. I am leaving the print where it is'
  });
  await expect(finalAlert).toBeVisible();
  await activate(finalAlert.getByRole('button', { name: 'OPEN' }));
  const finalReply = conversation.locator('[data-phone-target="meera-c2-47-player-followup-01:final-reply"]');
  await expect(finalReply).toBeFocused();
  await expect(finalReply).toContainText('DELIVERED');
  await expect(conversation.locator('[data-phone-player-choice]')).toHaveCount(0);
});

test('Meera alternate opening and second response retain their authored branch-specific wording', async ({ page }) => {
  await openPhoneSandbox(page, meeraMessagingPrerequisites, { dayIndex: 0, periodIndex: 0 });
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'PRIVATE' }));
  const conversation = page.locator('[data-phone-target="meera-c2-47-player-followup-01"]');
  await activate(conversation.locator('[data-phone-player-choice="leave-print-open"]'));
  await expect(conversation).toContainText('Do you think you\'ll come back to that print later?');
  await expect(conversation).toContainText('Meera will reply in her next available window.');
  await moveSandboxClockAndReopenPhone(page, 0, 2);
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'PRIVATE' }));
  await expect(conversation).toContainText('Probably. Not because it has to be published.');
  await activate(conversation.locator('[data-phone-player-choice="question"]'));
  await expect(conversation).toContainText('Maybe it can stay a question for a while.');
  await moveSandboxClockAndReopenPhone(page, 1, 2);
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'PRIVATE' }));
  await expect(conversation).toContainText('I like that. It does not need an answer today.');
});

test('Ananya C2-46 stays unavailable when completion is missing', async ({ page }) => {
  await openPhoneSandbox(page, ['met-ananya']);
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'PRIVATE' }));
  await expect(page.locator('[data-phone-target="ananya-c2-46"]')).toHaveCount(0);
});

test('Ananya C2-46 stays unavailable when the introduction is missing', async ({ page }) => {
  await openPhoneSandbox(page, ['c2-46-complete']);
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'PRIVATE' }));
  await expect(page.locator('[data-phone-target="ananya-c2-46"]')).toHaveCount(0);
  await expect(page.locator('#phone-unread')).toBeHidden();
});

test('Ananya C2-46 message offers the two authored replies and the matching follow-up', async ({ page }) => {
  await openPhoneSandbox(page, ['met-ananya', 'c2-46-complete']);
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'PRIVATE' }));
  const conversation = page.locator('[data-phone-target="ananya-c2-46"]');
  await expect(conversation).toBeVisible();
  await expect(conversation).toContainText('The client sent a note after trying the chair arrangement.');
  await activate(conversation.locator('[data-phone-response="observe-the-room"]'));
  await expect(conversation).toContainText('That seems better than guessing from a photograph.');
  await expect(conversation).toContainText('Exactly. The picture showed me what changed, not how the room feels at that hour.');
  await expect(conversation.locator('[data-phone-response]')).toHaveCount(0);
});

test('Ananya C2-46 second authored reply renders its distinct follow-up', async ({ page }) => {
  await openPhoneSandbox(page, ['met-ananya', 'c2-46-complete']);
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'PRIVATE' }));
  const conversation = page.locator('[data-phone-target="ananya-c2-46"]');
  await expect(conversation).toBeVisible();
  await activate(conversation.locator('[data-phone-response="leave-the-decision"]'));
  await expect(conversation).toContainText('At least the chair wasn\'t the whole answer.');
  await expect(conversation).toContainText('No, but it was a useful start. I don\'t want to replace something just to make a drawing look finished. The room belongs to them; the next decision does too.');
  await expect(conversation.locator('[data-phone-response]')).toHaveCount(0);
});

test('the Ananya C2-46 unread alert opens the exact existing Private conversation', async ({ page }) => {
  await openPhoneSandbox(page, ['met-ananya', 'c2-46-complete']);
  await expect(page.locator('#phone-unread')).toBeVisible();
  await activate(page.locator('#phone-app-tabs').getByRole('button', { name: 'ALERTS' }));
  const alert = page.locator('.phone-notification').filter({ hasText: 'The client sent a note after trying the chair arrangement.' });
  await expect(alert).toBeVisible();
  await activate(alert.getByRole('button', { name: 'OPEN' }));
  const conversation = page.locator('[data-phone-target="ananya-c2-46"]');
  await expect(conversation).toBeVisible();
  await expect(conversation).toBeFocused();
});
