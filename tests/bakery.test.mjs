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
  assert.equal(activity.locationId, 'home');
  assert.ok(world.WORLD_ACTIVITIES.some(item => item.id === 'browse-bakery-counter' && item.locationId === 'bakery'));
  assert.deepEqual(activity.periods, ['MORNING', 'AFTERNOON', 'EVENING']);
  for (const period of activity.periods) {
    assert.ok(world.WEEKLY_SCHEDULE.some(person => person.id === 'kavya-baker' && person.periods.includes(period)));
  }
});


test('fresh bakery batches are tracked per product and replenish on the next day', () => {
  const bananaBun = bakery.getBakeryProduct('banana-bun');
  const vegPuff = bakery.getBakeryProduct('veg-puff');
  const originalFlags = ['bakery-talked-to-kavya'];
  assert.equal(bakery.getBakeryStockRemaining(bananaBun, 3, originalFlags), 14);

  const first = bakery.recordBakeryPurchase(bananaBun, 3, originalFlags);
  assert.equal(first.ok, true);
  assert.equal(first.remaining, 13);
  assert.deepEqual(originalFlags, ['bakery-talked-to-kavya']);
  assert.equal(bakery.getBakeryStockRemaining(bananaBun, 3, first.flags), 13);
  assert.equal(bakery.getBakeryStockRemaining(vegPuff, 3, first.flags), 12);
  assert.equal(bakery.getBakeryStockRemaining(bananaBun, 4, first.flags), 14);
});

test('bakery batches cannot be overdrawn and invalid quantities do not change flags', () => {
  const plumCake = bakery.getBakeryProduct('plum-cake');
  const originalFlags = ['unrelated-flag'];
  const invalid = bakery.recordBakeryPurchase(plumCake, 1, originalFlags, 0);
  assert.equal(invalid.ok, false);
  assert.equal(invalid.reason, 'invalid-quantity');
  assert.deepEqual(invalid.flags, originalFlags);

  let flags = originalFlags;
  for (let i = 0; i < plumCake.dailyStock; i++) {
    const purchase = bakery.recordBakeryPurchase(plumCake, 1, flags);
    assert.equal(purchase.ok, true);
    flags = purchase.flags;
  }
  assert.equal(bakery.getBakeryStockRemaining(plumCake, 1, flags), 0);
  const soldOut = bakery.recordBakeryPurchase(plumCake, 1, flags);
  assert.equal(soldOut.ok, false);
  assert.equal(soldOut.reason, 'sold-out');
  assert.equal(soldOut.remaining, 0);
  assert.deepEqual(soldOut.flags, flags);
});

test('filter coffee is prepared to order and does not use a finite batch', () => {
  const coffee = bakery.getBakeryProduct('filter-coffee');
  const flags = ['existing-flag'];
  assert.equal(bakery.getBakeryStockRemaining(coffee, 1, flags), null);
  const purchase = bakery.recordBakeryPurchase(coffee, 1, flags);
  assert.equal(purchase.ok, true);
  assert.equal(purchase.remaining, null);
  assert.deepEqual(purchase.flags, flags);
});
