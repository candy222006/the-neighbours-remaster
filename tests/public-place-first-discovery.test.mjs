import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadDailyLoop() {
  const source = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
  const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
  const placesJavascript = ts.transpileModule(placesSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const placesUrl = 'data:text/javascript;base64,' + Buffer.from(placesJavascript).toString('base64');
  const linkedSource = source.replace("from './places'", "from '" + placesUrl + "'");
  const javascript = ts.transpileModule(linkedSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const discoveries = [
  { activity: 'visit-bakery', destination: 'bakery', flag: 'visited-bakery' },
  { activity: 'visit-pharmacy', destination: 'pharmacy', flag: 'visited-pharmacy' },
  { activity: 'visit-market', destination: 'market', flag: 'visited-market' },
  { activity: 'visit-cafe', destination: 'cafe', flag: 'visited-cafe' },
  { activity: 'visit-clothing-store', destination: 'clothing-store', flag: 'visited-clothing-store' }
];

test('all five public destinations can be discovered once from home and consume exactly one world period', async () => {
  const world = await loadDailyLoop();
  const initial = { dayIndex: 7, week: 2, periodIndex: 0, locationId: 'home', started: true };

  for (const item of discoveries) {
    const available = world.activitiesAt('home', 'MORNING', []);
    assert.ok(available.some(activity => activity.id === item.activity), item.activity + ' should be discoverable from home');
    const result = world.performDailyActivity(initial, item.activity, []);
    assert.ok(result, item.activity + ' should be performable');
    assert.equal(result.activity.locationId, 'home');
    assert.equal(result.state.periodIndex, 1);
    assert.equal(result.state.locationId, 'home', 'the UI routes into the destination after activity completion');
    assert.ok(!world.activitiesAt('home', 'AFTERNOON', [item.flag]).some(activity => activity.id === item.activity));
    assert.ok(!world.activitiesAt(item.destination, 'MORNING', []).some(activity => activity.id === item.activity));
    assert.equal(world.isPublicPlaceOpen(item.destination, 'MORNING'), true);
    assert.equal(world.isPublicPlaceOpen(item.destination, 'NIGHT'), false);
  }
});

test('each first-discovery action routes to its destination and opens the matching business panel', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  for (const item of discoveries) {
    assert.ok(main.includes("result.activity.id === '" + item.activity + "'"), item.activity + ' completion handler exists');
    assert.ok(main.includes("'" + item.activity + "': '" + item.destination + "'"), item.activity + ' has a destination mapping');
    assert.ok(main.includes("render" + ({
      bakery: 'Bakery',
      pharmacy: 'Pharmacy',
      market: 'Market',
      cafe: 'Cafe',
      'clothing-store': 'ClothingStore'
    })[item.destination] + "()"), item.destination + ' panel renderer exists');
  }
});

test('map re-entry respects opening hours for every public destination', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  for (const item of discoveries) {
    assert.ok(main.includes("isPublicPlaceOpen('" + item.destination + "', currentWorldPeriod(state.world))"), item.destination + ' must enforce its opening hours');
  }
});
