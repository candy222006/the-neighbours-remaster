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

const neighbourHomeSource = await readFile(new URL('../src/world/neighbour-homes.ts', import.meta.url), 'utf8');
const neighbourHomeUrl = moduleUrl(await compile(neighbourHomeSource));
const homeRoomsSource = await readFile(new URL('../src/world/home-rooms.ts', import.meta.url), 'utf8');
const homeRoomsUrl = moduleUrl(await compile(homeRoomsSource));
const navigationSource = (await readFile(new URL('../src/world/room-navigation.ts', import.meta.url), 'utf8'))
  .replace("from './home-rooms';", "from '" + homeRoomsUrl + "';")
  .replace("from './neighbour-homes';", "from '" + neighbourHomeUrl + "';");
const navigationUrl = moduleUrl(await compile(navigationSource));
const visitsSource = (await readFile(new URL('../src/world/neighbour-home-visits.ts', import.meta.url), 'utf8'))
  .replace("from './neighbour-homes';", "from '" + neighbourHomeUrl + "';")
  .replace("from './room-navigation';", "from '" + navigationUrl + "';");
const visits = await import(moduleUrl(await compile(visitsSource)));
const navigation = await import(navigationUrl);
const neighbours = await import(neighbourHomeUrl);

test('neighbour-home activities do not introduce board games, card games or puzzles', async () => {
  const homes = await import(neighbourHomeUrl);
  const authoredText = homes.NEIGHBOUR_HOMES.flatMap(home => [
    home.displayName,
    ...home.rooms.flatMap(room => [
      room.title,
      room.description,
      ...room.hotspots.flatMap(hotspot => [
        hotspot.label,
        hotspot.description,
        ...Object.values(hotspot.actionResponses ?? {})
      ])
    ])
  ]).join(' ').toLowerCase();
  assert.doesNotMatch(authoredText, /board games?|card games?|puzzles?/);
  assert.doesNotMatch(authoredText, /shelf of games|choose a game from the shelf/);
  assert.match(authoredText, /storybooks, drawing materials and small craft projects/);
  assert.match(authoredText, /wooden blocks/);
  assert.match(authoredText, /paper model/);
});

test('a visit begins at the authored arrival room and increments its visit number', () => {
  const first = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  assert.equal(first.ok, true);
  assert.equal(first.state.roomId, 'front-veranda');
  assert.equal(first.state.visitNumber, 1);

  const later = visits.beginNeighbourHomeVisit('ananya-home', 5, { invited: true, familyAccess: false }, 2);
  assert.equal(later.ok, true);
  assert.equal(later.state.visitNumber, 3);
});

test('room navigation respects guest, invitation and family-only boundaries', () => {
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  assert.equal(started.ok, true);

  const publicRoom = visits.moveWithinNeighbourHome(started.state, 'living-room', { invited: false, familyAccess: false });
  assert.equal(publicRoom.ok, true);
  assert.equal(publicRoom.state.roomId, 'living-room');

  const lockedFamilyRoom = visits.moveWithinNeighbourHome(publicRoom.state, 'family-room', { invited: false, familyAccess: false });
  assert.equal(lockedFamilyRoom.ok, false);
  assert.equal(lockedFamilyRoom.reason, 'room-locked');
  assert.equal(lockedFamilyRoom.state.roomId, 'living-room');

  const invitedFamilyRoom = visits.moveWithinNeighbourHome(publicRoom.state, 'family-room', { invited: true, familyAccess: false });
  assert.equal(invitedFamilyRoom.ok, true);
  assert.equal(invitedFamilyRoom.state.roomId, 'family-room');

  const invitedGarden = visits.moveWithinNeighbourHome(invitedFamilyRoom.state, 'garden', { invited: true, familyAccess: false });
  assert.equal(invitedGarden.ok, true);
  assert.equal(invitedGarden.state.roomId, 'garden');

  const nonAdjacentStudy = visits.moveWithinNeighbourHome(invitedGarden.state, 'ananya-study', { invited: true, familyAccess: false });
  assert.equal(nonAdjacentStudy.ok, false);
  assert.equal(nonAdjacentStudy.reason, 'not-connected');

  const backToFamily = visits.moveWithinNeighbourHome(invitedGarden.state, 'family-room', { invited: true, familyAccess: false });
  const livingAgain = visits.moveWithinNeighbourHome(backToFamily.state, 'living-room', { invited: true, familyAccess: false });
  const privateStudy = visits.moveWithinNeighbourHome(livingAgain.state, 'ananya-study', { invited: true, familyAccess: false });
  assert.equal(privateStudy.ok, false);
  assert.equal(privateStudy.reason, 'room-locked');
});

