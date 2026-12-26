import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { auditChapterOne } from '../scripts/audit-chapter-one.mjs';

test('Chapter One story graph is fully reachable and has no broken transitions', async () => {
  const source = await readFile(new URL('../src/story/chapter-1.ts', import.meta.url), 'utf8');
  const audit = auditChapterOne(source);
  assert.equal(audit.beatCount, 263);
  assert.equal(audit.reachableBeatCount, audit.beatCount);
  assert.deepEqual(audit.unreachableBeatIds, []);
  assert.deepEqual(audit.missingEdges, []);
  assert.ok(audit.longestDeclaredRouteBeatIds.length > 0);
  assert.ok(audit.longestDeclaredRouteTextWords > audit.shortestDeclaredRouteTextWords);
});

test('Chapter One route metrics match the audited source snapshot', async () => {
  const source = await readFile(new URL('../src/story/chapter-1.ts', import.meta.url), 'utf8');
  const audit = auditChapterOne(source);
  assert.equal(audit.allBeatTextWords, 23166);
  assert.equal(audit.allChoiceLabelWords, 2051);
  assert.equal(audit.allBeatTextAndChoiceLabelWords, 25217);
  assert.equal(audit.shortestDeclaredRouteTextWords, 5730);
  assert.equal(audit.longestDeclaredRouteTextWords, 11364);
  assert.equal(audit.shortestDeclaredRouteWithChoiceLabelsWords, 6678);
  assert.equal(audit.longestDeclaredRouteWithChoiceLabelsWords, 12834);
});
