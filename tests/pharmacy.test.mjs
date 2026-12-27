import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

async function loadTypeScript(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  let javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  if (path.endsWith('daily-loop.ts')) {
    const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
    const placesJavascript = ts.transpileModule(placesSource, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
    }).outputText;
    const placesUrl = 'data:text/javascript;base64,' + Buffer.from(placesJavascript).toString('base64');
    javascript = javascript.replaceAll("'./places'", JSON.stringify(placesUrl));
    javascript = javascript.replaceAll('"./places"', JSON.stringify(placesUrl));
  }
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const pharmacy = await loadTypeScript('../src/world/pharmacy.ts');
const places = await loadTypeScript('../src/world/places.ts');
const world = await loadTypeScript('../src/world/daily-loop.ts');

test('pharmacy catalogue contains everyday essentials with valid prices and descriptions', () => {
  const ids = pharmacy.PHARMACY_PRODUCTS.map(product => product.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(pharmacy.PHARMACY_PRODUCTS.length >= 5);
  assert.ok(pharmacy.PHARMACY_PRODUCTS.every(product => Number.isSafeInteger(product.price) && product.price > 0));
  assert.ok(pharmacy.PHARMACY_PRODUCTS.every(product => product.description.length > 40));
  assert.equal(pharmacy.getPharmacyProduct('bandage-strips').price, 35);
});

test('pharmacy is a registered enterable destination with daily access and a scheduled pharmacist', () => {
  assert.equal(places.getTownLocation('pharmacy').access, 'enterable');
  assert.ok(places.getEnterableTownLocations().some(place => place.id === 'pharmacy'));
  const activity = world.WORLD_ACTIVITIES.find(item => item.id === 'visit-pharmacy');
  assert.equal(activity.locationId, 'home');
  assert.ok(world.WORLD_ACTIVITIES.some(item => item.id === 'browse-pharmacy-shelves' && item.locationId === 'pharmacy'));
  assert.deepEqual(activity.periods, ['MORNING', 'AFTERNOON', 'EVENING']);
  for (const period of activity.periods) {
    assert.ok(world.WEEKLY_SCHEDULE.some(person => person.id === 'sahana-pharmacist' && person.periods.includes(period)));
  }
});
