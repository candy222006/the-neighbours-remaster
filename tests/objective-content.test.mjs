import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/objective-content.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const content = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('the first authored invitation connects Ananya’s existing phone message to a time-limited activity', () => {
  const objective = content.OBJECTIVES.find(item => item.id === 'ananya-lane-cleanup');
  assert.ok(objective);
  assert.equal(objective.source, 'phone-private:ananya');
  assert.equal(objective.requiresAcceptance, true);
  assert.equal(objective.availableFromDay, 1);
  assert.equal(objective.expiresAfterDay, 12);
  assert.equal(objective.scheduledDayIndex, 12);
  assert.equal(objective.locationId, 'lane');
  assert.equal(new Date(2026, 5, 8 + objective.scheduledDayIndex).toDateString(), new Date(2026, 5, 20).toDateString());
  assert.match(objective.timing, /SATURDAY, 20 JUNE/);
  assert.deepEqual(objective.completeWhen.anyFlags, ['ananya-lane-cleanup-complete']);
});


test('the Phase 6 social calendar includes distinct optional plant-exchange and photo-walk invitations', () => {
  const plant = content.OBJECTIVES.find(item => item.id === 'weekend-plant-exchange');
  const walk = content.OBJECTIVES.find(item => item.id === 'meera-photo-walk');
  assert.ok(plant);
  assert.ok(walk);
  assert.equal(plant.source, 'phone-private:ananya');
  assert.equal(plant.requiredFlags[0], 'met-ananya');
  assert.equal(plant.scheduledDayIndex, 19);
  assert.equal(plant.expiresAfterDay, 19);
  assert.equal(plant.locationId, 'square');
  assert.match(plant.timing, /SATURDAY, 27 JUNE/);
  assert.deepEqual(plant.completeWhen.anyFlags, ['weekend-plant-exchange-complete']);
  assert.equal(walk.source, 'phone-private:meera');
  assert.equal(walk.requiredFlags[0], 'met-meera');
  assert.equal(walk.scheduledDayIndex, 21);
  assert.equal(walk.expiresAfterDay, 21);
  assert.equal(walk.locationId, 'green-path');
  assert.match(walk.timing, /MONDAY, 29 JUNE/);
  assert.deepEqual(walk.completeWhen.anyFlags, ['meera-photo-walk-complete']);
});
