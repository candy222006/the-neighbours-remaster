import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';
const source = await readFile(new URL('../src/world/player-progression.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const progression = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
test('fresh profile has bounded attributes and sixteen practical skills', () => {
  const state = progression.createPlayerProgressionState();
  assert.equal(state.level, 1); assert.equal(state.attributes.creativity, 50);
  assert.equal(state.skills.cooking.level, 1); assert.equal(Object.keys(state.skills).length, 16);
});
test('completed activities award mapped skills and overall experience immutably', () => {
  const initial = progression.createPlayerProgressionState();
  const next = progression.awardPlayerActivityProgress(initial, 'cook-something');
  assert.equal(next.skills.cooking.experience, 12); assert.equal(next.skills.household.experience, 0);
  assert.equal(next.experience, 12); assert.equal(next.activitiesCompleted, 1); assert.equal(initial.experience, 0);
});
test('repeated practice levels skills and gradually develops linked attributes', () => {
  let state = progression.createPlayerProgressionState();
  for (let i = 0; i < 12; i += 1) state = progression.awardPlayerActivityProgress(state, 'cook-something');
  assert.ok(state.skills.cooking.level > 1); assert.equal(state.attributes.creativity, 51);
  assert.equal(state.activitiesCompleted, 12);
});
test('unknown activities do not mutate progression', () => {
  const initial = progression.createPlayerProgressionState();
  assert.equal(progression.awardPlayerActivityProgress(initial, 'unmapped-action'), initial);
});
test('normalization repairs missing, malformed and out-of-range saved values', () => {
  const state = progression.normalizePlayerProgressionState({
    level: 999, experience: -5, skills: { cooking: { level: 0, experience: -2 } },
    attributes: { creativity: 130, discipline: 'bad' }, attributeExperience: { creativity: 120 }
  });
  assert.equal(state.level, 100); assert.equal(state.experience, 0);
  assert.equal(state.skills.cooking.level, 1); assert.equal(state.skills.cooking.experience, 0);
  assert.equal(state.attributes.creativity, 100); assert.equal(state.attributes.discipline, 50);
  assert.equal(state.attributeExperience.creativity, 119);
});
