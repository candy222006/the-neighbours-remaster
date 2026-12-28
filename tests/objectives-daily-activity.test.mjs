import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

async function loadModule(path, importOverrides = {}) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  let javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  for (const [specifier, replacement] of Object.entries(importOverrides)) {
    javascript = javascript.replaceAll(`'${specifier}'`, JSON.stringify(replacement));
    javascript = javascript.replaceAll(`"${specifier}"`, JSON.stringify(replacement));
  }
  const url = 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
  return { module: await import(url), url };
}

const { module: places, url: placesUrl } = await loadModule('../src/world/places.ts');
const { module: daily } = await loadModule('../src/world/daily-loop.ts', { './places': placesUrl });
const { module: personal } = await loadModule('../src/world/personal-activities.ts');

test('world-state normalization accepts every canonical town location', () => {
  for (const location of places.townLocations) {
    const normalized = daily.normalizeWorldState({ ...daily.DEFAULT_WORLD_STATE, locationId: location.id });
    assert.equal(normalized.locationId, location.id, `Expected ${location.id} to remain a valid location`);
  }
});

test('daily activities and resident schedules use only canonical town locations', () => {
  for (const activity of daily.WORLD_ACTIVITIES) {
    assert.equal(places.isKnownTownLocation(activity.locationId), true, `Unknown activity location: ${activity.locationId}`);
  }
  for (const person of daily.WEEKLY_SCHEDULE) {
    assert.equal(places.isKnownTownLocation(person.locationId), true, `Unknown schedule location: ${person.locationId}`);
  }
});

test('world-state normalization safely falls back for unknown location IDs', () => {
  const normalized = daily.normalizeWorldState({ ...daily.DEFAULT_WORLD_STATE, locationId: 'not-a-town-location' });
  assert.equal(normalized.locationId, 'home');
});

test('Ananya’s accepted Saturday invitation unlocks only the Saturday morning lane activity', () => {
  const accepted = ['met-ananya', 'objective:ananya-lane-cleanup:accepted'];
  assert.equal(daily.activitiesAt('lane', 'MORNING', accepted, 'SATURDAY', 12).some(item => item.id === 'ananya-lane-cleanup'), true);
  assert.equal(daily.activitiesAt('lane', 'MORNING', accepted, 'SATURDAY', 19).some(item => item.id === 'ananya-lane-cleanup'), false);
  assert.equal(daily.activitiesAt('lane', 'MORNING', accepted, 'MONDAY', 12).some(item => item.id === 'ananya-lane-cleanup'), false);
  assert.equal(daily.activitiesAt('lane', 'AFTERNOON', accepted, 'SATURDAY', 12).some(item => item.id === 'ananya-lane-cleanup'), false);
  assert.equal(daily.activitiesAt('lane', 'MORNING', ['met-ananya'], 'SATURDAY', 12).some(item => item.id === 'ananya-lane-cleanup'), false);
  assert.equal(daily.activitiesAt('lane', 'MORNING', [...accepted, 'ananya-lane-cleanup-complete'], 'SATURDAY', 12).some(item => item.id === 'ananya-lane-cleanup'), false);
});

test('Ananya’s accepted one-off schedule moves her to the lane only on the invitation date', () => {
  const accepted = ['met-ananya', 'objective:ananya-lane-cleanup:accepted'];
  const lane = daily.peopleAt('SATURDAY', 'MORNING', 'lane', accepted, 12);
  assert.equal(lane.some(person => person.id === 'ananya'), true);
  const square = daily.peopleAt('SATURDAY', 'MORNING', 'square', accepted, 12);
  assert.equal(square.some(person => person.id === 'ananya'), false);

  const otherSaturday = daily.peopleAt('SATURDAY', 'MORNING', 'square', accepted, 19);
  assert.equal(otherSaturday.some(person => person.id === 'ananya'), true);
  const afterTheEvent = daily.peopleAt('SATURDAY', 'AFTERNOON', 'square', accepted, 12);
  assert.equal(afterTheEvent.some(person => person.id === 'ananya'), true);
  const completed = daily.peopleAt('SATURDAY', 'MORNING', 'lane', [...accepted, 'ananya-lane-cleanup-complete'], 12);
  assert.equal(completed.some(person => person.id === 'ananya'), false);
  const declined = daily.peopleAt('SATURDAY', 'MORNING', 'square', ['met-ananya', 'objective:ananya-lane-cleanup:declined'], 12);
  assert.equal(declined.some(person => person.id === 'ananya'), true);
});

test('the lane clean-up activity has two meaningful approaches and a shared completion flag', () => {
  const event = personal.getPersonalActivityEvent('ananya-lane-cleanup');
  assert.ok(event);
  assert.equal(event.completeFlag, 'ananya-lane-cleanup-complete');
  assert.equal(event.category, 'activity');
  assert.equal(event.choices.length, 2);
  assert.notEqual(event.choices[0].flag, event.choices[1].flag);
});


test('world-state normalization keeps the displayed week consistent with the monotonic day index', () => {
  for (const [dayIndex, expectedWeek] of [[0, 1], [6, 1], [7, 2], [13, 2], [14, 3], [20, 3]]) {
    const normalized = daily.normalizeWorldState({
      ...daily.DEFAULT_WORLD_STATE,
      dayIndex,
      week: 99
    });
    assert.equal(normalized.dayIndex, dayIndex);
    assert.equal(normalized.week, expectedWeek, 'day index ' + dayIndex + ' must resolve to week ' + expectedWeek);
  }

  const invalidDay = daily.normalizeWorldState({ ...daily.DEFAULT_WORLD_STATE, dayIndex: -1, week: 8 });
  assert.equal(invalidDay.dayIndex, 0);
  assert.equal(invalidDay.week, 1);
});

test('unavailable daily activities do not advance or mutate the world clock', () => {
  const original = { ...daily.DEFAULT_WORLD_STATE, started: true };
  const rejected = daily.performDailyActivity(original, 'gaming-time', []);
  assert.equal(rejected, null);
  assert.deepEqual(original, { ...daily.DEFAULT_WORLD_STATE, started: true });

  const accepted = daily.performDailyActivity(original, 'veranda-morning', []);
  assert.ok(accepted);
  assert.equal(accepted.state.periodIndex, 1);
  assert.equal(accepted.state.dayIndex, 0);
  assert.deepEqual(original, { ...daily.DEFAULT_WORLD_STATE, started: true });
});

test('advancing across Sunday night rolls the calendar week without mutating the prior state', () => {
  const sundayNight = { ...daily.DEFAULT_WORLD_STATE, dayIndex: 6, week: 1, periodIndex: 3 };
  const mondayMorning = daily.advanceWorldTime(sundayNight);
  assert.deepEqual(mondayMorning, { ...sundayNight, dayIndex: 7, week: 2, periodIndex: 0 });
  assert.deepEqual(sundayNight, { ...daily.DEFAULT_WORLD_STATE, dayIndex: 6, week: 1, periodIndex: 3 });
});
