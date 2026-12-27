import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/world/character-development.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const development = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('fresh character progression starts with readable attributes, skills and needs', () => {
  const state = development.createCharacterDevelopmentState();
  assert.equal(state.level, 1);
  assert.equal(state.attributes.intelligence, 50);
  assert.equal(state.skills.communication.level, 1);
  assert.equal(state.needs.hunger, 18);
  assert.equal(state.needs.energy, 82);
});

test('periods gently increase hunger and thirst while reducing rest and energy', () => {
  const state = development.createCharacterDevelopmentState();
  const next = development.advanceCharacterPeriod(state);
  assert.equal(next.needs.hunger, 25);
  assert.equal(next.needs.thirst, 23);
  assert.equal(next.needs.energy, 74);
  assert.equal(next.needs.sleep, 78);
  assert.equal(state.needs.hunger, 18);
});

test('practising activities awards skill, attribute and overall experience', () => {
  const state = development.createCharacterDevelopmentState();
  const next = development.completeCharacterActivity(state, 'cook-something');
  assert.equal(next.skills.cooking.xp, 12);
  assert.equal(next.experience, 12);
  assert.equal(next.activitiesCompleted, 1);
  assert.equal(next.needs.hunger, 0);
  assert.equal(state.needs.hunger, 18);
});

test('skill experience levels up and carries excess progress forward', () => {
  let state = development.createCharacterDevelopmentState();
  for (let i = 0; i < 10; i += 1) state = development.awardSkillExperience(state, 'communication', 100);
  assert.ok(state.skills.communication.level > 1);
  assert.ok(state.skills.communication.xp >= 0);
  assert.ok(state.experience > 0);
});

test('normalization repairs missing and malformed progression fields', () => {
  const restored = development.normalizeCharacterDevelopmentState({
    experience: 350, attributes: { intelligence: 130 }, skills: { cooking: { level: 999, xp: -2 } },
    needs: { hunger: -10, stress: 120 }
  });
  assert.equal(restored.level, 3);
  assert.equal(restored.attributes.intelligence, 100);
  assert.equal(restored.attributes.physicality, 50);
  assert.equal(restored.skills.cooking.level, 100);
  assert.equal(restored.skills.cooking.xp, 0);
  assert.equal(restored.needs.hunger, 0);
  assert.equal(restored.needs.stress, 100);
});

test('unknown activity IDs and invalid skill awards do not change progression', () => {
  const state = development.createCharacterDevelopmentState();
  assert.equal(development.completeCharacterActivity(state, 'unmapped-action'), state);
  assert.equal(development.awardSkillExperience(state, 'not-a-skill', 10), state);
  assert.equal(development.awardSkillExperience(state, 'cooking', -1), state);
});

test('attribute growth is linked to sustained skill practice', () => {
  let state = development.createCharacterDevelopmentState();
  for (let i = 0; i < 20; i += 1) state = development.awardSkillExperience(state, 'fitness', 10);
  assert.equal(state.attributes.physicality, 51);
  assert.equal(state.attributes.stamina, 50);
});

test('quick care and home routines recover the matching needs', () => {
  let state = development.createCharacterDevelopmentState();
  state = development.adjustCharacterNeeds(state, { thirst: -10, hunger: 30, hygiene: -20, energy: -25 });
  state = development.adjustCharacterNeeds(state, { thirst: -35 });
  state = development.completeCharacterActivity(state, 'freshen-up');
  state = development.completeCharacterActivity(state, 'home-rest');
  assert.equal(state.needs.thirst, 0);
  assert.equal(state.needs.hygiene, 100);
  assert.equal(state.needs.energy, 79);
  assert.equal(state.needs.sleep, 100);
});

test('developer progression controls clamp invalid input by rejecting it', () => {
  const initial = development.createCharacterDevelopmentState();
  assert.equal(development.setCharacterAttribute(initial, 'intelligence', 101), initial);
  assert.equal(development.setCharacterSkillLevel(initial, 'cooking', 0), initial);
  assert.equal(development.setCharacterNeed(initial, 'hunger', -1), initial);
  assert.equal(development.grantCharacterExperience(initial, 0), initial);
  const updated = development.grantCharacterExperience(initial, 500);
  assert.equal(updated.level, 3);
  assert.equal(updated.experience, 500);
});

test('all registered skill and need identifiers are unique and bounded', () => {
  const state = development.createCharacterDevelopmentState();
  const skillIds = Object.keys(state.skills);
  const needIds = Object.keys(state.needs);
  assert.equal(skillIds.length, new Set(skillIds).size);
  assert.equal(needIds.length, new Set(needIds).size);
  assert.ok(skillIds.length >= 30);
  assert.equal(needIds.length, 8);
});
