import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/world/last-stand.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
const game = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
const idle = { moveX: 0, moveY: 0, aimX: 1, aimY: 0, fire: false };

test('creates a complete offline match with player, eleven opponents and loot', () => {
  const state = game.createBattleState(9);
  assert.equal(state.bots.length, 11);
  assert.equal(state.loot.length, 23);
  assert.equal(game.battleAliveCount(state), 12);
  assert.equal(state.ammo, 12);
});

test('movement advances the player without leaving the arena', () => {
  const state = game.createBattleState();
  const startX = state.player.x;
  game.stepBattle(state, { ...idle, moveX: 1 }, 0.05);
  assert.ok(state.player.x > startX);
  assert.ok(state.player.x <= 1772);
});

test('firing consumes ammunition and creates a projectile', () => {
  const state = game.createBattleState();
  game.fireBattleWeapon(state, 1, 0);
  assert.equal(state.ammo, 11);
  assert.equal(state.bullets.length, 1);
});

test('reload is time-based and transfers reserve ammunition', () => {
  const state = game.createBattleState();
  state.ammo = 0;
  game.reloadBattleWeapon(state);
  for (let i = 0; i < 25; i++) game.stepBattle(state, idle, 0.05);
  assert.equal(state.ammo, 12);
  assert.equal(state.reserve, 36);
});

test('collecting nearby loot grants its effect', () => {
  const state = game.createBattleState();
  state.player.hp = 50;
  state.loot = [{ id: 1, x: state.player.x, y: state.player.y, kind: 'medkit', amount: 35 }];
  game.stepBattle(state, idle, 0.02);
  assert.equal(state.player.hp, 85);
  assert.equal(state.loot.length, 0);
});

test('safe zone shrinks over time and damages players outside', () => {
  const state = game.createBattleState();
  state.player.x = 100;
  state.player.y = 100;
  state.elapsed = 18;
  const hp = state.player.hp;
  for (let i = 0; i < 500; i++) game.stepBattle(state, idle, 0.05);
  assert.ok(state.zoneRadius < 790);
  assert.ok(state.player.hp < hp);
});

test('eliminated player ends the match', () => {
  const state = game.createBattleState();
  state.player.hp = 1;
  state.player.x = 0;
  state.player.y = 0;
  for (let i = 0; i < 200; i++) game.stepBattle(state, idle, 0.05);
  assert.ok(state.ended);
  assert.equal(state.result, 'eliminated');
});

test('tactical radar maps the player, living opponents and loot to arena coordinates', () => {
  const state = game.createBattleState(3);
  const radar = game.getBattleRadar(state);
  assert.equal(radar.contacts.length, 1 + 11 + 23);
  assert.deepEqual(radar.contacts[0], { kind: 'player', x: 0.5, y: 0.5 });
  assert.ok(radar.contacts.every(contact => contact.x >= 0 && contact.x <= 1 && contact.y >= 0 && contact.y <= 1));
  assert.ok(radar.zone.radiusX > 0 && radar.zone.radiusY > 0);
});

test('tactical radar hides eliminated opponents and the dead player', () => {
  const state = game.createBattleState();
  state.bots[0].alive = false;
  state.player.alive = false;
  const radar = game.getBattleRadar(state);
  assert.equal(radar.contacts.filter(contact => contact.kind === 'opponent').length, 10);
  assert.equal(radar.contacts.filter(contact => contact.kind === 'player').length, 0);
  assert.equal(radar.contacts.filter(contact => contact.kind === 'loot').length, 23);
});

test('tactical radar is read-only and reports the current safe-zone size', () => {
  const state = game.createBattleState();
  const before = structuredClone(state);
  const radar = game.getBattleRadar(state);
  assert.deepEqual(state, before);
  assert.equal(radar.zone.radiusX, state.zoneRadius / 1800);
  assert.equal(radar.zone.radiusY, state.zoneRadius / 1200);
});

