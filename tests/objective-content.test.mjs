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
