import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/public-place-visits.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const visits = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('first public-place visit is recorded without mutating existing save flags', () => {
  const original = ['met-ravi', 'unrelated-flag'];
  const result = visits.recordPublicPlaceVisit('provision', 4, 0, original);
  assert.equal(result.recorded, true);
  assert.equal(result.visitCount, 1);
  assert.deepEqual(original, ['met-ravi', 'unrelated-flag']);
  assert.equal(visits.getPublicPlaceVisitCount('provision', result.flags), 1);
  assert.equal(visits.getPublicPlaceVisitCount('bakery', result.flags), 0);
  const clothing = visits.recordPublicPlaceVisit('clothing-store', 4, 0, result.flags);
  assert.equal(clothing.visitCount, 1);
  assert.equal(visits.getPublicPlaceVisitCount('clothing-store', clothing.flags), 1);
});

test('the same business cannot gain extra visits from reopening during the same in-game period', () => {
  const first = visits.recordPublicPlaceVisit('market', 8, 1, []);
  const reopened = visits.recordPublicPlaceVisit('market', 8, 1, first.flags);
  assert.equal(first.visitCount, 1);
  assert.equal(reopened.recorded, false);
  assert.equal(reopened.visitCount, 1);
  assert.deepEqual(reopened.flags, first.flags);
});

test('a later period or day creates a new visit and replaces compact visit markers', () => {
  const morning = visits.recordPublicPlaceVisit('bakery', 2, 0, ['keep-this']);
  const afternoon = visits.recordPublicPlaceVisit('bakery', 2, 1, morning.flags);
  const nextDay = visits.recordPublicPlaceVisit('bakery', 3, 0, afternoon.flags);
  assert.equal(afternoon.visitCount, 2);
  assert.equal(nextDay.visitCount, 3);
  assert.equal(nextDay.flags.filter(flag => flag.startsWith('public-place-visits:bakery:')).length, 1);
  assert.equal(nextDay.flags.filter(flag => flag.startsWith('public-place-last-visit:bakery:')).length, 1);
  assert.ok(nextDay.flags.includes('keep-this'));
});

test('invalid world coordinates do not create visit records', () => {
  const flags = ['existing'];
  for (const [day, period] of [[-1, 0], [1.5, 0], [1, -1], [1, 4]]) {
    const result = visits.recordPublicPlaceVisit('cafe', day, period, flags);
    assert.equal(result.recorded, false);
    assert.equal(result.visitCount, 0);
    assert.deepEqual(result.flags, flags);
  }
});

test('return callbacks begin on the second visit and are one-shot per interaction per visit', () => {
  const first = visits.recordPublicPlaceVisit('pharmacy', 1, 0, []);
  assert.equal(visits.hasPublicPlaceReturnCallback('sahana', first.visitCount, first.flags), false);
  const second = visits.recordPublicPlaceVisit('pharmacy', 1, 1, first.flags);
  assert.equal(visits.hasPublicPlaceReturnCallback('sahana', second.visitCount, second.flags), false);
  const seen = visits.markPublicPlaceReturnCallback('sahana', second.visitCount, second.flags);
  assert.equal(visits.hasPublicPlaceReturnCallback('sahana', second.visitCount, seen), true);
  assert.equal(visits.hasPublicPlaceReturnCallback('sahana', 3, seen), false);
  const third = visits.recordPublicPlaceVisit('pharmacy', 1, 2, seen);
  assert.equal(third.visitCount, 3);
  assert.equal(visits.hasPublicPlaceReturnCallback('sahana', third.visitCount, third.flags), false);
  const nextSeen = visits.markPublicPlaceReturnCallback('sahana', third.visitCount, third.flags);
  assert.equal(nextSeen.filter(flag => flag.startsWith('public-place-return-callback:sahana:')).length, 1);
  assert.deepEqual(visits.markPublicPlaceReturnCallback('sahana', 3, nextSeen), nextSeen);
});