test('room movement follows real door connections and never teleports across a floor plan', () => {
  const started = visits.beginNeighbourHomeVisit('meera-home', 2, { invited: true, familyAccess: false });
  assert.equal(started.ok, true);
  const direct = visits.moveWithinNeighbourHome(started.state, 'balcony', { invited: true, familyAccess: false });
  assert.equal(direct.ok, true);
  const fromBalcony = visits.moveWithinNeighbourHome(direct.state, 'workroom', { invited: true, familyAccess: false });
  assert.equal(fromBalcony.ok, false);
  assert.equal(fromBalcony.reason, 'not-connected');
  assert.equal(fromBalcony.state.roomId, 'balcony');
  const back = visits.moveWithinNeighbourHome(direct.state, 'living-room', { invited: true, familyAccess: false });
  assert.equal(back.ok, true);
  const onward = visits.moveWithinNeighbourHome(back.state, 'workroom', { invited: true, familyAccess: false });
  assert.equal(onward.ok, true);
});

test('visit movement matches the shared navigation resolver across every neighbour-home doorway', () => {
  for (const home of neighbours.NEIGHBOUR_HOMES) {
    for (const room of home.rooms) {
      const state = {
        homeId: home.id,
        roomId: room.id,
        dayIndex: 3,
        visitNumber: 1,
        completedActions: []
      };
      for (const targetRoomId of room.connections ?? []) {
        for (const access of [
          { invited: false, familyAccess: false },
          { invited: true, familyAccess: false },
          { invited: false, familyAccess: true }
        ]) {
          const expected = navigation.resolveRoomNavigation({
            kind: 'neighbour',
            homeId: home.id,
            currentRoomId: room.id,
            access
          }, targetRoomId);
          const actual = visits.moveWithinNeighbourHome(state, targetRoomId, access);
          assert.equal(actual.ok, expected.ok, home.id + ': ' + room.id + ' -> ' + targetRoomId);
          if (expected.ok) {
            assert.equal(actual.state.roomId, expected.roomId);
            assert.equal(actual.state.dayIndex, state.dayIndex);
            assert.deepEqual(actual.state.completedActions, state.completedActions);
          } else {
            assert.equal(actual.reason, expected.reason);
            assert.equal(actual.state.roomId, state.roomId);
          }
        }
      }
    }
  }
});

test('actions must belong to the current room and the selected hotspot', () => {
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  const wrongRoom = visits.performNeighbourHomeAction(started.state, 'living-room', 'living-room-sofa', 'sit', []);
  assert.equal(wrongRoom.ok, false);
  assert.equal(wrongRoom.reason, 'wrong-house');

  const unavailable = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'front-door', 'play', []);
  assert.equal(unavailable.ok, false);
  assert.equal(unavailable.reason, 'action-unavailable');

  const unknown = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'not-a-hotspot', 'look', []);
  assert.equal(unknown.ok, false);
  assert.equal(unknown.reason, 'unknown-hotspot');
});

test('the same authored action cannot be repeated twice on the same in-game day', () => {
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  const first = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'veranda-plants', 'look', []);
  assert.equal(first.ok, true);
  assert.equal(first.hotspot.label, 'The potted plants');

  const second = visits.performNeighbourHomeAction(first.state, 'front-veranda', 'veranda-plants', 'look', []);
  assert.equal(second.ok, false);
  assert.equal(second.reason, 'already-done');

  const nextDay = visits.beginNeighbourHomeVisit('ananya-home', 5, { invited: false, familyAccess: false });
  const nextDayAction = visits.performNeighbourHomeAction(nextDay.state, 'front-veranda', 'veranda-plants', 'look', []);
  assert.equal(nextDayAction.ok, true);
});

test('visit state serialises into a compact save-friendly snapshot and can be ended', () => {
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  const snapshot = JSON.parse(visits.getNeighbourHomeVisitSnapshot(started.state));
  assert.equal(snapshot.homeId, 'ananya-home');
  assert.equal(snapshot.dayIndex, 4);
  assert.deepEqual(snapshot.completedActions, []);
  assert.equal(visits.endNeighbourHomeVisit(started.state), null);
  assert.equal(visits.getNeighbourHomeVisitSnapshot(null), null);
});


