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

test('new games begin with three practical outfits and one equipped everyday outfit', async () => {
  const { createInitialWardrobeState, getOwnedWardrobeOutfits } = await loadWardrobe();
  const state = createInitialWardrobeState();
  assert.deepEqual(state.ownedOutfitIds, ['home-cotton-set', 'everyday-shirt', 'weekend-casual']);
  assert.equal(state.equippedOutfitId, 'everyday-shirt');
  assert.equal(getOwnedWardrobeOutfits(state).length, 3);
});

test('wardrobe normalisation safely defaults old saves and rejects unknown or unowned selections', async () => {
  const { normalizeWardrobeState } = await loadWardrobe();
  assert.equal(normalizeWardrobeState(undefined).equippedOutfitId, 'everyday-shirt');
  const state = normalizeWardrobeState({
    ownedOutfitIds: ['tailored-kurta-set', 'unknown-item', 'tailored-kurta-set'],
    equippedOutfitId: 'unknown-item'
  });
  assert.deepEqual(state.ownedOutfitIds, ['home-cotton-set', 'everyday-shirt', 'weekend-casual', 'tailored-kurta-set']);
  assert.equal(state.equippedOutfitId, 'everyday-shirt');
});

test('only owned catalogue outfits can be equipped and purchased outfits can be added once', async () => {
  const { createInitialWardrobeState, equipWardrobeOutfit, addWardrobeOutfit } = await loadWardrobe();
  const initial = createInitialWardrobeState();
  assert.equal(equipWardrobeOutfit(initial, 'tailored-kurta-set'), null);
  const withPurchase = addWardrobeOutfit(initial, 'tailored-kurta-set');
  assert.ok(withPurchase);
  assert.equal(addWardrobeOutfit(withPurchase, 'tailored-kurta-set'), null);
  const equipped = equipWardrobeOutfit(withPurchase, 'tailored-kurta-set');
  assert.equal(equipped?.equippedOutfitId, 'tailored-kurta-set');
  assert.equal(initial.equippedOutfitId, 'everyday-shirt');
  assert.equal(addWardrobeOutfit(initial, 'not-a-real-outfit'), null);
});

test('wardrobe is persisted per save and opened from the bedroom wardrobe hotspot', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const rooms = await readFile(new URL('../src/world/home-rooms.ts', import.meta.url), 'utf8');
  assert.match(main, /wardrobe: WardrobeState/);
  assert.match(main, /wardrobe: createInitialWardrobeState\(\)/);
  assert.match(main, /wardrobe: normalizeWardrobeState\(candidate\.wardrobe\)/);
  assert.match(main, /state\.wardrobe = updated/);
  assert.match(rooms, /id: 'bedroom-wardrobe'[\s\S]*id: 'wardrobe'/);
});

test('future clothing-store catalogue entries have valid prices and clear shop ownership', async () => {
  const { WARDROBE_OUTFITS } = await loadWardrobe();
  const ids = WARDROBE_OUTFITS.map(outfit => outfit.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const outfit of WARDROBE_OUTFITS) {
    assert.ok(outfit.name.trim().length > 0);
    assert.ok(outfit.description.trim().length > 30);
    assert.ok(Number.isSafeInteger(outfit.price) && outfit.price >= 0);
    if (outfit.shop === 'starter') assert.equal(outfit.price, 0);
    else assert.ok(outfit.price > 0);
  }
  assert.ok(WARDROBE_OUTFITS.some(outfit => outfit.shop === 'everyday-store'));
  assert.ok(WARDROBE_OUTFITS.some(outfit => outfit.shop === 'premium-boutique'));
});
