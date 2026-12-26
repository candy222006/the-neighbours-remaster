import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/neighbour-homes.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const homes = await import('data:text/javascript;base64,' + Buffer.from(javascript, 'utf8').toString('base64'));

test('the neighbour-home registry contains the five real neighbour households and no placeholders', () => {
  assert.deepEqual(
    homes.NEIGHBOUR_HOMES.map(home => home.id),
    ['ananya-home', 'meera-home', 'devika-home', 'shetty-home', 'nayak-home']
  );
  assert.deepEqual(
    homes.NEIGHBOUR_HOMES.map(home => home.householdId),
    ['rao-ananya', 'iyer-meera', 'menon-devika', 'shetty', 'nayak']
  );
  assert.ok(homes.NEIGHBOUR_HOMES.every(home => home.rooms.length > 1));
  assert.equal(homes.getNeighbourHome('unknown-home'), undefined);
});

test('Devika home includes the kitchen connected to the dining area', () => {
  const kitchen = homes.getNeighbourRoom('devika-home', 'kitchen');
  assert.ok(kitchen);
  assert.equal(kitchen.access, 'invitation');
  assert.deepEqual(kitchen.connections, ['dining-area']);
  assert.ok(kitchen.hotspots.some(item => item.id === 'kitchen-kettle' && item.actions.includes('help')));
});

test('the canonical principal-house directory contains exactly six homes and all household residents', () => {
  assert.deepEqual(
    homes.PRINCIPAL_HOUSES.map(house => house.id),
    ['grandparents-home', 'ananya-home', 'devika-home', 'meera-home', 'shetty-home', 'nayak-home']
  );
  assert.deepEqual(homes.validatePrincipalHouses(), []);
  assert.deepEqual(homes.getPrincipalHouse('shetty-home').residentIds, [
    'kiran-shetty', 'deepa-shetty', 'isha-shetty', 'kabir-shetty'
  ]);
  assert.deepEqual(homes.getPrincipalHouse('nayak-home').residentIds, [
    'sandeep-nayak', 'kavitha-nayak', 'rohan-nayak', 'tara-nayak'
  ]);
  assert.equal(homes.getPrincipalHouse('grandparents-home').interior.source, 'home-rooms');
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

test('every neighbour-home room belongs to a reciprocal connected floor plan', () => {
  for (const home of homes.NEIGHBOUR_HOMES) {
    const byId = new Map(home.rooms.map(room => [room.id, room]));
    const reached = new Set([home.arrivalRoomId]);
    const queue = [home.arrivalRoomId];
    while (queue.length) {
      const current = byId.get(queue.shift());
      for (const nextId of current?.connections ?? []) {
        assert.ok(byId.has(nextId), home.id + ' has a missing connection: ' + nextId);
        assert.ok(byId.get(nextId).connections.includes(current.id), home.id + ' has a one-way connection: ' + current.id + ' -> ' + nextId);
        if (!reached.has(nextId)) { reached.add(nextId); queue.push(nextId); }
      }
    }
    assert.equal(reached.size, home.rooms.length, home.id + ' contains an unreachable room');
  }
});

test('content validation catches duplicate room and hotspot identifiers', () => {
  const invalid = [{
    id: 'ananya-home',
    householdId: 'rao-ananya',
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

test('authored home outcomes match available actions and carry unique persistent memory flags', () => {
  const outcomes = homes.NEIGHBOUR_HOMES.flatMap(home => home.rooms.filter(room => room.access !== 'family-only').flatMap(room => room.hotspots
    .filter(hotspot => hotspot.actionResponses || hotspot.storyFlag)
    .map(hotspot => ({ home, room, hotspot }))));
  const flags = outcomes.map(item => item.hotspot.storyFlag).filter(Boolean);
  assert.ok(outcomes.length >= 20, 'the five homes should offer a substantial set of authored interactions');
  assert.equal(flags.length, new Set(flags).size, 'each hotspot memory flag should be unique');
  for (const home of homes.NEIGHBOUR_HOMES) {
    assert.ok(home.rooms.some(room => room.access !== 'family-only' && room.hotspots.some(hotspot => hotspot.actionResponses)), home.id + ' needs at least one authored interaction in an accessible room');
    const frontDoor = home.rooms.flatMap(room => room.hotspots).find(hotspot => hotspot.id === 'front-door');
    if (frontDoor?.actions.includes('knock')) assert.ok(frontDoor.actionResponses?.knock?.includes('{resident}'));
  }

  for (const { home, room, hotspot } of outcomes) {
    assert.ok(hotspot.storyFlag?.startsWith('home-memory:'), home.id + '/' + room.id + '/' + hotspot.id);
    for (const [action, response] of Object.entries(hotspot.actionResponses ?? {})) {
      assert.ok(hotspot.actions.includes(action), action + ' must be available on ' + hotspot.id);
      assert.ok(response.length >= 20, hotspot.id + ' needs a meaningful authored response');
    }
  }
});