test('a saved home visit restores its room and daily action history safely', () => {
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  const looked = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'veranda-plants', 'look', []);
  const moved = visits.moveWithinNeighbourHome(looked.state, 'living-room', { invited: false, familyAccess: false });
  const snapshot = visits.getNeighbourHomeVisitSnapshot(moved.state);
  const restored = visits.restoreNeighbourHomeVisitSnapshot(snapshot, 4, { invited: false, familyAccess: false });
  assert.equal(restored.homeId, 'ananya-home');
  assert.equal(restored.roomId, 'living-room');
  assert.deepEqual(restored.completedActions, looked.state.completedActions);
  assert.equal(visits.performNeighbourHomeAction(restored, 'front-veranda', 'veranda-plants', 'look', []).reason, 'wrong-house');
  assert.equal(visits.restoreNeighbourHomeVisitSnapshot(snapshot, 5, { invited: false, familyAccess: false }), null);
  assert.equal(visits.restoreNeighbourHomeVisitSnapshot('{bad json', 4, { invited: false, familyAccess: false }), null);

  const tampered = JSON.parse(snapshot);
  tampered.completedActions.push('4:ananya-home:living-room:forged-hotspot:talk');
  tampered.completedActions.push('4:other-home:living-room:sofa:talk');
  const sanitized = visits.restoreNeighbourHomeVisitSnapshot(JSON.stringify(tampered), 4, { invited: false, familyAccess: false });
  assert.deepEqual(sanitized.completedActions, looked.state.completedActions);
});

test('a saved visit cannot restore an invitation-only room without its invitation', () => {
  const access = { invited: true, familyAccess: false };
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, access);
  const livingRoom = visits.moveWithinNeighbourHome(started.state, 'living-room', access);
  const diningArea = visits.moveWithinNeighbourHome(livingRoom.state, 'dining-area', access);
  const invitedRoom = visits.moveWithinNeighbourHome(diningArea.state, 'kitchen', access);
  assert.equal(invitedRoom.ok, true);
  const snapshot = visits.getNeighbourHomeVisitSnapshot(invitedRoom.state);
  assert.equal(visits.restoreNeighbourHomeVisitSnapshot(snapshot, 4, { invited: false, familyAccess: false }), null);
  assert.equal(visits.restoreNeighbourHomeVisitSnapshot(snapshot, 4, access).roomId, 'kitchen');
});

test('next visit numbers use the highest retained valid number, not the number of history rows', () => {
  const flags = [
    'neighbour-home-visit:ananya-home:1',
    'neighbour-home-visit:ananya-home:2',
    'neighbour-home-visit:ananya-home:17',
    'neighbour-home-visit:ananya-home:not-a-number',
    'neighbour-home-visit:meera-home:99'
  ];
  assert.equal(visits.getNextNeighbourHomeVisitNumber(flags, 'ananya-home'), 18);
  assert.equal(visits.getNextNeighbourHomeVisitNumber([], 'ananya-home'), 1);
});

test('per-household visit high-water marks survive history flags being trimmed from old saves', () => {
  const cappedFlags = Array.from({ length: 500 }, (_, index) => 'older-flag:' + index);
  const normalized = visits.normalizeNeighbourHomeVisitNumbers({
    'ananya-home': 41,
    'meera-home': 8,
    'devika-home': -4,
    'shetty-home': 'not-a-number',
    'nayak-home': Number.MAX_SAFE_INTEGER + 1,
    unknown: 900
  }, cappedFlags);
  assert.equal(normalized['ananya-home'], 41);
  assert.equal(normalized['meera-home'], 8);
  assert.equal(normalized['devika-home'], 0);
  assert.equal(normalized['shetty-home'], 0);
  assert.equal(normalized['nayak-home'], 0);
  assert.equal(visits.getNextNeighbourHomeVisitNumber(cappedFlags, 'ananya-home', normalized['ananya-home']), 42);
});

test('older saves recover visit high-water marks from any retained household history', () => {
  const flags = ['neighbour-home-visit:ananya-home:3', 'neighbour-home-visit:ananya-home:12'];
  const normalized = visits.normalizeNeighbourHomeVisitNumbers(null, flags);
  assert.equal(normalized['ananya-home'], 12);
  assert.equal(visits.getNextNeighbourHomeVisitNumber(flags, 'ananya-home', normalized['ananya-home']), 13);
});

