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

test('lane activity responds to daypart, weather, weekend and residents actually present', async () => {
  const { getLaneActivityEvent } = await loadModule('../src/world/lane-activity-loop.ts');
  const rainyMorning = getLaneActivityEvent({
    day: 'SATURDAY', period: 'MORNING', weather: 'rain',
    people: [{ name: 'Ajja', status: 'around' }, { name: 'Ananya', status: 'busy' }]
  });
  const clearEvening = getLaneActivityEvent({
    day: 'TUESDAY', period: 'EVENING', weather: 'clear', people: []
  });
  assert.equal(rainyMorning.id, 'walk-lane');
  assert.equal(rainyMorning.category, 'activity');
  assert.match(rainyMorning.text, /easing into the morning/);
  assert.match(rainyMorning.text, /Rain has darkened/);
  assert.match(rainyMorning.text, /weekend/);
  assert.match(rainyMorning.text, /Ajja/);
  assert.doesNotMatch(rainyMorning.text, /Ananya/);
  assert.match(clearEvening.text, /light is lowering/);
  assert.match(clearEvening.text, /air is clear/);
  assert.match(clearEvening.text, /ordinary weekday/);
  assert.match(clearEvening.text, /without needing to catch up/);
  assert.equal(rainyMorning.choices.length, 3);
  assert.ok(rainyMorning.choices.every(choice => choice.response.length > 90));
});

test('lane activity offers three distinct shared-space choices without replacing the authored clean-up', async () => {
  const { getLaneActivityEvent, getLaneActivityFlags } = await loadModule('../src/world/lane-activity-loop.ts');
  const event = getLaneActivityEvent({ day: 'MONDAY', period: 'AFTERNOON', weather: 'cloudy', people: [] });
  assert.deepEqual(event.choices.map(choice => choice.flag), [...getLaneActivityFlags()]);
  assert.match(event.choices[0].label, /gardens and pots/);
  assert.match(event.choices[1].label, /rain tree/);
  assert.match(event.choices[2].label, /everyday rhythm/);
  assert.notEqual(event.choices[0].response, event.choices[1].response);
  assert.notEqual(event.choices[1].response, event.choices[2].response);
  const personal = await loadModule('../src/world/personal-activities.ts');
  assert.ok(personal.getPersonalActivityEvent('ananya-lane-cleanup'));
  assert.ok(personal.getPersonalActivityEvent('ananya-lane-cleanup').completeFlag);
});

test('lane outing choices leave distinct memories in the later town-map description', async () => {
  const { getLaneActivityFlags } = await loadModule('../src/world/lane-activity-loop.ts');
  const { getTownLocationDescription } = await loadModule('../src/world/places.ts');
  const base = getTownLocationDescription('lane');
  for (const flag of getLaneActivityFlags()) {
    const description = getTownLocationDescription('lane', [flag]);
    assert.notEqual(description, base, flag + ' should be visible on a later visit');
  }
  const combined = getTownLocationDescription('lane', [
    'ananya-lane-cleanup-complete',
    ...getLaneActivityFlags()
  ]);
  assert.match(combined, /little green corners/);
  assert.match(combined, /rain tree/);
  assert.match(combined, /shaded bend/);
  assert.match(combined, /Saturday clean-up/);
  assert.equal(getTownLocationDescription('green-path', getLaneActivityFlags()), getTownLocationDescription('green-path'));
});

test('lane choice flags survive the existing personal activity save-retention path', async () => {
  const { getLaneActivityFlags } = await loadModule('../src/world/lane-activity-loop.ts');
  const { retainPersonalActivityFlags } = await loadModule('../src/world/personal-activities.ts');
  const flags = [...getLaneActivityFlags()];
  assert.deepEqual(retainPersonalActivityFlags(flags, []), flags);
});

test('daily life dispatches lane visits to the contextual loop and preserves other activity routing', async () => {
  const source = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(source, /activity\.id === 'walk-lane'\s*\?\s*getLaneActivityEvent\(\{ day, period, weather: weather\.condition, people: localPeople \}\)/);
  assert.match(source, /activity\.id === 'green-walk'\s*\?\s*getOutdoorActivityEvent/);
  assert.match(source, /activity\.id === 'square-visit'\s*\?\s*getTownSquareActivityEvent/);
  assert.match(source, /activity\.id === 'lake-walk'\s*\?\s*getLakesideActivityEvent/);
  assert.match(source, /: getPersonalActivityEvent\(activity\.id\)/);
});
