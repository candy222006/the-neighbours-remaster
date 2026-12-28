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
const barberSource = await readFile(new URL('../src/world/barber-shop.ts', import.meta.url), 'utf8');
const barber = await import(toUrl(await transpile(barberSource.replace(
  "from '../story/economy'",
  "from '" + economyUrl + "'"
))));
const economy = await import(economyUrl);
const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
const placesUrl = toUrl(await transpile(placesSource));
const places = await import(placesUrl);
const dailySource = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
const linkedDaily = dailySource.replace("from './places'", "from '" + placesUrl + "'");
const daily = await import(toUrl(await transpile(linkedDaily)));

test('barber menu offers a haircut, beard trim and wash at modest fixed prices', () => {
  assert.deepEqual(barber.BARBER_SERVICES.map(item => [item.id, item.price, item.timeCost]), [
    ['haircut', 120, 1], ['beard-trim', 80, 1], ['hair-wash', 60, 1]
  ]);
});

test('a barber service records one expense and survives economy normalization', () => {
  const original = economy.createEconomyState(500);
  const result = barber.purchaseBarberService(original, 'haircut');
  assert.equal(result.ok, true);
  assert.equal(result.economy.wallet, 380);
  assert.equal(result.economy.transactions.length, 1);
  assert.equal(result.economy.transactions[0].amount, -120);
  assert.equal(result.economy.transactions[0].description, 'Haircut at The Corner Barber');
  const restored = economy.normalizeEconomyState(JSON.parse(JSON.stringify(result.economy)));
  assert.equal(restored.wallet, 380);
  assert.deepEqual(restored.transactions, result.economy.transactions);
  assert.equal(original.wallet, 500);
});

test('unknown and unaffordable barber services do not change the wallet or ledger', () => {
  const original = economy.createEconomyState(20);
  const unknown = barber.purchaseBarberService(original, 'colour');
  assert.equal(unknown.ok, false);
  assert.equal(unknown.reason, 'unknown-service');
  const unaffordable = barber.purchaseBarberService(original, 'haircut');
  assert.equal(unaffordable.ok, false);
  assert.equal(unaffordable.reason, 'insufficient-funds');
  assert.equal(original.wallet, 20);
  assert.deepEqual(original.transactions, []);
});

test('barber first discovery is reachable from home, costs one period and closes at night', () => {
  const morning = { dayIndex: 7, week: 2, periodIndex: 0, locationId: 'home', started: true };
  assert.ok(daily.activitiesAt('home', 'MORNING', []).some(item => item.id === 'visit-barber-shop'));
  const firstVisit = daily.performDailyActivity(morning, 'visit-barber-shop', []);
  assert.ok(firstVisit);
  assert.equal(firstVisit.state.periodIndex, 1);
  assert.equal(firstVisit.activity.locationId, 'home');
  assert.ok(!daily.activitiesAt('home', 'AFTERNOON', ['visited-barber-shop']).some(item => item.id === 'visit-barber-shop'));
  assert.equal(daily.isPublicPlaceOpen('barber-shop', 'MORNING'), true);
  assert.equal(daily.isPublicPlaceOpen('barber-shop', 'EVENING'), true);
  assert.equal(daily.isPublicPlaceOpen('barber-shop', 'NIGHT'), false);
});

test('map re-entry, save compatibility and compact landscape layout are wired', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(main, /result\.activity\.id === 'visit-barber-shop'.*visited-barber-shop/);
  assert.match(main, /'visit-barber-shop': 'barber-shop'/);
  assert.match(main, /if \(firstVisitDestination\) state\.world = travelToPlace\(state\.world, firstVisitDestination\)/);
  assert.match(main, /recordPublicPlaceMapEntry\('barber-shop'\)/);
  assert.ok(main.includes("const canVisitBarberShop = state.flags.includes('visited-barber-shop')"));
  assert.ok(main.includes("!(selected.id === 'barber-shop' && canVisitBarberShop)"));
  assert.match(main, /isPublicPlaceOpen\('barber-shop', currentWorldPeriod\(state\.world\)\)/);
  assert.match(main, /state\.economy = purchase\.economy/);
  assert.match(main, /state\.version = 11/);
  assert.match(main, /economy: normalizeEconomyState\(candidate\.economy\)/);
  assert.match(main, /const restoredFlags = retainHomeKeepsakeFlags\(rawFlags, retainHomePlantCareFlags\(rawFlags, retainFreelanceCompletionFlags\(/);
  assert.match(css, /@media\(max-height:520px\) and \(min-width:701px\)/);
  assert.match(css, /@media\(max-width:700px\)/);
});

test('successful barber services consume one period only after payment and close at night', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const start = main.indexOf('function renderBarberShop(): void');
  const end = main.indexOf('function renderBoutique(): void', start);
  const renderer = main.slice(start, end);
  const purchase = renderer.indexOf('const purchase = purchaseBarberService');
  const success = renderer.indexOf('state.economy = purchase.economy', purchase);
  const time = renderer.indexOf('advanceWorldTimeWithinNeighbourHomeVisit()', success);
  const history = renderer.indexOf('state.history.push(serviceDay', time);
  assert.ok(purchase >= 0 && success > purchase && time > success && history > time);
  assert.match(renderer, /for \(let period = 0; period < purchase\.service\.timeCost; period \+= 1\)/);
  assert.match(renderer, /if \(!isPublicPlaceOpen\('barber-shop', currentWorldPeriod\(state\.world\)\)\)/);
  assert.match(renderer, /\$\('#barber-shop-modal'\)\.hidden = true/);
  assert.match(renderer, /if \(!purchase\.ok\)[\s\S]*?return;/);
});