test('visit lifecycle rejects unknown homes and supports the two newly authored households', () => {
  const unknown = visits.beginNeighbourHomeVisit('not-a-home', 4, { invited: false, familyAccess: false });
  assert.equal(unknown.ok, false);
  assert.equal(unknown.reason, 'unknown-home');
  assert.equal(unknown.state, null);

  const shetty = visits.beginNeighbourHomeVisit('shetty-home', 4, { invited: false, familyAccess: false });
  assert.equal(shetty.ok, true);
  assert.equal(shetty.state.roomId, 'front-veranda');

  const nayak = visits.beginNeighbourHomeVisit('nayak-home', 4, { invited: false, familyAccess: false });
  assert.equal(nayak.ok, true);
  assert.equal(nayak.state.roomId, 'front-veranda');
});

test('home actions return authored responses, persistent memory flags and invitation state', () => {
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  const knocked = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'front-door', 'knock', ['ananya']);
  assert.equal(knocked.ok, true);
  assert.equal(knocked.invited, true);
  assert.equal(knocked.responseText, '{resident} answers the door and welcomes you into the shared part of the house.');
  assert.equal(knocked.storyFlag, 'home-memory:ananya-home:door-answered');
  const welcomedInside = visits.moveWithinNeighbourHome(knocked.state, 'living-room', { invited: knocked.invited, familyAccess: false });
  assert.equal(welcomedInside.ok, true);
  assert.equal(welcomedInside.state.roomId, 'living-room');

  const livingRoom = visits.moveWithinNeighbourHome(started.state, 'living-room', { invited: false, familyAccess: false });
  const talked = visits.performNeighbourHomeAction(livingRoom.state, 'living-room', 'living-room-sofa', 'talk', ['ananya']);
  assert.equal(talked.ok, true);
  assert.equal(talked.invited, true);
  assert.match(talked.responseText, /talking with the household/);

  const seated = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'veranda-seating', 'sit', []);
  assert.equal(seated.ok, true);
  assert.equal(seated.invited, false);
  assert.match(seated.responseText, /shaded veranda bench/);
  assert.equal(seated.storyFlag, 'home-memory:ananya-home:veranda-seating');
});


test('authored neighbour-home state and current-day action limits survive the general 500-flag save cap', () => {
  const capped = Array.from({ length: 500 }, (_, index) => 'older-flag:' + index);
  const raw = [...capped, 'home-invited:ananya-home', 'home-invited:nayak-home', 'home-invited:unknown-home', 'visited-neighbour-home:ananya-home', 'home-memory:ananya-home:door-answered', 'neighbour-home-action:4:ananya-home:front-veranda:veranda-plants:look', 'neighbour-home-action:3:ananya-home:front-veranda:veranda-plants:look', 'neighbour-home-action:4:unknown-home:front-veranda:veranda-plants:look'];
  const retained = visits.retainNeighbourHomeCriticalFlags(raw, raw.slice(0, 500), 4);
  assert.equal(retained.length, 505);
  assert.ok(retained.includes('older-flag:0'));
  assert.ok(retained.includes('older-flag:499'));
  assert.ok(retained.includes('home-invited:ananya-home'));
  assert.ok(retained.includes('home-invited:nayak-home'));
  assert.ok(!retained.includes('home-invited:unknown-home'));
  assert.ok(retained.includes('visited-neighbour-home:ananya-home'));
  assert.ok(retained.includes('home-memory:ananya-home:door-answered'));
  assert.ok(retained.includes('neighbour-home-action:4:ananya-home:front-veranda:veranda-plants:look'));
  assert.ok(!retained.includes('neighbour-home-action:3:ananya-home:front-veranda:veranda-plants:look'));
  assert.ok(!retained.includes('neighbour-home-action:4:unknown-home:front-veranda:veranda-plants:look'));
  assert.equal(visits.restoreNeighbourHomeVisitSnapshot(
    JSON.stringify({ homeId: 'ananya-home', roomId: 'kitchen', dayIndex: 4, visitNumber: 1, completedActions: [] }),
    4,
    { invited: retained.includes('home-invited:ananya-home'), familyAccess: false }
  ).roomId, 'kitchen');
});


