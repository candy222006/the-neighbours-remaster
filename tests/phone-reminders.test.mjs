import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/world/phone-reminders.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const reminders = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('phone reminders persist in existing flags and round-trip in date order', () => {
  const original = ['story-flag'];
  const flags = reminders.createPhoneReminder(original, '  Call Amma  ', 4, 'EVENING');
  assert.ok(flags);
  const next = reminders.createPhoneReminder(flags, 'Buy milk', 2, 'ANYTIME');
  assert.ok(next);
  assert.deepEqual(reminders.getPhoneReminders(next).map(item => [item.title, item.dayIndex]), [
    ['Buy milk', 2],
    ['Call Amma', 4]
  ]);
  assert.deepEqual(original, ['story-flag']);
  const longTitle = reminders.createPhoneReminder([], 'A'.repeat(60), 6, 'ANYTIME');
  assert.ok(longTitle);
  assert.ok(longTitle[0].length <= 512, 'reminder flags must fit the dedicated save-normalization allowance');
});

test('phone reminders validate title, date, period and active reminder limit', () => {
  assert.equal(reminders.createPhoneReminder([], '   ', 1, 'ANYTIME'), null);
  assert.equal(reminders.createPhoneReminder([], 'Too early', -1, 'ANYTIME'), null);
  assert.equal(reminders.createPhoneReminder([], 'Bad period', 1, 'MIDNIGHT'), null);
  let flags = [];
  for (let index = 0; index < 20; index++) {
    flags = reminders.createPhoneReminder(flags, 'Reminder ' + index, index, 'ANYTIME');
    assert.ok(flags);
  }
  assert.equal(reminders.createPhoneReminder(flags, 'One too many', 21, 'ANYTIME'), null);
  let saved = [];
  for (let index = 0; index < 100; index++) {
    saved = reminders.createPhoneReminder(saved, 'Saved ' + index, index, 'ANYTIME');
    assert.ok(saved);
    const latest = reminders.getPhoneReminders(saved).at(-1);
    saved = reminders.setPhoneReminderCompleted(saved, latest.id, true);
  }
  assert.equal(reminders.createPhoneReminder(saved, 'Saved overflow', 101, 'ANYTIME'), null);
});

test('phone reminders can be edited, completed, reopened and deleted without disturbing other flags', () => {
  const first = reminders.createPhoneReminder(['unrelated'], 'Visit shop', 3, 'AFTERNOON');
  assert.ok(first);
  const id = reminders.getPhoneReminders(first)[0].id;
  const edited = reminders.updatePhoneReminder(first, id, { title: 'Visit bakery', dayIndex: 5, period: 'MORNING' });
  assert.ok(edited);
  assert.deepEqual(reminders.getPhoneReminders(edited)[0], {
    id, title: 'Visit bakery', dayIndex: 5, period: 'MORNING', completed: false
  });
  const completed = reminders.setPhoneReminderCompleted(edited, id, true);
  assert.equal(reminders.getPhoneReminders(completed)[0].completed, true);
  const reopened = reminders.setPhoneReminderCompleted(completed, id, false);
  assert.equal(reminders.getPhoneReminders(reopened)[0].completed, false);
  assert.deepEqual(reminders.deletePhoneReminder(reopened, id), ['unrelated']);
});

test('due reminders respect the in-game day and period and ignore completed entries', () => {
  let flags = reminders.createPhoneReminder([], 'Morning walk', 2, 'MORNING');
  assert.ok(flags);
  flags = reminders.createPhoneReminder(flags, 'Evening call', 2, 'EVENING');
  assert.ok(flags);
  flags = reminders.createPhoneReminder(flags, 'Anytime task', 2, 'ANYTIME');
  assert.ok(flags);
  flags = reminders.createPhoneReminder(flags, 'Tomorrow', 3, 'ANYTIME');
  assert.ok(flags);
  const [morning, , ,] = reminders.getPhoneReminders(flags);
  const completed = reminders.setPhoneReminderCompleted(flags, morning.id, true);
  assert.deepEqual(reminders.getDuePhoneReminders(completed, 2, 'MORNING').map(item => item.title), ['Anytime task']);
  assert.deepEqual(reminders.getDuePhoneReminders(flags, 2, 'EVENING').map(item => item.title), ['Morning walk', 'Evening call', 'Anytime task']);
  assert.deepEqual(reminders.getDuePhoneReminders(flags, 4, 'MORNING').map(item => item.title), ['Morning walk', 'Evening call', 'Anytime task', 'Tomorrow']);
});

