import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/animation/cutscenes.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const cutscenes = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('arrival cinematic has authored background, ambience, staged captions and a completion flag', () => {
  const steps = cutscenes.ARRIVAL_CUTSCENE.steps;
  assert.equal(cutscenes.ARRIVAL_CUTSCENE.id, 'arrival-cinematic');
  assert.ok(steps.some(step => step.type === 'background' && step.key === 'arrival'));
  assert.ok(steps.some(step => step.type === 'ambient' && step.effect === 'breeze'));
  assert.ok(steps.filter(step => step.type === 'caption').length >= 3);
  assert.ok(steps.some(step => step.type === 'flag' && step.value === 'arrival-cutscene-seen'));
  assert.ok(steps.filter(step => step.type === 'wait').every(step => step.durationMs > 0));
});


test('Ananya first-meeting cutscene stages a character, moves her and persists completion', () => {
  const steps = cutscenes.ANANYA_FIRST_MEETING_CUTSCENE.steps;
  assert.equal(cutscenes.ANANYA_FIRST_MEETING_CUTSCENE.id, 'ananya-first-meeting');
  assert.ok(steps.some(step => step.type === 'character' && step.id === 'ananya' && step.expression === 'curious' && step.pose === 'carrying'));
  assert.ok(steps.some(step => step.type === 'move' && step.id === 'ananya' && step.durationMs > 0));
  assert.ok(steps.some(step => step.type === 'flag' && step.value === 'ananya-first-meeting-cutscene-seen'));
});

test('Ananya first-meeting cinematic uses camera framing and an expression change', () => {
  const steps = cutscenes.ANANYA_FIRST_MEETING_CUTSCENE.steps;
  const cameraMoves = steps.filter(step => step.type === 'camera');
  assert.ok(cameraMoves.length >= 2);
  assert.ok(cameraMoves.some(step => step.zoom > 1.05));
  assert.ok(cameraMoves.some(step => step.zoom === 1));
  assert.ok(steps.some(step => step.type === 'character' && step.id === 'ananya' && step.expression === 'warm'));
});
