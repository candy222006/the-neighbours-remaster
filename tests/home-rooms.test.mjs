import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/home-rooms.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const rooms = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('grandparents home has seven connected, named rooms with distinct authored descriptions', () => {
  assert.deepEqual(rooms.HOME_ROOMS.map(room => room.id), [
    'living-room', 'kitchen', 'veranda', 'bedroom', 'entrance', 'dining-room', 'garden'
  ]);
  assert.equal(new Set(rooms.HOME_ROOMS.map(room => room.title)).size, 7);
  assert.ok(rooms.HOME_ROOMS.every(room => room.description.length > 100));
  assert.equal(rooms.getHomeRoom('bedroom').title, 'Candy’s bedroom');
  assert.equal(rooms.getHomeRoom('entrance').title, 'The entrance hall');
  assert.equal(rooms.getHomeRoom('dining-room').title, 'The dining room');
  assert.equal(rooms.getHomeRoom('garden').title, 'The back garden');
});

test('grandparents home navigation follows reciprocal connected doorways', () => {
  for (const room of rooms.HOME_ROOMS) {
    assert.ok(room.connections.length > 0, room.id + ' needs an exit');
    for (const targetId of room.connections) {
      const target = rooms.getHomeRoom(targetId);
      assert.ok(target.connections.includes(room.id), room.id + ' -> ' + targetId + ' must be reciprocal');
    }
  }
  assert.deepEqual(rooms.getHomeRoom('living-room').connections, ['kitchen', 'veranda', 'bedroom', 'entrance']);
  assert.deepEqual(rooms.getHomeRoom('kitchen').connections, ['living-room', 'dining-room']);
  assert.deepEqual(rooms.getHomeRoom('veranda').connections, ['living-room', 'garden']);
});

test('every room hotspot has a unique ID, usable screen position and at least one action', () => {
  const allowedActions = new Set(['inspect', 'computer', 'phone', 'rest', 'cook', 'listen', 'sit', 'private-time', 'sleep']);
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
  assert.ok(bedroom.hotspots.some(hotspot => hotspot.actions.some(action => action.id === 'private-time')));
  assert.ok(bedroom.hotspots.some(hotspot => hotspot.actions.some(action => action.id === 'sleep')));
});

test('new household spaces offer distinct, non-story interactions', () => {
  const entrance = rooms.getHomeRoom('entrance');
  const dining = rooms.getHomeRoom('dining-room');
  const garden = rooms.getHomeRoom('garden');
  assert.ok(entrance.hotspots.some(hotspot => hotspot.id === 'front-door'));
  assert.ok(dining.hotspots.some(hotspot => hotspot.actions.some(action => action.id === 'sit')));
  assert.ok(garden.hotspots.some(hotspot => hotspot.id === 'tulsi-plant'));
  assert.ok([entrance, dining, garden].every(room => room.hotspots.every(hotspot => hotspot.actions.every(action => action.id !== 'computer' && action.id !== 'phone'))));
});

test('sitting feedback names the selected grandparents-home seat or area', () => {
  const cases = [
    ['dining-table', 'The dining table', 'You settle in at the dining table for a few minutes and let the day move at its own pace.'],
    ['garden-bench', 'The garden bench', 'You settle in at the garden bench for a few minutes and let the day move at its own pace.'],
    ['veranda-chair', 'The wooden chair', 'You settle in at the wooden chair for a few minutes and let the day move at its own pace.']
  ];
  for (const [hotspotId, name, expected] of cases) {
    const hotspot = rooms.HOME_ROOMS.flatMap(room => room.hotspots).find(item => item.id === hotspotId);
    assert.ok(hotspot, hotspotId + ' must exist');
    assert.equal(rooms.describeHomeActionOutcome('sit', hotspot), expected);
  }
});

test('rest and radio actions retain their distinct contextual outcomes', () => {
  assert.match(rooms.describeHomeActionOutcome('rest', { name: 'The bed' }), /lie down/);
  assert.match(rooms.describeHomeActionOutcome('listen', { name: 'The old radio' }), /familiar station/);
});