test('a player elimination increments the player elimination count exactly once', () => {
  const state = game.createBattleState(17);
  state.bots = [{ id: 1, x: 700, y: 600, hp: 20, alive: true, angle: 0, cooldown: 100, bot: true, kills: 0 }];
  state.loot = [];
  state.player.x = 600;
  state.player.y = 600;
  state.bullets = [{ x: 700, y: 600, vx: 0, vy: 0, owner: 0, life: 1, damage: 34 }];
  game.stepBattle(state, idle, 0.05);
  assert.equal(state.kills, 1);
  assert.equal(state.player.kills, 1);
});

test('bot eliminations are attributed once to the firing opponent', () => {
  const state = game.createBattleState(21);
  state.player.x = 900;
  state.player.y = 1100;
  state.bots = [
    { id: 1, x: 500, y: 500, hp: 1, alive: true, angle: 0, cooldown: 0, bot: true, kills: 0 },
    { id: 2, x: 520, y: 500, hp: 100, alive: true, angle: 0, cooldown: 100, bot: true, kills: 0 }
  ];
  state.loot = [];
  state.bullets = [{ x: 500, y: 500, vx: 0, vy: 0, owner: 2, life: 1, damage: 10 }];
  game.stepBattle(state, idle, 0.02);
  assert.equal(state.bots[0].alive, false);
  assert.equal(state.bots[1].kills, 1);
});


test('opponents use distinct tactical movement and seek useful recovery loot', () => {
  const state = game.createBattleState(31);
  const bot = { id: 1, x: 400, y: 600, hp: 30, alive: true, angle: 0, cooldown: 100, bot: true, kills: 0, ammo: 12, reserve: 24, weapon: 'pistol', armour: 0 };
  state.player.x = 1500;
  state.player.y = 600;
  state.bots = [bot];
  state.loot = [{ id: 90, x: 450, y: 600, kind: 'medkit', amount: 35 }];
  for (let i = 0; i < 20 && state.loot.length; i++) game.stepBattle(state, idle, 0.05);
  assert.equal(state.loot.length, 0);
  assert.equal(bot.hp, 65);
});

test('opponents actively rotate back toward the safe zone instead of waiting outside it', () => {
  const state = game.createBattleState(32);
  const bot = state.bots[0];
  bot.x = 100;
  bot.y = 100;
  state.player.x = 1650;
  state.player.y = 1100;
  state.zoneX = 900;
  state.zoneY = 600;
  state.zoneRadius = 200;
  const before = Math.hypot(bot.x - state.zoneX, bot.y - state.zoneY);
  game.stepBattle(state, idle, 0.05);
  const after = Math.hypot(bot.x - state.zoneX, bot.y - state.zoneY);
  assert.ok(after < before);
});

test('rifle-equipped opponents fire more damaging aimed shots and consume ammunition', () => {
  const state = game.createBattleState(33);
  const bot = { id: 1, x: 600, y: 600, hp: 100, alive: true, angle: 0, cooldown: 0, bot: true, kills: 0, ammo: 12, reserve: 24, weapon: 'rifle', armour: 0, reloadTimer: 0 };
  state.player.x = 900;
  state.player.y = 600;
  state.bots = [bot];
  state.loot = [];
  game.stepBattle(state, idle, 0.05);
  assert.equal(bot.ammo, 11);
  assert.ok(state.bullets.some(bullet => bullet.owner === bot.id && bullet.damage === 11));
});

test('opponent ammunition requires a timed reload instead of infinite firing', () => {
  const state = game.createBattleState(34);
  const bot = state.bots[0];
  state.loot = [];
  bot.ammo = 0;
  bot.reserve = 12;
  bot.cooldown = 100;
  for (let i = 0; i < 23; i++) game.stepBattle(state, idle, 0.05);
  assert.equal(bot.ammo, 12);
  assert.equal(bot.reserve, 0);
});
