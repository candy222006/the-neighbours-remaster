import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');

test('every home-exploration dismissal ends the visit before closing the panel', () => {
  const closeHandler = main.slice(main.indexOf("document.querySelectorAll<HTMLButtonElement>('[data-close]')"), main.indexOf("document.querySelectorAll<HTMLElement>('.modal')"));
  assert.match(closeHandler, /button\.dataset\.close === 'home-exploration-modal' && activeNeighbourVisit\) leaveNeighbourHomeVisit\(\)/);

  const backdropHandler = main.slice(main.indexOf("document.querySelectorAll<HTMLElement>('.modal')"), main.indexOf("document.addEventListener('keydown'"));
  assert.match(backdropHandler, /modal\.id === 'home-exploration-modal' && activeNeighbourVisit\) leaveNeighbourHomeVisit\(\)/);

  const escapeHandler = main.slice(main.indexOf("document.addEventListener('keydown'"), main.indexOf('loadUserSettings();'));
  assert.match(escapeHandler, /openModal\.id === 'home-exploration-modal' && activeNeighbourVisit\) leaveNeighbourHomeVisit\(\)/);
});

test('leaving a neighbour home clears the active visit and returns to the lane before saving', () => {
  const leaveStart = main.indexOf('function leaveNeighbourHomeVisit(): void');
  const leaveEnd = main.indexOf('\n}\n', leaveStart) + 3;
  const leave = main.slice(leaveStart, leaveEnd);
  assert.ok(leaveStart >= 0 && leaveEnd > leaveStart);
  assert.match(leave, /activeNeighbourVisit = endNeighbourHomeVisit\(activeNeighbourVisit\)/);
  assert.match(leave, /state\.world = travelToPlace\(state\.world, 'lane'\)/);
  assert.match(leave, /save\(true\)/);
  assert.ok(leave.indexOf('activeNeighbourVisit = endNeighbourHomeVisit') < leave.indexOf('save(true)'));
  assert.match(leave, /\$\('#home-exploration-modal'\)\.hidden = true/);
});
