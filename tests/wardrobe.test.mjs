import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadWardrobe() {
  const source = await readFile(new URL('../src/world/wardrobe.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

test('new games receive a valid starter wardrobe with complete outfit sets', async () => {
  const wardrobe = await loadWardrobe();
  const state = wardrobe.createWardrobeState();
  assert.deepEqual(state.ownedOutfitIds, ['everyday-cotton', 'weekend-linen', 'smart-casual']);
  assert.equal(wardrobe.WARDROBE_OUTFITS.length, 9);
  assert.ok(!state.ownedOutfitIds.includes('tailored-linen'));
  assert.ok(!state.ownedOutfitIds.includes('evening-oxford'));
  assert.ok(!state.ownedOutfitIds.includes('heritage-weave'));
  assert.ok(!state.ownedOutfitIds.includes('cotton-polo'));
  assert.equal(state.equippedOutfitId, 'everyday-cotton');
  assert.ok(state.ownedOutfitIds.every(id => wardrobe.getWardrobeOutfit(id)));
});

test('equipping an owned outfit is free and returns a new immutable state', async () => {
  const wardrobe = await loadWardrobe();
  const state = wardrobe.createWardrobeState();
  const result = wardrobe.equipOwnedOutfit(state, 'weekend-linen');
  assert.equal(result.ok, true);
  assert.equal(result.state.equippedOutfitId, 'weekend-linen');
  assert.equal(state.equippedOutfitId, 'everyday-cotton');
  assert.deepEqual(result.state.ownedOutfitIds, state.ownedOutfitIds);
});

test('unknown and unowned outfits are rejected without mutating state', async () => {
  const wardrobe = await loadWardrobe();
  const state = { ownedOutfitIds: ['everyday-cotton'], equippedOutfitId: 'everyday-cotton' };
  const unknown = wardrobe.equipOwnedOutfit(state, 'made-up-outfit');
  const unowned = wardrobe.equipOwnedOutfit(state, 'smart-casual');
  assert.equal(unknown.ok, false);
  assert.equal(unknown.reason, 'unknown-outfit');
  assert.equal(unowned.ok, false);
  assert.equal(unowned.reason, 'not-owned');
  assert.equal(state.equippedOutfitId, 'everyday-cotton');
});

test('wardrobe normalization rejects unknown IDs, duplicates and unowned equipped outfits', async () => {
  const wardrobe = await loadWardrobe();
  const normalized = wardrobe.normalizeWardrobeState({
    ownedOutfitIds: ['weekend-linen', 'weekend-linen', 'unknown', 4],
    equippedOutfitId: 'smart-casual'
  });
  assert.deepEqual(normalized.ownedOutfitIds, ['everyday-cotton', 'weekend-linen']);
  assert.equal(normalized.equippedOutfitId, 'everyday-cotton');
  assert.deepEqual(wardrobe.normalizeWardrobeState(null), wardrobe.createWardrobeState());
});

test('save v11 preserves legacy slot migration and supplies wardrobe defaults to older saves', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /version: 11/);
  assert.match(main, /SLOT_KEY_PREFIX = 'neighbours-remaster-slot-v11-'/);
  assert.match(main, /PREVIOUS_SLOT_KEY_PREFIXES = \['neighbours-remaster-slot-v10-', 'neighbours-remaster-slot-v9-', 'neighbours-remaster-slot-v8-'\]/);
  assert.match(main, /wardrobe: normalizeWardrobeState\(candidate\.wardrobe\)/);
});

test('wardrobe preview remains first-person and does not add a player avatar', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /id="wardrobe-modal"/);
  assert.match(main, /id="wardrobe-outfits"/);
  assert.match(main, /function renderWardrobe\(/);
  assert.match(main, /function openWardrobe\(/);
  assert.match(main, /function closeWardrobe\(/);
  assert.match(main, /wardrobeReturnFocus/);
  assert.match(main, /openModals\[openModals\.length - 1\]/);
  assert.match(main, /performHomeAction\(action\.id, selected, button\)/);
  assert.doesNotMatch(main, /wardrobe-avatar|third-person-player/);
});


test('wardrobe modal receives focus, restores its trigger and closes before the room explorer on Escape', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.ok(main.includes('wardrobeReturnFocus = trigger'));
  assert.ok(main.includes("wardrobe-modal button[data-close="));
  assert.ok(main.includes('function closeWardrobe(): void'));
  assert.ok(main.includes('if (wardrobeReturnFocus?.isConnected) wardrobeReturnFocus.focus()'));
  assert.ok(main.includes("const openModal = openModals[openModals.length - 1]"));
  assert.ok(main.includes("if (button.dataset.close === 'wardrobe-modal') { closeWardrobe(); return; }"));
  assert.ok(main.includes("if (modal.id === 'wardrobe-modal') { closeWardrobe(); return; }"));
});
