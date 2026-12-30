import test from 'node:test';
import assert from 'node:assert/strict';
import { inspectStoryGraph } from '../scripts/story-graph-lib.mjs';

test('accepts a connected graph with an external event-resolver entry point', () => {
  const graph = {
    prologue: { next: 'arrival', choices: [{ next: 'optional', requiresFlag: 'met-meera' }] },
    arrival: { next: 'ending' },
    optional: { next: 'ending' },
    resolverScene: { next: 'ending' },
    ending: {}
  };
  const result = inspectStoryGraph(graph, {
    entrypoints: ['prologue'],
    externalEntrypoints: ['resolverScene'],
    availableFlags: ['met-meera']
  });
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.orphaned, []);
  assert.equal(result.reachableCount, 5);
  assert.deepEqual(result.terminalScenes, ['ending']);
});

test('reports missing next and choice destinations', () => {
  const result = inspectStoryGraph({ prologue: { next: 'missing', choices: [{ next: 'also-missing' }] } }, { entrypoints: ['prologue'] });
  assert.equal(result.errors.filter(issue => issue.code === 'missing-destination').length, 2);
});

test('reports orphaned scenes while preserving intentional terminal scenes', () => {
  const result = inspectStoryGraph({ prologue: { next: 'ending' }, ending: {}, forgotten: {} }, { entrypoints: ['prologue'] });
  assert.deepEqual(result.orphaned, ['forgotten']);
  assert.deepEqual(result.terminalScenes, ['ending', 'forgotten']);
});

test('reports contradictory and unresolved required-flag gates', () => {
  const result = inspectStoryGraph({
    prologue: { choices: [{ next: 'ending', requiresFlag: 'never-set', requiresNotFlag: 'never-set' }] },
    ending: {}
  }, { entrypoints: ['prologue'], availableFlags: [] });
  assert.ok(result.errors.some(issue => issue.code === 'contradictory-flag-gate'));
  assert.ok(result.errors.some(issue => issue.code === 'unresolved-required-flag'));
});
