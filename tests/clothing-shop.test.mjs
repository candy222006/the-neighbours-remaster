import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

function startingState() {
  return {
    economy: { wallet: 500, inventory: { soap: 1 }, transactions: [] },
    wardrobe: { ownedOutfitIds: ['everyday-cotton'], equippedOutfitId: 'everyday-cotton' }
  };
}

test('clothing shop purchase atomically charges the wallet and adds one complete outfit to wardrobe', async () => {
  const shop = await loadModule('src/world/clothing-shop.ts');
  const state = startingState();
  const result = shop.purchaseClothingOutfit(state.economy, state.wardrobe, 'weekend-linen');
  assert.equal(result.ok, true);
  assert.equal(result.economy.wallet, 280);
  assert.deepEqual(result.economy.inventory, { soap: 1 });
  assert.equal(result.economy.transactions.length, 1);
  assert.equal(result.economy.transactions[0].amount, -220);
  assert.deepEqual(result.wardrobe.ownedOutfitIds, ['everyday-cotton', 'weekend-linen']);
  assert.equal(state.economy.wallet, 500);
  assert.deepEqual(state.wardrobe.ownedOutfitIds, ['everyday-cotton']);
});

test('clothing shop rejects duplicate ownership without charging twice', async () => {
  const shop = await loadModule('src/world/clothing-shop.ts');
  const state = startingState();
  const first = shop.purchaseClothingOutfit(state.economy, state.wardrobe, 'weekend-linen');
  const second = shop.purchaseClothingOutfit(first.economy, first.wardrobe, 'weekend-linen');
  assert.equal(second.ok, false);
  assert.equal(second.reason, 'already-owned');
  assert.equal(second.economy.wallet, 280);
  assert.equal(second.economy.transactions.length, 1);
});

test('clothing shop rejects insufficient funds and unknown outfits without partial mutation', async () => {
  const shop = await loadModule('src/world/clothing-shop.ts');
  const state = startingState();
  const poor = shop.purchaseClothingOutfit({ ...state.economy, wallet: 10 }, state.wardrobe, 'weekend-linen');
  const unknown = shop.purchaseClothingOutfit(state.economy, state.wardrobe, 'not-a-real-outfit');
  assert.equal(poor.ok, false);
  assert.equal(poor.reason, 'insufficient-funds');
  assert.equal(unknown.ok, false);
  assert.equal(unknown.reason, 'unknown-outfit');
  assert.equal(poor.economy.wallet, 10);
  assert.equal(unknown.economy.wallet, 500);
  assert.deepEqual(state.wardrobe.ownedOutfitIds, ['everyday-cotton']);
});

test('clothing shop is a registered enterable town destination open in the three daytime periods', async () => {
  const places = await loadModule('src/world/places.ts');
  const loop = await loadModule('src/world/daily-loop.ts');
  const shop = places.getTownLocation('clothing-shop');
  assert.equal(shop.access, 'enterable');
  assert.ok(places.getEnterableTownLocations().some(place => place.id === 'clothing-shop'));
  assert.equal(loop.isPublicPlaceOpen('clothing-shop', 'MORNING'), true);
  assert.equal(loop.isPublicPlaceOpen('clothing-shop', 'AFTERNOON'), true);
  assert.equal(loop.isPublicPlaceOpen('clothing-shop', 'EVENING'), true);
  assert.equal(loop.isPublicPlaceOpen('clothing-shop', 'NIGHT'), false);
  assert.ok(loop.activitiesAt('clothing-shop', 'AFTERNOON', []).some(activity => activity.id === 'visit-clothing-shop'));
});

test('clothing shop UI remains first-person and sends purchases to wardrobe rather than bag inventory', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /id="clothing-shop-modal"/);
  assert.match(main, /purchaseClothingOutfit\(state\.economy, state\.wardrobe, selectedClothingOutfitId\)/);
  assert.match(main, /state\.wardrobe = result\.wardrobe/);
  assert.match(main, /state\.economy = result\.economy/);
  assert.match(main, /selected\.id === 'clothing-shop' && canVisitClothingShop/);
  assert.match(main, /openClothingShop\(\$<HTMLButtonElement>\('#map-button'\)\)/);
  assert.doesNotMatch(main, /state\.economy\.inventory\[.*clothing/);
});
