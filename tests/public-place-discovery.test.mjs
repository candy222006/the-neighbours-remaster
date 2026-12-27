import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function transpile(source) {
  return ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
}
const toUrl = source => 'data:text/javascript;base64,' + Buffer.from(source).toString('base64');
const dailySource = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
const daily = await import(toUrl(await transpile(dailySource)));

const discoveries = [
  { activity: 'visit-bakery', place: 'bakery', flag: 'visited-bakery' },
  { activity: 'visit-pharmacy', place: 'pharmacy', flag: 'visited-pharmacy' },
  { activity: 'visit-market', place: 'market', flag: 'visited-market' },
  { activity: 'visit-cafe', place: 'cafe', flag: 'visited-cafe' },
  { activity: 'visit-clothing-store', place: 'clothing-store', flag: 'visited-clothing-store' },
  { activity: 'visit-barber-shop', place: 'barber-shop', flag: 'visited-barber-shop' },
  { activity: 'visit-barber-shop', place: 'barber-shop', flag: 'visited-barber-shop' }
];

test('every newly added public shop/market can be discovered from home exactly once for one period', () => {
  const morningAtHome = { dayIndex: 7, week: 2, periodIndex: 0, locationId: 'home', started: true };
  for (const item of discoveries) {
    const available = daily.activitiesAt('home', 'MORNING', []);
    assert.ok(available.some(activity => activity.id === item.activity), item.activity + ' should be available from home');
    const result = daily.performDailyActivity(morningAtHome, item.activity, []);
    assert.ok(result, item.activity + ' should be performable from home');
    assert.equal(result.activity.locationId, 'home');
    assert.equal(result.state.periodIndex, 1, item.activity + ' should consume one period');
    assert.equal(result.state.locationId, 'home', 'UI travel is handled after the activity completes');
    assert.ok(!daily.activitiesAt('home', 'AFTERNOON', [item.flag]).some(activity => activity.id === item.activity), item.activity + ' should be hidden after discovery');
    assert.ok(!daily.activitiesAt(item.place, 'MORNING', []).some(activity => activity.id === item.activity), item.activity + ' must not require already being inside its destination');
    assert.equal(daily.isPublicPlaceOpen(item.place, 'MORNING'), true);
    assert.equal(daily.isPublicPlaceOpen(item.place, 'NIGHT'), false);
  }
});

test('first-discovery completion routes into each destination and keeps map return tracking', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  for (const item of discoveries) {
    assert.ok(main.includes(`result.activity.id === '${item.activity}' && !state.flags.includes('${item.flag}')`), item.activity + ' should set its existing discovery flag');
    assert.ok(main.includes(`result.activity.id === '${item.activity}') state.world = travelToPlace(state.world, '${item.place}')`), item.activity + ' should route into its destination');
    assert.ok(main.includes(`recordPublicPlaceMapEntry('${item.place}')`), item.place + ' should retain map re-entry visit tracking');
    assert.ok(main.includes(`isPublicPlaceOpen('${item.place}', currentWorldPeriod(state.world))`), item.place + ' should retain its opening-hours check');
  }
});
