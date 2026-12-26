import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const stats = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };

test('Ananya has a scheduled first-meeting fallback in Week Two if all Week One encounters were missed', async () => {
  const source = await readFile(new URL('../src/story/arcs/ananya.ts', import.meta.url), 'utf8');
  assert.match(source, /sceneReady\(context, 2, 'TUESDAY', 'MORNING', 'ananya'\)/);
  assert.match(source, /ananya-first-meeting-recovery/);
  assert.match(source, /'ananya-ch1-w2-garden-complete'/);
  assert.match(source, /'met-ananya'/);
});

test('Meera has a Week Two first-meeting fallback and does not reveal it during Week One', async () => {
  const meera = await loadModule('src/story/arcs/meera.ts');
  assert.equal(meera.getMeeraArcEvent('MONDAY', 'MORNING', 'green-path', [], stats, 1), null);
  const event = meera.getMeeraArcEvent('MONDAY', 'MORNING', 'green-path', [], stats, 2);
  assert.ok(event);
  assert.equal(event.id, 'meera-first-meeting-recovery');
  assert.equal(event.completeFlag, 'meera-arc-1-complete');
  assert.ok(event.choices.every(choice => choice.effects.some(effect => effect.flag === 'met-meera')));
});

test('Devika has a Week Two first-meeting fallback and does not reveal it during Week One', async () => {
  const devika = await loadModule('src/story/arcs/devika.ts');
  assert.equal(devika.getDevikaArcEvent('WEDNESDAY', 'EVENING', 'tea', [], stats, 1), null);
  const event = devika.getDevikaArcEvent('WEDNESDAY', 'EVENING', 'tea', [], stats, 2);
  assert.ok(event);
  assert.equal(event.id, 'devika-first-meeting-recovery');
  assert.equal(event.completeFlag, 'devika-arc-1-complete');
  assert.ok(event.choices.every(choice => choice.effects.some(effect => effect.flag === 'met-devika')));
});

test('the character arc resolver passes the current world week to Meera and Devika', async () => {
  const source = await readFile(new URL('../src/story/arcs/index.ts', import.meta.url), 'utf8');
  assert.match(source, /getMeeraArcEvent\(day, period, locationId, flags, relationships\.meera, week\)/);
  assert.match(source, /getDevikaArcEvent\(day, period, locationId, flags, relationships\.devika, week\)/);
});
