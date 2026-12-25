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
});

test('open-air market is an enterable destination with scheduled vendors and a daily visit activity', () => {
  assert.equal(places.getTownLocation('market').access, 'enterable');
  const activity = world.WORLD_ACTIVITIES.find(item => item.id === 'visit-market');
  assert.equal(activity.locationId, 'market');
  assert.deepEqual(activity.periods, ['MORNING', 'AFTERNOON']);
  assert.ok(world.WEEKLY_SCHEDULE.some(person => person.id === 'ramesh-market-vendor' && person.periods.includes('MORNING')));
  assert.ok(world.WEEKLY_SCHEDULE.some(person => person.id === 'leela-market-vendor' && person.periods.includes('AFTERNOON')));
});
