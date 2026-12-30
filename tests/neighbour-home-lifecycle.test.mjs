import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');

test('every home-exploration dismissal ends the visit before closing the panel', () => {
  const closeHelperStart = main.indexOf('function closeModalSurface(modal: HTMLElement): void');
  const closeHelperEnd = main.indexOf('\nfunction handleAndroidBack()', closeHelperStart);
  const closeHelper = main.slice(closeHelperStart, closeHelperEnd);
  assert.match(closeHelper, /modal\.id === 'home-exploration-modal' && activeNeighbourVisit\) leaveNeighbourHomeVisit\(\)/);
  assert.match(closeHelper, /modal\.hidden = true/);

  const closeHandler = main.slice(main.indexOf("document.querySelectorAll<HTMLButtonElement>('[data-close]')"), main.indexOf("document.querySelectorAll<HTMLElement>('.modal')"));
  assert.match(closeHandler, /closeModalSurface\(modal\)/);

  const backdropHandler = main.slice(main.indexOf("document.querySelectorAll<HTMLElement>('.modal')"), main.indexOf("document.addEventListener('keydown'"));
  assert.match(backdropHandler, /event\.target === modal\) closeModalSurface\(modal\)/);

  const escapeHandler = main.slice(main.indexOf('function handleAndroidBack(): string'), main.indexOf('nativeRuntimeWindow.__handleAndroidBack'));
  assert.match(escapeHandler, /closeModalSurface\(openModal\)/);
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
  assert.match(restore, /flag\.startsWith\('computer-notes:v1:'\)[\s\S]*?flag\.startsWith\('computer-spreadsheets-state:'\) \|\| flag\.startsWith\('computer-email-state:'\) \|\| flag\.startsWith\('computer-device-handoffs:v1:'\) \? 50000/);
  assert.ok(restore.includes("flag.startsWith('harbour-days-state:')"));
  assert.ok(restore.includes("flag.startsWith('computer-workspace-pin:')"));
  assert.ok(restore.includes("flag.startsWith('computer-notebooks:v1:')"));
  assert.ok(restore.includes("flag.startsWith('computer-spreadsheets-state:')"));
  assert.match(restore, /const retainedActivityFlags = retainFestivalActivityFlags\(/);
  assert.match(restore, /retainPersonalActivityFlags\(\s*rawFlags/);
  assert.match(restore, /retainDailyActivityFlags\(rawFlags, retainObjectiveFlags\(rawFlags, retainedFlags, OBJECTIVES\)\)/);
  assert.match(restore, /retainNeighbourHomeCriticalFlags\(rawFlags, retainedActivityFlags, restoredWorld\.dayIndex\)/);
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


test('all time advances while a neighbour visit is active keep its snapshot on the current day', async () => {
  const finalizerStart = main.indexOf('function finalizeWorldTimeAdvance(): void');
  const finalizerEnd = main.indexOf('\nfunction advanceWorldTimeWithinNeighbourHomeVisit()', finalizerStart);
  const finalizer = main.slice(finalizerStart, finalizerEnd);
  assert.match(finalizer, /activeNeighbourVisit = synchronizeNeighbourHomeVisitDay\(activeNeighbourVisit, state\.world\.dayIndex\)/);
  assert.match(finalizer, /recordAmbientSocialMemoriesForCurrentWindow\(false\)/);

  const syncStart = main.indexOf('function advanceWorldTimeWithinNeighbourHomeVisit(): void');
  const syncEnd = main.indexOf('\nfunction performNeighbourHomeAction', syncStart);
  const sync = main.slice(syncStart, syncEnd);
  assert.match(sync, /state\.world = advanceWorldTime\(state\.world\)/);
  assert.match(sync, /finalizeWorldTimeAdvance\(\)/);
  const visits = await readFile(new URL('../src/world/neighbour-home-visits.ts', import.meta.url), 'utf8');
  assert.match(visits, /export function synchronizeNeighbourHomeVisitDay/);

  const actionStart = main.indexOf('function performNeighbourHomeAction(action: NeighbourHomeAction): void');
  const actionEnd = main.indexOf('\nfunction renderWardrobe()', actionStart);
  assert.match(main.slice(actionStart, actionEnd), /advanceWorldTimeWithinNeighbourHomeVisit\(\)/);

  const arcStart = main.indexOf('function openCharacterArc(event: CharacterArcEvent): void');
  const arcEnd = main.indexOf('\nfunction spendTimeWithPerson', arcStart);
  assert.match(main.slice(arcStart, arcEnd), /if \(state\.mode === 'free-roam'\) advanceWorldTimeWithinNeighbourHomeVisit\(\)/);
});


test('successful home interactions save the updated active visit after any time advance', () => {
  const saveStart = main.indexOf('function save(quiet = false): boolean');
  const saveEnd = main.indexOf('\nfunction restoreSave', saveStart);
  const save = main.slice(saveStart, saveEnd);
  assert.match(save, /state\.activeNeighbourVisit = getNeighbourHomeVisitSnapshot\(activeNeighbourVisit\)/);
  assert.ok(save.indexOf('state.activeNeighbourVisit = getNeighbourHomeVisitSnapshot(activeNeighbourVisit)') < save.indexOf('writeSaveSlot('));

  const actionStart = main.indexOf('function performNeighbourHomeAction(action: NeighbourHomeAction): void');
  const actionEnd = main.indexOf('\nfunction renderWardrobe()', actionStart);
  const action = main.slice(actionStart, actionEnd);
  const timeGate = action.indexOf('if (neighbourHomeActionConsumesTime(action)) {');
  const timeGateEnd = action.indexOf('\n  }', timeGate);
  const saveCall = action.indexOf('save(true);');
  assert.ok(timeGate >= 0 && timeGateEnd > timeGate && saveCall > timeGateEnd, 'all successful actions save after the optional time advance, including no-cost actions');
  assert.ok(action.indexOf('activeNeighbourVisit = result.state') < saveCall, 'the updated visit state must be saved');
});


test('starting a new game in a save slot clears any previous neighbour-home visit before saving', () => {
  const start = main.indexOf('function startNewGameInSlot(id: string): void');
  const end = main.indexOf('\nfunction relationshipLabel', start);
  const handler = main.slice(start, end);
  const clearVisit = handler.indexOf('activeNeighbourVisit = endNeighbourHomeVisit(activeNeighbourVisit)');
  const resetFeedback = handler.indexOf('neighbourHomeActionFeedback = null');
  const resetWorld = handler.indexOf('state = freshState()');
  const save = handler.indexOf('save(true)');
  assert.ok(clearVisit >= 0 && resetFeedback > clearVisit && resetWorld > resetFeedback && save > resetWorld, 'the old visit and feedback must be cleared before a fresh state is saved');
  assert.match(handler, /\$\('#home-exploration-modal'\)\.hidden = true/);
  assert.match(handler, /selectedHomeHotspot = null/);
});


test('resuming a save closes stale home UI and reopens it only for a restored active visit', () => {
  const beginStart = main.indexOf('function begin(resume: boolean): void');
  const beginEnd = main.indexOf('\nfunction advance()', beginStart);
  const begin = main.slice(beginStart, beginEnd);
  const clearFeedback = begin.indexOf('neighbourHomeActionFeedback = null');
  const clearSelection = begin.indexOf('selectedHomeHotspot = null');
  const hideModal = begin.indexOf("$('#home-exploration-modal').hidden = true");
  const activeVisit = begin.indexOf('if (activeNeighbourVisit)');
  const reopenModal = begin.indexOf("$('#home-exploration-modal').hidden = false");
  assert.ok(clearFeedback >= 0 && clearSelection > clearFeedback && hideModal > clearSelection, 'stale feedback and hotspot selection must be cleared before rendering a loaded slot');
  assert.ok(activeVisit > hideModal && reopenModal > activeVisit, 'only a restored active visit may reopen the home exploration modal');
  assert.match(begin.slice(activeVisit, reopenModal), /renderHomeExploration\(\)/);
});


test('household interaction journal entries use stable action keys and deduplicate on reload', () => {
  const journalStart = main.indexOf('function recordJournalEntry(');
  const journalEnd = main.indexOf('\nfunction renderJournal()', journalStart);
  const journal = main.slice(journalStart, journalEnd);
  assert.match(journal, /if \(sourceId && state\.journal\.some\(entry => entry\.id === sourceId\)\) return/);
  assert.match(journal, /id: sourceId \?\? Date\.now\(\)/);

  const actionStart = main.indexOf('function performNeighbourHomeAction(action: NeighbourHomeAction): void');
  const actionEnd = main.indexOf('\nfunction renderWardrobe()', actionStart);
  const action = main.slice(actionStart, actionEnd);
  assert.match(action, /\['neighbour-home-action', state\.world\.dayIndex, home\.id, room\.id, hotspot\.id, action\]\.join\(':'\)/);
  const duplicateCheck = action.indexOf('if (state.flags.includes(actionFlag))');
  const engineCall = action.indexOf('applyNeighbourHomeVisitAction(activeNeighbourVisit');
  const failure = action.indexOf('if (!result.ok)');
  const journalCall = action.indexOf('recordJournalEntry(action ===');
  assert.ok(duplicateCheck >= 0 && engineCall > duplicateCheck && journalCall > engineCall, 'repeated actions must be blocked before they reach journal insertion');
  assert.ok(failure >= 0 && journalCall > failure && action.slice(failure, journalCall).includes('return;'), 'rejected actions must return before journal insertion');
  assert.match(action.slice(journalCall), /recordJournalEntry\(action === 'talk' \|\| action === 'knock' \? 'people' : 'activity',[\s\S]{0,260}actionFlag\)/);
});


test('neighbour-home hotspot memories remain visibly recognised across visits and save restoration', () => {
  const renderStart = main.indexOf('function renderNeighbourHomeExploration(): void');
  const renderEnd = main.indexOf('\nfunction finalizeWorldTimeAdvance()', renderStart);
  const render = main.slice(renderStart, renderEnd);
  assert.match(render, /const remembered = Boolean\(hotspot\.storyFlag && state\.flags\.includes\(hotspot\.storyFlag\)\)/);
  assert.match(render, /hotspot\.label \+ \(remembered \? ' · REMEMBERED' : ''\)/);
  assert.match(render, /remembered from a previous visit/);

  const actionStart = main.indexOf('function performNeighbourHomeAction(action: NeighbourHomeAction): void');
  const actionEnd = main.indexOf('\nfunction renderWardrobe()', actionStart);
  const action = main.slice(actionStart, actionEnd);
  assert.match(action, /if \(result\.storyFlag && !state\.flags\.includes\(result\.storyFlag\)\) state\.flags\.push\(result\.storyFlag\)/);

  const restoreStart = main.indexOf('function restoreSave(raw: string): boolean');
  const restoreEnd = main.indexOf('\nfunction load()', restoreStart);
  const restore = main.slice(restoreStart, restoreEnd);
  assert.match(restore, /retainNeighbourHomeCriticalFlags\(rawFlags, retainedActivityFlags, restoredWorld\.dayIndex\)/);
});


test('neighbour-home explorer displays current household schedule presence without exposing authored activity text', () => {
  const renderStart = main.indexOf('function renderNeighbourHomeExploration(): void');
  const renderEnd = main.indexOf('function finalizeWorldTimeAdvance()', renderStart);
  const render = main.slice(renderStart, renderEnd);
  assert.match(main, /id="neighbour-home-presence"/);
  assert.match(render, /peopleAt\(day, period, homeLocationId, state\.flags, state\.world\.dayIndex\)\.filter\(resident => resident\.homeRoomId === room\.id\)/);
  assert.match(render, /const homePresence = \$\('#neighbour-home-presence'\)/);
  assert.match(render, /resident\.status === 'around' \? 'AVAILABLE' : 'BUSY'/);
  assert.match(render, /No household members are scheduled to be here this period\./);
  assert.doesNotMatch(render, /resident\.activity/);
});


test('neighbour-home actions that need a resident are visibly unavailable until their household member is free', () => {
  const renderStart = main.indexOf('function renderNeighbourHomeExploration(): void');
  const renderEnd = main.indexOf('function finalizeWorldTimeAdvance()', renderStart);
  const render = main.slice(renderStart, renderEnd);
  assert.match(main, /neighbourHomeActionRequiresResident, getMissingNeighbourHomeActionResidents/);
  assert.match(render, /availableNeighbourHomeResidents\(homeLocation\)\.filter\(resident => resident\.homeRoomId === room\.id\)/);
  assert.match(render, /getMissingNeighbourHomeActionResidents\(selected, action, availableResidentIds\)/);
  assert.match(render, /No household member is free right now\./);
  assert.match(render, /A required household member is not available right now\./);
  assert.match(render, /button\.disabled = alreadyDone \|\| Boolean\(unavailableReason\)/);
  assert.match(render, /button\.title = unavailableReason/);
});


test('grandparents home shows persistent inspection memories in room hotspots', () => {
  const renderStart = main.indexOf('function renderHomeExploration(): void');
  const renderEnd = main.indexOf('function performNeighbourHomeAction', renderStart);
  const render = main.slice(renderStart, renderEnd);
  assert.match(render, /const inspectionFlag = 'home-inspected:' \+ room\.id \+ ':' \+ hotspot\.id/);
  assert.match(render, /hotspot\.id !== 'bedroom-wardrobe'[\s\S]*?state\.flags\.includes\(inspectionFlag\)/);
  assert.match(render, /hotspot\.name \+ \(inspected \? ' · REMEMBERED' : ''\)/);
  assert.match(render, /remembered from a previous visit/);
  assert.match(render, /selected\.name \+ \(selectedInspected \? ' · REMEMBERED' : ''\)/);

  const actionStart = main.indexOf('function performHomeAction(');
  const actionEnd = main.indexOf('function stopBattleArena()', actionStart);
  const action = main.slice(actionStart, actionEnd);
  assert.match(action, /const flag = 'home-inspected:' \+ room\.id \+ ':' \+ hotspot\.id/);
  assert.match(action, /state\.flags\.push\(flag\)/);
});


test('grandparents home shows completed time-costed hotspot actions as disabled for the current period', () => {
  const renderStart = main.indexOf('function renderHomeExploration(): void');
  const renderEnd = main.indexOf('function performNeighbourHomeAction', renderStart);
  const render = main.slice(renderStart, renderEnd);
  assert.match(render, /const actionFlag = 'home-action:' \+ state\.world\.week \+ ':' \+ state\.world\.dayIndex \+ ':' \+ state\.world\.periodIndex \+ ':' \+ room\.id \+ ':' \+ selected\.id/);
  assert.match(render, /const alreadyDone = action\.id === 'water'[\s\S]*?isHomePlantWateredToday\(state\.flags, selected\.id, state\.world\.dayIndex\)[\s\S]*?: action\.id !== 'inspect' && state\.flags\.includes\(actionFlag\)/);
  assert.match(render, /action\.label \+ \(alreadyDone \? \(action\.id === 'water' \? ' · WATERED TODAY' : ' · DONE THIS PERIOD'\) : ''\)/);
  assert.match(render, /button\.disabled = alreadyDone/);
  assert.match(render, /You have already spent a little time here this part of the day\./);
});


test('grandparents home watering is visibly remembered for the current in-game day', () => {
  const renderStart = main.indexOf('function renderHomeExploration(): void');
  const renderEnd = main.indexOf('function renderNeighbourHomeExploration', renderStart);
  const render = main.slice(renderStart, renderEnd);
  assert.match(render, /isHomePlantWateredToday\(state\.flags, hotspot\.id, state\.world\.dayIndex\)/);
  assert.match(render, /WATERED TODAY/);
  assert.match(render, /isHomePlantWateredToday\(state\.flags, selected\.id, state\.world\.dayIndex\)/);
  assert.match(render, /action\.id === 'water'[\s\S]*?This plant has already been watered today/);
});

test('watering records one day-scoped journalled action and advances the shared home clock once', () => {
  const actionStart = main.indexOf('function performHomeAction(');
  const actionEnd = main.indexOf('\nfunction stopBattleArena', actionStart);
  const action = main.slice(actionStart, actionEnd);
  assert.match(action, /if \(actionId === 'water'\)[\s\S]*?getHomePlantWaterFlag\(hotspot\.id, state\.world\.dayIndex\)/);
  assert.match(action, /state\.flags\.push\(waterFlag\)[\s\S]*?recordJournalEntry\('activity', hotspot\.name, response\)[\s\S]*?advanceWorldTimeWithinNeighbourHomeVisit\(\)[\s\S]*?save\(true\)/);
  assert.match(action, /if \(state\.flags\.includes\(waterFlag\)\)[\s\S]*?return/);
});

test('save restoration retains validated recent plant-care state beyond the general flag cap', () => {
  const restoreStart = main.indexOf('function restoreSave(raw: string): boolean');
  const restoreEnd = main.indexOf('\nfunction load()', restoreStart);
  const restore = main.slice(restoreStart, restoreEnd);
  assert.match(restore, /retainHomePlantCareFlags\(rawFlags,[\s\S]*?restoredWorld\.dayIndex\)/);
  assert.match(restore, /flags: restoredFlagsWithPlayerMessages/);
});