test('calendar, notification centre and reminder controls are wired to persisted reminder actions', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  for (const name of ['getPhoneReminders', 'createPhoneReminder', 'updatePhoneReminder', 'setPhoneReminderCompleted', 'deletePhoneReminder', 'getDuePhoneReminders']) {
    assert.ok(main.includes(name), 'missing reminder integration: ' + name);
  }
  assert.match(main, /function renderPhoneCalendar[\s\S]*?renderPhoneReminderList/);
  assert.match(main, /function renderPhoneNotifications[\s\S]*?getDuePhoneReminders/);
  assert.match(main, /Reminder · /);
  assert.match(main, /function currentPhoneReminderPeriod[\s\S]*?story\[state\.beatId\]/, 'reminders must follow the active story period as well as free-roam time');
  assert.match(main, /getDuePhoneReminders\(state\.flags, getObjectiveDayIndex\(\), currentPhoneReminderPeriod\(\)\)/);
  assert.match(main, /const currentDayIndex = getObjectiveDayIndex\(\)/, 'the phone calendar must use the active in-game date');
  assert.match(main, /\(!existing && dayIndex < getObjectiveDayIndex\(\)\)/, 'editing an overdue reminder must preserve its original date');
  assert.ok(main.includes("flag.startsWith('home-keepsake:v1:') || flag.startsWith('phone-photo:') ? 2000"), 'photo and keepsake payloads retain their extended save limit');
  assert.match(main, /flag\.startsWith\('phone-reminder:v1:'\) \? 512/, 'reminder records keep their existing extended save limit');
  assert.match(main, /flag\.startsWith\('computer-notes:v1:'\) \|\| flag\.startsWith\('computer-files:v1:'\) \|\| flag\.startsWith\('computer-notebooks:v1:'\) \|\| flag\.startsWith\('computer-spreadsheets-state:'\) \|\| flag\.startsWith\('computer-email-state:'\) \|\| flag\.startsWith\('computer-device-handoffs:v1:'\) \? 50000/, 'personal writing, file and spreadsheet payloads are not truncated by the generic flag-length cap');
  assert.match(main, /flag\.startsWith\('computer-note:'\) \? 12000/, 'legacy notes survive long enough to migrate');
  assert.match(main, /computer-email-state:.*50000/, 'offline email state has a dedicated extended payload limit');
  assert.match(main, /flag\.startsWith\('harbour-days-state:'\) \? 12000/, 'Harbour Days state survives save restoration without truncation');
  assert.ok(main.includes("flag.startsWith('harbour-days-state:')"), 'Harbour Days state survives the general flag-count retention cap');
  assert.ok(main.includes("flag.startsWith('computer-workspace-pin:')"), 'workspace pins survive the general flag-count retention cap');
  assert.ok(main.includes("flag.startsWith('computer-notebooks:v1:')"), 'notebook payloads survive the general flag-count retention cap');
  assert.ok(main.includes("flag.startsWith('computer-spreadsheets-state:')"), 'spreadsheet payloads survive the general flag-count retention cap');
  const dailyStart = main.indexOf('function renderDailyLife(): void');
  const dailyEnd = main.indexOf('\nfunction ', dailyStart + 10);
  assert.match(main.slice(dailyStart, dailyEnd), /updatePhoneBadge\(\)/, 'due reminder badges refresh after world-time changes');
  assert.match(css, /phone-reminder-card/);
  assert.match(css, /phone-reminder-form/);
});

test('the phone calendar includes only scheduled objective commitments for the selected in-game day', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const start = main.indexOf('function renderPhoneCalendar(): void');
  const end = main.indexOf('\nfunction renderPhoneNotifications', start);
  const calendar = main.slice(start, end);
  assert.match(calendar, /getScheduledObjectivesForDay\(OBJECTIVES, selectedDayIndex, \{\s*flags: state\.flags,\s*dayIndex: currentDayIndex\s*\}\)/);
  assert.match(calendar, /plansSection\.className = 'phone-calendar-period phone-calendar-plans'/);
  assert.match(calendar, /entry\.dataset\.objectiveId = plan\.id/);
  assert.match(calendar, /entry\.dataset\.phoneTarget = 'objective:' \+ plan\.id/);
  const notificationsStart = main.indexOf('function renderPhoneNotifications(): void');
  const notificationsEnd = main.indexOf('function renderPhonePlans(): void', notificationsStart);
  const notifications = main.slice(notificationsStart, notificationsEnd);
  assert.match(notifications, /getScheduledObjectivesForDay\(OBJECTIVES, todayIndex/);
  assert.match(notifications, /title: 'Plan today · ' \+ plan\.title/);
  assert.match(notifications, /targetId: 'objective:' \+ plan\.id/);
  assert.match(calendar, /status\.textContent = getObjectiveStatus\(plan/);
  assert.match(calendar, /'COMPLETED'[\s\S]{0,100}'ACCEPTED PLAN'/);
  assert.match(calendar, /const selectedReminders = getPhoneReminders\(state\.flags\)\.filter\(reminder => reminder\.dayIndex === selectedDayIndex/);
  assert.match(calendar, /allScheduledPeople\(selectedPhoneCalendarDay as typeof WORLD_DAYS\[number\], period, state\.flags, selectedDayIndex\)/);
});
