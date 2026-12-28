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


test('computer notes preserve multiple titled entries, Unicode and long text in one save flag', () => {
  const notes = [
    { id: 'note-one', title: 'Monsoon walk', body: 'ಬೆಳಕು 🌧️ '.repeat(80), updatedAt: 123 },
    { id: 'note-two', title: 'Project ideas', body: 'A longer thought. '.repeat(45), updatedAt: 456 }
  ];
  const flags = computer.replaceComputerNotes(['unrelated-flag'], notes);
  assert.equal(flags.filter(flag => flag.startsWith('computer-notes:v1:')).length, 1);
  assert.deepEqual(computer.getComputerNotes(flags), notes);
  assert.ok(flags.includes('unrelated-flag'));
});

test('computer notes migrate the former single-note save and remove its legacy flag on write', () => {
  const legacy = 'computer-note:' + encodeURIComponent('A private note with ಕನ್ನಡ and 🌿'.repeat(8));
  const notes = computer.getComputerNotes([legacy]);
  assert.equal(notes.length, 1);
  assert.equal(notes[0].id, 'legacy-note');
  assert.equal(notes[0].body, 'A private note with ಕನ್ನಡ and 🌿'.repeat(8));
  const saved = computer.replaceComputerNotes([legacy, 'keep-me'], notes);
  assert.ok(!saved.some(flag => flag.startsWith('computer-note:')));
  assert.equal(computer.getComputerNotes(saved)[0].body, notes[0].body);
  assert.ok(saved.includes('keep-me'));
});

test('computer notes enforce collection and field limits while rejecting malformed payloads', () => {
  const notes = Array.from({ length: 10 }, (_, index) => ({
    id: 'note-' + index, title: ' Note ' + index + ' ', body: 'x'.repeat(1200), updatedAt: index
  }));
  const flags = computer.replaceComputerNotes([], notes);
  const restored = computer.getComputerNotes(flags);
  assert.equal(restored.length, computer.MAX_COMPUTER_NOTES);
  assert.equal(restored[0].title, 'Note 0');
  assert.equal(restored[0].body.length, computer.MAX_COMPUTER_NOTE_BODY_LENGTH);
  assert.deepEqual(computer.getComputerNotes(['computer-notes:v1:not-valid-base64']), []);
});


test('player-created computer files preserve multiple documents, Unicode and long text', () => {
  const files = [
    { id: 'file-one', name: 'monsoon-notes.txt', content: 'ಮಳೆ 🌧️ '.repeat(100), folder: 'References', updatedAt: 123 },
    { id: 'file-two', name: 'project-outline.md', content: 'A saved project thought. '.repeat(40), folder: 'Projects', updatedAt: 456 }
  ];
  const flags = computer.replaceComputerUserFiles(['unrelated-flag'], files);
  assert.equal(flags.filter(flag => flag.startsWith('computer-files:v1:')).length, 1);
  assert.deepEqual(computer.getComputerUserFiles(flags), files);
  assert.ok(flags.includes('unrelated-flag'));
});

test('player-created computer files enforce limits and ignore malformed data', () => {
  const files = Array.from({ length: 10 }, (_, index) => ({
    id: 'file-' + index, name: ' File ' + index + ' ', content: 'x'.repeat(2000), updatedAt: index
  }));
  const flags = computer.replaceComputerUserFiles([], files);
  const restored = computer.getComputerUserFiles(flags);
  assert.equal(restored.length, computer.MAX_COMPUTER_USER_FILES);
  assert.equal(restored[0].name, 'File 0');
  assert.equal(restored[0].folder, 'Unfiled');
  assert.equal(restored[0].content.length, computer.MAX_COMPUTER_USER_FILE_CONTENT_LENGTH);
  assert.deepEqual(computer.getComputerUserFiles(['computer-files:v1:not-valid-base64']), []);
});

test('Harbour Days state payload is retained and not truncated by save restoration', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.ok(main.includes("flag.startsWith('harbour-days-state:')"));
  assert.ok(main.includes("flag.startsWith('computer-workspace-pin:')"));
  assert.ok(main.includes("flag.startsWith('computer-notebooks:v1:')"));
  assert.ok(main.includes("flag.startsWith('computer-spreadsheets-state:')"));
  const retainedFlagsLine = main.split('\n').find(line => line.includes('const retainedFlags ='));
  assert.ok(retainedFlagsLine?.includes("flag.startsWith('harbour-days-state:')"));
  assert.ok(retainedFlagsLine?.includes("flag.startsWith('computer-workspace-pin:')"));
});


test('project task completion flags survive save restoration beyond the general flag cap', () => {
  const flags = [...Array.from({ length: 520 }, (_, index) => 'older-flag-' + index), computer.COMPUTER_TASKS[0].completionFlag];
  const restored = computer.retainComputerTaskFlags(flags, flags.slice(0, 500));
  assert.ok(restored.includes(computer.COMPUTER_TASKS[0].completionFlag));
  assert.equal(new Set(restored).size, restored.length);
});


test('computer email state is retained and not truncated by save restoration', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.ok(main.includes("flag.startsWith('computer-email-state:')"));
  const retainedFlagsLine = main.split('\n').find(line => line.includes('const retainedFlags ='));
  assert.ok(retainedFlagsLine?.includes("flag.startsWith('computer-email-state:')"));
});

test('personal computer file folders stay bounded and default legacy files to Unfiled', () => {
  const files = Array.from({ length: computer.MAX_COMPUTER_USER_FILES }, (_, index) => ({
    id: 'folder-file-' + index, name: 'file-' + index + '.txt', content: 'content',
    folder: 'Folder ' + index, updatedAt: index
  }));
  const flags = computer.replaceComputerUserFiles(['keep'], files);
  assert.ok(flags.includes('keep'));
  assert.equal(computer.getComputerUserFiles(flags).length, computer.MAX_COMPUTER_USER_FILES);
  const tooManyFolders = Array.from({ length: computer.MAX_COMPUTER_USER_FILES }, (_, index) => ({
    id: 'too-many-' + index, name: 'file-' + index + '.txt', content: 'content',
    folder: 'Folder ' + index, updatedAt: index
  })).concat([{ id: 'overflow', name: 'overflow.txt', content: 'content', folder: 'Folder 8', updatedAt: 9 }]);
  const unchanged = computer.replaceComputerUserFiles(flags, tooManyFolders);
  assert.deepEqual(unchanged, flags);
  const legacy = computer.replaceComputerUserFiles([], [{ id: 'legacy', name: 'old.txt', content: 'old content', updatedAt: 1 }]);
  assert.equal(computer.getComputerUserFiles(legacy)[0].folder, 'Unfiled');
});
