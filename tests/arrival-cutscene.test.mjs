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
