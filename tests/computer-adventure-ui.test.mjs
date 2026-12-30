import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('the computer Arcade is separate from the phone library and offers Tidebound Trail', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const arcadeStart = main.indexOf('function renderComputerArcade');
  const battleStart = main.indexOf('function renderBattleArena', arcadeStart);
  const arcade = main.slice(arcadeStart, battleStart);
  assert.match(arcade, /Tidebound Trail/);
  assert.match(arcade, /renderComputerAdventure\(container\)/);
  assert.doesNotMatch(arcade, /Last Stand|data-play-last-stand/);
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

test('Last Stand is launched only from the phone game library', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const start = main.indexOf('function renderBattleArena');
  const end = main.indexOf('function renderComputerApp', start);
  const battle = main.slice(start, end);
  assert.match(battle, /data-arcade-back/);
  assert.match(battle, /backToArcade\.hidden = false/);
  assert.match(battle, /desktop \? 'BACK TO ARCADE' : 'BACK TO GAMES'/);
  assert.match(battle, /desktop \? renderComputerArcade\(container\) : renderPhoneGames\(container\)/);
  const arcadeStart = main.indexOf('function renderComputerArcade');
  const arcadeEnd = main.indexOf('function renderBattleArena', arcadeStart);
  assert.doesNotMatch(main.slice(arcadeStart, arcadeEnd), /renderBattleArena|Last Stand/);
});


test('Tidebound controls meet 44px targets on coarse pointers without changing desktop grid dimensions', async () => {
  const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.match(css, /@media \(hover: none\) and \(pointer: coarse\) \{\s*\.tidebound-dpad \{ grid-template-columns: repeat\(3, 44px\); grid-template-rows: repeat\(2, 44px\); \}/);
  assert.match(css, /\.tidebound-dpad button,[\s\S]*?\.tidebound-overlay button \{ min-width: 44px; min-height: 44px;/);
  assert.match(css, /\.tidebound-dpad\{display:grid;grid-template-columns:repeat\(3,42px\);grid-template-rows:repeat\(2,38px\)/);
});

test('Tidebound clears held input when the document is hidden and removes the listener on stop', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const start = main.indexOf('function renderComputerAdventure');
  const end = main.indexOf('function renderBattleArena', start);
  const adventure = main.slice(start, end);
  assert.match(adventure, /const visibilityChange = \(\): void => \{ if \(document\.hidden\) clearInput\(\); \}/);
  assert.match(adventure, /document\.addEventListener\('visibilitychange', visibilityChange\)/);
  assert.match(adventure, /document\.removeEventListener\('visibilitychange', visibilityChange\)/);
});
