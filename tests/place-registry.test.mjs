import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

async function loadTypeScript(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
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
  }
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const places = await loadTypeScript('../src/world/places.ts');
const world = await loadTypeScript('../src/world/daily-loop.ts');
const calendar = await loadTypeScript('../src/world/calendar.ts');
const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');

test('town registry has unique stable IDs and identifies the six principal homes and enterable destinations', () => {
  const ids = places.townLocations.map(place => place.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(places.getEnterableTownLocations().map(place => place.id).sort(), ['ananya', 'bakery', 'barber-shop', 'boathouse', 'boutique', 'cafe', 'clothing-store', 'devika-home', 'mall', 'market', 'meera-home', 'nayak-home', 'pharmacy', 'provision', 'shetty-home', 'tea']);
  assert.equal(places.getTownLocation('home').access, 'scene-only');
  for (const id of ['ananya', 'meera-home', 'devika-home', 'shetty-home', 'nayak-home']) assert.equal(places.getTownLocation(id).access, 'enterable');
  assert.equal(places.getTownLocation('bakery').access, 'enterable');
  assert.equal(places.getTownLocation('cafe').access, 'enterable');
  assert.equal(places.getTownLocation('clothing-store').name, 'Mitra Garments');
  assert.equal(places.getTownLocation('clothing-store').access, 'enterable');
  assert.equal(places.getTownLocation('boutique').name, 'The Premium Boutique');
  assert.equal(places.getTownLocation('boutique').access, 'enterable');
  assert.equal(places.getTownLocation('barber-shop').name, 'The Corner Barber');
  assert.equal(places.getTownLocation('barber-shop').access, 'enterable');
  assert.equal(places.getTownLocation('boathouse').name, 'Lakeside Boathouse');
  assert.equal(places.getTownLocation('boathouse').access, 'enterable');
  assert.equal(places.isKnownTownLocation('lake'), true);
  assert.equal(places.isKnownTownLocation('bakery'), true);
});

test('every town festival has a unique valid date and a registered destination', () => {
  const knownLocations = new Set(places.townLocations.map(place => place.id));
  const eventIds = new Set();
  const eventDates = new Set();

  for (const festival of calendar.TOWN_FESTIVALS) {
    assert.match(festival.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'festival IDs must be stable slugs');
    assert.equal(eventIds.has(festival.id), false, 'duplicate festival ID: ' + festival.id);
    eventIds.add(festival.id);

    assert.ok(Number.isInteger(festival.month) && festival.month >= 1 && festival.month <= 12,
      'invalid festival month: ' + festival.id);
    const validDate = new Date(2000, festival.month - 1, festival.day);
    assert.ok(Number.isInteger(festival.day) && festival.day >= 1 &&
      validDate.getMonth() === festival.month - 1 && validDate.getDate() === festival.day,
    'invalid festival day: ' + festival.id);

    const dateKey = festival.month + '-' + festival.day;
    assert.equal(eventDates.has(dateKey), false, 'multiple festivals share a date: ' + dateKey);
    eventDates.add(dateKey);
    assert.ok(knownLocations.has(festival.locationId),
      'festival destination is not registered: ' + festival.id + ' -> ' + festival.locationId);

    assert.deepEqual(
      calendar.getFestivalsForDate(validDate).map(event => event.id),
      [festival.id],
      'festival date lookup must resolve exactly one event: ' + festival.id
    );

    if (festival.extendedPeriods !== undefined) {
      assert.ok(Array.isArray(festival.extendedPeriods) && festival.extendedPeriods.length > 0,
        'festival opening extensions must be a non-empty period list: ' + festival.id);
      assert.equal(new Set(festival.extendedPeriods).size, festival.extendedPeriods.length,
        'festival opening extensions must not repeat periods: ' + festival.id);
      for (const period of festival.extendedPeriods) {
        assert.ok(world.WORLD_PERIODS.includes(period),
          'festival opening extension uses an unknown world period: ' + festival.id + ' -> ' + period);
      }
    }
  }
});

test('every scheduled person and daily activity references a registered town location', () => {
  const known = new Set(places.townLocations.map(place => place.id));
  for (const activity of world.WORLD_ACTIVITIES) {
    assert.ok(known.has(activity.locationId), 'unknown activity location: ' + activity.id);
  }
  for (const scheduled of world.WEEKLY_SCHEDULE) {
    assert.ok(known.has(scheduled.locationId), 'unknown schedule location: ' + scheduled.id);
  }
});

test('scene background lookup remains unambiguous for mapped story backgrounds', () => {
  const backgroundOwners = new Map();
  for (const place of places.townLocations) {
    for (const background of place.backgrounds) {
      const existing = backgroundOwners.get(background);
      assert.equal(existing, undefined, 'background is assigned to multiple places: ' + background);
      backgroundOwners.set(background, place.id);
    }
  }
  assert.equal(backgroundOwners.get('shop'), 'provision');
  assert.equal(backgroundOwners.get('tea-stall'), 'tea');
});


test('all five neighbour homes have schedule-backed residents and survive world-state normalisation', () => {
  const homeResidents = ['ananya', 'meera', 'devika', 'kiran-shetty', 'deepa-shetty', 'isha-shetty', 'kabir-shetty', 'sandeep-nayak', 'kavitha-nayak', 'rohan-nayak', 'tara-nayak'];
  for (const residentId of homeResidents) {
    assert.ok(world.WEEKLY_SCHEDULE.some(person => person.id === residentId), 'missing resident schedule: ' + residentId);
  }
  for (const locationId of ['ananya', 'meera-home', 'devika-home', 'shetty-home', 'nayak-home']) {
    const restored = world.normalizeWorldState({ dayIndex: 9, week: 2, periodIndex: 1, locationId, started: true });
    assert.equal(restored.locationId, locationId, 'home location did not survive save normalisation: ' + locationId);
  }
});


test('free-roam map exposes every registered open area as a zero-time destination', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const openAreas = places.townLocations.filter(place => place.access === 'open-area');
  assert.deepEqual(openAreas.map(place => place.id).sort(), ['green-path', 'lake', 'lane', 'square']);

  for (const place of openAreas) {
    const before = {
      ...world.DEFAULT_WORLD_STATE,
      started: true,
      dayIndex: 13,
      week: 2,
      periodIndex: 2,
      locationId: 'home'
    };
    const travelled = world.travelToPlace(before, place.id);
    assert.equal(travelled.locationId, place.id);
    assert.equal(travelled.dayIndex, before.dayIndex);
    assert.equal(travelled.week, before.week);
    assert.equal(travelled.periodIndex, before.periodIndex);
  }

  assert.match(main, /const canVisitOpenArea = selected\.access === 'open-area' && state\.mode === 'free-roam'/);
  assert.match(main, /selected\.access === 'open-area'[\s\S]{0,220}visitButton\.textContent = alreadyThere \? 'YOU ARE HERE'/);
  const handlerStart = main.indexOf("\$('#visit-location-button').addEventListener('click'");
  const handlerEnd = main.indexOf("\nfunction renderTeaStallRegulars()", handlerStart);
  const handler = main.slice(handlerStart, handlerEnd);
  assert.ok(handlerStart >= 0 && handlerEnd > handlerStart);
  assert.match(handler, /selectedOpenArea\.id !== currentLocationId\(\)/);
  assert.match(handler, /state\.world = travelToPlace\(state\.world, selectedOpenArea\.id\)/);
  assert.match(handler, /save\(true\);[\s\S]*?renderDailyLife\(\)/);
});


