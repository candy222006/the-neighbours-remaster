import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

async function loadTypeScript(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const navigation = await loadTypeScript('../src/world/room-navigation.ts');
const neighbours = await loadTypeScript('../src/world/neighbour-homes.ts');

test('grandparents room navigation exposes only direct connected rooms', () => {
  const options = navigation.getRoomNavigationOptions({ kind: 'grandparents', currentRoomId: 'living-room' });
  assert.deepEqual(options.map(option => option.roomId), ['kitchen', 'veranda', 'bedroom']);
  assert.equal(options.every(option => option.accessible), true);
  assert.equal(navigation.resolveRoomNavigation({ kind: 'grandparents', currentRoomId: 'living-room' }, 'kitchen').ok, true);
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

test('neighbour navigation shows invitation and family-only rooms as locked options', () => {
  const home = neighbours.NEIGHBOUR_HOMES.find(item => item.id === 'ananya-home');
  assert.ok(home);
  const roomWithRestrictedConnection = home.rooms.find(room =>
    (room.connections ?? []).some(id => home.rooms.find(candidate => candidate.id === id)?.access !== 'guest')
  );
  if (!roomWithRestrictedConnection) {
    assert.ok(home.rooms.some(room => room.access === 'invitation' || room.access === 'family-only'));
    return;
  }
  const options = navigation.getRoomNavigationOptions({
    kind: 'neighbour',
    homeId: home.id,
    currentRoomId: roomWithRestrictedConnection.id,
    access: { invited: false, familyAccess: false }
  });
  const restricted = options.find(option => option.roomId === roomWithRestrictedConnection.connections.find(id => home.rooms.find(candidate => candidate.id === id)?.access !== 'guest'));
  assert.ok(restricted);
  assert.equal(restricted.accessible, false);
  assert.ok(restricted.lockedReason);
});

test('neighbour room movement requires a direct connection and valid access', () => {
  const home = neighbours.NEIGHBOUR_HOMES[0];
  const current = home.rooms.find(room => room.id === home.arrivalRoomId);
  assert.ok(current);
  const connected = (current.connections ?? []).map(id => home.rooms.find(room => room.id === id)).find(Boolean);
  if (!connected) return;
  const context = { kind: 'neighbour', homeId: home.id, currentRoomId: current.id, access: { invited: false, familyAccess: false } };
  const result = navigation.resolveRoomNavigation(context, connected.id);
  if (connected.access === 'guest') {
    assert.deepEqual(result, { ok: true, roomId: connected.id, title: connected.title });
  } else {
    assert.deepEqual(result, { ok: false, reason: 'room-locked' });
    const invited = navigation.resolveRoomNavigation({ ...context, access: { invited: true, familyAccess: false } }, connected.id);
    assert.equal(invited.ok, connected.access === 'invitation');
  }
  assert.deepEqual(navigation.resolveRoomNavigation(context, 'not-a-room'), { ok: false, reason: 'unknown-room' });
});

test('all authored home room graphs have valid connections, reachability and hotspot data', () => {
  assert.deepEqual(navigation.validateGrandparentsRoomGraph(), []);
  assert.deepEqual(neighbours.validateNeighbourHomes(), []);
});
