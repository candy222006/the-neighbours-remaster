import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('phone reminders and two-way computer handoffs survive save restoration', () => {
  const start = main.indexOf('function restoreSave(raw: string): boolean');
  const end = main.indexOf('\nfunction load()', start);
  const restore = main.slice(start, end);
  assert.ok(start >= 0 && end > start);
  assert.match(restore, /flag\.startsWith\('phone-reminder:v1:'\)/);
  assert.match(restore, /flag\.startsWith\('computer-device-handoffs:v1:'\)/);
  assert.match(restore, /flags: restoredFlagsWithOutdoorObservations/);
  assert.match(main, /addComputerHandoff\(state\.flags, 'to-phone'/);
  assert.match(main, /addComputerHandoff\(state\.flags, 'to-computer'/);
});

test('phone app content remains scrollable and game controls fit short landscape touch screens', () => {
  assert.match(css, /\.phone-app-content\{max-height:min\(58vh,560px\);overflow:auto/);
  assert.match(css, /@media \(hover: none\) and \(pointer: coarse\) and \(orientation: landscape\) \{[\s\S]*?\.last-stand-canvas \{ width: auto; height: min\(42vh, 230px\); max-width: 100%; \}/);
  assert.match(css, /@media \(hover: none\) and \(pointer: coarse\) \{[\s\S]*?\.tidebound-dpad \{ grid-template-columns: repeat\(3, 44px\); grid-template-rows: repeat\(2, 44px\); \}/);
});

test('phone game controls and scene presentation provide reduced-motion fallbacks', () => {
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)\{\.phone-game-card button\{transition:none\}\}/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)/);
});

test('phone calendar and reminders use the same in-game day and period as the world clock', () => {
  assert.match(main, /getDuePhoneReminders\(state\.flags, getObjectiveDayIndex\(\), currentPhoneReminderPeriod\(\)\)/);
  assert.match(main, /getScheduledObjectivesForDay\(OBJECTIVES, selectedDayIndex/);
  assert.match(main, /function currentPhoneReminderPeriod/);
});
