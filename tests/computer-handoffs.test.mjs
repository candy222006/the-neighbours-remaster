import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/computer-handoffs.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const handoffs = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('computer-to-phone and phone-to-computer handoffs persist independently', () => {
  let flags = ['unrelated'];
  flags = handoffs.addComputerHandoff(flags, 'to-phone', 'Project notes.txt', 'A private project note', 'pc-1', 100);
  assert.ok(flags);
  flags = handoffs.addComputerHandoff(flags, 'to-computer', 'Shopping list', 'Tea, notebooks and soap', 'phone-1', 200);
  assert.ok(flags);
  assert.deepEqual(handoffs.getComputerHandoffs(flags).map(item => [item.direction, item.title]), [
    ['to-phone', 'Project notes.txt'], ['to-computer', 'Shopping list']
  ]);
  assert.ok(flags.includes('unrelated'));
});

test('handoff removal is isolated and malformed payloads are ignored', () => {
  const flags = handoffs.addComputerHandoff(['keep'], 'to-phone', 'Reading notes', 'A few lines', 'read-1', 10);
  assert.ok(flags);
  const removed = handoffs.removeComputerHandoff(flags, 'read-1');
  assert.deepEqual(handoffs.getComputerHandoffs(removed), []);
  assert.ok(removed.includes('keep'));
  assert.deepEqual(handoffs.getComputerHandoffs(['computer-device-handoffs:v1:not-json']), []);
});

test('handoffs enforce count and content limits atomically', () => {
  let flags = [];
  for (let i = 0; i < handoffs.MAX_HANDOFFS; i++) {
    const next = handoffs.addComputerHandoff(flags, 'to-phone', 'File ' + i, 'x'.repeat(100), 'id-' + i, i);
    assert.ok(next);
    flags = next;
  }
  assert.equal(handoffs.addComputerHandoff(flags, 'to-phone', 'Overflow', 'x', 'overflow', 99), null);
  const tooLarge = handoffs.addComputerHandoff([], 'to-computer', 'Large', 'x'.repeat(handoffs.MAX_HANDOFF_BODY + 1), 'large', 1);
  assert.equal(tooLarge, null);
});

test('phone shared view and computer Files support both directions with retained save state', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.ok(main.includes("id: 'shared', label: 'SHARED'"));
  assert.ok(main.includes("id: 'shared', title: 'Shared'"));
  assert.ok(main.includes("function renderPhoneShared()"));
  assert.ok(main.includes("addComputerHandoff(state.flags, 'to-phone'"));
  assert.ok(main.includes("addComputerHandoff(state.flags, 'to-computer'"));
  assert.ok(main.includes("item.direction === 'to-computer'"));
  assert.ok(main.includes("flag.startsWith('computer-device-handoffs:v1:')"));
  assert.ok(main.includes("folder: 'Unfiled'"));
  assert.ok(main.includes("activeComputerFolder === 'All files'"));
});
