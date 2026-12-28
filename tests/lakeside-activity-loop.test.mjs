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

test('lakeside walk responds to daypart, weather and scheduled company', async () => {
  const { getLakesideActivityEvent } = await loadModule('../src/world/lakeside-activity-loop.ts');
  const rainyMorning = getLakesideActivityEvent({
    day: 'MONDAY', period: 'MORNING', weather: 'rain',
    people: [{ name: 'Meera', status: 'around' }, { name: 'Rohan', status: 'busy' }]
  });
  const clearEvening = getLakesideActivityEvent({
    day: 'FRIDAY', period: 'EVENING', weather: 'clear', people: []
  });
  assert.equal(rainyMorning.id, 'lake-walk');
  assert.equal(rainyMorning.category, 'activity');
  assert.match(rainyMorning.text, /early light/);
  assert.match(rainyMorning.text, /rings spread across the surface/);
  assert.match(rainyMorning.text, /Meera/);
  assert.doesNotMatch(rainyMorning.text, /Rohan/);
  assert.match(clearEvening.text, /light settles low/);
  assert.match(clearEvening.text, /reflected between the reeds/);
  assert.match(clearEvening.text, /path is open and unhurried/);
  assert.equal(rainyMorning.choices.length, 3);
  assert.deepEqual(rainyMorning.choices.map(choice => choice.flag), [
    'personal-lakeside-reeds', 'personal-lakeside-reflections', 'personal-lakeside-pause'
  ]);
});

test('lakeside choices survive the existing personal-activity save-retention path', async () => {
  const { getLakesideActivityFlags } = await loadModule('../src/world/lakeside-activity-loop.ts');
  const { retainPersonalActivityFlags } = await loadModule('../src/world/personal-activities.ts');
  const flags = [...getLakesideActivityFlags()];
  assert.deepEqual(retainPersonalActivityFlags(flags, []), flags);
});

test('daily life routes the existing lake-walk activity through the contextual loop', async () => {
  const source = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(source, /activity\.id === 'lake-walk'\s*\?\s*getLakesideActivityEvent\(\{ day, period, weather: weather\.condition, people: localPeople \}\)/);
  assert.match(source, /: getPersonalActivityEvent\(activity\.id\)/);
});
