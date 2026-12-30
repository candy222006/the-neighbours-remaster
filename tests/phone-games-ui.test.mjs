import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');

test('the phone has a dedicated Games app in its launcher and navigation', () => {
  assert.match(main, /'shared' \| 'games'/);
  assert.match(main, /\{ id: 'games', label: 'GAMES' \}/);
  assert.match(main, /\{ id: 'games', title: 'Games', detail: 'Offline games for your phone'/);
  assert.match(main, /id="phone-games-view"/);
  assert.match(main, /id="phone-games-content"/);
  assert.match(main, /\$\('#phone-games-view'\)\.hidden = activePhoneTab !== 'games'/);
});

test('the phone Games app launches the existing Last Stand and Tidebound implementations', () => {
  const start = main.indexOf('function renderPhoneGames');
  const end = main.indexOf('function renderPhone(): void', start);
  assert.ok(start >= 0 && end > start, 'phone Games renderer exists before phone routing');
  const games = main.slice(start, end);
  assert.match(games, /renderBattleArena\(container, false\)/);
  assert.match(games, /renderComputerAdventure\(container, 'phone'\)/);
  assert.match(games, /Last Stand/);
  assert.match(games, /Tidebound Trail/);
});

test('Tidebound routes back to the correct device library and stops when its app is no longer active', () => {
  assert.match(main, /function renderComputerAdventure\(container: HTMLElement, surface: 'computer' \| 'phone' = 'computer'\)/);
  assert.match(main, /surface === 'phone' \? renderPhoneGames\(container\) : renderComputerArcade\(container\)/);
  assert.match(main, /activePhoneTab !== 'games'/);
  assert.match(main, /activeComputerApp !== 'arcade'/);
});

test('Last Stand returns to the correct game library on both devices', () => {
  assert.match(main, /function renderBattleArena\(container: HTMLElement, desktop: boolean\)/);
  assert.match(main, /desktop \? renderComputerArcade\(container\) : renderPhoneGames\(container\)/);
  assert.match(main, /\(desktop \? 'Computer' : 'Phone'\) \+ ' — Last Stand — '/);
});

test('phone games keep responsive touch controls and landscape-friendly game surfaces', () => {
  assert.match(css, /\.phone-game-library/);
  assert.match(css, /\.phone-game-card/);
  assert.match(css, /\.phone-games-content/);
  assert.match(css, /@media \(hover: none\) and \(pointer: coarse\)/);
  assert.match(css, /min-width: 44px; min-height: 44px/);
});



test('Harbour Days is discoverable on the phone and reuses the shared computer renderer', () => {
  const start = main.indexOf('function renderPhoneGames');
  const end = main.indexOf('function renderPhone(): void', start);
  const games = main.slice(start, end);
  assert.match(games, /Harbour Days/);
  assert.match(games, /data-phone-play-harbour/);
  assert.match(games, /renderComputerHarbour\(container, 'phone'\)/);
  assert.match(main, /function renderComputerHarbour\(container: HTMLElement, surface: 'computer' \| 'phone' = 'computer'\)/);
  assert.match(main, /surface === 'phone' \? 'PHONE GAME · MANAGEMENT SIMULATION' : 'COMPUTER GAME · MANAGEMENT SIMULATION'/);
  assert.match(main, /if \(surface === 'phone'\) container\.innerHTML = ''/);
  assert.match(main, /else if \(activeComputerApp === 'harbour'\) renderComputerHarbour\(content\)/);
});

test('Harbour Days has phone-only return navigation and coarse-pointer touch sizing', () => {
  assert.match(main, /className = 'phone-harbour-back'/);
  assert.match(main, /Back to phone Games library/);
  assert.match(css, /\.phone-harbour-back/);
  assert.match(css, /\.harbour-game-actions button,\.harbour-game-upgrade button,\.phone-harbour-back\{min-height:44px\}/);
  assert.match(css, /\.harbour-game-price input\{min-height:44px/);
});