test('completed neighbourhood lane clean-up becomes visible in the daily place and town-map descriptions', () => {
  const before = places.getTownLocationDescription('lane', []);
  const after = places.getTownLocationDescription('lane', ['ananya-lane-cleanup-complete']);
  assert.notEqual(after, before);
  assert.match(after, /Saturday clean-up/);
  assert.match(after, /loose branches have been gathered/);
  const pathChoice = places.getTownLocationDescription('lane', ['ananya-lane-cleanup-path']);
  const suppliesChoice = places.getTownLocationDescription('lane', ['ananya-lane-cleanup-supplies']);
  assert.match(pathChoice, /helping clear the path yourself/);
  assert.match(suppliesChoice, /organising the gloves, bags and drinking water/);
  assert.doesNotMatch(pathChoice, /organising the gloves/);
  assert.doesNotMatch(suppliesChoice, /gathering fallen branches/);
  assert.equal(places.getTownLocationDescription('square', ['ananya-lane-cleanup-complete']), places.getTownLocation('square').description);
  assert.equal(places.getTownLocationDescription('square', ['ananya-lane-cleanup-path']), places.getTownLocation('square').description);
  assert.match(main, /getTownLocationDescription\(selected\.id, state\.flags\)/);
  assert.match(main, /getTownLocationDescription\(place\.id, state\.flags\)/);
});


test('repeat outdoor visits leave durable, location-specific details in town-map and place descriptions', () => {
  const green = places.getTownLocationDescription('green-path', ['personal-green-path-waterline', 'personal-green-path-footbridge']);
  assert.match(green, /followed the water channel/);
  assert.match(green, /footbridge has become a familiar pause/);
  const square = places.getTownLocationDescription('square', ['personal-square-noticeboard', 'personal-square-bench']);
  assert.match(square, /community notices/);
  assert.match(square, /shaded benches/);
  const lake = places.getTownLocationDescription('lake', ['personal-lakeside-reeds', 'personal-lakeside-reflections', 'personal-lakeside-pause']);
  assert.match(lake, /followed the reed line/);
  assert.match(lake, /watch the reflections/);
  assert.match(lake, /familiar place to sit/);
  assert.equal(places.getTownLocationDescription('green-path', []), places.getTownLocation('green-path').description);
  assert.equal(places.getTownLocationDescription('square', ['personal-lakeside-pause']), places.getTownLocation('square').description);
  assert.match(main, /getTownLocationDescription\(selected\.id, state\.flags\)/);
  assert.match(main, /getTownLocationDescription\(place\.id, state\.flags\)/);
});


test('personal walking choices leave later memories at their matching town locations', async () => {
  const personal = await loadTypeScript('../src/world/personal-activities.ts');
  const cases = [
    { activity: 'walk-lane', location: 'lane' },
    { activity: 'green-walk', location: 'green-path' },
    { activity: 'lake-walk', location: 'lake' }
  ];
  for (const item of cases) {
    const event = personal.getPersonalActivityEvent(item.activity);
    assert.ok(event, 'missing personal activity: ' + item.activity);
    for (const choice of event.choices) {
      const description = places.getTownLocationDescription(item.location, [choice.flag]);
      assert.notEqual(description, places.getTownLocationDescription(item.location), choice.flag + ' should be visible on a later visit');
    }
  }
  assert.equal(places.getTownLocationDescription('lane', ['personal-walk-green-channel']), places.getTownLocation('lane').description);
  assert.equal(places.getTownLocationDescription('green-path', ['personal-walk-lake-long']), places.getTownLocation('green-path').description);
  assert.equal(places.getTownLocationDescription('lake', ['personal-walk-lane-present']), places.getTownLocation('lake').description);
});
