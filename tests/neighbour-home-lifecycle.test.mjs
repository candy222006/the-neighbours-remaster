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

test('restored neighbour-room access uses the same normalized flags retained in the loaded save', () => {
  const restoreStart = main.indexOf('function restoreSave(raw: string): boolean');
  const restoreEnd = main.indexOf('\nfunction load()', restoreStart);
  const restore = main.slice(restoreStart, restoreEnd);
  assert.match(restore, /invited: state\.flags\.includes\('home-invited:'/);
  assert.doesNotMatch(restore, /invited: typeof candidate\.flags === 'object'[\s\S]{0,180}candidate\.flags\.includes\('home-invited:'/);
});


test('save restoration retains valid home state and current-day action limits beyond the general 500-flag cap', () => {
  const restoreStart = main.indexOf('function restoreSave(raw: string): boolean');
  const restoreEnd = main.indexOf('\nfunction load()', restoreStart);
  const restore = main.slice(restoreStart, restoreEnd);
  assert.match(main, /retainNeighbourHomeCriticalFlags/);
  assert.match(main, /retainHomeInspectionFlags\(rawFlags, retainNeighbourHomeCriticalFlags/);
  assert.match(restore, /const rawFlags = Array\.isArray\(candidate\.flags\)/);
  assert.match(restore, /retainNeighbourHomeCriticalFlags\(rawFlags, rawFlags\.slice\(0, 500\), restoredWorld\.dayIndex\)/);
  assert.match(restore, /invited: state\.flags\.includes\('home-invited:'/);
});


test('restoring a valid active visit raises its household high-water counter', () => {
  const restoreStart = main.indexOf('function restoreSave(raw: string): boolean');
  const restoreEnd = main.indexOf('\nfunction load()', restoreStart);
  const restore = main.slice(restoreStart, restoreEnd);
  const activeVisitAssignment = restore.indexOf('activeNeighbourVisit = savedVisit && activeHomeLocation === restoredWorld.locationId ? savedVisit : null;');
  const counterReconciliation = restore.indexOf('state.neighbourHomeVisitNumbers[activeNeighbourVisit.homeId] = Math.max(');
  assert.ok(activeVisitAssignment >= 0);
  assert.ok(counterReconciliation > activeVisitAssignment, 'the counter must be reconciled only after the saved visit passes validation and location checks');
  assert.match(restore.slice(counterReconciliation), /state\.neighbourHomeVisitNumbers\[activeNeighbourVisit\.homeId\],[\s\S]{0,120}activeNeighbourVisit\.visitNumber/);
});


test('a neighbour visit rolls its action ledger forward when a period advances into a new day', () => {
  const actionStart = main.indexOf('function performNeighbourHomeAction(action: NeighbourHomeAction): void');
  const actionEnd = main.indexOf('\nfunction renderWardrobe()', actionStart);
  const action = main.slice(actionStart, actionEnd);
  const advance = action.indexOf('state.world = advanceWorldTime(state.world);');
  const rollover = action.indexOf('activeNeighbourVisit = { ...activeNeighbourVisit, dayIndex: state.world.dayIndex, completedActions: [] };');
  assert.ok(advance >= 0 && rollover > advance, 'the visit day and action ledger must roll forward after the world clock advances');
  assert.match(action.slice(advance, rollover), /activeNeighbourVisit\.dayIndex !== state\.world\.dayIndex/);
});
