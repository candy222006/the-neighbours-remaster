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

test('sleep is offered in the evening and night only, ending at the next morning', async () => {
  const sleep = await loadModule('src/world/sleep.ts');
  assert.equal(sleep.getPeriodsUntilMorning(0), 0);
  assert.equal(sleep.getPeriodsUntilMorning(1), 0);
  assert.equal(sleep.getPeriodsUntilMorning(2), 2);
  assert.equal(sleep.getPeriodsUntilMorning(3), 1);
  assert.equal(sleep.getPeriodsUntilMorning(-1), 0);
  assert.equal(sleep.getPeriodsUntilMorning(4), 0);
});

test('overnight advancement crosses the weekly boundary through the shared world clock', async () => {
  const sleep = await loadModule('src/world/sleep.ts');
  const dailySource = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
  const standaloneDailySource = dailySource.replace("import { isKnownTownLocation } from './places';", 'const isKnownTownLocation = () => true;');
  const dailyJavascript = ts.transpileModule(standaloneDailySource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const daily = await import('data:text/javascript;base64,' + Buffer.from(dailyJavascript).toString('base64'));
  const start = { ...daily.DEFAULT_WORLD_STATE, week: 1, dayIndex: 6, periodIndex: 2 };
  let next = start;
  for (let index = 0; index < sleep.getPeriodsUntilMorning(start.periodIndex); index += 1) {
    next = daily.advanceWorldTime(next);
  }
  assert.equal(next.dayIndex, 7);
  assert.equal(next.week, 2);
  assert.equal(next.periodIndex, 0);
});

test('sleep is available only from the player bedroom and advances every skipped period through the shared visit-aware helper', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const rooms = await readFile(new URL('../src/world/home-rooms.ts', import.meta.url), 'utf8');
  assert.match(rooms, /id: 'bedroom-bed'[\s\S]{0,520}id: 'sleep', label: 'SLEEP UNTIL MORNING'/);
  assert.match(main, /action\.id === 'sleep' && getPeriodsUntilMorning\(state\.world\.periodIndex\) === 0/);
  assert.match(main, /actionId === 'sleep' && room\.id === 'bedroom'/);
  assert.match(main, /for \(let index = 0; index < periods; index \+= 1\) advanceWorldTimeWithinNeighbourHomeVisit\(\)/);
  assert.match(main, /recordJournalEntry\('activity', 'A night’s rest'[\s\S]{0,140}'sleep:' \+ sleepStartDayIndex\)/);
  assert.match(main, /renderDailyLife\(\);[\s\S]{0,80}renderHomeExploration\(\);/);
});
