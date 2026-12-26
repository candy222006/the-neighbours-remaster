import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/story/progression.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const progression = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

const relationships = Object.fromEntries([
  'ananya', 'meera', 'devika', 'isha', 'kabir', 'kiran-shetty', 'deepa-shetty',
  'rohan-nayak', 'tara-nayak', 'sandeep-nayak', 'kavitha-nayak', 'lakshmi',
  'raghav', 'nandini', 'arjun', 'ajja', 'ajji'
].map(key => [key, { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 }]));

test('relationship thresholds never hide dialogue choices', () => {
  const choices = [
    { label: 'Ask about the neighbour', next: 'a', requiresRelationship: { character: 'ananya', stat: 'familiarity', minimum: 2 } },
    { label: 'Ask about the project', next: 'b', requiresRelationship: { character: 'meera', stat: 'trust', minimum: 5 } },
    { label: 'Ask about the rota', next: 'c', requiresRelationship: { character: 'devika', stat: 'respect', minimum: 1 } }
  ];
  const state = { relationships, memories: Object.fromEntries(Object.keys(relationships).map(key => [key, []])), flags: [] };
  assert.deepEqual(progression.getAvailableChoices(choices, state), choices);
});

test('contextual callbacks still require the event they refer to', () => {
  const choices = [
    { label: 'Mention the photo walk', next: 'photo', requiresFlag: 'meera-photo-walk-interest' },
    { label: 'Ask how the week went', next: 'general' }
  ];
  const state = { relationships, memories: Object.fromEntries(Object.keys(relationships).map(key => [key, []])), flags: [] };
  assert.deepEqual(progression.getAvailableChoices(choices, state), [choices[1]]);
  state.flags.push('meera-photo-walk-interest');
  assert.deepEqual(progression.getAvailableChoices(choices, state), choices);
});

test('relationship effects still change stats, memories and story flags', () => {
  const state = { relationships, memories: Object.fromEntries(Object.keys(relationships).map(key => [key, []])), flags: [] };
  progression.applyChoiceEffects(state, [{ character: 'ananya', changes: { trust: 1, respect: 1 }, memory: 'Candy respected a boundary.', flag: 'ananya-boundary-respected' }]);
  assert.equal(state.relationships.ananya.trust, 1);
  assert.equal(state.relationships.ananya.respect, 1);
  assert.deepEqual(state.memories.ananya, ['Candy respected a boundary.']);
  assert.ok(state.flags.includes('ananya-boundary-respected'));
});
