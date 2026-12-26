import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/public-place-visits.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const visits = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('first public-place visit is recorded without mutating existing save flags', () => {
  const original = ['met-ravi', 'unrelated-flag'];
  const result = visits.recordPublicPlaceVisit('provision', 4, 0, original);
  assert.equal(result.recorded, true);
  assert.equal(result.visitCount, 1);
  assert.deepEqual(original, ['met-ravi', 'unrelated-flag']);
  assert.equal(visits.getPublicPlaceVisitCount('provision', result.flags), 1);
  assert.equal(visits.getPublicPlaceVisitCount('bakery', result.flags), 0);
});

test('the same business cannot gain extra visits from reopening during the same in-game period', () => {
  const first = visits.recordPublicPlaceVisit('market', 8, 1, []);
  const reopened = visits.recordPublicPlaceVisit('market', 8, 1, first.flags);
  assert.equal(first.visitCount, 1);
  assert.equal(reopened.recorded, false);
  assert.equal(reopened.visitCount, 1);
  assert.deepEqual(reopened.flags, first.flags);
});

test('a later period or day creates a new visit and replaces compact visit markers', () => {
  const morning = visits.recordPublicPlaceVisit('bakery', 2, 0, ['keep-this']);
  const afternoon = visits.recordPublicPlaceVisit('bakery', 2, 1, morning.flags);
  const nextDay = visits.recordPublicPlaceVisit('bakery', 3, 0, afternoon.flags);
  assert.equal(afternoon.visitCount, 2);
  assert.equal(nextDay.visitCount, 3);
  assert.equal(nextDay.flags.filter(flag => flag.startsWith('public-place-visits:bakery:')).length, 1);
  assert.equal(nextDay.flags.filter(flag => flag.startsWith('public-place-last-visit:bakery:')).length, 1);
  assert.ok(nextDay.flags.includes('keep-this'));
});

test('invalid world coordinates do not create visit records', () => {
  const flags = ['existing'];
  for (const [day, period] of [[-1, 0], [1.5, 0], [1, -1], [1, 4]]) {
    const result = visits.recordPublicPlaceVisit('cafe', day, period, flags);
    assert.equal(result.recorded, false);
    assert.equal(result.visitCount, 0);
    assert.deepEqual(result.flags, flags);
  }
});

test('return callbacks begin on the second visit and are one-shot per interaction per visit', () => {
  const first = visits.recordPublicPlaceVisit('pharmacy', 1, 0, []);
  assert.equal(visits.hasPublicPlaceReturnCallback('sahana', first.visitCount, first.flags), false);
  const second = visits.recordPublicPlaceVisit('pharmacy', 1, 1, first.flags);
  assert.equal(visits.hasPublicPlaceReturnCallback('sahana', second.visitCount, second.flags), false);
  const seen = visits.markPublicPlaceReturnCallback('sahana', second.visitCount, second.flags);
  assert.equal(visits.hasPublicPlaceReturnCallback('sahana', second.visitCount, seen), true);
  assert.equal(visits.hasPublicPlaceReturnCallback('sahana', 3, seen), false);
  const third = visits.recordPublicPlaceVisit('pharmacy', 1, 2, seen);
  assert.equal(third.visitCount, 3);
  assert.equal(visits.hasPublicPlaceReturnCallback('sahana', third.visitCount, third.flags), false);
  const nextSeen = visits.markPublicPlaceReturnCallback('sahana', third.visitCount, third.flags);
  assert.equal(nextSeen.filter(flag => flag.startsWith('public-place-return-callback:sahana:')).length, 1);
  assert.deepEqual(visits.markPublicPlaceReturnCallback('sahana', 3, nextSeen), nextSeen);
});

test('different vendor interactions keep independent return-callback markers', () => {
  const flags = visits.markPublicPlaceReturnCallback('market-produce', 2, []);
  const next = visits.markPublicPlaceReturnCallback('market-spices', 2, flags);
  assert.equal(visits.hasPublicPlaceReturnCallback('market-produce', 2, next), true);
  assert.equal(visits.hasPublicPlaceReturnCallback('market-spices', 2, next), true);
  assert.equal(visits.hasPublicPlaceReturnCallback('market-produce', 3, next), false);
});
