import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  let javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  if (path.endsWith('daily-loop.ts')) {
    const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
    const placesJavascript = ts.transpileModule(placesSource, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
    }).outputText;
    const placesUrl = 'data:text/javascript;base64,' + Buffer.from(placesJavascript).toString('base64');
    javascript = javascript.replaceAll("'./places'", JSON.stringify(placesUrl));
    javascript = javascript.replaceAll('"./places"', JSON.stringify(placesUrl));
  }
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const adultResidents = [
  { key: 'kiran-shetty', name: 'Kiran Shetty', location: 'shetty-home', day: 'MONDAY', period: 'EVENING' },
  { key: 'deepa-shetty', name: 'Deepa Shetty', location: 'shetty-home', day: 'MONDAY', period: 'MORNING' },
  { key: 'sandeep-nayak', name: 'Sandeep Nayak', location: 'nayak-home', day: 'SUNDAY', period: 'MORNING' },
  { key: 'kavitha-nayak', name: 'Kavitha Nayak', location: 'nayak-home', day: 'MONDAY', period: 'MORNING' }
];

test('adult Shetty and Nayak residents are first-class character keys', async () => {
  const types = await readFile(new URL('../src/story/types.ts', import.meta.url), 'utf8');
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  for (const resident of adultResidents) {
    assert.match(types, new RegExp("'" + resident.key + "'"));
    assert.match(main, new RegExp("key: '" + resident.key + "', name: '" + resident.name + "'"));
    assert.match(main, new RegExp("'" + resident.key + "': emptyStats\\(\\)"));
    assert.match(main, new RegExp("'" + resident.key + "': \\[\\]"));
    assert.match(main, new RegExp("relationshipFor\\('" + resident.key + "'\\)"));
    assert.match(main, new RegExp("memoriesFor\\('" + resident.key + "'\\)"));
  }
});

test('adult household residents are available at their authored home schedule', async () => {
  const world = await loadModule('src/world/daily-loop.ts');
  for (const resident of adultResidents) {
    const people = world.peopleAt(resident.day, resident.period, resident.location, [], 0);
    assert.ok(people.some(person => person.id === resident.key && person.status === 'around'),
      resident.name + ' should be around at ' + resident.location + ' on ' + resident.day + ' ' + resident.period);
  }
});

test('adult resident story effects update only their own relationship and memory records', async () => {
  const progression = await loadModule('src/story/progression.ts');
  for (const resident of adultResidents) {
    const state = {
      relationships: { [resident.key]: { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 } },
      memories: { [resident.key]: [] },
      flags: []
    };
    progression.applyChoiceEffects(state, [{
      character: resident.key,
      changes: { familiarity: 1, trust: 1, respect: 1 },
      memory: 'Candy had a distinct conversation with ' + resident.name + '.',
      flag: 'met-' + resident.key
    }]);
    assert.equal(state.relationships[resident.key].familiarity, 1);
    assert.equal(state.relationships[resident.key].trust, 1);
    assert.equal(state.relationships[resident.key].respect, 1);
    assert.deepEqual(state.memories[resident.key], ['Candy had a distinct conversation with ' + resident.name + '.']);
    assert.deepEqual(state.flags, ['met-' + resident.key]);
  }
});

test('version-nine saves remain additive and legacy records default safely', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /version: 12/);
  assert.match(main, /const relationshipFor = \(key: CharacterKey\)/);
  assert.match(main, /const memoriesFor = \(key: CharacterKey\)/);
  assert.match(main, /familiarity: validNumber\(stats\.familiarity\)/);
  assert.match(main, /: \[\];/);
  for (const resident of adultResidents) {
    assert.match(main, new RegExp("relationshipFor\\('" + resident.key + "'\\)"));
    assert.match(main, new RegExp("memoriesFor\\('" + resident.key + "'\\)"));
  }
});
