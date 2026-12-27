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
const marketSource = await readFile(new URL('../src/world/market.ts', import.meta.url), 'utf8');
const marketUrl = toUrl(await transpile(marketSource));
const pharmacySource = await readFile(new URL('../src/world/pharmacy.ts', import.meta.url), 'utf8');
const pharmacyUrl = toUrl(await transpile(pharmacySource));
const economySource = await readFile(new URL('../src/story/economy.ts', import.meta.url), 'utf8');
const linkedEconomy = economySource
  .replace("from '../world/interactions'", "from '" + interactionUrl + "'")
  .replace("from '../world/market'", "from '" + marketUrl + "'")
  .replace("from '../world/pharmacy'", "from '" + pharmacyUrl + "'");
const economyUrl = toUrl(await transpile(linkedEconomy));
const boatingSource = await readFile(new URL('../src/world/boating.ts', import.meta.url), 'utf8');
const boating = await import(toUrl(await transpile(boatingSource.replace(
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

test('rowboat outings offer three quiet routes at fixed fares', () => {
  assert.deepEqual(boating.BOAT_TRIPS.map(item => [item.id, item.price]), [
    ['shoreline-loop', 80], ['reed-bed-drift', 100], ['lake-circuit', 140]
  ]);
});

test('a boat trip records its fare in the shared economy ledger and survives normalization', () => {
  const original = economy.createEconomyState(500);
  const result = boating.purchaseBoatTrip(original, 'reed-bed-drift');
  assert.equal(result.ok, true);
  assert.equal(result.economy.wallet, 400);
  assert.equal(result.economy.transactions.length, 1);
  assert.equal(result.economy.transactions[0].amount, -100);
  assert.equal(result.economy.transactions[0].description, 'Reed-bed birdwatching drift at Lakeside Boathouse');
  const restored = economy.normalizeEconomyState(JSON.parse(JSON.stringify(result.economy)));
  assert.equal(restored.wallet, 400);
  assert.deepEqual(restored.transactions, result.economy.transactions);
  assert.equal(original.wallet, 500);
});

test('unknown and unaffordable trips do not change the wallet or spending ledger', () => {
  const original = economy.createEconomyState(30);
  const unknown = boating.purchaseBoatTrip(original, 'speedboat');
  assert.equal(unknown.ok, false);
  assert.equal(unknown.reason, 'unknown-trip');
  const unaffordable = boating.purchaseBoatTrip(original, 'shoreline-loop');
  assert.equal(unaffordable.ok, false);
  assert.equal(unaffordable.reason, 'insufficient-funds');
  assert.equal(original.wallet, 30);
  assert.deepEqual(original.transactions, []);
});

test('boathouse discovery is reachable from home and each rowing outing consumes one period', () => {
  const morningHome = { dayIndex: 7, week: 2, periodIndex: 0, locationId: 'home', started: true };
  assert.ok(daily.activitiesAt('home', 'MORNING', []).some(item => item.id === 'visit-boathouse'));
  const discovery = daily.performDailyActivity(morningHome, 'visit-boathouse', []);
  assert.ok(discovery);
  assert.equal(discovery.state.periodIndex, 1);
  assert.equal(discovery.activity.locationId, 'home');
  assert.ok(!daily.activitiesAt('home', 'AFTERNOON', ['visited-boathouse']).some(item => item.id === 'visit-boathouse'));
  const afternoonAtBoathouse = { ...discovery.state, locationId: 'boathouse' };
  const rides = daily.activitiesAt('boathouse', 'AFTERNOON', ['visited-boathouse']);
  assert.deepEqual(rides.map(item => item.id), ['boat-shoreline-loop', 'boat-reed-bed-drift', 'boat-lake-circuit']);
  const ride = daily.performDailyActivity(afternoonAtBoathouse, 'boat-shoreline-loop', ['visited-boathouse']);
  assert.ok(ride);
  assert.equal(ride.state.periodIndex, 2);
  assert.equal(daily.currentWorldPeriod(ride.state), 'EVENING');
  assert.equal(daily.activitiesAt('boathouse', 'EVENING', ['visited-boathouse']).length, 0);
});

test('boathouse hours, map re-entry, save-backed visit tracking and compact layout are wired', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.equal(places.getTownLocation('boathouse').access, 'enterable');
  assert.equal(daily.isPublicPlaceOpen('boathouse', 'MORNING'), true);
  assert.equal(daily.isPublicPlaceOpen('boathouse', 'AFTERNOON'), true);
  assert.equal(daily.isPublicPlaceOpen('boathouse', 'EVENING'), false);
  assert.match(main, /result\.activity\.id === 'visit-boathouse'.*visited-boathouse/);
  assert.match(main, /'visit-boathouse': 'boathouse'/);
  assert.match(main, /if \(firstVisitDestination\) state\.world = travelToPlace\(state\.world, firstVisitDestination\)/);
  assert.match(main, /recordPublicPlaceMapEntry\('boathouse'\)/);
  assert.match(main, /isPublicPlaceOpen\('boathouse', currentWorldPeriod\(state\.world\)\)/);
  assert.match(main, /const boatTrip = BOAT_TRIPS\.find/);
  assert.match(main, /state\.economy = purchase\.economy/);
  assert.match(main, /id="boathouse-modal"/);
  assert.match(css, /@media\(max-height:520px\) and \(min-width:701px\)/);
  assert.match(css, /@media\(max-width:700px\)/);
});
