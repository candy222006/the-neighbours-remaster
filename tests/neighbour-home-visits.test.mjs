import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const homeSource = await readFile(new URL('../src/world/neighbour-homes.ts', import.meta.url), 'utf8');
const homeJavascript = ts.transpileModule(homeSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const homeModuleUrl = 'data:text/javascript;base64,' + Buffer.from(homeJavascript, 'utf8').toString('base64');

const visitsSource = (await readFile(new URL('../src/world/neighbour-home-visits.ts', import.meta.url), 'utf8'))
  .replace("from './neighbour-homes';", "from '" + homeModuleUrl + "';");
const visitsJavascript = ts.transpileModule(visitsSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const visitsModuleUrl = 'data:text/javascript;base64,' + Buffer.from(visitsJavascript, 'utf8').toString('base64');
const visits = await import(visitsModuleUrl);

test('a visit begins at the authored arrival room and increments its visit number', () => {
  const first = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  assert.equal(first.ok, true);
  assert.equal(first.state.roomId, 'front-veranda');
  assert.equal(first.state.visitNumber, 1);

  const later = visits.beginNeighbourHomeVisit('ananya-home', 5, { invited: true, familyAccess: false }, 2);
  assert.equal(later.ok, true);
  assert.equal(later.state.visitNumber, 3);
});

test('room navigation respects guest, invitation and family-only boundaries', () => {
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  assert.equal(started.ok, true);

  const publicRoom = visits.moveWithinNeighbourHome(started.state, 'living-room', { invited: false, familyAccess: false });
  assert.equal(publicRoom.ok, true);
  assert.equal(publicRoom.state.roomId, 'living-room');

  const lockedGarden = visits.moveWithinNeighbourHome(publicRoom.state, 'garden', { invited: false, familyAccess: false });
  assert.equal(lockedGarden.ok, false);
  assert.equal(lockedGarden.reason, 'room-locked');
  assert.equal(lockedGarden.state.roomId, 'living-room');

  const invitedGarden = visits.moveWithinNeighbourHome(publicRoom.state, 'garden', { invited: true, familyAccess: false });
  assert.equal(invitedGarden.ok, true);
  assert.equal(invitedGarden.state.roomId, 'garden');

  const privateStudy = visits.moveWithinNeighbourHome(invitedGarden.state, 'ananya-study', { invited: true, familyAccess: false });
  assert.equal(privateStudy.ok, false);
  assert.equal(privateStudy.reason, 'room-locked');
});

test('actions must belong to the current room and the selected hotspot', () => {
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  const wrongRoom = visits.performNeighbourHomeAction(started.state, 'living-room', 'living-room-sofa', 'sit');
  assert.equal(wrongRoom.ok, false);
  assert.equal(wrongRoom.reason, 'wrong-house');

  const unavailable = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'front-door', 'play');
  assert.equal(unavailable.ok, false);
  assert.equal(unavailable.reason, 'action-unavailable');

  const unknown = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'not-a-hotspot', 'look');
  assert.equal(unknown.ok, false);
  assert.equal(unknown.reason, 'unknown-hotspot');
});

test('the same authored action cannot be repeated twice on the same in-game day', () => {
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  const first = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'veranda-plants', 'look');
  assert.equal(first.ok, true);
  assert.equal(first.hotspot.label, 'The potted plants');

  const second = visits.performNeighbourHomeAction(first.state, 'front-veranda', 'veranda-plants', 'look');
  assert.equal(second.ok, false);
  assert.equal(second.reason, 'already-done');

  const nextDay = visits.beginNeighbourHomeVisit('ananya-home', 5, { invited: false, familyAccess: false });
  const nextDayAction = visits.performNeighbourHomeAction(nextDay.state, 'front-veranda', 'veranda-plants', 'look');
  assert.equal(nextDayAction.ok, true);
});

test('visit state serialises into a compact save-friendly snapshot and can be ended', () => {
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  const snapshot = JSON.parse(visits.getNeighbourHomeVisitSnapshot(started.state));
  assert.equal(snapshot.homeId, 'ananya-home');
  assert.equal(snapshot.dayIndex, 4);
  assert.deepEqual(snapshot.completedActions, []);
  assert.equal(visits.endNeighbourHomeVisit(started.state), null);
  assert.equal(visits.getNeighbourHomeVisitSnapshot(null), null);
});


test('visit lifecycle rejects unknown homes and supports the two newly authored households', () => {
  const unknown = visits.beginNeighbourHomeVisit('not-a-home', 4, { invited: false, familyAccess: false });
  assert.equal(unknown.ok, false);
  assert.equal(unknown.reason, 'unknown-home');
  assert.equal(unknown.state, null);

  const shetty = visits.beginNeighbourHomeVisit('shetty-home', 4, { invited: false, familyAccess: false });
  assert.equal(shetty.ok, true);
  assert.equal(shetty.state.roomId, 'front-veranda');

  const nayak = visits.beginNeighbourHomeVisit('nayak-home', 4, { invited: false, familyAccess: false });
  assert.equal(nayak.ok, true);
  assert.equal(nayak.state.roomId, 'front-veranda');
});

test('home actions return authored responses, persistent memory flags and invitation state', () => {
  const started = visits.beginNeighbourHomeVisit('ananya-home', 4, { invited: false, familyAccess: false });
  const knocked = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'front-door', 'knock');
  assert.equal(knocked.ok, true);
  assert.equal(knocked.invited, true);
  assert.equal(knocked.responseText, '{resident} answers the door and welcomes you into the shared part of the house.');
  assert.equal(knocked.storyFlag, 'home-memory:ananya-home:door-answered');
  const welcomedInside = visits.moveWithinNeighbourHome(knocked.state, 'living-room', { invited: knocked.invited, familyAccess: false });
  assert.equal(welcomedInside.ok, true);
  assert.equal(welcomedInside.state.roomId, 'living-room');

  const livingRoom = visits.moveWithinNeighbourHome(started.state, 'living-room', { invited: false, familyAccess: false });
  const talked = visits.performNeighbourHomeAction(livingRoom.state, 'living-room', 'living-room-sofa', 'talk');
  assert.equal(talked.ok, true);
  assert.equal(talked.invited, true);
  assert.match(talked.responseText, /talking with the household/);

  const seated = visits.performNeighbourHomeAction(started.state, 'front-veranda', 'veranda-seating', 'sit');
  assert.equal(seated.ok, true);
  assert.equal(seated.invited, false);
  assert.match(seated.responseText, /shaded veranda bench/);
  assert.equal(seated.storyFlag, 'home-memory:ananya-home:veranda-seating');
});
