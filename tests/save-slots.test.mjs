import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadSaveSlots() {
  const source = await readFile(new URL('../src/world/save-slots.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

test('save-slot migration prefers v10 over v9 and v8, while preserving current slots', async () => {
  const { copyForwardSaveSlots } = await loadSaveSlots();
  const values = new Map([
    ['v10-slot-1', 'version-ten-save'],
    ['v9-slot-1', 'version-nine-save'],
    ['v8-slot-1', 'older-version-eight-save'],
    ['v9-slot-2', 'version-nine-only-save'],
    ['v8-slot-2', 'version-eight-only-save'],
    ['v11-slot-3', 'already-current-save'],
    ['v10-slot-3', 'must-not-overwrite-current-save'],
    ['v8-slot-4', 'version-eight-only-save']
  ]);
  const storage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };

  copyForwardSaveSlots(storage, ['slot-1', 'slot-2', 'slot-3', 'slot-4'], 'v11-', ['v10-', 'v9-', 'v8-']);

  assert.equal(values.get('v11-slot-1'), 'version-ten-save');
  assert.equal(values.get('v11-slot-2'), 'version-nine-only-save');
  assert.equal(values.get('v11-slot-3'), 'already-current-save');
  assert.equal(values.get('v11-slot-4'), 'version-eight-only-save');
  assert.equal(values.get('v10-slot-1'), 'version-ten-save');
  assert.equal(values.get('v9-slot-1'), 'version-nine-save');
  assert.equal(values.get('v8-slot-1'), 'older-version-eight-save');
});

test('the main save loader delegates slot copying to the tested migration helper', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /copyForwardSaveSlots\(localStorage, slotIds, SLOT_KEY_PREFIX, PREVIOUS_SLOT_KEY_PREFIXES\)/);
});


test('save restoration and save-slot previews use the same legacy calendar reconciliation', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.equal(
    main.split('reconcileWorldCalendar(normalizeWorldState(candidate.world))').length - 1,
    2,
    'restoreSave and save-slot summaries must use the same calendar recovery rule'
  );
});
