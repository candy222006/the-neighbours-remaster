import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/computer-notebooks.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const notebooks = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('notebooks save multiple long-form entries in one bounded UTF-8 payload', () => {
  const entries = [
    { id: 'ideas', title: 'Project ideas', body: 'ಕನ್ನಡ 🌿 '.repeat(120), updatedAt: 10 },
    { id: 'plans', title: 'Weekend plans', body: 'A longer plan. '.repeat(80), updatedAt: 20 }
  ];
  const result = notebooks.saveComputerNotebooks(['story:met-meera'], entries);
  assert.equal(result.saved, true);
  assert.deepEqual(notebooks.getComputerNotebooks(result.flags), [...entries].reverse());
  assert.ok(result.flags.includes('story:met-meera'));
  assert.equal(result.flags.filter(flag => flag.startsWith('computer-notebooks:v1:')).length, 1);
});

test('notebook edits replace only the matching record and deletion preserves unrelated flags', () => {
  const first = notebooks.saveComputerNotebooks(['keep'], [
    { id: 'a', title: 'A', body: 'First', updatedAt: 1 },
    { id: 'b', title: 'B', body: 'Second', updatedAt: 2 }
  ]);
  const edited = notebooks.saveComputerNotebooks(first.flags, [
    { id: 'a', title: 'A revised', body: 'Changed', updatedAt: 3 },
    { id: 'b', title: 'B', body: 'Second', updatedAt: 2 }
  ]);
  assert.equal(edited.saved, true);
  assert.deepEqual(notebooks.getComputerNotebooks(edited.flags).map(item => item.id), ['a', 'b']);
  const removed = notebooks.deleteComputerNotebook(edited.flags, 'b');
  assert.deepEqual(notebooks.getComputerNotebooks(removed).map(item => item.id), ['a']);
  assert.ok(removed.includes('keep'));
});

test('notebook limits, duplicate IDs, malformed payloads and oversized Unicode fail safely', () => {
  const tooMany = Array.from({ length: notebooks.MAX_COMPUTER_NOTEBOOKS + 1 }, (_, index) => ({
    id: 'n' + index, title: 'Notebook ' + index, body: '', updatedAt: index
  }));
  assert.equal(notebooks.saveComputerNotebooks([], tooMany).saved, false);
  assert.equal(notebooks.saveComputerNotebooks([], [
    { id: 'same', title: 'A', body: '', updatedAt: 1 },
    { id: 'same', title: 'B', body: '', updatedAt: 2 }
  ]).saved, false);
  assert.deepEqual(notebooks.getComputerNotebooks(['computer-notebooks:v1:bad']), []);
  const huge = Array.from({ length: notebooks.MAX_COMPUTER_NOTEBOOKS }, (_, index) => ({
    id: 'n' + index, title: 'Notebook ' + index, body: '🌿'.repeat(notebooks.MAX_NOTEBOOK_BODY_LENGTH), updatedAt: index
  }));
  assert.equal(notebooks.saveComputerNotebooks([], huge).saved, false);
});
