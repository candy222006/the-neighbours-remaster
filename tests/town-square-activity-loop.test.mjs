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

test('town square visit responds to daypart, weather and scheduled presence', async () => {
  const { getTownSquareActivityEvent } = await loadModule('../src/world/town-square-activity-loop.ts');
  const rainyMorning = getTownSquareActivityEvent({
    day: 'MONDAY', period: 'MORNING', weather: 'rain', peoplePresent: 5
  });
  const breezyEvening = getTownSquareActivityEvent({
    day: 'FRIDAY', period: 'EVENING', weather: 'clear', peoplePresent: 0
  });
  assert.equal(rainyMorning.id, 'square-visit');
  assert.match(rainyMorning.text, /day is just getting underway/);
  assert.match(rainyMorning.text, /paving is darkened by rain/);
  assert.match(rainyMorning.text, /lively, overlapping rhythm/);
  assert.match(breezyEvening.text, /light is softening/);
  assert.match(breezyEvening.text, /Sunlight reaches the open paving/);
  assert.match(breezyEvening.text, /square is quiet/);
  assert.equal(rainyMorning.choices.length, 3);
  assert.deepEqual(rainyMorning.choices.map(choice => choice.flag), [
    'personal-square-noticeboard', 'personal-square-bench', 'personal-square-loop'
  ]);
});

test('daily life routes square visits through the contextual loop and preserves other activity handling', async () => {
  const source = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(source, /activity\.id === 'square-visit'\s*\?\s*getTownSquareActivityEvent\(\{ day, period, weather: weather\.condition, peoplePresent: localPeople\.filter\(person => person\.status === 'around' \|\| person\.status === 'busy'\)\.length \}\)/);
  assert.match(source, /: getPersonalActivityEvent\(activity\.id\)/);
});
