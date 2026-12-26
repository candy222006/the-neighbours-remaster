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

const keys = [
  'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
  'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
  'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
  'nandini', 'arjun', 'ajja', 'ajji'
];
const relationships = Object.fromEntries(keys.map(key => [key, {
  familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0
}]));

test('the Chapter Two shared-space opening is available in week two at the scheduled square gathering', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const world = await loadModule('src/world/daily-loop.ts');
  const flags = ['met-ananya', 'met-meera', 'returned-devika-folder'];
  const event = arc.getSharedSpaceArcEvent('SATURDAY', 'AFTERNOON', 'square', flags, 2);
  assert.ok(event);
  assert.equal(event.id, 'c2-shared-space-opening');
  assert.equal(event.character, 'ananya');
  assert.equal(event.completeFlag, 'c2-shared-space-1-complete');
  assert.ok(event.text.includes('Ananya'));
  assert.ok(event.text.includes('Meera'));
  assert.ok(event.text.includes('Devika'));
  assert.equal(event.choices.length, 3);
  const people = world.peopleAt('SATURDAY', 'AFTERNOON', 'square', flags, 12);
  for (const key of ['ananya', 'meera', 'devika']) {
    assert.ok(people.some(person => person.id === key && person.status === 'around'), key + ' must be present for the ensemble scene');
  }
});

test('the shared-space scene selects only a resident Candy has already met', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const cases = [
    { flags: ['met-meera'], expected: 'meera', absent: ['Ananya', 'Devika'] },
    { flags: ['returned-devika-folder'], expected: 'devika', absent: ['Ananya', 'Meera'] },
    { flags: ['met-ananya'], expected: 'ananya', absent: ['Meera', 'Devika'] }
  ];
  for (const scenario of cases) {
    const event = arc.getSharedSpaceArcEvent('SATURDAY', 'AFTERNOON', 'square', scenario.flags, 2);
    assert.ok(event);
    assert.equal(event.character, scenario.expected);
    for (const name of scenario.absent) assert.equal(event.text.includes(name), false);
  }
  assert.equal(arc.getSharedSpaceArcEvent('SATURDAY', 'AFTERNOON', 'square', [], 2), null);
});

test('the second shared-space stage waits for the first choice and the third world week', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const flags = ['met-ananya', 'c2-shared-space-1-complete', 'c2-participation-trial'];
  assert.equal(arc.getSharedSpaceArcEvent('SATURDAY', 'AFTERNOON', 'square', ['met-ananya'], 3), null);
  assert.equal(arc.getSharedSpaceArcEvent('SATURDAY', 'AFTERNOON', 'square', flags, 2), null);
  const event = arc.getSharedSpaceArcEvent('SATURDAY', 'AFTERNOON', 'square', flags, 3);
  assert.ok(event);
  assert.equal(event.id, 'c2-shared-space-trial');
  assert.equal(event.completeFlag, 'c2-shared-space-2-complete');
  assert.ok(event.text.includes('chalk marks'));
  assert.equal(event.choices.length, 4);
  assert.equal(arc.getSharedSpaceArcEvent('MONDAY', 'AFTERNOON', 'square', flags, 3), null);
});

test('all shared-space choices store a distinct outcome without romance or cross-character memory writes', async () => {
  const arc = await loadModule('src/story/arcs/shared-space.ts');
  const progression = await loadModule('src/story/progression.ts');
  const opening = arc.getSharedSpaceArcEvent('SATURDAY', 'AFTERNOON', 'square', ['met-ananya'], 2);
  for (const choice of opening.choices) {
    const state = {
      relationships: { ...relationships, ananya: { ...relationships.ananya } },
      memories: { ananya: [], meera: [], devika: [] },
      flags: []
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.equal(state.memories.ananya.length, 1);
    assert.ok(state.flags.some(flag => flag.startsWith('c2-participation-')));
    for (const effect of choice.effects) {
      assert.equal(effect.character, 'ananya');
      assert.equal(Object.hasOwn(effect.changes ?? {}, 'chemistry'), false);
      assert.equal(Object.hasOwn(effect.changes ?? {}, 'affection'), false);
    }
    assert.equal(state.memories.meera.length, 0);
    assert.equal(state.memories.devika.length, 0);
  }
});

test('the main arc resolver exposes the shared-space event after existing character arcs decline the slot', async () => {
  const arcs = await loadModule('src/story/arcs/index.ts');
  const event = arcs.getCharacterArcEvent(
    'SATURDAY',
    'AFTERNOON',
    'square',
    ['met-ananya', 'met-meera', 'returned-devika-folder'],
    relationships,
    2
  );
  assert.ok(event);
  assert.equal(event.id, 'c2-shared-space-opening');
  const next = arcs.getCharacterArcEvent(
    'SATURDAY',
    'AFTERNOON',
    'square',
    ['met-ananya', 'c2-shared-space-1-complete', 'c2-participation-observed'],
    relationships,
    3
  );
  assert.ok(next);
  assert.equal(next.id, 'c2-shared-space-trial');
});

test('the new event remains separate from the existing Saturday morning Ananya event', async () => {
  const arcs = await loadModule('src/story/arcs/index.ts');
  const event = arcs.getCharacterArcEvent(
    'SATURDAY',
    'MORNING',
    'square',
    ['met-ananya'],
    relationships,
    2
  );
  assert.ok(event);
  assert.equal(event.id, 'ananya-ch1-w2-square');
});
