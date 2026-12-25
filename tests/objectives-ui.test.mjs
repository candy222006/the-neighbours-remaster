import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const daily = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');

test('the phone exposes a My Plans view backed by the shared objective engine', () => {
  assert.match(main, /id: 'plans', label: 'MY PLANS'/);
  assert.match(main, /id="phone-plans-view"/);
  assert.match(main, /function renderPhonePlans\(/);
  assert.match(main, /getObjectiveStatus\(definition/);
  assert.match(main, /transitionObjective\(item\.definition/);
  assert.match(main, /getObjectiveDayIndex\(\)/);
});

test('Ananya’s invitation reply controls its commitment state and the activity is day-gated', () => {
  assert.match(main, /objectiveAction: 'accept'/);
  assert.match(main, /objectiveAction: 'decline'/);
  assert.match(main, /linkedStatus === 'active'/);
  assert.match(daily, /days\?: WorldDay\[\]/);
  assert.match(daily, /days: \['SATURDAY'\]/);
  assert.match(daily, /objective:ananya-lane-cleanup:accepted/);
});
