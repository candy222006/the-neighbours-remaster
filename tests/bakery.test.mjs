import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

async function loadTypeScript(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const bakery = await loadTypeScript('../src/world/bakery.ts');
const places = await loadTypeScript('../src/world/places.ts');
const world = await loadTypeScript('../src/world/daily-loop.ts');

test('bakery catalogue contains distinct, priced products with descriptions', () => {
  const ids = bakery.BAKERY_PRODUCTS.map(product => product.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(bakery.BAKERY_PRODUCTS.length >= 5);
  assert.ok(bakery.BAKERY_PRODUCTS.every(product => Number.isSafeInteger(product.price) && product.price > 0));
  assert.ok(bakery.BAKERY_PRODUCTS.every(product => product.description.length > 40));
  assert.equal(bakery.getBakeryProduct('banana-bun').price, 20);
});

test('bakery is a registered enterable destination with a daily activity and scheduled baker', () => {
  assert.equal(places.getTownLocation('bakery').access, 'enterable');
  assert.ok(places.getEnterableTownLocations().some(place => place.id === 'bakery'));
  const activity = world.WORLD_ACTIVITIES.find(item => item.id === 'visit-bakery');
  assert.equal(activity.locationId, 'bakery');
  assert.deepEqual(activity.periods, ['MORNING', 'AFTERNOON', 'EVENING']);
  for (const period of activity.periods) {
    assert.ok(world.WEEKLY_SCHEDULE.some(person => person.id === 'kavya-baker' && person.periods.includes(period)));
  }
});
