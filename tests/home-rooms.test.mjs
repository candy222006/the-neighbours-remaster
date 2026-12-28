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
  const allowedActions = new Set(['inspect', 'computer', 'phone', 'rest', 'cook', 'listen', 'sit', 'water', 'display-photo', 'private-time', 'sleep']);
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
  assert.ok(rooms.getHomeRoom('living-room').hotspots.find(hotspot => hotspot.id === 'family-photograph').actions.some(action => action.id === 'display-photo'));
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


test('veranda jasmine, garden tulsi and the shared pot row can be watered as distinct home interactions', () => {
  const jasmine = rooms.getHomeRoom('veranda').hotspots.find(item => item.id === 'jasmine-pot');
  const garden = rooms.getHomeRoom('garden');
  const tulsi = garden.hotspots.find(item => item.id === 'tulsi-plant');
  const pots = garden.hotspots.find(item => item.id === 'garden-pots');
  assert.ok(jasmine.actions.some(action => action.id === 'water'));
  assert.ok(tulsi.actions.some(action => action.id === 'water'));
  assert.ok(pots.actions.some(action => action.id === 'water'));
  assert.match(rooms.describeHomeActionOutcome('water', jasmine), /water the jasmine plant carefully/i);
  assert.match(rooms.describeHomeActionOutcome('water', tulsi), /water the tulsi plant carefully/i);
  assert.match(rooms.describeHomeActionOutcome('water', pots), /water the row of pots carefully/i);
});

test('plant care is day-scoped, validated and retained through the general save-flag cap', () => {
  const jasmineFlag = rooms.getHomePlantWaterFlag('jasmine-pot', 12);
  const tulsiFlag = rooms.getHomePlantWaterFlag('tulsi-plant', 12);
  const potsFlag = rooms.getHomePlantWaterFlag('garden-pots', 12);
  assert.equal(jasmineFlag, 'home-plant-watered:v1:12:jasmine-pot');
  assert.equal(rooms.isHomePlantWateredToday([jasmineFlag], 'jasmine-pot', 12), true);
  assert.equal(rooms.isHomePlantWateredToday([jasmineFlag], 'jasmine-pot', 13), false);
  assert.equal(rooms.isHomePlantWateredToday([jasmineFlag], 'tulsi-plant', 12), false);
  assert.equal(rooms.isHomePlantWateredToday([potsFlag], 'garden-pots', 12), true);
  assert.equal(rooms.isHomePlantWateredToday([potsFlag], 'jasmine-pot', 12), false);
  assert.throws(() => rooms.getHomePlantWaterFlag('unknown-plant', 12));
  const old = rooms.getHomePlantWaterFlag('tulsi-plant', 1);
  const recentJasmineFlag = rooms.getHomePlantWaterFlag('jasmine-pot', 39);
  const recentTulsiFlag = rooms.getHomePlantWaterFlag('tulsi-plant', 40);
  const recentPotsFlag = rooms.getHomePlantWaterFlag('garden-pots', 40);
  const retained = rooms.retainHomePlantCareFlags(
    [...Array.from({ length: 500 }, (_, index) => 'older-flag:' + index), recentJasmineFlag, recentTulsiFlag, recentPotsFlag, old, 'home-plant-watered:v1:41:unknown-plant'],
    ['older-flag:0'],
    40
  );
  assert.ok(retained.includes(recentJasmineFlag));
  assert.ok(retained.includes(recentTulsiFlag));
  assert.ok(retained.includes(recentPotsFlag));
  assert.ok(!retained.includes(old));
  assert.ok(!retained.includes('home-plant-watered:v1:13:unknown-plant'));
});


test('the latest player-made kitchen routine is visible on later visits without changing other rooms', async () => {
  const base = rooms.getHomeRoomDescription('kitchen', []);
  const omelette = rooms.getHomeRoomDescription('kitchen', ['personal-cooking-omelette']);
  const upma = rooms.getHomeRoomDescription('kitchen', ['personal-cooking-upma']);
  const improvised = rooms.getHomeRoomDescription('kitchen', ['personal-cooking-improvised']);
  assert.notEqual(omelette, base);
  assert.match(omelette, /omelette and toast/);
  assert.match(upma, /upma/);
  assert.match(improvised, /improvised a meal/);
  assert.match(rooms.getHomeRoomDescription('kitchen', ['personal-cooking-upma', 'personal-cooking-omelette']), /omelette and toast/);
  assert.equal(rooms.getHomeRoomDescription('living-room', ['personal-cooking-omelette']), rooms.getHomeRoom('living-room').description);
  assert.match(await readFile(new URL('../src/main.ts', import.meta.url), 'utf8'), /getHomeRoomDescription\(room\.id, state\.flags, state\.economy\.inventory\)/);
});


