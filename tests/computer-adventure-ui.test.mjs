import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('the computer arcade offers Last Stand and Tidebound Trail without replacing existing games', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const arcadeStart = main.indexOf('function renderComputerArcade');
  const battleStart = main.indexOf('function renderBattleArena', arcadeStart);
  const arcade = main.slice(arcadeStart, battleStart);
  assert.match(arcade, /Last Stand/);
  assert.match(arcade, /Tidebound Trail/);
  assert.match(arcade, /renderBattleArena\(container, true\)/);
  assert.match(arcade, /renderComputerAdventure\(container\)/);
  assert.match(main, /else if \(activeComputerApp === 'harbour'\) renderComputerHarbour\(content\)/);
});

test('Tidebound has keyboard and touch controls, exit/resume and saved stage progression', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const start = main.indexOf('function renderComputerAdventure');
  const end = main.indexOf('function renderBattleArena', start);
  const adventure = main.slice(start, end);
  assert.match(adventure, /data-direction="up"/);
  assert.match(adventure, /data-dash/);
  assert.match(adventure, /window\.addEventListener\('keydown'/);
  assert.match(adventure, /window\.addEventListener\('keyup'/);
  assert.match(adventure, /data-back-stages/);
  assert.match(adventure, /data-back-arcade/);
  assert.match(adventure, /setTideboundLastLevel\(state\.flags, levelId\)/);
  assert.match(adventure, /recordTideboundClear\(state\.flags, levelId/);
  assert.match(adventure, /activeComputerApp !== 'arcade'/);
  assert.match(main, /computer-tidebound-progress:v1:'\) \? 1024/);
  assert.match(main, /flag\.startsWith\('computer-tidebound-progress:v1:'\)/);
  assert.match(main, /let tideboundStop: \(\(\) => void\) \| null = null/);
  assert.match(main, /activeComputerApp !== 'arcade' && tideboundStop/);
});

test('Last Stand returns to the correct game library on desktop and phone', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const start = main.indexOf('function renderBattleArena');
  const end = main.indexOf('function renderComputerApp', start);
  const battle = main.slice(start, end);
  assert.match(battle, /data-arcade-back/);
  assert.match(battle, /backToArcade\.hidden = false/);
  assert.match(battle, /desktop \? 'BACK TO ARCADE' : 'BACK TO GAMES'/);
  assert.match(battle, /desktop \? renderComputerArcade\(container\) : renderPhoneGames\(container\)/);
});
