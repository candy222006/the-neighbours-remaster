import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/world/freelance-work.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const freelance = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
const { getFreelanceTask, getFreelanceCompletionFlag, retainFreelanceCompletionFlags } = freelance;

test('freelance task rotation is deterministic for an in-game day', () => {
  assert.equal(getFreelanceTask(0)?.id, 'proofread-notice');
  assert.equal(getFreelanceTask(1)?.id, 'format-document');
  assert.equal(getFreelanceTask(2)?.id, 'organise-reference-sheet');
  assert.equal(getFreelanceTask(3)?.id, 'proofread-notice');
  assert.deepEqual(getFreelanceTask(4), getFreelanceTask(4));
});

test('freelance task lookup rejects invalid day indexes', () => {
  for (const value of [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.equal(getFreelanceTask(value), null);
    assert.equal(getFreelanceCompletionFlag(value), null);
  }
});

test('completion flags are stable per day and distinct across days', () => {
  assert.equal(getFreelanceCompletionFlag(0), 'freelance-work-completed:0');
  assert.equal(getFreelanceCompletionFlag(0), getFreelanceCompletionFlag(0));
  assert.notEqual(getFreelanceCompletionFlag(0), getFreelanceCompletionFlag(1));
});

test('freelance task payouts are positive safe integer amounts', async () => {
  const { FREELANCE_TASKS } = freelance;
  assert.ok(FREELANCE_TASKS.length >= 2);
  for (const task of FREELANCE_TASKS) {
    assert.ok(Number.isSafeInteger(task.payout) && task.payout > 0);
    assert.ok(task.title.trim().length > 0);
    assert.ok(task.description.trim().length > 0);
  }
});


test('active-day freelance completion survives save restoration beyond the general flag cap without retaining old days', () => {
  const completion = getFreelanceCompletionFlag(730);
  const oldCompletion = getFreelanceCompletionFlag(729);
  const flags = [...Array.from({ length: 520 }, (_, index) => 'older-flag-' + index), oldCompletion, completion];
  const restored = retainFreelanceCompletionFlags(flags, flags.slice(0, 500), 730);
  assert.ok(restored.includes(completion));
  assert.ok(!restored.includes(oldCompletion));
  assert.equal(new Set(restored).size, restored.length);
});
