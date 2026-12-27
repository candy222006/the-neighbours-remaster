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

test('cafe is an enterable destination with a daily visit activity and scheduled owner', () => {
  assert.equal(places.getTownLocation('cafe').access, 'enterable');
  const activity = world.WORLD_ACTIVITIES.find(item => item.id === 'visit-cafe');
  assert.equal(activity.locationId, 'home');
  assert.ok(world.WORLD_ACTIVITIES.some(item => item.id === 'settle-at-cafe' && item.locationId === 'cafe'));
  assert.deepEqual(activity.periods, ['MORNING', 'AFTERNOON', 'EVENING']);
  assert.ok(world.WEEKLY_SCHEDULE.some(person => person.id === 'nikhil-cafe-owner' && person.periods.includes('MORNING')));
});