test('neighbour visit numbering never overflows JavaScript safe integers', () => {
  const maximum = Number.MAX_SAFE_INTEGER;
  assert.equal(visits.getNextNeighbourHomeVisitNumber([], 'ananya-home', maximum), null);
  assert.equal(visits.getNextNeighbourHomeVisitNumber(
    ['neighbour-home-visit:ananya-home:' + maximum],
    'ananya-home'
  ), null);
  const lastAvailable = visits.beginNeighbourHomeVisit(
    'ananya-home',
    4,
    { invited: false, familyAccess: false },
    maximum - 1
  );
  assert.equal(lastAvailable.ok, true);
  assert.equal(lastAvailable.state.visitNumber, maximum);
  assert.ok(Number.isSafeInteger(lastAvailable.state.visitNumber));
  const exhausted = visits.beginNeighbourHomeVisit(
    'ananya-home',
    4,
    { invited: false, familyAccess: false },
    maximum
  );
  assert.equal(exhausted.ok, false);
  assert.equal(exhausted.reason, 'visit-number-exhausted');
  const malformed = visits.beginNeighbourHomeVisit(
    'ananya-home',
    4,
    { invited: false, familyAccess: false },
    Number.MAX_SAFE_INTEGER + 1
  );
  assert.equal(malformed.ok, true);
  assert.equal(malformed.state.visitNumber, 1);
});


test('authored grandparents home inspection records survive the general save flag cap', async () => {
  const homeRooms = await import(homeRoomsUrl);
  const capped = Array.from({ length: 500 }, (_, index) => 'older-flag:' + index);
  const raw = [
    ...capped,
    'home-inspected:living-room:family-photograph',
    'home-inspected:garden:tulsi-plant',
    'home-inspected:unknown-room:unknown-hotspot',
    'home-inspected:kitchen:kettle'
  ];
  const retained = homeRooms.retainHomeInspectionFlags(raw, raw.slice(0, 500));
  assert.equal(retained.length, 503);
  assert.ok(retained.includes('older-flag:0'));
  assert.ok(retained.includes('older-flag:499'));
  assert.ok(retained.includes('home-inspected:living-room:family-photograph'));
  assert.ok(retained.includes('home-inspected:garden:tulsi-plant'));
  assert.ok(retained.includes('home-inspected:kitchen:kettle'));
  assert.ok(!retained.includes('home-inspected:unknown-room:unknown-hotspot'));
});


test('talk, knock and family play require a resident to be present', () => {
  assert.equal(visits.neighbourHomeActionRequiresResident('talk'), true);
  assert.equal(visits.neighbourHomeActionRequiresResident('knock'), true);
  assert.equal(visits.neighbourHomeActionRequiresResident('play'), true);
  assert.equal(visits.neighbourHomeActionRequiresResident('look'), false);
  assert.equal(visits.neighbourHomeActionRequiresResident('browse'), false);
  assert.equal(visits.neighbourHomeActionRequiresResident('sit'), false);
  assert.equal(visits.neighbourHomeActionRequiresResident('help'), false);
  assert.equal(visits.neighbourHomeActionRequiresResident('leave'), false);
});


test('runtime passes current resident IDs into the shared action engine before saving', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const visitsSource = await readFile(new URL('../src/world/neighbour-home-visits.ts', import.meta.url), 'utf8');
  assert.match(main, /applyNeighbourHomeVisitAction\(activeNeighbourVisit, room\.id, hotspot\.id, action, residents\.map\(resident => resident\.id\)\)/);
  const residentGuard = visitsSource.indexOf('if (neighbourHomeActionRequiresResident(action) && availableResidentIds.length === 0)');
  const requiredGuard = visitsSource.indexOf('getMissingNeighbourHomeActionResidents(hotspot, action, availableResidentIds).length > 0');
  const actionRecord = visitsSource.indexOf('completedActions: [...state.completedActions, actionKey]');
  assert.ok(residentGuard >= 0 && requiredGuard > residentGuard && actionRecord > requiredGuard, 'the shared action engine must validate presence before recording the action');
});


test('family-play hotspots provide authored participation text or a clear independent activity description', () => {
  const playHotspots = neighbours.NEIGHBOUR_HOMES.flatMap(home => home.rooms.flatMap(room => room.hotspots
    .filter(hotspot => hotspot.actions.includes('play'))
    .map(hotspot => ({ home, room, hotspot }))));
  assert.ok(playHotspots.length > 0, 'at least one family-play hotspot should be authored');
  for (const { home, room, hotspot } of playHotspots) {
    const response = hotspot.actionResponses?.play;
    if (response) {
      assert.match(response, /children|Kabir|family|together|everyone/i, home.id + '/' + room.id + '/' + hotspot.id + ' must make shared participation clear');
    } else {
      assert.match(hotspot.description, /play|toys|building|activity/i, home.id + '/' + room.id + '/' + hotspot.id + ' must explain the activity that uses the shared fallback');
    }
  }
});


