import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  let javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  if (path.endsWith('daily-loop.ts')) {
    const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
    const placesJavascript = ts.transpileModule(placesSource, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
    }).outputText;
    const placesUrl = 'data:text/javascript;base64,' + Buffer.from(placesJavascript).toString('base64');
    javascript = javascript.replaceAll("'./places'", JSON.stringify(placesUrl));
    javascript = javascript.replaceAll('"./places"', JSON.stringify(placesUrl));
    const calendarSource = await readFile(new URL('../src/world/calendar.ts', import.meta.url), 'utf8');
    const calendarJavascript = ts.transpileModule(calendarSource, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
    }).outputText;
    const calendarUrl = 'data:text/javascript;base64,' + Buffer.from(calendarJavascript).toString('base64');
    javascript = javascript.replaceAll("'./calendar'", JSON.stringify(calendarUrl));
    javascript = javascript.replaceAll('"./calendar"', JSON.stringify(calendarUrl));
  }
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const world = await loadModule('src/world/daily-loop.ts');

test('public business opening windows follow the authored daily activity periods', () => {
  const locations = {
    provision: 'visit-store',
    tea: 'tea-break',
    bakery: 'visit-bakery',
    pharmacy: 'visit-pharmacy',
    'clothing-store': 'visit-clothing-store',
    boutique: 'visit-boutique',
    'barber-shop': 'visit-barber-shop',
    boathouse: 'visit-boathouse',
    market: 'visit-market',
    cafe: 'visit-cafe'
  };

  for (const [locationId, activityId] of Object.entries(locations)) {
    const activity = world.WORLD_ACTIVITIES.find(candidate => candidate.id === activityId);
    assert.ok(activity, 'missing visit activity for ' + locationId);
    for (const period of world.WORLD_PERIODS) {
      assert.equal(
        world.isPublicPlaceOpen(locationId, period),
        activity.periods.includes(period),
        locationId + ' should match ' + activityId + ' during ' + period
      );
    }
  }
});

test('the Monsoon Welcome Market keeps the market open for its scheduled evening event only', () => {
  // WORLD_START_DATE is 8 June 2026; the Monsoon Welcome Market is 20 June.
  const festivalDayIndex = 12;
  assert.equal(world.isPublicPlaceOpen('market', 'AFTERNOON', festivalDayIndex), true);
  assert.equal(world.isPublicPlaceOpen('market', 'EVENING', festivalDayIndex), true);
  assert.equal(world.isPublicPlaceOpen('market', 'NIGHT', festivalDayIndex), false);
  assert.equal(world.isPublicPlaceOpen('market', 'EVENING', festivalDayIndex + 1), false);
  assert.equal(world.isPublicPlaceOpen('market', 'EVENING'), false,
    'callers without a world day must not receive an ungrounded event override');
});

test('the market closes earlier while neighbourhood businesses close at night', () => {
  assert.equal(world.isPublicPlaceOpen('market', 'MORNING'), true);
  assert.equal(world.isPublicPlaceOpen('market', 'AFTERNOON'), true);
  assert.equal(world.isPublicPlaceOpen('market', 'EVENING'), false);
  assert.equal(world.isPublicPlaceOpen('market', 'NIGHT'), false);

  for (const locationId of ['provision', 'tea', 'bakery', 'pharmacy', 'cafe', 'clothing-store', 'boutique', 'barber-shop']) {
    assert.equal(world.isPublicPlaceOpen(locationId, 'MORNING'), true, locationId);
    assert.equal(world.isPublicPlaceOpen(locationId, 'AFTERNOON'), true, locationId);
    assert.equal(world.isPublicPlaceOpen(locationId, 'EVENING'), true, locationId);
    assert.equal(world.isPublicPlaceOpen(locationId, 'NIGHT'), false, locationId);
  }
  assert.equal(world.isPublicPlaceOpen('boathouse', 'MORNING'), true);
  assert.equal(world.isPublicPlaceOpen('boathouse', 'AFTERNOON'), true);
  assert.equal(world.isPublicPlaceOpen('boathouse', 'EVENING'), false);
  assert.equal(world.isPublicPlaceOpen('boathouse', 'NIGHT'), false);
});

test('homes and open-air destinations do not inherit shop opening hours', () => {
  for (const locationId of ['home', 'lane', 'ananya', 'meera-home', 'devika-home', 'shetty-home', 'nayak-home', 'green-path', 'square', 'lake']) {
    assert.equal(world.isPublicPlaceOpen(locationId, 'NIGHT'), null, locationId);
  }
});

test('the town map labels public businesses and prevents entering them while closed in free-roam', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /const openNow = isPublicPlaceOpen\(place\.id, period, state\.world\.dayIndex\)/);
  assert.match(main, /state\.mode === 'free-roam' \? isPublicPlaceOpen\(location\.id, currentWorldPeriod\(state\.world\), state\.world\.dayIndex\) : null/);
  assert.match(main, /state\.mode === 'free-roam' \? isPublicPlaceOpen\(selected\.id, currentWorldPeriod\(state\.world\), state\.world\.dayIndex\) : null/);
  assert.match(main, /visitButton\.disabled = !canVisitMarket \|\| closedNow/);
  assert.match(main, /result\.activity\.id === 'visit-store'.*visited-provision/);
  assert.match(main, /state\.flags\.includes\('visited-provision'\) \|\| state\.beatId === 'tuesday-shop'/);
  assert.match(main, /CLOSED RIGHT NOW · COME BACK LATER/);
  assert.match(main, /const festivalPlaceOpen = isPublicPlaceOpen\(festival\.locationId, period, state\.world\.dayIndex\)/);
  assert.match(main, /festivalAction\.disabled = alreadyVisited \|\| festivalPlaceOpen === false/);
  assert.match(main, /isPublicPlaceOpen\(festival\.locationId, currentWorldPeriod\(state\.world\), state\.world\.dayIndex\) === false/);
});
