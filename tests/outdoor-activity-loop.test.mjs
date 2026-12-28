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

test('Green Path outing responds to daypart, weather and scheduled company', async () => {
  const { getOutdoorActivityEvent } = await loadModule('../src/world/outdoor-activity-loop.ts');
  const rainyMorning = getOutdoorActivityEvent({
    day: 'MONDAY', period: 'MORNING', weather: 'rain',
    people: [{ name: 'Meera', status: 'around' }, { name: 'Rohan', status: 'busy' }]
  });
  const clearEvening = getOutdoorActivityEvent({
    day: 'FRIDAY', period: 'EVENING', weather: 'clear', people: []
  });
  assert.equal(rainyMorning.id, 'green-walk');
  assert.equal(rainyMorning.category, 'activity');
  assert.match(rainyMorning.text, /first light/);
  assert.match(rainyMorning.text, /Rain has darkened/);
  assert.match(rainyMorning.text, /Meera/);
  assert.doesNotMatch(rainyMorning.text, /Rohan/);
  assert.match(clearEvening.text, /softer now/);
  assert.match(clearEvening.text, /breeze/);
  assert.match(clearEvening.text, /no one you need to catch up with/);
  assert.equal(rainyMorning.choices.length, 3);
  assert.ok(rainyMorning.choices.every(choice => choice.response.length > 80));
});

test('Green Path loop choices persist through the existing personal-activity retention path', async () => {
  const { getOutdoorActivityFlags } = await loadModule('../src/world/outdoor-activity-loop.ts');
  const { retainPersonalActivityFlags } = await loadModule('../src/world/personal-activities.ts');
  const flags = [...getOutdoorActivityFlags()];
  assert.deepEqual(retainPersonalActivityFlags(flags, []), flags);
});

test('daily life opens the contextual Green Path loop and keeps normal personal activities unchanged', async () => {
  const source = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(source, /activity\.id === 'green-walk'\s*\?\s*getOutdoorActivityEvent\(\{ day, period, weather: weather\.condition, people: localPeople \}\)/);
  assert.match(source, /: getPersonalActivityEvent\(activity\.id\)/);
});
