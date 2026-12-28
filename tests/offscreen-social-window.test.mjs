import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('every shared time advance records off-screen social activity in the new world window', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const recorderStart = main.indexOf('function recordAmbientSocialMemoriesForCurrentWindow(persist = true): void');
  const recorderEnd = main.indexOf('\nfunction renderDailyLife()', recorderStart);
  const recorder = main.slice(recorderStart, recorderEnd);
  assert.ok(recorderStart >= 0 && recorderEnd > recorderStart);
  assert.match(recorder, /if \(changed && persist\) save\(true\)/);

  const finalizerStart = main.indexOf('function finalizeWorldTimeAdvance(): void');
  const finalizerEnd = main.indexOf('\nfunction advanceWorldTimeWithinNeighbourHomeVisit()', finalizerStart);
  const finalizer = main.slice(finalizerStart, finalizerEnd);
  assert.ok(finalizerStart >= 0 && finalizerEnd > finalizerStart);
  const visitSync = finalizer.indexOf('synchronizeNeighbourHomeVisitDay(activeNeighbourVisit, state.world.dayIndex)');
  const socialRecord = finalizer.indexOf('recordAmbientSocialMemoriesForCurrentWindow(false)');
  assert.ok(visitSync >= 0 && socialRecord > visitSync,
    'active-visit synchronization must precede off-screen social recording');

  const advanceStart = main.indexOf('function advanceWorldTimeWithinNeighbourHomeVisit(): void');
  const advanceEnd = main.indexOf('\nfunction performNeighbourHomeAction', advanceStart);
  const advance = main.slice(advanceStart, advanceEnd);
  assert.match(advance, /state\.world = advanceWorldTime\(state\.world\)/);
  assert.match(advance, /finalizeWorldTimeAdvance\(\)/);

  for (const functionName of ['renderComputerProjects', 'renderFreelanceWork', 'renderComputerArticle']) {
    const start = main.indexOf('function ' + functionName + '(');
    const end = main.indexOf('\nfunction ', start + 1);
    const body = main.slice(start, end < 0 ? main.length : end);
    assert.ok(start >= 0, 'missing time-costed computer action: ' + functionName);
    assert.match(body, /advanceWorldTimeWithinNeighbourHomeVisit\(\)/,
      functionName + ' must use the shared time-advance path');
    assert.match(body, /advanceWorldTimeWithinNeighbourHomeVisit\(\)[\s\S]{0,180}save\(true\)/,
      functionName + ' must persist the newly materialized world window');
  }
});



test('daily activities finalize their already-advanced world state exactly once before saving', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const helperStart = main.indexOf('function finalizeWorldTimeAdvance(): void');
  const helperEnd = main.indexOf('\nfunction advanceWorldTimeWithinNeighbourHomeVisit()', helperStart);
  const helper = main.slice(helperStart, helperEnd);
  assert.ok(helperStart >= 0 && helperEnd > helperStart);
  assert.match(helper, /synchronizeNeighbourHomeVisitDay\(activeNeighbourVisit, state\.world\.dayIndex\)/);
  assert.match(helper, /recordAmbientSocialMemoriesForCurrentWindow\(false\)/);

  const activityStart = main.indexOf("const result = performDailyActivity(state.world, activity.id, state.flags)");
  const activityEnd = main.indexOf("\n      if (result.activity.id === 'visit-store')", activityStart);
  const activity = main.slice(activityStart, activityEnd);
  assert.ok(activityStart >= 0 && activityEnd > activityStart);
  assert.equal((activity.match(/finalizeWorldTimeAdvance\(\)/g) ?? []).length, 3,
    'paid boat trips, paid mall experiences and ordinary daily activities must each finalize their single returned time advance');
  const boatStart = activity.indexOf('if (boatTrip) {');
  const failedPurchase = activity.indexOf('if (!purchase.ok)', boatStart);
  const boatWorldAssignment = activity.indexOf('state.world = result.state', boatStart);
  assert.ok(boatStart >= 0 && failedPurchase > boatStart && boatWorldAssignment > failedPurchase);
  assert.match(activity.slice(failedPurchase, boatWorldAssignment), /return;/,
    'an unaffordable boat trip must return before assigning the advanced world state');
  const mallStart = activity.indexOf('if (mallExperience) {');
  const mallFailure = activity.indexOf('if (!purchase.ok)', mallStart);
  const mallWorldAssignment = activity.indexOf('state.world = result.state', mallStart);
  assert.ok(mallStart >= 0 && mallFailure > mallStart && mallWorldAssignment > mallFailure);
  assert.match(activity.slice(mallFailure, mallWorldAssignment), /return;/,
    'an unaffordable mall experience must return before assigning the advanced world state');
  assert.match(activity, /state\.world = result\.state[\s\S]*?finalizeWorldTimeAdvance\(\)[\s\S]*?save\(true\)/);
  assert.match(activity, /travelToPlace\(state\.world, firstVisitDestination\)[\s\S]*?finalizeWorldTimeAdvance\(\)[\s\S]*?save\(true\)/);
  assert.doesNotMatch(activity, /advanceWorldTime\(state\.world\)/,
    'daily activities must not apply a second clock advance after performDailyActivity');
});
