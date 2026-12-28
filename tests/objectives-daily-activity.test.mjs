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
const { module: objectiveContent } = await loadModule('../src/world/objective-content.ts');
const { module: objectiveEngine } = await loadModule('../src/world/objectives.ts');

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


test('daily activity resolution returns one immutable time step and rejects unavailable actions', () => {
  const world = { ...daily.DEFAULT_WORLD_STATE, started: true };
  const before = { ...world };
  const available = daily.activitiesAt(
    world.locationId,
    daily.currentWorldPeriod(world),
    [],
    daily.currentWorldDay(world),
    world.dayIndex
  );
  assert.ok(available.length > 0, 'default home morning should offer at least one activity');
  const accepted = daily.performDailyActivity(world, available[0].id, []);
  assert.ok(accepted);
  assert.deepEqual(accepted.state, daily.advanceWorldTime(world),
    'a successful daily activity must advance exactly one period');
  assert.deepEqual(world, before, 'successful activity resolution must not mutate the prior world state');

  const rejected = daily.performDailyActivity(world, 'not-available-in-this-window', []);
  assert.equal(rejected, null);
  assert.deepEqual(world, before, 'a rejected activity must not advance or mutate the world clock');
});


test('world calendar reconciliation preserves the later saved week or day index without mutating input', () => {
  const olderDayWithLaterWeek = {
    ...daily.DEFAULT_WORLD_STATE,
    started: true,
    dayIndex: 3,
    week: 4
  };
  const reconciledWeek = daily.reconcileWorldCalendar(olderDayWithLaterWeek);
  assert.equal(reconciledWeek.dayIndex, 21);
  assert.equal(reconciledWeek.week, 4);
  assert.deepEqual(olderDayWithLaterWeek, {
    ...daily.DEFAULT_WORLD_STATE,
    started: true,
    dayIndex: 3,
    week: 4
  });

  const laterDayWithOlderWeek = {
    ...daily.DEFAULT_WORLD_STATE,
    started: true,
    dayIndex: 29,
    week: 2
  };
  const reconciledDay = daily.reconcileWorldCalendar(laterDayWithOlderWeek);
  assert.equal(reconciledDay.dayIndex, 29);
  assert.equal(reconciledDay.week, 5);

  const unstarted = { ...olderDayWithLaterWeek, started: false };
  assert.deepEqual(daily.reconcileWorldCalendar(unstarted), unstarted);
});


test('daily activity and resident-schedule availability flags survive the general save cap', () => {
  const flags = [
    ...Array.from({ length: 500 }, (_, index) => 'older:' + index),
    'visited-bakery',
    'met-ananya'
  ];
  const retained = daily.retainDailyActivityFlags(flags, flags.slice(0, 500));
  assert.ok(retained.includes('visited-bakery'));
  assert.ok(retained.includes('met-ananya'));
});

test('personal activity choice and completion outcomes survive the general save cap', () => {
  const event = personal.getPersonalActivityEvent('ananya-lane-cleanup');
  assert.ok(event?.completeFlag);
  const flags = [
    ...Array.from({ length: 500 }, (_, index) => 'older:' + index),
    event.choices[0].flag,
    event.completeFlag
  ];
  const retained = personal.retainPersonalActivityFlags(flags, flags.slice(0, 500));
  assert.ok(retained.includes(event.choices[0].flag));
  assert.ok(retained.includes(event.completeFlag));
});


test('time advancement crosses a day and week boundary exactly once', () => {
  const finalWindow = {
    ...daily.DEFAULT_WORLD_STATE,
    started: true,
    dayIndex: 6,
    week: 1,
    periodIndex: 3
  };
  const nextDay = daily.advanceWorldTime(finalWindow);
  assert.equal(nextDay.periodIndex, 0);
  assert.equal(nextDay.dayIndex, 7);
  assert.equal(nextDay.week, 2);
  assert.equal(finalWindow.periodIndex, 3);
  assert.equal(finalWindow.dayIndex, 6);
  assert.equal(finalWindow.week, 1);

  const withinDay = daily.advanceWorldTime({ ...finalWindow, periodIndex: 2 });
  assert.equal(withinDay.periodIndex, 3);
  assert.equal(withinDay.dayIndex, 6);
  assert.equal(withinDay.week, 1);
});