test('public-place visit history survives the generic save cap and normalizes malformed duplicates', () => {
  const first = visits.recordPublicPlaceVisit('provision', 42, 0, []);
  const second = visits.recordPublicPlaceVisit('provision', 42, 1, first.flags);
  const callbackFlags = visits.markPublicPlaceReturnCallback('provision-ravi', second.visitCount, second.flags);
  const rawFlags = [
    ...Array.from({ length: 520 }, (_, index) => 'older-flag:' + index),
    ...callbackFlags,
    'public-place-visits:provision:1',
    'public-place-visits:unknown-place:99',
    'public-place-visits:bakery:-2',
    'public-place-last-visit:provision:43:0',
    'public-place-last-visit:provision:42:9',
    'public-place-return-callback:bad key:4',
    'public-place-return-callback:invalid-count:1',
    'public-place-visits:provision:',
    'public-place-last-visit:provision::1',
    'public-place-return-callback:empty-count:'
  ];
  const retained = visits.retainPublicPlaceVisitFlags(rawFlags, rawFlags.slice(0, 500), 42);

  assert.equal(visits.getPublicPlaceVisitCount('provision', retained), 2);
  assert.equal(retained.includes('public-place-last-visit:provision:42:1'), true);
  assert.equal(retained.some(flag => flag.includes('unknown-place') || flag.includes('bad key')), false);
  assert.equal(retained.includes('public-place-last-visit:provision:43:0'), false);
  assert.equal(visits.hasPublicPlaceReturnCallback('provision-ravi', 2, retained), true);
  assert.equal(retained.filter(flag => flag.startsWith('public-place-visits:provision:')).length, 1);
  assert.equal(retained.filter(flag => flag.startsWith('public-place-last-visit:provision:')).length, 1);
});

test('public-place return callback retention is bounded and keeps the latest marker per interaction', () => {
  const rawFlags = [
    ...Array.from({ length: 105 }, (_, index) => 'public-place-return-callback:interaction-' + index + ':' + (index + 2)),
    'public-place-return-callback:interaction-0:2',
    'public-place-return-callback:interaction-0:200'
  ];
  const retained = visits.retainPublicPlaceVisitFlags(rawFlags, [], 10);
  const callbacks = retained.filter(flag => flag.startsWith('public-place-return-callback:'));
  assert.equal(callbacks.length, 100);
  assert.ok(callbacks.includes('public-place-return-callback:interaction-0:200'));
});

test('different vendor interactions keep independent return-callback markers', () => {
  const flags = visits.markPublicPlaceReturnCallback('market-produce', 2, []);
  const next = visits.markPublicPlaceReturnCallback('market-spices', 2, flags);
  assert.equal(visits.hasPublicPlaceReturnCallback('market-produce', 2, next), true);
  assert.equal(visits.hasPublicPlaceReturnCallback('market-spices', 2, next), true);
  assert.equal(visits.hasPublicPlaceReturnCallback('market-produce', 3, next), false);
});

test('free-roam daily activities and map entries record visits once per in-game period', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /recordPublicPlaceActivityVisit\(result\.activity\.id\)/);
  assert.match(main, /function recordPublicPlaceMapEntry\(placeId: PublicPlaceId\): void \{\s*if \(state\.world\.locationId !== placeId\) recordPublicPlaceVisitNow\(placeId\);/);
  for (const placeId of ['provision', 'tea', 'bakery', 'pharmacy', 'market', 'cafe', 'clothing-store']) {
    assert.match(main, new RegExp("recordPublicPlaceMapEntry\\('" + placeId + "'\\)"));
    assert.match(main, new RegExp("travelToPlace\\(state\\.world, '" + placeId + "'\\)"));
  }
  assert.match(main, /state\.flags\.includes\('visited-provision'\) \|\| state\.beatId === 'tuesday-shop'/);
  assert.match(main, /function takePublicPlaceReturnCallback\(placeId: PublicPlaceId, interactionKey: string, lines: string\[\]\)/);
});

