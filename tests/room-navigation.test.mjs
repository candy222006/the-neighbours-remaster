import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

async function compile(source) {
  return ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
}
function moduleUrl(source) {
  return 'data:text/javascript;base64,' + Buffer.from(source, 'utf8').toString('base64');
}

const homeSource = await readFile(new URL('../src/world/home-rooms.ts', import.meta.url), 'utf8');
const homeUrl = moduleUrl(await compile(homeSource));
const neighbourSource = await readFile(new URL('../src/world/neighbour-homes.ts', import.meta.url), 'utf8');
const neighbourUrl = moduleUrl(await compile(neighbourSource));
const navigationSource = (await readFile(new URL('../src/world/room-navigation.ts', import.meta.url), 'utf8'))
  .replace("from './home-rooms';", "from '" + homeUrl + "';")
  .replace("from './neighbour-homes';", "from '" + neighbourUrl + "';");
const navigation = await import(moduleUrl(await compile(navigationSource)));
const neighbours = await import(neighbourUrl);

test('grandparents room navigation exposes only direct connected rooms', () => {
  const context = { kind: 'grandparents', currentRoomId: 'living-room' };
  const options = navigation.getRoomNavigationOptions(context);
  assert.deepEqual(options.map(option => option.roomId), ['kitchen', 'veranda', 'bedroom', 'entrance']);
  assert.equal(options.every(option => option.accessible), true);
  assert.equal(navigation.resolveRoomNavigation(context, 'kitchen').ok, true);
  assert.deepEqual(
    navigation.resolveRoomNavigation({ kind: 'grandparents', currentRoomId: 'kitchen' }, 'bedroom'),
    { ok: false, reason: 'not-connected' }
  );
});

test('grandparents navigation rejects unknown rooms without silently falling back', () => {
  assert.deepEqual(navigation.getRoomNavigationOptions({ kind: 'grandparents', currentRoomId: 'missing-room' }), []);
  assert.deepEqual(
    navigation.resolveRoomNavigation({ kind: 'grandparents', currentRoomId: 'missing-room' }, 'bedroom'),
    { ok: false, reason: 'unknown-room' }
  );
});

test('neighbour navigation exposes restricted connected rooms without granting access', () => {
  const restrictedCase = neighbours.NEIGHBOUR_HOMES.flatMap(home => home.rooms.map(room => ({
    home, room,
    target: (room.connections ?? []).map(id => home.rooms.find(candidate => candidate.id === id)).find(candidate => candidate && candidate.access !== 'guest')
  }))).find(item => item.target);
  assert.ok(restrictedCase, 'expected at least one connected restricted room');
  const context = {
    kind: 'neighbour',
    homeId: restrictedCase.home.id,
    currentRoomId: restrictedCase.room.id,
    access: { invited: false, familyAccess: false }
  };
  const option = navigation.getRoomNavigationOptions(context).find(item => item.roomId === restrictedCase.target.id);
  assert.ok(option);
  assert.equal(option.accessible, false);
  assert.equal(option.lockedReason, restrictedCase.target.access === 'family-only' ? 'family-only' : 'invitation-required');
  assert.deepEqual(navigation.resolveRoomNavigation(context, restrictedCase.target.id), { ok: false, reason: 'room-locked' });
});

test('neighbour navigation permits only directly connected rooms after access is granted', () => {
  const home = neighbours.NEIGHBOUR_HOMES.find(item => item.id === 'ananya-home');
  assert.ok(home);
  const current = home.rooms.find(room => room.id === home.arrivalRoomId);
  assert.ok(current);
  const target = (current.connections ?? []).map(id => home.rooms.find(room => room.id === id)).find(room => room?.access === 'guest');
  assert.ok(target);
  const context = { kind: 'neighbour', homeId: home.id, currentRoomId: current.id, access: { invited: false, familyAccess: false } };
  assert.deepEqual(
    navigation.resolveRoomNavigation(context, target.id),
    { ok: true, roomId: target.id, title: target.title }
  );
  assert.deepEqual(
    navigation.resolveRoomNavigation(context, 'not-a-room'),
    { ok: false, reason: 'unknown-room' }
  );
});

test('all authored home room graphs have valid connections, reachability and hotspot data', () => {
  assert.deepEqual(navigation.validateGrandparentsRoomGraph(), []);
  assert.deepEqual(neighbours.validateNeighbourHomes(), []);
});