test('the latest computer or gaming routine is visible on later bedroom visits', () => {
  const base = rooms.getHomeRoomDescription('bedroom', []);
  const project = rooms.getHomeRoomDescription('bedroom', ['personal-computer-project']);
  const learning = rooms.getHomeRoomDescription('bedroom', ['personal-computer-learning']);
  const organised = rooms.getHomeRoomDescription('bedroom', ['personal-computer-organised']);
  const balanced = rooms.getHomeRoomDescription('bedroom', ['personal-gaming-balanced']);
  const explored = rooms.getHomeRoomDescription('bedroom', ['personal-gaming-explored']);
  const longSession = rooms.getHomeRoomDescription('bedroom', ['personal-gaming-long-session']);
  for (const description of [project, learning, organised, balanced, explored, longSession]) assert.notEqual(description, base);
  assert.match(project, /personal computer project/);
  assert.match(learning, /technology or science video/);
  assert.match(organised, /sorted the files/);
  assert.match(balanced, /couple of matches/);
  assert.match(explored, /unfamiliar game or mode/);
  assert.match(longSession, /longer casual gaming session/);
  assert.match(rooms.getHomeRoomDescription('bedroom', ['personal-computer-project', 'personal-gaming-explored']), /unfamiliar game or mode/);
  assert.match(rooms.getHomeRoomDescription('bedroom', ['personal-gaming-explored', 'personal-computer-project']), /personal computer project/);
});


test('recent plant care is visible in the matching veranda and garden descriptions', () => {
  const jasmine = rooms.getHomeRoomDescription('veranda', ['home-plant-watered:v1:18:jasmine-pot']);
  const tulsi = rooms.getHomeRoomDescription('garden', ['home-plant-watered:v1:20:tulsi-plant']);
  const pots = rooms.getHomeRoomDescription('garden', ['home-plant-watered:v1:19:garden-pots']);
  assert.match(jasmine, /jasmine pot has been watered/);
  assert.match(tulsi, /tulsi has been watered/);
  assert.match(pots, /row of pots has been watered/);
  assert.equal(rooms.getHomeRoomDescription('garden', ['home-plant-watered:v1:20:jasmine-pot']), rooms.getHomeRoom('garden').description);
  assert.equal(rooms.getHomeRoomDescription('veranda', ['home-plant-watered:v1:20:tulsi-plant']), rooms.getHomeRoom('veranda').description);
  assert.equal(rooms.getHomeRoomDescription('garden', ['home-plant-watered:v1:20:unknown-plant']), rooms.getHomeRoom('garden').description);
});


test('the grandparents kitchen reflects groceries currently held in the active inventory', async () => {
  const base = rooms.getHomeRoomDescription('kitchen', [], {});
  const stocked = rooms.getHomeRoomDescription('kitchen', [], {
    eggs: 2,
    bread: 1,
    'market-curry-leaves': 3,
    'market-tomatoes': 1
  });
  assert.equal(base, rooms.getHomeRoom('kitchen').description);
  assert.match(stocked, /groceries you have brought home are on hand: eggs, bread, tomatoes, curry leaves/);
  assert.equal(rooms.getHomeRoomDescription('living-room', [], { eggs: 2 }), rooms.getHomeRoom('living-room').description);
  assert.equal(rooms.getHomeRoomDescription('kitchen', [], { eggs: 0, bread: -1, rava: Number.NaN }), rooms.getHomeRoom('kitchen').description);
});

test('pantry feedback updates after ingredients are consumed and stays save-slot scoped', () => {
  const beforeCooking = rooms.getHomeRoomDescription('kitchen', [], { eggs: 1, bread: 1, rava: 1 });
  const afterCooking = rooms.getHomeRoomDescription('kitchen', [], { rava: 1 });
  assert.match(beforeCooking, /eggs, bread, semolina/);
  assert.doesNotMatch(afterCooking, /eggs|bread/);
  assert.match(afterCooking, /semolina/);
});

test('pantry inventory feedback composes with existing kitchen routine memories', () => {
  const description = rooms.getHomeRoomDescription('kitchen', ['personal-cooking-omelette'], { eggs: 1 });
  assert.match(description, /omelette and toast/);
  assert.match(description, /groceries you have brought home are on hand: eggs/);
});