test('shopkeepers and vendors have contextual return dialogue for repeat visits', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /takePublicPlaceReturnCallback\('provision', 'provision-ravi'/);
  assert.match(main, /takePublicPlaceReturnCallback\('market', 'market-' \+ stall\.id/);
  assert.match(main, /takePublicPlaceReturnCallback\('bakery', 'bakery-kavya'/);
  assert.match(main, /takePublicPlaceReturnCallback\('pharmacy', 'pharmacy-' \+ question/);
  assert.match(main, /takePublicPlaceReturnCallback\('cafe', 'cafe-nikhil'/);
  assert.match(main, /recordJournalEntry\('people', 'A familiar word with /);
  for (const phrase of ['ಮತ್ತೆ ಬಂದಿಯಾ?', 'ಇವತ್ತು tomatoes ಚೆನ್ನಾಗಿವೆ', 'ಇವತ್ತು ಹಸಿ ಮೆಣಸಿನಕಾಯಿ ಸ್ವಲ್ಪ ಖಾರ ಇದೆ', 'ಮತ್ತೆ coffee ಬೇಕಾ?', 'ಮತ್ತೆ ಬಂದಿದ್ದೀರಾ?', 'Still comparing sunscreens?', 'Looking at thermometers again?']) {
    assert.ok(main.includes(phrase), 'missing natural vendor code-switch: ' + phrase);
  }
});


test('Ravi Stores and the tea stall do not replay first-visit arrival copy on revisits', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.ok(main.includes('const PUBLIC_PLACE_ARRIVAL_DETAILS = {'));
  assert.ok(main.includes("returning: 'Browse the shelves or ask Ravi uncle for help.'"));
  assert.ok(main.includes("returning: 'Choose a drink, check the regulars or take a seat.'"));
  assert.ok(main.includes("PUBLIC_PLACE_ARRIVAL_DETAILS.provision[firstStoreVisit ? 'first' : 'returning']"));
  assert.ok(main.includes("PUBLIC_PLACE_ARRIVAL_DETAILS.tea[firstTeaStallVisit ? 'first' : 'returning']"));
  assert.ok(main.includes('PUBLIC_PLACE_ARRIVAL_DETAILS.tea.returning'));
  assert.ok(main.includes("PUBLIC_PLACE_ARRIVAL_DETAILS.provision[firstStoreMapVisit ? 'first' : 'returning']"));
});


test('every daily activity performed inside a public destination updates that destination visit ledger', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const daily = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
  const activityBlock = daily.slice(
    daily.indexOf('export const WORLD_ACTIVITIES: DailyActivity[] = ['),
    daily.indexOf('export const WEEKLY_SCHEDULE:', daily.indexOf('export const WORLD_ACTIVITIES: DailyActivity[] = ['))
  );
  assert.ok(activityBlock.length > 0, 'daily activity registry should be found');
  const activities = [...activityBlock.matchAll(/\{ id: '([^']+)'[^\n]*locationId: '([^']+)'/g)]
    .map(match => ({ id: match[1], locationId: match[2] }));
  const publicPlaces = new Set([
    'provision', 'tea', 'bakery', 'pharmacy', 'market', 'cafe',
    'clothing-store', 'boutique', 'barber-shop', 'boathouse', 'mall'
  ]);
  const mappingBlock = main.match(/const placeByActivity: Record<string, PublicPlaceId> = \{([\s\S]*?)\n  \};/)?.[1];
  assert.ok(mappingBlock, 'public-place activity mapping should exist');
  const mapping = Object.fromEntries([...mappingBlock.matchAll(/'([^']+)': '([^']+)'/g)]
    .map(match => [match[1], match[2]]));
  const missing = activities.filter(activity =>
    publicPlaces.has(activity.locationId) && mapping[activity.id] !== activity.locationId
  );
  assert.deepEqual(missing, [], 'every public-place daily activity should record against its own destination');

  const boatBranch = main.slice(main.indexOf('const boatTrip = BOAT_TRIPS.find'), main.indexOf('const mallExperience =', main.indexOf('const boatTrip = BOAT_TRIPS.find')));
  assert.match(boatBranch, /if \(!purchase\.ok\)[\s\S]*?recordPublicPlaceActivityVisit\(result\.activity\.id\)/,
    'paid boat trips should record the visit only after a successful purchase');
});

test('map entry and an activity in the same period remain one visit, while a later activity period records a return', () => {
  const entered = visits.recordPublicPlaceVisit('boathouse', 11, 0, []);
  const samePeriodActivity = visits.recordPublicPlaceVisit('boathouse', 11, 0, entered.flags);
  const laterActivity = visits.recordPublicPlaceVisit('boathouse', 11, 1, samePeriodActivity.flags);
  assert.equal(entered.visitCount, 1);
  assert.equal(samePeriodActivity.visitCount, 1);
  assert.equal(samePeriodActivity.recorded, false);
  assert.equal(laterActivity.visitCount, 2);
  assert.equal(laterActivity.recorded, true);
});
