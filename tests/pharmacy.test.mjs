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


test('every pharmacy product offers distinct, general counter guidance', () => {
  const notes = pharmacy.PHARMACY_PRODUCTS.map(product => product.counterNote);
  assert.equal(notes.length, 5);
  assert.ok(notes.every(note => typeof note === 'string' && note.length > 80));
  assert.equal(new Set(notes).size, notes.length);
  assert.ok(pharmacy.PHARMACY_PRODUCTS.every(product => product.counterNote.includes('label') || product.counterNote.includes('instructions') || product.counterNote.includes('directions')));
});

test('pharmacy shelf cards expose a persistent product-specific Ask Sahana interaction', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /ask\.className = 'pharmacy-ask-button'/);
  assert.match(main, /ask\.addEventListener\('click', \(\) => askSahanaAboutProduct\(product\.id\)\)/);
  assert.match(main, /takePublicPlaceReturnCallback\('pharmacy', 'pharmacy-product-' \+ product\.id/);
  assert.match(main, /pharmacy-product-question:' \+ product\.id/);
  assert.match(main, /recordJournalEntry\('people', 'A product question for Sahana'/);
});

test('pharmacy shelf stock is tracked per product and replenishes on the next in-game day', () => {
  const bandages = pharmacy.getPharmacyProduct('bandage-strips');
  const wipes = pharmacy.getPharmacyProduct('antiseptic-wipes');
  const originalFlags = ['pharmacy-question:first-aid'];
  assert.equal(pharmacy.getPharmacyStockRemaining(bandages, 3, originalFlags), 16);

  const first = pharmacy.recordPharmacyPurchase(bandages, 3, originalFlags);
  assert.equal(first.ok, true);
  assert.equal(first.remaining, 15);
  assert.deepEqual(originalFlags, ['pharmacy-question:first-aid']);
  assert.equal(pharmacy.getPharmacyStockRemaining(bandages, 3, first.flags), 15);
  assert.equal(pharmacy.getPharmacyStockRemaining(wipes, 3, first.flags), 10);
  assert.equal(pharmacy.getPharmacyStockRemaining(bandages, 4, first.flags), 16);
});

test('pharmacy shelf stock cannot be overdrawn and invalid quantities preserve flags', () => {
  const thermometer = pharmacy.getPharmacyProduct('digital-thermometer');
  const originalFlags = ['existing-flag'];
  const invalid = pharmacy.recordPharmacyPurchase(thermometer, 1, originalFlags, 0);
  assert.equal(invalid.ok, false);
  assert.equal(invalid.reason, 'invalid-quantity');
  assert.deepEqual(invalid.flags, originalFlags);

  let flags = originalFlags;
  for (let i = 0; i < thermometer.dailyStock; i++) {
    const purchase = pharmacy.recordPharmacyPurchase(thermometer, 1, flags);
    assert.equal(purchase.ok, true);
    flags = purchase.flags;
  }
  assert.equal(pharmacy.getPharmacyStockRemaining(thermometer, 1, flags), 0);
  const soldOut = pharmacy.recordPharmacyPurchase(thermometer, 1, flags);
  assert.equal(soldOut.ok, false);
  assert.equal(soldOut.reason, 'sold-out');
  assert.equal(soldOut.remaining, 0);
  assert.deepEqual(soldOut.flags, flags);
});

test('invalid day indices never create or expose pharmacy stock', () => {
  const product = pharmacy.getPharmacyProduct('sunscreen');
  const flags = ['existing-flag'];
  assert.equal(pharmacy.getPharmacyStockRemaining(product, -1, flags), 0);
  assert.equal(pharmacy.getPharmacyStockRemaining(product, Number.NaN, flags), 0);
  const result = pharmacy.recordPharmacyPurchase(product, -1, flags);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'invalid-quantity');
  assert.deepEqual(result.flags, flags);
});

test('pharmacy UI displays live stock and commits stock only after a successful payment', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getPharmacyStockRemaining\(product, state\.world\.dayIndex, state\.flags\)/);
  assert.match(main, /recordPharmacyPurchase\(product, state\.world\.dayIndex, state\.flags\)/);
  assert.match(main, /state\.flags = stockPurchase\.flags/);
  assert.match(main, /if \(!purchase\.ok\)[\s\S]*?renderPharmacy\(\);[\s\S]*?return;[\s\S]*?state\.economy = purchase\.state;[\s\S]*?state\.flags = stockPurchase\.flags/);
});
