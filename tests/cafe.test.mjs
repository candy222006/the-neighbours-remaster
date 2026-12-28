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

const cafe = await loadTypeScript('../src/world/cafe.ts');
const places = await loadTypeScript('../src/world/places.ts');
const world = await loadTypeScript('../src/world/daily-loop.ts');

test('cafe has a distinct short menu and three usable seating options', () => {
  const ids = cafe.CAFE_PRODUCTS.map(product => product.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(cafe.CAFE_PRODUCTS.length >= 5);
  assert.ok(cafe.CAFE_PRODUCTS.every(product => product.price > 0 && product.description.length > 35));
  assert.deepEqual(cafe.CAFE_SEATS.map(seat => seat.id), ['window', 'corner', 'outside']);
  assert.equal(cafe.getCafeProduct('cafe-filter-coffee').price, 30);
});


test('cafe stock is tracked per product and replenishes on the next in-game day', () => {
  const coffee = cafe.getCafeProduct('cafe-filter-coffee');
  const tea = cafe.getCafeProduct('cafe-ginger-tea');
  assert.equal(cafe.getCafeStockRemaining(coffee, 4, []), coffee.dailyStock);
  const first = cafe.recordCafePurchase(coffee, 4, []);
  assert.equal(first.ok, true);
  assert.equal(first.remaining, coffee.dailyStock - 1);
  assert.equal(cafe.getCafeStockRemaining(tea, 4, first.flags), tea.dailyStock);
  assert.equal(cafe.getCafeStockRemaining(coffee, 5, first.flags), coffee.dailyStock);
  const soldOut = cafe.recordCafePurchase(coffee, 4, first.flags, coffee.dailyStock);
  assert.equal(soldOut.ok, false);
  assert.equal(soldOut.reason, 'sold-out');
});

test('cafe stock rejects invalid quantities and invalid day indices without mutating flags', () => {
  const coffee = cafe.getCafeProduct('cafe-filter-coffee');
  const flags = ['existing-save-flag'];
  const invalid = cafe.recordCafePurchase(coffee, 4, flags, 0);
  assert.equal(invalid.ok, false);
  assert.equal(invalid.reason, 'invalid-quantity');
  assert.deepEqual(invalid.flags, flags);
  assert.equal(cafe.getCafeStockRemaining(coffee, -1, flags), 0);
  assert.equal(cafe.recordCafePurchase(coffee, -1, flags).ok, false);
});

test('cafe crowd and opening state vary deterministically by period and day', () => {
  const morning = cafe.getCafeCustomerPresence('MORNING', 1);
  const lunch = cafe.getCafeCustomerPresence('AFTERNOON', 3);
  const evening = cafe.getCafeCustomerPresence('EVENING', 2);
  const closed = cafe.getCafeCustomerPresence('NIGHT', 2);
  assert.equal(morning.open, true);
  assert.equal(lunch.label, 'THE LUNCH-TIME RUSH');
  assert.deepEqual(lunch.occupiedSeatIds, ['window', 'corner']);
  assert.equal(evening.label, 'A LIVELY EVENING');
  assert.equal(closed.open, false);
  assert.equal(closed.label, 'CLOSED');
  for (const presence of [morning, lunch, evening]) {
    assert.ok(presence.occupiedSeatIds.every(id => cafe.CAFE_SEATS.some(seat => seat.id === id)));
  }
  assert.equal(cafe.getCafeCustomerPresence('MORNING', -1).open, false);
});

test('cafe UI respects daily stock, customer occupancy and closing time', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getCafeStockRemaining\(product, state\.world\.dayIndex, state\.flags\)/);
  assert.match(main, /recordCafePurchase\(product, state\.world\.dayIndex, state\.flags\)/);
  const paymentIndex = main.indexOf("const purchase = recordExpense(state.economy, product.price, product.name + ' at The Corner Café');");
  const paymentFailureIndex = main.indexOf('if (!purchase.ok)', paymentIndex);
  const stockCommitIndex = main.indexOf('state.flags = stockPurchase.flags;', paymentIndex);
  assert.ok(paymentIndex >= 0 && paymentFailureIndex > paymentIndex && stockCommitIndex > paymentFailureIndex);
  assert.match(main, /order\.disabled = !!pending \|\| !presence\.open \|\| remaining === 0/);
  assert.match(main, /const occupied = presence\.occupiedSeatIds\.includes\(seat\.id\)/);
  assert.match(main, /if \(!presence\.open\) \{ toast\('The café is closed for today\.'/);
  assert.match(main, /takePublicPlaceReturnCallback\('cafe', 'cafe-nikhil'/);
});

test('cafe is an enterable destination with a daily visit activity and scheduled owner', () => {
  assert.equal(places.getTownLocation('cafe').access, 'enterable');
  const activity = world.WORLD_ACTIVITIES.find(item => item.id === 'visit-cafe');
  assert.equal(activity.locationId, 'home');
  assert.ok(world.WORLD_ACTIVITIES.some(item => item.id === 'settle-at-cafe' && item.locationId === 'cafe'));
  assert.deepEqual(activity.periods, ['MORNING', 'AFTERNOON', 'EVENING']);
  assert.ok(world.WEEKLY_SCHEDULE.some(person => person.id === 'nikhil-cafe-owner' && person.periods.includes('MORNING')));
});
