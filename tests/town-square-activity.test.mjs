import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(relativePath) {
  const source = await readFile(new URL(relativePath, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

test('town square is a choice-led, time-costed public activity', async () => {
  const source = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
  const activity = source.match(/\{ id: 'square-visit',[^}]+\}/)?.[0];
  assert.ok(activity, 'square-visit must remain in the daily activity catalogue');
  assert.match(activity, /locationId: 'square'/);
  assert.match(activity, /periods: \['MORNING', 'AFTERNOON', 'EVENING'\]/);
});

test('town square offers distinct optional ways to spend time there', async () => {
  const { getPersonalActivityEvent } = await loadModule('../src/world/personal-activities.ts');
  const event = getPersonalActivityEvent('square-visit');
  assert.ok(event);
  assert.equal(event.id, 'square-visit');
  assert.equal(event.category, 'activity');
  assert.equal(event.completeFlag, undefined);
  assert.equal(event.choices.length, 3);
  assert.deepEqual(event.choices.map(choice => choice.flag), [
    'personal-square-noticeboard',
    'personal-square-bench',
    'personal-square-loop'
  ]);
  assert.ok(event.choices.every(choice => choice.label.length > 10 && choice.response.length > 80));
  assert.match(event.text, /noticeboard/);
  assert.match(event.text, /benches/);
});

test('town-square choice flags persist idempotently without a save-schema change', async () => {
  const { getPersonalActivityEvent, applyPersonalActivityCompletionFlags } = await loadModule('../src/world/personal-activities.ts');
  const event = getPersonalActivityEvent('square-visit');
  assert.ok(event);
  const flags = [];
  applyPersonalActivityCompletionFlags(flags, event, event.choices[0]);
  applyPersonalActivityCompletionFlags(flags, event, event.choices[0]);
  assert.deepEqual(flags, ['personal-square-noticeboard']);
});
