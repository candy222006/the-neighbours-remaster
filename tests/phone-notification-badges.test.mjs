import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');

test('Calendar and Alerts badges count active plans scheduled for today', () => {
  const start = main.indexOf('function getPhoneAppIndicatorCounts');
  const end = main.indexOf('\nfunction ', start + 10);
  const counts = main.slice(start, end);
  assert.match(counts, /const todayIndex = getObjectiveDayIndex\(\)/);
  assert.match(counts, /const dayContext = \{ flags: state\.flags, dayIndex: todayIndex \}/);
  assert.match(counts, /getScheduledObjectivesForDay\(OBJECTIVES, todayIndex, dayContext\)/);
  assert.match(counts, /getObjectiveStatus\(plan, dayContext\) === 'active'/);
  assert.match(counts, /calendar: reminders \+ plansToday/);
  assert.match(counts, /notifications: messages \+ privateThreads \+ familyCheckIns \+ authoredPrivateMessages \+ playerOriginatedPrivateMessages \+ posts \+ reminders \+ plansToday/);
});

test('Alerts list uses the same active scheduled-plan source of truth as its badge', () => {
  const start = main.indexOf('function renderPhoneNotifications');
  const end = main.indexOf('\nfunction ', start + 10);
  const notifications = main.slice(start, end);
  assert.match(notifications, /getScheduledObjectivesForDay\(OBJECTIVES, todayIndex, \{ flags: state\.flags, dayIndex: todayIndex \}\)/);
  assert.match(notifications, /getObjectiveStatus\(plan, \{ flags: state\.flags, dayIndex: todayIndex \}\) !== 'active'/);
  assert.match(notifications, /title: 'Plan today · ' \+ plan\.title/);
  assert.match(notifications, /targetId: 'objective:' \+ plan\.id/);
});
