import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function transpile(source) {
  return ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
}
const toUrl = source => 'data:text/javascript;base64,' + Buffer.from(source).toString('base64');

const interactionSource = await readFile(new URL('../src/world/interactions.ts', import.meta.url), 'utf8');
const interactionUrl = toUrl(await transpile(interactionSource));
const economySource = await readFile(new URL('../src/story/economy.ts', import.meta.url), 'utf8');
const economyUrl = toUrl(await transpile(economySource.replace(
  "from '../world/interactions'",
  "from '" + interactionUrl + "'"
)));
const wardrobeSource = await readFile(new URL('../src/world/wardrobe.ts', import.meta.url), 'utf8');
const wardrobeUrl = toUrl(await transpile(wardrobeSource));
const storeSource = await readFile(new URL('../src/world/clothing-store.ts', import.meta.url), 'utf8');
const linkedStore = storeSource
  .replace("from '../story/economy'", "from '" + economyUrl + "'")
  .replace("from './wardrobe'", "from '" + wardrobeUrl + "'");
const store = await import(toUrl(await transpile(linkedStore)));
const economy = await import(economyUrl);
const wardrobe = await import(wardrobeUrl);

test('Mitra Garments sells complete affordable outfit sets, not loose bag inventory', () => {
  assert.deepEqual(store.MITRA_GARMENTS_CATALOGUE.map(item => [item.outfitId, item.price]), [
    ['cotton-polo', 299],
    ['monsoon-overshirt', 449],
    ['indigo-weekend', 599]
  ]);
  for (const item of store.MITRA_GARMENTS_CATALOGUE) {
    assert.ok(wardrobe.getWardrobeOutfit(item.outfitId));
  }
});

test('buying an outfit charges the wallet once, records a purchase and adds ownership without equipping', () => {
  const cash = economy.createEconomyState(500);
  const closet = wardrobe.createWardrobeState();
  const result = store.purchaseClothingOutfit(cash, closet, 'cotton-polo');
  assert.equal(result.ok, true);
  assert.equal(result.price, 299);
  assert.equal(result.economy.wallet, 201);
  assert.deepEqual(result.economy.inventory, {});
  assert.equal(result.economy.transactions.length, 1);
  assert.equal(result.economy.transactions[0].description, 'Everyday polo set at Mitra Garments');
  assert.equal(result.economy.transactions[0].amount, -299);
  assert.ok(result.wardrobe.ownedOutfitIds.includes('cotton-polo'));
  assert.equal(result.wardrobe.equippedOutfitId, 'everyday-cotton');
  assert.equal(cash.wallet, 500);
  assert.ok(!closet.ownedOutfitIds.includes('cotton-polo'));
});

test('a purchased outfit cannot be purchased twice', () => {
  const first = store.purchaseClothingOutfit(economy.createEconomyState(1000), wardrobe.createWardrobeState(), 'monsoon-overshirt');
  assert.equal(first.ok, true);
  const second = store.purchaseClothingOutfit(first.economy, first.wardrobe, 'monsoon-overshirt');
  assert.equal(second.ok, false);
  assert.equal(second.reason, 'already-owned');
  assert.equal(second.economy.wallet, first.economy.wallet);
  assert.equal(second.economy.transactions.length, 1);
});

test('insufficient funds leave both wallet and wardrobe unchanged', () => {
  const cash = economy.createEconomyState(200);
  const closet = wardrobe.createWardrobeState();
  const result = store.purchaseClothingOutfit(cash, closet, 'cotton-polo');
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'insufficient-funds');
  assert.equal(result.economy, cash);
  assert.equal(result.wardrobe, closet);
});

test('unknown or premium-only outfit IDs cannot be bought at Mitra Garments', () => {
  const cash = economy.createEconomyState(5000);
  const closet = wardrobe.createWardrobeState();
  for (const id of ['unknown-outfit', 'smart-casual', 'weekend-linen']) {
    const result = store.purchaseClothingOutfit(cash, closet, id);
    assert.equal(result.ok, false);
    assert.equal(result.reason, 'not-for-sale');
    assert.equal(result.economy, cash);
    assert.equal(result.wardrobe, closet);
  }
});

test('clothing purchases persist in the wardrobe save and can be equipped at home', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /wardrobe: normalizeWardrobeState\(candidate\.wardrobe\)/);
  assert.match(main, /state\.wardrobe = purchase\.wardrobe/);
  assert.match(main, /save\(true\)/);
  assert.match(main, /equipOwnedOutfit\(state\.wardrobe, outfit\.id\)/);
});

test('Mitra Garments is discoverable through free-roam and map re-entry uses the existing business visit system', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const daily = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
  assert.match(daily, /id: 'visit-clothing-store'.*locationId: 'home'.*periods: \\['MORNING', 'AFTERNOON', 'EVENING'\\].*blockedByFlag: 'visited-clothing-store'/);
  assert.match(main, /'visit-clothing-store': 'clothing-store'/);
  assert.match(main, /result\.activity\.id === 'visit-clothing-store'.*visited-clothing-store/);
  assert.match(main, /selectedMapLocation === 'clothing-store'/);
  assert.match(main, /recordPublicPlaceMapEntry\('clothing-store'\)/);
  assert.match(main, /renderClothingStore\(\)/);
  assert.match(main, /isPublicPlaceOpen\(place\.id, period\)/);
});


test('Mitra Garments can be discovered from the normal home location, once, at the cost of one period', async () => {
  const source = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
  const world = await import(toUrl(await transpile(source)));
  const morning = { dayIndex: 7, week: 2, periodIndex: 0, locationId: 'home', started: true };
  const available = world.activitiesAt('home', 'MORNING', []);
  assert.ok(available.some(activity => activity.id === 'visit-clothing-store'));
  const visit = world.performDailyActivity(morning, 'visit-clothing-store', []);
  assert.ok(visit);
  assert.equal(visit.activity.locationId, 'home');
  assert.equal(visit.state.periodIndex, 1);
  assert.equal(world.currentWorldPeriod(visit.state), 'AFTERNOON');
  assert.ok(!world.activitiesAt('home', 'AFTERNOON', ['visited-clothing-store']).some(activity => activity.id === 'visit-clothing-store'));
  assert.ok(!world.activitiesAt('clothing-store', 'MORNING', []).some(activity => activity.id === 'visit-clothing-store'));
  const night = { ...morning, periodIndex: 3 };
  assert.equal(world.performDailyActivity(night, 'visit-clothing-store', []), null);
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /result\.activity\.id === 'visit-clothing-store'\) state\.world = travelToPlace\(state\.world, 'clothing-store'\)/);
});