test('named residents must be present for interactions authored around them', () => {
  const meera = neighbours.getNeighbourHome('meera-home').rooms.flatMap(room => room.hotspots).find(hotspot => hotspot.id === 'living-sofa');
  const devika = neighbours.getNeighbourHome('devika-home').rooms.flatMap(room => room.hotspots).find(hotspot => hotspot.id === 'reading-chair');
  const kabirShelf = neighbours.getNeighbourHome('shetty-home').rooms.flatMap(room => room.hotspots).find(hotspot => hotspot.id === 'game-shelf');
  const shettySofa = neighbours.getNeighbourHome('shetty-home').rooms.flatMap(room => room.hotspots).find(hotspot => hotspot.id === 'living-sofa');
  const kabirBuild = neighbours.getNeighbourHome('shetty-home').rooms.flatMap(room => room.hotspots).find(hotspot => hotspot.id === 'kabir-builds');
  assert.deepEqual(visits.getMissingNeighbourHomeActionResidents(meera, 'talk', []), ['meera']);
  assert.deepEqual(visits.getMissingNeighbourHomeActionResidents(meera, 'talk', ['meera']), []);
  assert.deepEqual(visits.getMissingNeighbourHomeActionResidents(devika, 'talk', ['meera']), ['devika']);
  assert.deepEqual(visits.getMissingNeighbourHomeActionResidents(kabirShelf, 'play', ['isha-shetty']), ['kabir-shetty']);
  assert.deepEqual(visits.getMissingNeighbourHomeActionResidents(kabirShelf, 'play', ['kabir-shetty']), []);
  assert.deepEqual(visits.getMissingNeighbourHomeActionResidents(shettySofa, 'talk', ['kiran-shetty']), ['deepa-shetty']);
  assert.deepEqual(visits.getMissingNeighbourHomeActionResidents(shettySofa, 'talk', ['deepa-shetty', 'kiran-shetty']), []);
  assert.deepEqual(visits.getMissingNeighbourHomeActionResidents(kabirBuild, 'play', ['kiran-shetty']), ['kabir-shetty']);
});

test('specific resident requirements refer only to members of their own principal household', () => {
  for (const house of neighbours.PRINCIPAL_HOUSES) {
    if (house.interior.source !== 'neighbour-homes') continue;
    const home = neighbours.getNeighbourHome(house.interior.homeId);
    for (const room of home.rooms) for (const hotspot of room.hotspots) {
      for (const [action, residentIds] of Object.entries(hotspot.requiredResidentIds ?? {})) {
        assert.ok(hotspot.actions.includes(action), house.id + '/' + hotspot.id + ' requirement must belong to an available action');
        assert.ok(residentIds.length > 0, house.id + '/' + hotspot.id + ' must require at least one resident');
        for (const residentId of residentIds) assert.ok(house.residentIds.includes(residentId), residentId + ' must belong to ' + house.id);
      }
    }
  }
});

test('runtime passes resident IDs to the shared named-resident action gate', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const engine = await readFile(new URL('../src/world/neighbour-home-visits.ts', import.meta.url), 'utf8');
  assert.match(main, /applyNeighbourHomeVisitAction\(activeNeighbourVisit, room\.id, hotspot\.id, action, residents\.map\(resident => resident\.id\)\)/);
  assert.match(main, /The household member needed for this interaction is not around just now/);
  const guard = engine.indexOf('getMissingNeighbourHomeActionResidents(hotspot, action, availableResidentIds).length > 0');
  const record = engine.indexOf('completedActions: [...state.completedActions, actionKey]');
  assert.ok(guard >= 0 && record > guard, 'named resident availability must be checked before the action is recorded');
});


test('the shared action engine rejects resident-dependent actions without household presence', () => {
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  const absent = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'front-door', 'knock', []);
  assert.equal(absent.ok, false);
  assert.equal(absent.reason, 'resident-unavailable');
  const present = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'front-door', 'knock', ['ananya']);
  assert.equal(present.ok, true);
});

