import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/home-rooms.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const rooms = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('home contains four connected, named rooms with distinct authored descriptions', () => {
  assert.deepEqual(rooms.HOME_ROOMS.map(room => room.id), ['living-room', 'kitchen', 'veranda', 'bedroom']);
  assert.equal(new Set(rooms.HOME_ROOMS.map(room => room.title)).size, 4);
  assert.ok(rooms.HOME_ROOMS.every(room => room.description.length > 100));
  assert.equal(rooms.getHomeRoom('bedroom').title, 'Candy’s bedroom');
});

test('grandparents home navigation follows reciprocal connected doorways', () => {
  for (const room of rooms.HOME_ROOMS) {
    assert.ok(room.connections.length > 0, room.id + ' needs an exit');
    for (const targetId of room.connections) {
      const target = rooms.getHomeRoom(targetId);
      assert.ok(target.connections.includes(room.id), room.id + ' -> ' + targetId + ' must be reciprocal');
    }
  }
  assert.deepEqual(rooms.getHomeRoom('living-room').connections, ['kitchen', 'veranda', 'bedroom']);
});

test('every room hotspot has a unique ID, usable screen position and at least one action', () => {
  const allowedActions = new Set(['inspect', 'computer', 'phone', 'rest', 'cook', 'listen', 'sit', 'wardrobe']);
  for (const room of rooms.HOME_ROOMS) {
    const ids = room.hotspots.map(hotspot => hotspot.id);
    assert.equal(new Set(ids).size, ids.length, 'duplicate hotspot in ' + room.id);
    assert.ok(room.hotspots.length >= 3, 'too few interactions in ' + room.id);
    for (const hotspot of room.hotspots) {
      assert.ok(hotspot.x >= 0 && hotspot.x <= 100);
      assert.ok(hotspot.y >= 0 && hotspot.y <= 100);
      assert.ok(hotspot.detail.length > 80);
      assert.ok(hotspot.actions.length > 0);
      assert.ok(hotspot.actions.every(action => allowedActions.has(action.id)));
    }
  }
});

test('bedroom connects to the existing computer and phone flows plus a time-advancing rest action', () => {
  const bedroom = rooms.getHomeRoom('bedroom');
  assert.ok(bedroom.hotspots.some(hotspot => hotspot.actions.some(action => action.id === 'computer')));
  assert.ok(bedroom.hotspots.some(hotspot => hotspot.actions.some(action => action.id === 'phone')));
  assert.ok(bedroom.hotspots.some(hotspot => hotspot.actions.some(action => action.id === 'rest')));
});
