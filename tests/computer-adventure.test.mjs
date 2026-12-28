import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

test('Tidebound stages have valid maps, starts, exits and three signal markers', async () => {
  const game = await loadModule('../src/world/computer-adventure.ts');
  assert.equal(game.getTideboundLevelCount(), 4);
  for (const level of game.TIDEBOUND_LEVELS) {
    assert.equal(level.map.length, 12);
    assert.ok(level.map.every(row => row.length === 20));
    assert.equal(level.map.flatMap(row => [...row]).filter(tile => tile === 'S').length, 1);
    assert.equal(level.map.flatMap(row => [...row]).filter(tile => tile === 'E').length, 1);
    assert.equal(level.map.flatMap(row => [...row]).filter(tile => tile === 'M').length, 3);
    assert.ok(level.map.flatMap(row => [...row]).includes('H'));
    assert.ok(level.map.flatMap(row => [...row]).includes('K'));
  }
});

test('Tidebound movement is bounded by rocks and dash increases movement distance', async () => {
  const game = await loadModule('../src/world/computer-adventure.ts');
  const normal = game.createTideboundState(1);
  const dashed = game.createTideboundState(1);
  const moved = game.stepTideboundState(normal, { moveX: 1, moveY: 0 }, 0.05);
  const dashedMove = game.stepTideboundState(dashed, { moveX: 1, moveY: 0, dash: true }, 0.05);
  assert.ok(dashedMove.player.x - dashed.player.x > moved.player.x - normal.player.x);
  let state = game.createTideboundState(1);
  state.player.x = 4.75 * game.TIDEBOUND_TILE_SIZE;
  state.player.y = 1.5 * game.TIDEBOUND_TILE_SIZE;
  const blocked = game.stepTideboundState(state, { moveX: 1, moveY: 0 }, 0.05);
  assert.equal(blocked.player.x, state.player.x);
});

test('Tidebound collects signal markers and only clears a stage after all markers', async () => {
  const game = await loadModule('../src/world/computer-adventure.ts');
  let state = game.createTideboundState(1);
  state.player.x = 11.5 * game.TIDEBOUND_TILE_SIZE;
  state.player.y = 2.5 * game.TIDEBOUND_TILE_SIZE;
  state = game.stepTideboundState(state, { moveX: 0, moveY: 0 }, 0.01);
  assert.equal(state.collectedMarkers.length, 1);
  state.player.x = 17.5 * game.TIDEBOUND_TILE_SIZE;
  state.player.y = 9.5 * game.TIDEBOUND_TILE_SIZE;
  state = game.stepTideboundState(state, { moveX: 0, moveY: 0 }, 0.01);
  assert.equal(state.won, false);
  for (const [x, y] of [[3, 4], [9, 7]]) {
    state.player.x = (x + 0.5) * game.TIDEBOUND_TILE_SIZE;
    state.player.y = (y + 0.5) * game.TIDEBOUND_TILE_SIZE;
    state = game.stepTideboundState(state, { moveX: 0, moveY: 0 }, 0.01);
  }
  state.player.x = 17.5 * game.TIDEBOUND_TILE_SIZE;
  state.player.y = 9.5 * game.TIDEBOUND_TILE_SIZE;
  state = game.stepTideboundState(state, { moveX: 0, moveY: 0 }, 0.01);
  assert.equal(state.won, true);
});

test('Tidebound hazards cost a heart and respawn, while medkits restore health once', async () => {
  const game = await loadModule('../src/world/computer-adventure.ts');
  let state = game.createTideboundState(1);
  state.player.x = 15.5 * game.TIDEBOUND_TILE_SIZE;
  state.player.y = 6.5 * game.TIDEBOUND_TILE_SIZE;
  state = game.stepTideboundState(state, { moveX: 0, moveY: 0 }, 0.01);
  assert.equal(state.player.health, 2);
  assert.equal(state.player.x, 1.5 * game.TIDEBOUND_TILE_SIZE);
  state.player.health = 1;
  state.player.invulnerable = 0;
  state.player.x = 9.5 * game.TIDEBOUND_TILE_SIZE;
  state.player.y = 10.5 * game.TIDEBOUND_TILE_SIZE;
  state = game.stepTideboundState(state, { moveX: 0, moveY: 0 }, 0.01);
  assert.equal(state.player.health, 2);
  assert.equal(state.collectedMedkits.length, 1);
});

test('Tidebound progress persists unlocks, best times and resumable stage selection', async () => {
  const game = await loadModule('../src/world/computer-adventure.ts');
  const started = game.setTideboundLastLevel([], 1);
  const cleared = game.recordTideboundClear(started, 1, 42.5, 3);
  const progress = game.getTideboundProgress(cleared);
  assert.equal(progress.unlockedLevel, 2);
  assert.equal(progress.lastLevel, 2);
  assert.deepEqual(progress.completedLevels, [1]);
  assert.equal(progress.bestTimes['1'], 42.5);
  assert.equal(progress.totalMarkers, 3);
  assert.equal(progress.runs, 1);
  const improved = game.recordTideboundClear(cleared, 1, 39.2, 3);
  assert.equal(game.getTideboundProgress(improved).bestTimes['1'], 39.2);
  assert.equal(game.getTideboundProgress(improved).runs, 2);
});

test('Tidebound progress rejects locked stages and safely normalizes malformed saves', async () => {
  const game = await loadModule('../src/world/computer-adventure.ts');
  assert.deepEqual(game.getTideboundProgress([]), {
    unlockedLevel: 1, lastLevel: 1, completedLevels: [], bestTimes: {}, totalMarkers: 0, runs: 0
  });
  assert.deepEqual(game.getTideboundProgress(['computer-tidebound-progress:v1:broken']), {
    unlockedLevel: 1, lastLevel: 1, completedLevels: [], bestTimes: {}, totalMarkers: 0, runs: 0
  });
  const invalid = game.setTideboundLastLevel([], 4);
  assert.equal(game.getTideboundProgress(invalid).lastLevel, 1);
});

test('every Tidebound marker and exit is reachable from its stage start', async () => {
  const game = await loadModule('../src/world/computer-adventure.ts');
  for (const level of game.TIDEBOUND_LEVELS) {
    const start = level.map.flatMap((row, y) => [...row].map((tile, x) => ({ tile, x, y }))).find(cell => cell.tile === 'S');
    const targets = level.map.flatMap((row, y) => [...row].map((tile, x) => ({ tile, x, y }))).filter(cell => cell.tile === 'M' || cell.tile === 'E');
    const queue = [[start.x, start.y]];
    const seen = new Set([start.x + ',' + start.y]);
    while (queue.length) {
      const [x, y] = queue.shift();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy, key = nx + ',' + ny;
        if (ny < 0 || ny >= level.map.length || nx < 0 || nx >= level.map[ny].length || level.map[ny][nx] === '#' || seen.has(key)) continue;
        seen.add(key);
        queue.push([nx, ny]);
      }
    }
    assert.ok(targets.every(target => seen.has(target.x + ',' + target.y)), level.name + ' has an unreachable marker or exit');
  }
});
