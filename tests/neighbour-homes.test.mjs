import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/neighbour-homes.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const homes = await import('data:text/javascript;base64,' + Buffer.from(javascript, 'utf8').toString('base64'));

test('the six-house registry preserves the three established residents and reserves undefined homes', () => {
  assert.deepEqual(
    homes.NEIGHBOUR_HOMES.map(home => home.id),
    ['ananya-home', 'meera-home', 'devika-home', 'neighbour-home-04', 'neighbour-home-05', 'neighbour-home-06']
  );
  assert.equal(homes.getNeighbourHome('ananya-home').residentId, 'ananya');
  assert.equal(homes.getNeighbourHome('meera-home').residentId, 'meera');
  assert.equal(homes.getNeighbourHome('devika-home').residentId, 'devika');
  assert.equal(homes.NEIGHBOUR_HOMES.filter(home => home.residentId === null).length, 3);
});

test('Ananya’s home has a guest-facing arrival and distinct family, work and outdoor spaces', () => {
  const home = homes.getNeighbourHome('ananya-home');
  assert.equal(home.arrivalRoomId, 'front-veranda');
  assert.deepEqual(
    home.rooms.map(room => room.id),
    ['front-veranda', 'living-room', 'dining-area', 'kitchen', 'family-room', 'ananya-study', 'garden']
  );
  assert.ok(home.rooms.some(room => room.id === 'ananya-study' && room.access === 'family-only'));
  assert.ok(home.rooms.some(room => room.id === 'family-room' && room.access === 'invitation'));
  assert.ok(home.rooms.every(room => room.description.length > 50));
});

test('room access never confuses room existence with permission to enter', () => {
  const home = homes.getNeighbourHome('ananya-home');
  const guestRoom = homes.getNeighbourRoom(home.id, 'living-room');
  const invitationRoom = homes.getNeighbourRoom(home.id, 'garden');
  const privateRoom = homes.getNeighbourRoom(home.id, 'ananya-study');

  assert.ok(guestRoom && invitationRoom && privateRoom);
  assert.equal(homes.canEnterNeighbourRoom(guestRoom), true);
  assert.equal(homes.canEnterNeighbourRoom(invitationRoom), false);
  assert.equal(homes.canEnterNeighbourRoom(invitationRoom, { invited: true, familyAccess: false }), true);
  assert.equal(homes.canEnterNeighbourRoom(privateRoom, { invited: true, familyAccess: false }), false);
  assert.equal(homes.canEnterNeighbourRoom(privateRoom, { invited: false, familyAccess: true }), true);
});

test('every house has a valid arrival room and every authored hotspot has an action', () => {
  assert.deepEqual(homes.validateNeighbourHomes(), []);
  for (const home of homes.NEIGHBOUR_HOMES) {
    assert.ok(home.rooms.some(room => room.id === home.arrivalRoomId));
    for (const room of home.rooms) {
      for (const hotspot of room.hotspots) {
        assert.ok(hotspot.id.length > 0);
        assert.ok(hotspot.description.length > 20);
        assert.ok(hotspot.actions.length > 0);
      }
    }
  }
});

test('content validation catches duplicate room and hotspot identifiers', () => {
  const invalid = [{
    id: 'ananya-home',
    residentId: 'ananya',
    displayName: 'Test home',
    architecturalNote: 'Test',
    arrivalRoomId: 'entry',
    rooms: [
      { id: 'entry', title: 'Entry', access: 'guest', description: 'Entry room', hotspots: [{ id: 'door', label: 'Door', description: 'A door', actions: ['knock'] }] },
      { id: 'entry', title: 'Second entry', access: 'guest', description: 'Duplicate room', hotspots: [{ id: 'door', label: 'Door', description: 'Another door', actions: ['knock'] }] }
    ]
  }];
  const errors = homes.validateNeighbourHomes(invalid);
  assert.ok(errors.some(error => error.includes('duplicate room id')));
  assert.ok(errors.some(error => error.includes('duplicate hotspot')));
});
