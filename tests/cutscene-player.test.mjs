import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

async function transpileToDataUrl(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
}

const cutsceneUrl = await transpileToDataUrl('../src/animation/cutscene.ts');
const playerSource = await readFile(new URL('../src/animation/cutscene-player.ts', import.meta.url), 'utf8');
const playerJavascript = ts.transpileModule(playerSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText.replace("from './cutscene'", "from '" + cutsceneUrl + "'");
const playerUrl = 'data:text/javascript;base64,' + Buffer.from(playerJavascript).toString('base64');
const { playCutscene } = await import(playerUrl);
const { EMPTY_CUTSCENE_STATE, resolveCutscene } = await import(cutsceneUrl);

const definition = {
  id: 'skippable-arrival',
  steps: [
    { type: 'background', key: 'home-exterior' },
    { type: 'character', id: 'ajji', visible: true, expression: 'warm' },
    { type: 'wait', durationMs: 1000 },
    { type: 'flag', value: 'arrival-seen' }
  ]
};

test('natural playback commits the complete timeline state', async () => {
  const rendered = [];
  const playback = playCutscene(definition, { render: state => rendered.push(state) }, EMPTY_CUTSCENE_STATE);
  const result = await playback.done;
  assert.deepEqual(result, resolveCutscene(definition));
  assert.ok(rendered.length >= 3);
  assert.ok(result.flags.includes('arrival-seen'));
});

test('skip interrupts a wait and commits the same final state as natural playback', async () => {
  const natural = resolveCutscene(definition);
  let cancelled = false;
  const rendered = [];
  const playback = playCutscene(definition, {
    render: state => rendered.push(state),
    cancelAnimations: () => { cancelled = true; }
  }, EMPTY_CUTSCENE_STATE);
  playback.skip();
  const skipped = await playback.done;
  assert.deepEqual(skipped, natural);
  assert.equal(cancelled, true);
  assert.ok(skipped.flags.includes('arrival-seen'));
});

test('skip is idempotent', async () => {
  const playback = playCutscene(definition, { render: () => {} }, EMPTY_CUTSCENE_STATE);
  playback.skip();
  playback.skip();
  const result = await playback.done;
  assert.deepEqual(result, resolveCutscene(definition));
});

test('camera timeline steps use the visual adapter before committing their final state', async () => {
  const cameraScene = {
    id: 'camera-scene',
    steps: [
      { type: 'camera', x: -2, y: 1, zoom: 1.1, durationMs: 250 },
      { type: 'flag', value: 'camera-scene-finished' }
    ]
  };
  const animated = [];
  const playback = playCutscene(cameraScene, {
    render: () => {},
    animate: async step => { animated.push(step); }
  }, EMPTY_CUTSCENE_STATE);
  const result = await playback.done;
  assert.equal(animated.length, 1);
  assert.equal(animated[0].type, 'camera');
  assert.deepEqual(result.camera, { x: -2, y: 1, zoom: 1.1 });
  assert.ok(result.flags.includes('camera-scene-finished'));
});

test('Skip interrupts a camera animation and commits the deterministic final state', async () => {
  const cameraScene = {
    id: 'skippable-camera',
    steps: [
      { type: 'camera', x: 4, y: -1, zoom: 1.2, durationMs: 900 },
      { type: 'flag', value: 'camera-skip-finished' }
    ]
  };
  let animationStarted = false;
  const playback = playCutscene(cameraScene, {
    render: () => {},
    animate: () => { animationStarted = true; return new Promise(() => {}); }
  }, EMPTY_CUTSCENE_STATE);
  assert.equal(animationStarted, true);
  playback.skip();
  const result = await playback.done;
  assert.deepEqual(result, resolveCutscene(cameraScene));
  assert.ok(result.flags.includes('camera-skip-finished'));
});
