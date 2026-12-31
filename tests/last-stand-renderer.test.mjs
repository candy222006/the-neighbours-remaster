import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

async function loadRenderer() {
  const source = await readFile(new URL('../src/world/last-stand-renderer.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

function mockCanvasContext() {
  const calls = [];
  const gradient = { addColorStop: (...args) => calls.push(['addColorStop', ...args]) };
  const ctx = new Proxy({}, {
    get(_target, key) {
      if (key === 'createLinearGradient' || key === 'createRadialGradient') return (...args) => { calls.push([key, ...args]); return gradient; };
      if (key === 'measureText') return () => ({ width: 0 });
      return (...args) => { calls.push([key, ...args]); };
    },
    set(_target, key, value) { calls.push(['set', key, value]); return true; }
  });
  return { ctx, calls };
}

test('Last Stand renderer draws a layered arena, buildings, vegetation, cover props and tactical soldiers', async () => {
  const renderer = await loadRenderer();
  const gameSource = await readFile(new URL('../src/world/last-stand.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(gameSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const game = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
  const state = game.createBattleState(44);
  const { ctx, calls } = mockCanvasContext();
  renderer.drawLastStandArena(ctx, state, 960, 600);
  const methods = new Set(calls.map(call => call[0]));
  assert.ok(methods.has('ellipse'));
  assert.ok(methods.has('roundRect'));
  assert.ok(methods.has('bezierCurveTo'));
  assert.ok(methods.has('createLinearGradient'));
  assert.ok(methods.has('stroke'));
  assert.ok(methods.has('fillText'));
});

test('renderer is wired into the shared phone and computer Last Stand scene', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /import \{ drawLastStandArena \} from '\.\/world\/last-stand-renderer'/);
  assert.match(main, /drawLastStandArena\(ctx,battleState,canvas\.width,canvas\.height\)/);
});
