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

test('save-slot migration prefers v11 over v10, v9 and v8, while preserving current slots', async () => {
  const { copyForwardSaveSlots } = await loadSaveSlots();
  const values = new Map([
    ['v11-slot-1', 'version-eleven-save'],
    ['v10-slot-1', 'version-ten-save'],
    ['v9-slot-1', 'version-nine-save'],
    ['v8-slot-1', 'older-version-eight-save'],
    ['v9-slot-2', 'version-nine-only-save'],
    ['v8-slot-2', 'version-eight-only-save'],
    ['v12-slot-3', 'already-current-save'],
    ['v11-slot-3', 'must-not-overwrite-current-save'],
    ['v8-slot-4', 'version-eight-only-save']
  ]);
  const storage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };

  copyForwardSaveSlots(storage, ['slot-1', 'slot-2', 'slot-3', 'slot-4'], 'v12-', ['v11-', 'v10-', 'v9-', 'v8-']);

  assert.equal(values.get('v12-slot-1'), 'version-eleven-save');
  assert.equal(values.get('v12-slot-2'), 'version-nine-only-save');
  assert.equal(values.get('v12-slot-3'), 'already-current-save');
  assert.equal(values.get('v12-slot-4'), 'version-eight-only-save');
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

test('save writes report storage failures instead of silently succeeding', async () => {
  const { writeSaveSlot } = await loadSaveSlots();
  const values = new Map();
  const storage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };

  assert.equal(writeSaveSlot(storage, 'slot-a', 'active-slot', 'slot-a', 'save-data'), true);
  assert.equal(values.get('slot-a'), 'save-data');
  assert.equal(values.get('active-slot'), 'slot-a');

  const blockedSaveStorage = {
    getItem: () => null,
    setItem: (key) => {
      if (key === 'slot-a') throw new Error('quota exceeded');
    }
  };
  assert.equal(writeSaveSlot(blockedSaveStorage, 'slot-a', 'active-slot', 'slot-a', 'save-data'), false);

  const blockedMarkerStorage = {
    getItem: () => null,
    setItem: (key, value) => {
      if (key === 'active-slot') throw new Error('storage unavailable');
      values.set(key, value);
    }
  };
  assert.equal(writeSaveSlot(blockedMarkerStorage, 'slot-b', 'active-slot', 'slot-b', 'other-save'), true);
  assert.equal(values.get('slot-b'), 'other-save');
});

test('save-slot UI only reports success after a save payload is stored', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const saveStart = main.indexOf('function save(quiet = false): boolean');
  const saveEnd = main.indexOf('function restoreSave', saveStart);
  const save = main.slice(saveStart, saveEnd);
  assert.match(save, /if \(!stored\)[\s\S]*?return false/);
  assert.match(save, /return true/);

  const saveToSlotStart = main.indexOf('function saveToSlot(id: string): void');
  const saveToSlotEnd = main.indexOf('function loadSlot', saveToSlotStart);
  const saveToSlot = main.slice(saveToSlotStart, saveToSlotEnd);
  assert.match(saveToSlot, /if \(!save\(true\)\)/);
  assert.ok(saveToSlot.indexOf('if (!save(true))') < saveToSlot.indexOf("toast('Current story saved to "));
});

test('startup save recovery tries other slots and older legacy keys after an invalid save', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const loadStart = main.indexOf('function load(): boolean');
  const loadEnd = main.indexOf('type SaveSlotDetails', loadStart);
  const load = main.slice(loadStart, loadEnd);
  assert.match(load, /const orderedSlotIds = \[activeSlotId, \.\.\.slotIds\.filter/);
  assert.match(load, /if \(candidate && restoreSave\(candidate\)\)/);
  assert.match(load, /for \(const key of LEGACY_SAVE_KEYS\)/);
  assert.ok(load.indexOf('for (const id of orderedSlotIds)') < load.indexOf('for (const key of LEGACY_SAVE_KEYS)'));
});

test('save-slot summaries catch blocked storage reads and mark the slot unavailable', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const detailsStart = main.indexOf('function getSaveSlotDetails');
  const detailsEnd = main.indexOf('function getCurrentGameDate', detailsStart);
  const details = main.slice(detailsStart, detailsEnd);
  assert.match(details, /try \{[\s\S]*localStorage\.getItem/);
  assert.match(details, /unreadable: true/);
  assert.match(main, /details\?\.unreadable \? 'UNAVAILABLE'/);
});

test('startup can restore older versioned slot keys when migration copying is blocked', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const loadStart = main.indexOf('function load(): boolean');
  const loadEnd = main.indexOf('type SaveSlotDetails', loadStart);
  const load = main.slice(loadStart, loadEnd);
  assert.match(load, /try \{[\s\S]*copyForwardSaveSlots/);
  assert.match(load, /for \(const prefix of PREVIOUS_SLOT_KEY_PREFIXES\)/);
  assert.match(load, /localStorage\.getItem\(prefix \+ id\)/);
  assert.ok(load.indexOf('for (const prefix of PREVIOUS_SLOT_KEY_PREFIXES)') < load.indexOf('for (const key of LEGACY_SAVE_KEYS)'));
});
