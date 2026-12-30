import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
const css = await readFile(new URL('../src/style.css', import.meta.url), 'utf8');
const workspace = await readFile(new URL('../src/world/computer-workspace.ts', import.meta.url), 'utf8');

test('Last Stand is available from the computer desktop and workspace', () => {
  assert.match(main, /id: 'arcade', title: 'ARCADE'/);
  assert.match(main, /activeComputerApp === 'arcade'\) renderComputerArcade/);
  assert.match(workspace, /id: 'arcade', title: 'Arcade'/);
});

test('Last Stand uses keyboard and mouse controls on desktop', () => {
  assert.match(main, /WASD \/ ARROWS TO MOVE · MOUSE TO AIM/);
  assert.match(main, /window\.addEventListener\('keydown',keyDown\)/);
  assert.match(main, /canvas\.addEventListener\('pointerdown'/);
});

test('Last Stand supports touch controls and releases captured input safely', () => {
  assert.match(css, /@media \(hover: none\) and \(pointer: coarse\)/);
  assert.match(css, /min-width: 44px; min-height: 44px/);
  assert.match(main, /fire\.setPointerCapture\(e\.pointerId\)/);
  assert.match(main, /stick\.setPointerCapture\(e\.pointerId\)/);
  assert.match(main, /lostpointercapture/);
  assert.match(main, /visibilitychange/);
});

test('leaving the Arcade stops its animation loop and records completed matches', () => {
  assert.match(main, /function renderComputerDesktop\(\): void \{\s*stopBattleArena\(\)/);
  assert.match(main, /\(desktop \? 'Computer' : 'Phone'\) \+ ' — Last Stand — '/);
  assert.match(main, /recordJournalEntry\('personal', 'Last Stand'/);
});
