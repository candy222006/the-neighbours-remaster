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
const marketSource = await readFile(new URL('../src/world/market.ts', import.meta.url), 'utf8');
const marketUrl = toUrl(await transpile(marketSource));
const pharmacySource = await readFile(new URL('../src/world/pharmacy.ts', import.meta.url), 'utf8');
const pharmacyUrl = toUrl(await transpile(pharmacySource));
const linkedEconomy = economySource
  .replace("from '../world/interactions'", "from '" + interactionUrl + "'")
  .replace("from '../world/market'", "from '" + marketUrl + "'")
  .replace("from '../world/pharmacy'", "from '" + pharmacyUrl + "'");
const economyUrl = toUrl(await transpile(linkedEconomy));
const wardrobeSource = await readFile(new URL('../src/world/wardrobe.ts', import.meta.url), 'utf8');
const wardrobeUrl = toUrl(await transpile(wardrobeSource));
const storeSource = await readFile(new URL('../src/world/clothing-store.ts', import.meta.url), 'utf8');
const linkedStore = storeSource
  .replace("from '../story/economy'", "from '" + economyUrl + "'")
  .replace("from './wardrobe'", "from '" + wardrobeUrl + "'");
const store = await import(toUrl(await transpile(linkedStore)));
const economy = await import(economyUrl);
const wardrobe = await import(wardrobeUrl);
const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
const placesUrl = toUrl(await transpile(placesSource));
const places = await import(placesUrl);
const dailySource = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
const linkedDaily = dailySource.replace("from './places'", "from '" + placesUrl + "'");
const daily = await import(toUrl(await transpile(linkedDaily)));

test('the premium boutique is a separate higher-tier catalogue of complete outfits', () => {
  assert.deepEqual(store.PREMIUM_BOUTIQUE_CATALOGUE.map(item => [item.outfitId, item.price]), [
    ['tailored-linen', 699],
    ['evening-oxford', 899],
    ['heritage-weave', 1199]
  ]);
  assert.ok(store.PREMIUM_BOUTIQUE_CATALOGUE.every(item => wardrobe.getWardrobeOutfit(item.outfitId)));
  assert.ok(store.PREMIUM_BOUTIQUE_CATALOGUE.every(item => item.price > Math.max(...store.MITRA_GARMENTS_CATALOGUE.map(entry => entry.price))));
});

test('boutique purchase atomically charges wallet and adds ownership without auto-equipping or adding bag inventory', () => {
  const cash = economy.createEconomyState(1200);
  const closet = wardrobe.createWardrobeState();
  const result = store.purchaseBoutiqueOutfit(cash, closet, 'tailored-linen');
  assert.equal(result.ok, true);
  assert.equal(result.price, 699);
  assert.equal(result.economy.wallet, 501);
  assert.deepEqual(result.economy.inventory, {});
  assert.equal(result.economy.transactions.length, 1);
  assert.equal(result.economy.transactions[0].amount, -699);
  assert.equal(result.economy.transactions[0].description, 'Tailored linen set at The Premium Boutique');
  assert.ok(result.wardrobe.ownedOutfitIds.includes('tailored-linen'));
  assert.equal(result.wardrobe.equippedOutfitId, 'everyday-cotton');
  assert.equal(cash.wallet, 1200);
  assert.ok(!closet.ownedOutfitIds.includes('tailored-linen'));
});

test('boutique rejects duplicates, unknown IDs and insufficient funds without partial mutation', () => {
  const cash = economy.createEconomyState(500);
  const closet = wardrobe.createWardrobeState();
  const poor = store.purchaseBoutiqueOutfit(cash, closet, 'tailored-linen');
  const unknown = store.purchaseBoutiqueOutfit(cash, closet, 'not-an-outfit');
  assert.equal(poor.ok, false);
  assert.equal(poor.reason, 'insufficient-funds');
  assert.equal(poor.economy, cash);
  assert.equal(poor.wardrobe, closet);
  assert.equal(unknown.ok, false);
  assert.equal(unknown.reason, 'not-for-sale');
  const first = store.purchaseBoutiqueOutfit(economy.createEconomyState(1500), closet, 'evening-oxford');
  const duplicate = store.purchaseBoutiqueOutfit(first.economy, first.wardrobe, 'evening-oxford');
  assert.equal(duplicate.ok, false);
  assert.equal(duplicate.reason, 'already-owned');
  assert.equal(duplicate.economy.wallet, first.economy.wallet);
  assert.equal(duplicate.economy.transactions.length, 1);
});

test('Mitra Garments cannot sell premium boutique outfits and the boutique cannot sell everyday sets', () => {
  const cash = economy.createEconomyState(5000);
  const closet = wardrobe.createWardrobeState();
  for (const id of ['tailored-linen', 'evening-oxford', 'heritage-weave']) {
    assert.equal(store.purchaseClothingOutfit(cash, closet, id).reason, 'not-for-sale');
  }
  assert.equal(store.purchaseBoutiqueOutfit(cash, closet, 'cotton-polo').reason, 'not-for-sale');
});

test('the boutique is registered, enterable and open only during daytime business periods', () => {
  const boutique = places.getTownLocation('boutique');
  assert.equal(boutique.name, 'The Premium Boutique');
  assert.equal(boutique.access, 'enterable');
  assert.ok(places.getEnterableTownLocations().some(place => place.id === 'boutique'));
  for (const period of ['MORNING', 'AFTERNOON', 'EVENING']) assert.equal(daily.isPublicPlaceOpen('boutique', period), true);
  assert.equal(daily.isPublicPlaceOpen('boutique', 'NIGHT'), false);
});

test('first boutique discovery starts at home, costs one period and enables repeat browsing inside', async () => {
  const morning = { dayIndex: 7, week: 2, periodIndex: 0, locationId: 'home', started: true };
  const visit = daily.performDailyActivity(morning, 'visit-boutique', []);
  assert.ok(visit);
  assert.equal(visit.activity.locationId, 'home');
  assert.equal(visit.state.periodIndex, 1);
  assert.equal(daily.currentWorldPeriod(visit.state), 'AFTERNOON');
  assert.ok(!daily.activitiesAt('home', 'AFTERNOON', ['visited-boutique']).some(item => item.id === 'visit-boutique'));
  assert.ok(daily.activitiesAt('boutique', 'AFTERNOON', ['visited-boutique']).some(item => item.id === 'browse-boutique'));
  assert.equal(daily.performDailyActivity({ ...morning, periodIndex: 3 }, 'visit-boutique', []), null);
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /result\.activity\.id === 'visit-boutique'.*visited-boutique/);
  assert.match(main, /'visit-boutique': 'boutique'/);
  assert.match(main, /selectedMapLocation === 'boutique'/);
  assert.match(main, /recordPublicPlaceMapEntry\('boutique'\)/);
  assert.match(main, /renderBoutique\(\)/);
  assert.match(main, /purchaseBoutiqueOutfit\(state\.economy, state\.wardrobe, item\.outfitId\)/);
  assert.match(main, /state\.wardrobe = purchase\.wardrobe/);
  assert.match(main, /state\.economy = purchase\.economy/);
  assert.match(main, /id="boutique-modal"/);
});
