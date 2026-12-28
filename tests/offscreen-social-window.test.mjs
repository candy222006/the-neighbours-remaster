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

  const advanceStart = main.indexOf('function advanceWorldTimeWithinNeighbourHomeVisit(): void');
  const advanceEnd = main.indexOf('\nfunction performNeighbourHomeAction', advanceStart);
  const advance = main.slice(advanceStart, advanceEnd);
  const clockAdvance = advance.indexOf('state.world = advanceWorldTime(state.world)');
  const visitSync = advance.indexOf('synchronizeNeighbourHomeVisitDay(activeNeighbourVisit, state.world.dayIndex)');
  const socialRecord = advance.indexOf('recordAmbientSocialMemoriesForCurrentWindow(false)');
  assert.ok(clockAdvance >= 0 && visitSync > clockAdvance && socialRecord > visitSync,
    'advance, active-visit synchronization and off-screen social recording must happen in that order');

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