test('travel between canonical locations changes location without consuming time', () => {
  const world = {
    ...daily.DEFAULT_WORLD_STATE,
    started: true,
    locationId: 'lane',
    dayIndex: 13,
    week: 2,
    periodIndex: 2
  };
  const travelled = daily.travelToPlace(world, 'tea');
  assert.equal(travelled.locationId, 'tea');
  assert.equal(travelled.periodIndex, world.periodIndex);
  assert.equal(travelled.dayIndex, world.dayIndex);
  assert.equal(travelled.week, world.week);
  assert.deepEqual(world, {
    ...daily.DEFAULT_WORLD_STATE,
    started: true,
    locationId: 'lane',
    dayIndex: 13,
    week: 2,
    periodIndex: 2
  });
});


test('the plant-exchange invitation connects acceptance, Saturday square schedules, choices and completion', () => {
  const definition = objectiveContent.OBJECTIVES.find(item => item.id === 'weekend-plant-exchange');
  assert.ok(definition);
  const contextFlags = ['met-ananya', 'met-meera', 'met-devika'];
  assert.equal(objectiveEngine.getObjectiveStatus(definition, { flags: contextFlags, dayIndex: 19 }), 'available');
  assert.equal(daily.activitiesAt('square', 'AFTERNOON', contextFlags, 'SATURDAY', 19).some(item => item.id === definition.id), false);
  const accepted = objectiveEngine.transitionObjective(definition, { flags: contextFlags, dayIndex: 19 }, 'accept');
  assert.equal(accepted.status, 'active');
  assert.equal(daily.activitiesAt('square', 'AFTERNOON', accepted.flags, 'SATURDAY', 19).some(item => item.id === definition.id), true);
  const attendees = daily.peopleAt('SATURDAY', 'AFTERNOON', 'square', accepted.flags, 19).map(person => person.id);
  assert.ok(attendees.includes('ananya'));
  assert.ok(attendees.includes('meera'));
  assert.ok(attendees.includes('devika'));
  const event = personal.getPersonalActivityEvent(definition.id);
  assert.equal(event.choices.length, 2);
  const completedFlags = [...accepted.flags];
  personal.applyPersonalActivityCompletionFlags(completedFlags, event, event.choices[0]);
  assert.equal(objectiveEngine.getObjectiveStatus(definition, { flags: completedFlags, dayIndex: 19 }), 'completed');
  assert.equal(daily.activitiesAt('square', 'AFTERNOON', completedFlags, 'SATURDAY', 19).some(item => item.id === definition.id), false);
  assert.equal(objectiveEngine.getObjectiveStatus(definition, { flags: accepted.flags, dayIndex: 20 }), 'missed');
});

test('the photo-walk invitation meets Meera at her existing Monday morning green-path schedule', () => {
  const definition = objectiveContent.OBJECTIVES.find(item => item.id === 'meera-photo-walk');
  assert.ok(definition);
  const flags = ['met-meera'];
  assert.equal(objectiveEngine.getObjectiveStatus(definition, { flags, dayIndex: 21 }), 'available');
  const accepted = objectiveEngine.transitionObjective(definition, { flags, dayIndex: 21 }, 'accept');
  assert.equal(accepted.status, 'active');
  assert.equal(daily.activitiesAt('green-path', 'MORNING', accepted.flags, 'MONDAY', 21).some(item => item.id === definition.id), true);
  const attendees = daily.peopleAt('MONDAY', 'MORNING', 'green-path', accepted.flags, 21);
  assert.ok(attendees.some(person => person.id === 'meera'));
  const event = personal.getPersonalActivityEvent(definition.id);
  assert.equal(event.choices.length, 2);
  const completedFlags = [...accepted.flags];
  personal.applyPersonalActivityCompletionFlags(completedFlags, event, event.choices[1]);
  assert.equal(objectiveEngine.getObjectiveStatus(definition, { flags: completedFlags, dayIndex: 21 }), 'completed');
  const declined = objectiveEngine.transitionObjective(definition, { flags, dayIndex: 21 }, 'decline');
  assert.equal(declined.status, 'declined');
  assert.equal(daily.activitiesAt('green-path', 'MORNING', declined.flags, 'MONDAY', 21).some(item => item.id === definition.id), false);
});
