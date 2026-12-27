import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';
const source=await readFile(new URL('../src/world/last-stand.ts',import.meta.url),'utf8');
const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const game=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
const input={moveX:0,moveY:0,aimX:1,aimY:0,fire:false};
test('creates a complete offline match with player, eleven opponents and loot',()=>{const s=game.createBattleState(9);assert.equal(s.bots.length,11);assert.equal(s.loot.length,23);assert.equal(game.battleAliveCount(s),12);assert.equal(s.ammo,12);});
test('movement advances the player without leaving the arena',()=>{const s=game.createBattleState();const x=s.player.x;game.stepBattle(s,{...input,moveX:1},.05);assert.ok(s.player.x>x);assert.ok(s.player.x<=1772);});
test('firing consumes ammunition and creates a projectile',()=>{const s=game.createBattleState();game.fireBattleWeapon(s,1,0);assert.equal(s.ammo,11);assert.equal(s.bullets.length,1);});
test('reload is time-based and transfers reserve ammunition',()=>{const s=game.createBattleState();s.ammo=0;game.reloadBattleWeapon(s);for(let i=0;i<25;i++)game.stepBattle(s,input,.05);assert.equal(s.ammo,12);assert.equal(s.reserve,36);});
test('collecting nearby loot grants its effect',()=>{const s=game.createBattleState();s.player.hp=50;s.loot=[{id:1,x:s.player.x,y:s.player.y,kind:'medkit',amount:35}];game.stepBattle(s,input,.02);assert.equal(s.player.hp,85);assert.equal(s.loot.length,0);});
test('safe zone shrinks over time and damages players outside',()=>{const s=game.createBattleState();s.player.x=100;s.player.y=100;s.elapsed=18;const hp=s.player.hp;for(let i=0;i<500;i++)game.stepBattle(s,input,.05);assert.ok(s.zoneRadius<790);assert.ok(s.player.hp<hp);});
test('eliminated player ends the match',()=>{const s=game.createBattleState();s.player.hp=1;s.player.x=0;s.player.y=0;for(let i=0;i<200;i++)game.stepBattle(s,input,.05);assert.ok(s.ended);assert.equal(s.result,'eliminated');});

test('tactical radar maps the player, living opponents and loot to arena coordinates',()=>{const s=game.createBattleState(3);const radar=game.getBattleRadar(s);assert.equal(radar.contacts.length,1+11+23);assert.deepEqual(radar.contacts[0],{kind:'player',x:.5,y:.5});assert.ok(radar.contacts.every(c=>c.x>=0&&c.x<=1&&c.y>=0&&c.y<=1));assert.ok(radar.zone.radiusX>0&&radar.zone.radiusY>0);});
test('tactical radar hides eliminated opponents and the dead player',()=>{const s=game.createBattleState();s.bots[0].alive=false;s.player.alive=false;const radar=game.getBattleRadar(s);assert.equal(radar.contacts.filter(c=>c.kind==='opponent').length,10);assert.equal(radar.contacts.filter(c=>c.kind==='player').length,0);assert.equal(radar.contacts.filter(c=>c.kind==='loot').length,23);});
test('tactical radar is read-only and reports the current safe-zone size',()=>{const s=game.createBattleState();const before=structuredClone(s);const radar=game.getBattleRadar(s);assert.deepEqual(s,before);assert.equal(radar.zone.radiusX,s.zoneRadius/1800);assert.equal(radar.zone.radiusY,s.zoneRadius/1200);});
