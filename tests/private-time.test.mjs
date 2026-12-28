import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

test('private routine starts empty and does not impose an abstinence penalty', async () => {
  const routine = await loadModule('src/world/private-time.ts');
  const summary = routine.getPrivateTimeSummary([], 80);
  assert.equal(summary.totalSessions, 0);
  assert.equal(summary.sessionsLast7Days, 0);
  assert.equal(summary.sessionsLast30Days, 0);
  assert.equal(summary.level, 0);
  assert.equal(summary.readinessPercent, 100);
  assert.equal(summary.readinessLabel, 'Ready');
});

test('a completed session is save-backed, idempotent per period and starts its recovery estimate at zero', async () => {
  const routine = await loadModule('src/world/private-time.ts');
  const flags = [];
  routine.recordPrivateTimeSession(flags, 41);
  routine.recordPrivateTimeSession(flags, 41);
  const summary = routine.getPrivateTimeSummary(flags, 41);
  assert.equal(summary.totalSessions, 1);
  assert.equal(summary.sessionsLast7Days, 1);
  assert.equal(summary.sessionsLast30Days, 1);
  assert.equal(summary.lastSessionPeriod, 41);
  assert.equal(summary.level, 1);
  assert.equal(summary.readinessPercent, 0);
  assert.equal(summary.readinessLabel, 'Just completed');
  assert.equal(flags.filter(flag => flag.startsWith(routine.PRIVATE_TIME_STATE_PREFIX)).length, 1);
});

test('the fictional readiness estimate recovers gradually over eight in-game periods', async () => {
  const routine = await loadModule('src/world/private-time.ts');
  const flags = [];
  routine.recordPrivateTimeSession(flags, 20);
  assert.equal(routine.getPrivateTimeSummary(flags, 24).readinessPercent, 50);
  assert.equal(routine.getPrivateTimeSummary(flags, 26).readinessPercent, 75);
  assert.equal(routine.getPrivateTimeSummary(flags, 28).readinessPercent, 100);
  assert.equal(routine.getPrivateTimeSummary(flags, 28).readinessLabel, 'Ready');
});

test('rolling seven- and thirty-day frequency windows count only sessions in range', async () => {
  const routine = await loadModule('src/world/private-time.ts');
  const flags = [];
  for (const period of [20, 112, 114, 120, 140]) routine.recordPrivateTimeSession(flags, period);
  const summary = routine.getPrivateTimeSummary(flags, 140);
  assert.equal(summary.sessionsLast7Days, 3);
  assert.equal(summary.sessionsLast30Days, 4);
});

test('routine familiarity progresses gradually without using frequency as a penalty', async () => {
  const routine = await loadModule('src/world/private-time.ts');
  const flags = [];
  for (let period = 0; period < 5; period += 1) routine.recordPrivateTimeSession(flags, period * 2);
  assert.equal(routine.getPrivateTimeSummary(flags, 40).level, 2);
  for (let period = 5; period < 12; period += 1) routine.recordPrivateTimeSession(flags, period * 2);
  assert.equal(routine.getPrivateTimeSummary(flags, 40).level, 3);
});

test('malformed records are ignored and valid routine state survives the generic save cap', async () => {
  const routine = await loadModule('src/world/private-time.ts');
  const malformed = [routine.PRIVATE_TIME_STATE_PREFIX + '%invalid-json'];
  assert.equal(routine.getPrivateTimeSummary(malformed, 20).totalSessions, 0);
  const flags = Array.from({ length: 600 }, (_, index) => 'ordinary-flag-' + index);
  routine.recordPrivateTimeSession(flags, 25);
  const retained = routine.retainPrivateTimeState(flags, flags.slice(0, 500));
  assert.equal(retained.filter(flag => flag.startsWith(routine.PRIVATE_TIME_STATE_PREFIX)).length, 1);
  assert.equal(routine.getPrivateTimeSummary(retained, 25).totalSessions, 1);
});

test('private routine is available only from the player bedroom and remains outside phone/computer apps', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const rooms = await readFile(new URL('../src/world/home-rooms.ts', import.meta.url), 'utf8');
  assert.match(rooms, /id: 'bedroom-bed'[\s\S]{0,420}id: 'private-time', label: 'PRIVATE TIME'/);
  assert.match(main, /actionId === 'private-time' && room\.id === 'bedroom'/);
  assert.match(main, /getPersonalActivityEvent\('private-time'\)/);
  assert.match(main, /recordPrivateTimeSession\(state\.flags, state\.world\.dayIndex \* 4 \+ state\.world\.periodIndex \+ 1\)/);
  assert.match(main, /retainPrivateTimeState\(rawFlags, retainPersonalActivityFlags/);
  const handlerStart = main.indexOf('function openPersonalActivity');
  const handlerEnd = main.indexOf('function openCharacterArc', handlerStart);
  const handler = main.slice(handlerStart, handlerEnd);
  const privateBranchStart = handler.indexOf("if (event.id === 'private-time') {");
  const privateBranchEnd = handler.indexOf('} else {', privateBranchStart);
  assert.ok(privateBranchStart >= 0 && privateBranchEnd > privateBranchStart);
  assert.equal(handler.slice(privateBranchStart, privateBranchEnd).includes('state.history.push'), false);
  assert.equal(handler.slice(privateBranchStart, privateBranchEnd).includes('recordJournalEntry'), false);
  assert.doesNotMatch(main, /private-time[\s\S]{0,300}renderPhone/);
});
