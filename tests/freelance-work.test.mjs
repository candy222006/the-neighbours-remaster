import test from 'node:test';
import assert from 'node:assert/strict';
import { getFreelanceTask, getFreelanceCompletionFlag } from '../src/world/freelance-work.ts';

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
  const { FREELANCE_TASKS } = await import('../src/world/freelance-work.ts');
  assert.ok(FREELANCE_TASKS.length >= 2);
  for (const task of FREELANCE_TASKS) {
    assert.ok(Number.isSafeInteger(task.payout) && task.payout > 0);
    assert.ok(task.title.trim().length > 0);
    assert.ok(task.description.trim().length > 0);
  }
});
