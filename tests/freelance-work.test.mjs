import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/world/freelance-work.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const freelance = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
const { getFreelanceTask, getFreelanceCompletionFlag, getFreelanceStepFlag, getFreelanceTaskProgress, retainFreelanceCompletionFlags } = freelance;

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


test('each rotating task has a distinct three-step workflow suited to its brief', () => {
  for (const task of freelance.FREELANCE_TASKS) {
    assert.equal(task.steps.length, 3);
    assert.equal(new Set(task.steps.map(step => step.id)).size, 3);
    assert.ok(task.steps.every(step => step.title.trim() && step.detail.trim()));
  }
  assert.match(getFreelanceTask(0).steps[1].detail, /spelling, punctuation/);
  assert.match(getFreelanceTask(1).steps[0].detail, /consistent levels/);
  assert.match(getFreelanceTask(2).steps[0].detail, /related details/);
});

test('task progress only becomes submittable after every active-day step is completed', () => {
  const task = getFreelanceTask(12);
  const flags = [];
  assert.deepEqual(getFreelanceTaskProgress(task, 12, flags), { completed: 0, total: 3, isComplete: false });
  flags.push(getFreelanceStepFlag(12, task.id, task.steps[0].id));
  assert.deepEqual(getFreelanceTaskProgress(task, 12, flags), { completed: 1, total: 3, isComplete: false });
  flags.push(getFreelanceStepFlag(12, task.id, task.steps[1].id), getFreelanceStepFlag(12, task.id, task.steps[2].id));
  assert.deepEqual(getFreelanceTaskProgress(task, 12, flags), { completed: 3, total: 3, isComplete: true });
  assert.equal(getFreelanceStepFlag(-1, task.id, task.steps[0].id), null);
  assert.equal(getFreelanceStepFlag(12, '', task.steps[0].id), null);
});

test('active-day workflow steps survive save restoration but old task days are not retained', () => {
  const task = getFreelanceTask(730);
  const currentStep = getFreelanceStepFlag(730, task.id, task.steps[0].id);
  const oldTask = getFreelanceTask(729);
  const oldStep = getFreelanceStepFlag(729, oldTask.id, oldTask.steps[0].id);
  const flags = [...Array.from({ length: 520 }, (_, index) => 'older-flag-' + index), oldStep, currentStep];
  const restored = retainFreelanceCompletionFlags(flags, flags.slice(0, 500), 730);
  assert.ok(restored.includes(currentStep));
  assert.ok(!restored.includes(oldStep));
  assert.equal(new Set(restored).size, restored.length);
});

test('computer work cannot be submitted until the task-specific steps are complete and pays only on submission', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const start = main.indexOf('function renderFreelanceWork(container: HTMLElement): void');
  const end = main.indexOf('function renderComputerLearning', start);
  const renderer = main.slice(start, end);
  assert.match(renderer, /getFreelanceTaskProgress\(task, state\.world\.dayIndex, state\.flags\)/);
  assert.match(renderer, /action\.disabled = done \|\| !progress\.isComplete/);
  assert.match(renderer, /recordIncome\(state\.economy, task\.payout/);
  assert.match(renderer, /advanceWorldTimeWithinNeighbourHomeVisit\(\)/);
  assert.match(renderer, /save\(true\)/);
});