test('the six principal-house directory stays aligned with authored homes and resident schedules', async () => {
  assert.deepEqual(neighbours.validatePrincipalHouses(), []);
  assert.deepEqual(
    neighbours.PRINCIPAL_HOUSES.map(house => house.id),
    ['grandparents-home', 'ananya-home', 'devika-home', 'meera-home', 'shetty-home', 'nayak-home']
  );

  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const mainLines = main.split(String.fromCharCode(10));
  const mappingStart = mainLines.findIndex(line => line.includes('const NEIGHBOUR_HOME_LOCATIONS:'));
  assert.notEqual(mappingStart, -1, 'the neighbour-home resident schedule registry must exist');
  const mappingEnd = mainLines.findIndex((line, index) => index > mappingStart && line.trim() === '];');
  assert.notEqual(mappingEnd, -1, 'the neighbour-home resident schedule registry must close');
  const scheduledHomes = mainLines.slice(mappingStart + 1, mappingEnd)
    .map(line => line.trim())
    .filter(line => line.startsWith('{ homeId:'))
    .map(line => {
      const homeId = line.split("homeId: '")[1]?.split("'")[0];
      const residents = line.split('residentIds: [')[1]?.split(']')[0];
      return {
        homeId,
        residentIds: (residents ?? '').replace('[', '').split(',').map(value => value.trim().replaceAll("'", '')).filter(Boolean)
      };
    });
  assert.deepEqual(scheduledHomes.map(entry => entry.homeId), ['ananya-home', 'meera-home', 'devika-home', 'shetty-home', 'nayak-home']);

  for (const house of neighbours.PRINCIPAL_HOUSES) {
    assert.ok(house.residentIds.length > 0, house.id + ' must list its residents');
    if (house.interior.source === 'neighbour-homes') {
      const home = neighbours.getNeighbourHome(house.interior.homeId);
      assert.ok(home, house.id + ' must resolve to its authored interior');
      assert.equal(home.householdId, house.householdId, house.id + ' must use the matching household schedule key');
      const schedule = scheduledHomes.find(entry => entry.homeId === house.id);
      assert.ok(schedule, house.id + ' must have a resident schedule mapping');
      assert.deepEqual(schedule.residentIds, house.residentIds, house.id + ' schedule residents must match the canonical house directory');
    }
  }

  const dailyLoopSource = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
  const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
  const placesUrl = moduleUrl(await compile(placesSource));
  const linkedDailyLoop = dailyLoopSource.replace("from './places'", "from '" + placesUrl + "'");
  const dailyLoop = await import(moduleUrl(await compile(linkedDailyLoop)));
  const grandparents = neighbours.getPrincipalHouse('grandparents-home');
  for (const residentId of grandparents.residentIds) {
    let hasAvailableHomeWindow = false;
    for (let dayIndex = 7; dayIndex < 14; dayIndex += 1) {
      const day = dailyLoop.WORLD_DAYS[dayIndex % dailyLoop.WORLD_DAYS.length];
      for (const period of dailyLoop.WORLD_PERIODS) {
        const residentsAtHome = dailyLoop.peopleAt(day, period, 'home', [], dayIndex);
        if (residentsAtHome.some(person => person.id === residentId && person.status === 'around')) {
          hasAvailableHomeWindow = true;
        }
      }
    }
    assert.equal(hasAvailableHomeWindow, true, residentId + ' must have an around-at-home window in free-roam week two');
  }
});

test('expanded grandparents graph exposes the new dining and garden connections', () => {
  assert.deepEqual(
    navigation.getRoomNavigationOptions({ kind: 'grandparents', currentRoomId: 'kitchen' }).map(option => option.roomId),
    ['living-room', 'dining-room']
  );
  assert.deepEqual(
    navigation.getRoomNavigationOptions({ kind: 'grandparents', currentRoomId: 'veranda' }).map(option => option.roomId),
    ['living-room', 'garden']
  );
  assert.equal(navigation.resolveRoomNavigation({ kind: 'grandparents', currentRoomId: 'dining-room' }, 'garden').ok, false);
});

test('grandparents explorer uses the shared navigation resolver for its rendered exits', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /kind: 'grandparents' as const, currentRoomId: room\.id/);
  assert.match(main, /getRoomNavigationOptions\(navigationContext\)/);
  assert.match(main, /resolveRoomNavigation\(navigationContext, option\.roomId\)/);
});
