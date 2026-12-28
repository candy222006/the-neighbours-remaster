import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModuleGraph(path, cache = new Map()) {
  async function compile(moduleUrl) {
    if (cache.has(moduleUrl.href)) return cache.get(moduleUrl.href);
    const pending = (async () => {
      const source = await readFile(moduleUrl, 'utf8');
      let javascript = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
      }).outputText;
      const imports = [...javascript.matchAll(/from\s+(['"])(\.[^'"]+)\1/g)];
      for (const match of imports) {
        const childUrl = new URL(match[2].endsWith('.ts') ? match[2] : match[2] + '.ts', moduleUrl);
        const childDataUrl = await compile(childUrl);
        javascript = javascript.replace(match[0], 'from ' + JSON.stringify(childDataUrl));
      }
      return 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
    })();
    cache.set(moduleUrl.href, pending);
    return pending;
  }
  return import(await compile(new URL('../' + path, import.meta.url)));
}

test('off-screen resident co-presence is deterministic and contains only residents actually around', async () => {
  const autonomy = await loadModuleGraph('src/world/resident-autonomy.ts');
  const first = autonomy.resolveResidentCoPresence('MONDAY', 'MORNING', [], 0);
  const repeated = autonomy.resolveResidentCoPresence('MONDAY', 'MORNING', [], 0);
  assert.deepEqual(repeated, first);
  assert.deepEqual(first.ambiguousResidentIds, []);
  const home = first.groups.find(group => group.locationId === 'home');
  assert.ok(home);
  assert.deepEqual(home.residentIds, ['ajja', 'ajji']);
  assert.equal(home.residentNames.length, 2);
  assert.equal(first.groups.every(group => group.residentIds.length >= 2), true);
  assert.equal(first.groups.every(group => new Set(group.residentIds).size === group.residentIds.length), true);
});

test('co-presence respects discovery flags and excludes busy residents', async () => {
  const autonomy = await loadModuleGraph('src/world/resident-autonomy.ts');
  const undiscovered = autonomy.resolveResidentCoPresence('TUESDAY', 'MORNING', [], 1);
  assert.equal(undiscovered.groups.some(group => group.residentIds.includes('ananya')), false);
  const discovered = autonomy.resolveResidentCoPresence('TUESDAY', 'MORNING', ['met-ananya'], 1);
  assert.equal(discovered.groups.some(group => group.residentIds.includes('ananya')), false);
  assert.equal(discovered.groups.some(group => group.residentIds.includes('ajja') && group.residentIds.includes('ajji')), true);
  const marketAfternoon = autonomy.resolveResidentCoPresence('TUESDAY', 'AFTERNOON', [], 1);
  const marketGroup = marketAfternoon.groups.find(group => group.locationId === 'market');
  assert.ok(marketGroup);
  assert.ok(marketGroup.residentIds.includes('ramesh-market-vendor'));
  assert.ok(marketGroup.residentIds.includes('ajji'));
  assert.equal(marketGroup.residentIds.includes('leela-market-vendor'), false);
});

test('co-presence remains a schedule fact while story eligibility stays outside this resolver', async () => {
  const autonomy = await loadModuleGraph('src/world/resident-autonomy.ts');
  const flags = ['met-ananya', 'met-meera', 'met-devika', 'chapter-two-complete', 'c2-shared-space-2-complete'];
  const window = autonomy.resolveResidentCoPresence('SATURDAY', 'AFTERNOON', flags, 26);
  const square = window.groups.find(group => group.locationId === 'square');
  assert.ok(square);
  assert.deepEqual(square.residentIds, ['ananya', 'devika', 'meera']);
  const beforeStoryGate = autonomy.resolveResidentCoPresence('SATURDAY', 'AFTERNOON', flags.filter(flag => flag !== 'c2-shared-space-2-complete'), 26);
  assert.deepEqual(beforeStoryGate.groups.find(group => group.locationId === 'square')?.residentIds, ['ananya', 'devika', 'meera']);
});

test('a solo scheduled resident does not become a co-presence group member', async () => {
  const autonomy = await loadModuleGraph('src/world/resident-autonomy.ts');
  const daily = await loadModuleGraph('src/world/daily-loop.ts');
  const flags = ['met-ananya', 'objective:ananya-lane-cleanup:accepted'];
  const window = autonomy.resolveResidentCoPresence('SATURDAY', 'MORNING', flags, 12);
  assert.deepEqual(window.ambiguousResidentIds, []);
  const ananya = daily.allScheduledPeople('SATURDAY', 'MORNING', flags, 12).find(person => person.id === 'ananya');
  assert.equal(ananya?.locationId, 'lane');
  assert.equal(window.groups.some(group => group.residentIds.includes('ananya')), false);
});

test('every authored weekly window is deterministic and never places one resident in two co-presence groups', async () => {
  const autonomy = await loadModuleGraph('src/world/resident-autonomy.ts');
  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
  const periods = ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'];
  const flags = [
    'met-ananya', 'met-meera', 'met-devika', 'met-tara', 'met-isha', 'met-rohan',
    'chapter-two-complete', 'c2-shared-space-2-complete',
    'objective:ananya-lane-cleanup:accepted'
  ];

  for (let dayIndex = 0; dayIndex < days.length; dayIndex += 1) {
    for (const period of periods) {
      const first = autonomy.resolveResidentCoPresence(days[dayIndex], period, flags, dayIndex);
      const repeated = autonomy.resolveResidentCoPresence(days[dayIndex], period, flags, dayIndex);
      assert.deepEqual(repeated, first, days[dayIndex] + ' ' + period + ' must be deterministic');
      const groupedIds = first.groups.flatMap(group => group.residentIds);
      assert.equal(new Set(groupedIds).size, groupedIds.length, days[dayIndex] + ' ' + period + ' duplicates a resident across groups');
      assert.equal(first.groups.every(group => group.residentIds.length >= 2), true);
      assert.equal(first.groups.every(group => group.residentIds.every(id => typeof id === 'string' && id.length > 0)), true);
      assert.equal(first.ambiguousResidentIds.every(id => !groupedIds.includes(id)), true);
    }
  }
});


test('town map, town presence and daily schedule pass the current day index to schedule resolution', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const currentWindow = 'allScheduledPeople(currentWorldDay(state.world), currentWorldPeriod(state.world), state.flags, state.world.dayIndex)';
  assert.equal(main.split(currentWindow).length - 1, 2, 'town map and town-life presence must use the current world day index');
  assert.match(main, /const townPeople = allScheduledPeople\(day, period, state\.flags, state\.world\.dayIndex\)/, 'daily schedule must use the current world day index');
  assert.doesNotMatch(main, /allScheduledPeople\(currentWorldDay\(state\.world\), currentWorldPeriod\(state\.world\), state\.flags\)/, 'no current-window display may omit the day index');
  assert.doesNotMatch(main, /allScheduledPeople\(day, period, state\.flags\)/, 'daily schedule must not omit the day index');
});

test('resident schedules remain single-location across five weeks and all authored story gates', async () => {
  const autonomy = await loadModuleGraph('src/world/resident-autonomy.ts');
  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
  const periods = ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'];
  const gateSets = [
    [],
    ['met-ananya', 'met-meera', 'met-devika'],
    ['met-ananya', 'met-meera', 'met-devika', 'chapter-two-complete'],
    ['met-ananya', 'met-meera', 'met-devika', 'chapter-two-complete', 'c2-shared-space-2-complete'],
    ['met-ananya', 'met-meera', 'met-devika', 'chapter-two-complete', 'objective:ananya-lane-cleanup:accepted'],
    ['met-ananya', 'met-meera', 'met-devika', 'chapter-two-complete', 'objective:ananya-lane-cleanup:accepted', 'ananya-lane-cleanup-complete']
  ];

  for (let dayIndex = 0; dayIndex < 35; dayIndex += 1) {
    const day = days[dayIndex % days.length];
    for (const flags of gateSets) {
      for (const period of periods) {
        const window = autonomy.resolveResidentCoPresence(day, period, flags, dayIndex);
        assert.deepEqual(
          window.ambiguousResidentIds,
          [],
          day + ' day ' + dayIndex + ' ' + period + ' must not place an available resident in multiple locations'
        );
        const groupedIds = window.groups.flatMap(group => group.residentIds);
        assert.equal(
          new Set(groupedIds).size,
          groupedIds.length,
          day + ' day ' + dayIndex + ' ' + period + ' must not duplicate a resident across groups'
        );
      }
    }
  }
});

test('business staff availability follows their current scheduled location and activity', async () => {
  const autonomy = await loadModuleGraph('src/world/resident-autonomy.ts');
  const available = autonomy.getScheduledResidentAvailability('MONDAY', 'MORNING', [], 0, 'sahana-pharmacist', 'pharmacy');
  assert.equal(available.status, 'available');
  assert.match(available.activity, /Arranging everyday essentials/);

  const busy = autonomy.getScheduledResidentAvailability('MONDAY', 'EVENING', [], 0, 'sahana-pharmacist', 'pharmacy');
  assert.equal(busy.status, 'busy');
  assert.match(busy.activity, /preparing to close/);

  const away = autonomy.getScheduledResidentAvailability('TUESDAY', 'AFTERNOON', [], 1, 'ajji', 'pharmacy');
  assert.equal(away.status, 'away');
  assert.match(away.activity, /groceries/);

  const unscheduled = autonomy.getScheduledResidentAvailability('MONDAY', 'NIGHT', [], 0, 'kavya-baker', 'bakery');
  assert.equal(unscheduled.status, 'not-scheduled');

  const ramesh = autonomy.getScheduledResidentAvailability('TUESDAY', 'AFTERNOON', [], 1, 'ramesh-market-vendor', 'market');
  assert.equal(ramesh.status, 'available');
  const leela = autonomy.getScheduledResidentAvailability('TUESDAY', 'AFTERNOON', [], 1, 'leela-market-vendor', 'market');
  assert.equal(leela.status, 'busy');
});

test('pharmacy, bakery and cafe staff-facing actions are guarded by scheduled availability', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /ask\.disabled = staff\.status !== 'available'/);
  assert.match(main, /question\.disabled = staff\.status !== 'available'/);
  assert.match(main, /function askSahanaAboutProduct\(productId: string\): void \{\s*const staff = getScheduledResidentAvailability/);
  assert.match(main, /function answerPharmacyQuestion\(question: string\): void \{\s*const staff = getScheduledResidentAvailability/);
  assert.match(main, /talk\.disabled = staff\.status !== 'available'/);
  assert.match(main, /function talkToKavya\(\): void \{\s*const staff = getScheduledResidentAvailability/);
  assert.match(main, /talk\.disabled = !presence\.open \|\| staff\.status !== 'available'/);
  assert.match(main, /function talkToNikhil\(\): void \{\s*const staff = getScheduledResidentAvailability/);
  assert.match(main, /askVendor\.disabled = vendorAvailability\.status !== 'available'/);
  assert.match(main, /function askMarketVendor\(\): void \{\s*const stall = getMarketStall\(activeMarketStall\);\s*if \(!stall\) return;\s*const availability = getScheduledResidentAvailability/);
});
