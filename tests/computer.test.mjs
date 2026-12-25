import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/computer.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const computer = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('computer offers project, offline reading and local file content', () => {
  assert.ok(computer.COMPUTER_TASKS.length >= 2);
  assert.ok(computer.COMPUTER_ARTICLES.length >= 3);
  assert.ok(computer.COMPUTER_FILES.length >= 3);
  assert.ok(computer.COMPUTER_ARTICLES.every(article => article.body.length > 250));
  assert.ok(computer.COMPUTER_FILES.every(file => file.content.length > 40));
});

test('computer content unlocks from established story encounters', () => {
  assert.ok(computer.COMPUTER_TASKS.some(task => task.requiresFlag === 'met-meera'));
  assert.ok(computer.COMPUTER_FILES.some(file => file.requiresFlag === 'met-meera'));
  assert.ok(computer.COMPUTER_FILES.some(file => !file.requiresFlag));
});

test('every computer task has a unique persistent completion flag', () => {
  const flags = computer.COMPUTER_TASKS.map(task => task.completionFlag);
  assert.equal(new Set(flags).size, flags.length);
  assert.ok(flags.every(flag => flag.startsWith('computer-task-')));
});
