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

const market = await loadTypeScript('../src/world/market.ts');
const places = await loadTypeScript('../src/world/places.ts');
const world = await loadTypeScript('../src/world/daily-loop.ts');

test('market has distinct stalls, vendors and products with valid prices', () => {
  const stallIds = market.MARKET_STALLS.map(stall => stall.id);
  const productIds = market.MARKET_PRODUCTS.map(product => product.id);
  assert.equal(new Set(stallIds).size, stallIds.length);
  assert.equal(new Set(productIds).size, productIds.length);
  assert.ok(market.MARKET_STALLS.length >= 2);
  assert.ok(market.MARKET_PRODUCTS.length >= 6);
  assert.ok(market.MARKET_PRODUCTS.every(product => stallIds.includes(product.stallId)));
  assert.ok(market.MARKET_PRODUCTS.every(product => product.price > 0 && product.description.length > 30));
  assert.ok(market.MARKET_PRODUCTS.every(product => Number.isSafeInteger(product.dailyStock) && product.dailyStock > 0));
});

test('open-air market is an enterable destination with scheduled vendors and a daily visit activity', () => {
  assert.equal(places.getTownLocation('market').access, 'enterable');
  const activity = world.WORLD_ACTIVITIES.find(item => item.id === 'visit-market');
  assert.equal(activity.locationId, 'home');
  assert.ok(world.WORLD_ACTIVITIES.some(item => item.id === 'browse-market-stalls' && item.locationId === 'market'));
  assert.deepEqual(activity.periods, ['MORNING', 'AFTERNOON']);
  assert.ok(world.WEEKLY_SCHEDULE.some(person => person.id === 'ramesh-market-vendor' && person.periods.includes('MORNING')));
  assert.ok(world.WEEKLY_SCHEDULE.some(person => person.id === 'leela-market-vendor' && person.periods.includes('AFTERNOON')));
});

test('market stock is limited per day, persists in flags and replenishes on the next day', () => {
  const bananas = market.getMarketProduct('market-bananas');
  const spinach = market.getMarketProduct('market-spinach');
  const originalFlags = ['met-ramesh'];
  assert.equal(market.getMarketStockRemaining(bananas, 4, originalFlags), 8);

  const first = market.recordMarketPurchase(bananas, 4, originalFlags);
  assert.equal(first.ok, true);
  assert.equal(first.remaining, 7);
  assert.deepEqual(originalFlags, ['met-ramesh']);
  assert.equal(market.getMarketStockRemaining(bananas, 4, first.flags), 7);
  assert.equal(market.getMarketStockRemaining(spinach, 4, first.flags), 6);
  assert.equal(market.getMarketStockRemaining(bananas, 5, first.flags), 8);

  const restocked = market.recordMarketPurchase(bananas, 5, first.flags, 2);
  assert.equal(restocked.ok, true);
  assert.equal(restocked.remaining, 6);
  assert.equal(market.getMarketStockRemaining(bananas, 4, restocked.flags), 7);
  assert.equal(market.getMarketStockRemaining(bananas, 5, restocked.flags), 6);
});

test('market stock cannot be overdrawn and invalid quantities leave flags untouched', () => {
  const coconut = market.getMarketProduct('market-coconut');
  const originalFlags = ['unrelated-flag'];
  const invalid = market.recordMarketPurchase(coconut, 2, originalFlags, 0);
  assert.equal(invalid.ok, false);
  assert.equal(invalid.reason, 'invalid-quantity');
  assert.deepEqual(invalid.flags, originalFlags);

  const soldOut = market.recordMarketPurchase(coconut, 2, originalFlags, coconut.dailyStock + 1);
  assert.equal(soldOut.ok, false);
  assert.equal(soldOut.reason, 'sold-out');
  assert.equal(soldOut.remaining, coconut.dailyStock);
  assert.deepEqual(soldOut.flags, originalFlags);

  let flags = originalFlags;
  for (let i = 0; i < coconut.dailyStock; i++) {
    const purchase = market.recordMarketPurchase(coconut, 2, flags);
    assert.equal(purchase.ok, true);
    flags = purchase.flags;
  }
  assert.equal(market.getMarketStockRemaining(coconut, 2, flags), 0);
  const exhausted = market.recordMarketPurchase(coconut, 2, flags);
  assert.equal(exhausted.ok, false);
  assert.equal(exhausted.reason, 'sold-out');
  assert.equal(exhausted.remaining, 0);
  assert.deepEqual(exhausted.flags, flags);
});

test('each market stall maps to its scheduled vendor', () => {
  assert.equal(market.MARKET_STALLS.find(stall => stall.id === 'produce').residentId, 'ramesh-market-vendor');
  assert.equal(market.MARKET_STALLS.find(stall => stall.id === 'spices').residentId, 'leela-market-vendor');
});


test('market prices vary deterministically by in-game day and market period within a small range', () => {
  const bananas = market.getMarketProduct('market-bananas');
  assert.equal(market.getMarketDailyPrice(bananas, 4, 'MORNING'), 30);
  assert.equal(market.getMarketDailyPrice(bananas, 4, 'AFTERNOON'), 31);
  assert.equal(market.getMarketDailyPrice(bananas, 5, 'MORNING'), 31);
  assert.equal(market.getMarketDailyPrice(bananas, 6, 'MORNING'), 29);
  for (let day = 0; day < 30; day++) {
    for (const period of ['MORNING', 'AFTERNOON']) {
      const price = market.getMarketDailyPrice(bananas, day, period);
      assert.ok(Math.abs(price - bananas.price) <= 1);
      assert.equal(price, market.getMarketDailyPrice(bananas, day, period));
    }
  }
  assert.equal(market.getMarketDailyPrice(bananas, -1, 'MORNING'), bananas.price);
});
