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

test('the phone Games app is phone-exclusive and launches Last Stand only', () => {
  const start = main.indexOf('function renderPhoneGames');
  const end = main.indexOf('function renderPhone(): void', start);
  assert.ok(start >= 0 && end > start, 'phone Games renderer exists before phone routing');
  const games = main.slice(start, end);
  assert.match(games, /renderBattleArena\(container, false\)/);
  assert.match(games, /Last Stand/);
});

test('Tidebound is computer-only and stops when the computer Arcade is no longer active', () => {
  assert.match(main, /function renderComputerAdventure\(container: HTMLElement\): void/);
  assert.match(main, /back\.textContent = 'BACK TO ARCADE'/);
  assert.match(main, /back\.addEventListener\('click', \(\) => renderComputerArcade\(container\)\)/);
  assert.match(main, /activeComputerApp !== 'arcade'/);
  assert.doesNotMatch(main, /renderComputerAdventure\(container, 'phone'\)/);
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



test('Harbour Days remains a computer-only management app', () => {
  const start = main.indexOf('function renderPhoneGames');
  const end = main.indexOf('function renderPhone(): void', start);
  const games = main.slice(start, end);
  assert.doesNotMatch(games, /Harbour Days|renderComputerHarbour/);
  assert.match(main, /function renderComputerHarbour\(container: HTMLElement\): void/);
  assert.match(main, /else if \(activeComputerApp === 'harbour'\) renderComputerHarbour\(content\)/);
});

test('Harbour Days retains its existing desktop simulation and save key', () => {
  assert.match(main, /function renderComputerHarbour\(container: HTMLElement\): void/);
  assert.match(main, /harbour-days-state:/);
  assert.match(main, /else if \(activeComputerApp === 'harbour'\) renderComputerHarbour\(content\)/);
});