test('the shared action engine rejects named interactions when the required person is absent', () => {
  const started = visits.beginNeighbourHomeVisit('shetty-home', 4, { invited: false, familyAccess: false });
  const livingRoom = visits.moveWithinNeighbourHome(started.state, 'living-room', { invited: false, familyAccess: false });
  assert.equal(livingRoom.ok, true);
  const absent = visits.performNeighbourHomeAction(livingRoom.state, 'living-room', 'game-shelf', 'play', ['isha-shetty']);
  assert.equal(absent.ok, false);
  assert.equal(absent.reason, 'required-resident-unavailable');
  const present = visits.performNeighbourHomeAction(livingRoom.state, 'living-room', 'game-shelf', 'play', ['kabir-shetty']);
  assert.equal(present.ok, true);
});


test('the shared action engine requires every named participant in a joint conversation', () => {
  const started = visits.beginNeighbourHomeVisit('shetty-home', 4, { invited: false, familyAccess: false });
  const livingRoom = visits.moveWithinNeighbourHome(started.state, 'living-room', { invited: false, familyAccess: false });
  assert.equal(livingRoom.ok, true);
  const onePresent = visits.performNeighbourHomeAction(livingRoom.state, 'living-room', 'living-sofa', 'talk', ['kiran-shetty']);
  assert.equal(onePresent.ok, false);
  assert.equal(onePresent.reason, 'required-resident-unavailable');
  const bothPresent = visits.performNeighbourHomeAction(livingRoom.state, 'living-room', 'living-sofa', 'talk', ['kiran-shetty', 'deepa-shetty']);
  assert.equal(bothPresent.ok, true);
});


test('rejected resident-dependent actions leave visit state and runtime time-cost state untouched', async () => {
  const started = visits.beginNeighbourHomeVisit('shetty-home', 4, { invited: false, familyAccess: false });
  const rejected = visits.performNeighbourHomeAction(started.state, 'living-room', 'game-shelf', 'play', ['isha-shetty']);
  assert.equal(rejected.ok, false);
  assert.deepEqual(rejected.state, started.state);
  assert.deepEqual(rejected.state.completedActions, []);

  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const handlerStart = main.indexOf('function performNeighbourHomeAction(action: NeighbourHomeAction): void');
  const handlerEnd = main.indexOf('\nfunction renderWardrobe()', handlerStart);
  const handler = main.slice(handlerStart, handlerEnd);
  const failure = handler.indexOf('if (!result.ok)');
  const stateCommit = handler.indexOf('activeNeighbourVisit = result.state');
  const flagCommit = handler.indexOf('state.flags.push(actionFlag)');
  const timeAdvance = handler.indexOf('advanceWorldTimeWithinNeighbourHomeVisit();');
  const saveCommit = handler.indexOf('save(true);');
  assert.ok(failure >= 0 && stateCommit > failure && flagCommit > failure && timeAdvance > failure && saveCommit > failure, 'failed resident checks must return before state, flags, time or save are committed');
  assert.match(handler.slice(failure, stateCommit), /return;/);
  assert.match(handler.slice(failure, saveCommit), /return;/);
});


test('neighbour-home action time costs are classified centrally and exhaustively', async () => {
  const actions = ['look', 'talk', 'knock', 'sit', 'browse', 'help', 'play', 'leave'];
  const expected = new Map([
    ['look', false], ['talk', true], ['knock', false], ['sit', true],
    ['browse', false], ['help', true], ['play', true], ['leave', false]
  ]);
  for (const action of actions) assert.equal(visits.neighbourHomeActionConsumesTime(action), expected.get(action), action + ' time-cost rule');

  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const handlerStart = main.indexOf('function performNeighbourHomeAction(action: NeighbourHomeAction): void');
  const handlerEnd = main.indexOf('\nfunction ', handlerStart + 10);
  const handler = main.slice(handlerStart, handlerEnd);
  const timeGate = handler.indexOf('if (neighbourHomeActionConsumesTime(action)) {');
  const timeAdvance = handler.indexOf('advanceWorldTimeWithinNeighbourHomeVisit();');
  const timeGateEnd = handler.indexOf('\n  }', timeGate);
  assert.ok(timeGate >= 0 && timeAdvance > timeGate && timeAdvance < timeGateEnd, 'only actions inside the shared time-cost classification advance the clock');
  assert.equal((handler.match(/advanceWorldTimeWithinNeighbourHomeVisit\(\);/g) ?? []).length, 1, 'a time-costing home action advances exactly once');
});


