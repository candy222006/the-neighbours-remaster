import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/animation/cutscene.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
const { resolveCutscene, applyCutsceneStep, EMPTY_CUTSCENE_STATE } = await import(moduleUrl);

const arrival = {
  id: 'arrival-at-home',
  steps: [
    { type: 'background', key: 'grandparents-exterior' },
    { type: 'ambient', effect: 'breeze' },
    { type: 'character', id: 'ajja', visible: true, expression: 'warm', pose: 'standing', x: 78, y: 52 },
    { type: 'move', id: 'ajja', x: 66, y: 52, durationMs: 700 },
    { type: 'caption', text: 'The gate gives its familiar little squeak.' },
    { type: 'wait', durationMs: 350 },
    { type: 'flag', value: 'arrival-cutscene-seen' }
  ]
};

test('cutscene resolution produces the complete authored final state', () => {
  const result = resolveCutscene(arrival);
  assert.equal(result.background, 'grandparents-exterior');
  assert.equal(result.ambient, 'breeze');
  assert.equal(result.characters.ajja.visible, true);
  assert.equal(result.characters.ajja.expression, 'warm');
  assert.equal(result.characters.ajja.x, 66);
  assert.deepEqual(result.captions, ['The gate gives its familiar little squeak.']);
  assert.deepEqual(result.flags, ['arrival-cutscene-seen']);
  assert.equal(result.elapsedMs, 1050);
});

test('natural step-by-step completion and Skip resolve to the same state', () => {
  const natural = arrival.steps.reduce(applyCutsceneStep, EMPTY_CUTSCENE_STATE);
  const skipped = resolveCutscene(arrival);
  assert.deepEqual(skipped, natural);
});

test('repeated flags are idempotent and moving an unknown character is safe', () => {
  const state = resolveCutscene({
    id: 'repeat-safe',
    steps: [
      { type: 'flag', value: 'once' },
      { type: 'flag', value: 'once' },
      { type: 'move', id: 'missing', x: 0, y: 0, durationMs: 100 }
    ]
  });
  assert.deepEqual(state.flags, ['once']);
  assert.equal(state.elapsedMs, 0);
});

test('camera moves resolve deterministically and contribute to the timeline duration', () => {
  const result = resolveCutscene({
    id: 'camera-arc',
    steps: [
      { type: 'camera', x: -2.5, y: 0.5, zoom: 1.105, durationMs: 620 },
      { type: 'camera', x: 0, y: 0, zoom: 1, durationMs: 420 }
    ]
  });
  assert.deepEqual(result.camera, { x: 0, y: 0, zoom: 1 });
  assert.equal(result.elapsedMs, 1040);
});
