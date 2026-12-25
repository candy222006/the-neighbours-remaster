import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

async function loadModule(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const daily = await loadModule('../src/world/daily-loop.ts');
const personal = await loadModule('../src/world/personal-activities.ts');

test('Ananya’s accepted Saturday invitation unlocks only the Saturday morning lane activity', () => {
  const accepted = ['met-ananya', 'objective:ananya-lane-cleanup:accepted'];
  assert.equal(daily.activitiesAt('lane', 'MORNING', accepted, 'SATURDAY', 12).some(item => item.id === 'ananya-lane-cleanup'), true);
  assert.equal(daily.activitiesAt('lane', 'MORNING', accepted, 'SATURDAY', 19).some(item => item.id === 'ananya-lane-cleanup'), false);
  assert.equal(daily.activitiesAt('lane', 'MORNING', accepted, 'MONDAY', 12).some(item => item.id === 'ananya-lane-cleanup'), false);
  assert.equal(daily.activitiesAt('lane', 'AFTERNOON', accepted, 'SATURDAY', 12).some(item => item.id === 'ananya-lane-cleanup'), false);
  assert.equal(daily.activitiesAt('lane', 'MORNING', ['met-ananya'], 'SATURDAY', 12).some(item => item.id === 'ananya-lane-cleanup'), false);
  assert.equal(daily.activitiesAt('lane', 'MORNING', [...accepted, 'ananya-lane-cleanup-complete'], 'SATURDAY', 12).some(item => item.id === 'ananya-lane-cleanup'), false);
});

test('Ananya’s accepted one-off schedule moves her to the lane only on the invitation date', () => {
  const accepted = ['met-ananya', 'objective:ananya-lane-cleanup:accepted'];
  const lane = daily.peopleAt('SATURDAY', 'MORNING', 'lane', accepted, 12);
  assert.equal(lane.some(person => person.id === 'ananya'), true);
  const square = daily.peopleAt('SATURDAY', 'MORNING', 'square', accepted, 12);
  assert.equal(square.some(person => person.id === 'ananya'), false);

  const otherSaturday = daily.peopleAt('SATURDAY', 'MORNING', 'square', accepted, 19);
  assert.equal(otherSaturday.some(person => person.id === 'ananya'), true);
  const afterTheEvent = daily.peopleAt('SATURDAY', 'AFTERNOON', 'square', accepted, 12);
  assert.equal(afterTheEvent.some(person => person.id === 'ananya'), true);
  const completed = daily.peopleAt('SATURDAY', 'MORNING', 'lane', [...accepted, 'ananya-lane-cleanup-complete'], 12);
  assert.equal(completed.some(person => person.id === 'ananya'), false);
  const declined = daily.peopleAt('SATURDAY', 'MORNING', 'square', ['met-ananya', 'objective:ananya-lane-cleanup:declined'], 12);
  assert.equal(declined.some(person => person.id === 'ananya'), true);
});

test('the lane clean-up activity has two meaningful approaches and a shared completion flag', () => {
  const event = personal.getPersonalActivityEvent('ananya-lane-cleanup');
  assert.ok(event);
  assert.equal(event.completeFlag, 'ananya-lane-cleanup-complete');
  assert.equal(event.category, 'activity');
  assert.equal(event.choices.length, 2);
  assert.notEqual(event.choices[0].flag, event.choices[1].flag);
});