test('an active home visit rolls into a new day, clears only daily actions and restores cleanly', () => {
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  const completed = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'veranda-plants', 'look', []);
  assert.equal(completed.ok, true);
  const sameDay = visits.synchronizeNeighbourHomeVisitDay(completed.state, 4);
  assert.deepEqual(sameDay, completed.state, 'same-day synchronization preserves the completed-action ledger');

  const nextDay = visits.synchronizeNeighbourHomeVisitDay(completed.state, 5);
  assert.equal(nextDay.dayIndex, 5);
  assert.deepEqual(nextDay.completedActions, [], 'new day clears only the daily action ledger');
  const snapshot = visits.getNeighbourHomeVisitSnapshot(nextDay);
  const restored = visits.restoreNeighbourHomeVisitSnapshot(snapshot, 5, { invited: false, familyAccess: false });
  assert.equal(restored.dayIndex, 5);
  assert.deepEqual(restored.completedActions, []);
  const repeated = visits.performNeighbourHomeAction(restored, 'front-veranda', 'veranda-plants', 'look', []);
  assert.equal(repeated.ok, true, 'the same daily activity is available again after rollover and reload');
});


test('a saved visit cannot restore a family-only room for an invited guest', () => {
  const familyAccess = { invited: false, familyAccess: true };
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, familyAccess);
  const livingRoom = visits.moveWithinNeighbourHome(started.state, 'living-room', familyAccess);
  assert.equal(livingRoom.ok, true);
  const privateStudy = visits.moveWithinNeighbourHome(livingRoom.state, 'ananya-study', familyAccess);
  assert.equal(privateStudy.ok, true);
  const snapshot = visits.getNeighbourHomeVisitSnapshot(privateStudy.state);
  assert.equal(visits.restoreNeighbourHomeVisitSnapshot(snapshot, 4, { invited: true, familyAccess: false }), null, 'an invitation must not grant family-only access after reload');
  assert.equal(visits.restoreNeighbourHomeVisitSnapshot(snapshot, 4, familyAccess).roomId, 'ananya-study');
});


test('each neighbour household keeps its own authored room and activity signature', () => {
  const signatures = {
    'ananya-home': { rooms: ['ananya-study', 'family-room', 'garden'], hotspots: ['family-noticeboard', 'garden-play-space'] },
    'meera-home': { rooms: ['workroom', 'balcony'], hotspots: ['photo-wall', 'editing-desk', 'print-rack'] },
    'devika-home': { rooms: ['study', 'balcony-garden'], hotspots: ['library-shelves', 'reading-chair', 'tea-tray'] },
    'shetty-home': { rooms: ['family-room', 'back-garden'], hotspots: ['isha-design-board', 'game-shelf', 'kabir-builds'] },
    'nayak-home': { rooms: ['study', 'back-garden'], hotspots: ['music-shelf', 'board-games', 'bird-feeder'] }
  };
  const roomSignatures = new Set();
  for (const [homeId, signature] of Object.entries(signatures)) {
    const home = neighbours.getNeighbourHome(homeId);
    assert.ok(home, homeId + ' must exist');
    assert.ok(home.architecturalNote.length > 40, homeId + ' must retain its authored architectural identity');
    const roomIds = home.rooms.map(room => room.id);
    const hotspotIds = home.rooms.flatMap(room => room.hotspots.map(hotspot => hotspot.id));
    for (const roomId of signature.rooms) assert.ok(roomIds.includes(roomId), homeId + ' must retain signature room ' + roomId);
    for (const hotspotId of signature.hotspots) assert.ok(hotspotIds.includes(hotspotId), homeId + ' must retain signature hotspot ' + hotspotId);
    roomSignatures.add(roomIds.join('|'));
  }
  assert.equal(roomSignatures.size, Object.keys(signatures).length, 'each household must retain a distinct room layout');
});


test('resident-dependent action availability distinguishes any-resident and named-resident requirements', () => {
  const home = neighbours.getNeighbourHome('meera-home');
  const sofa = home.rooms.flatMap(room => room.hotspots).find(hotspot => hotspot.id === 'living-sofa');
  assert.ok(sofa);
  assert.equal(visits.neighbourHomeActionRequiresResident('talk'), true);
  assert.deepEqual(visits.getMissingNeighbourHomeActionResidents(sofa, 'talk', []), ['meera']);
  assert.deepEqual(visits.getMissingNeighbourHomeActionResidents(sofa, 'talk', ['meera']), []);
  assert.equal(visits.neighbourHomeActionRequiresResident('look'), false);
});
