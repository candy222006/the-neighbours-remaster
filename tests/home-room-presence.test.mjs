import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

async function loadModuleGraph(relativePath, cache = new Map()) {
  async function compile(moduleUrl) {
    if (cache.has(moduleUrl.href)) return cache.get(moduleUrl.href);
    const pending = (async () => {
      const source = await readFile(moduleUrl, 'utf8');
      let javascript = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
      }).outputText;
      const imports = [...javascript.matchAll(/from\\s+(['"])(\\.[^'"]+)\\1/g)];
      for (const match of imports) {
        const childUrl = new URL(match[2].endsWith('.ts') ? match[2] : match[2] + '.ts', moduleUrl);
        const childDataUrl = await compile(childUrl);
        javascript = javascript.replace(match[0], 'from ' + JSON.stringify(childDataUrl));
      }
      return 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
    })();
    cache.set(moduleUrl.href, pending);
    return pending;
  }
  return import(await compile(new URL('../' + relativePath, import.meta.url)));
}
const world = await loadModuleGraph('src/world/daily-loop.ts');
const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');

test('grandparents household schedules identify the room where each home activity happens', () => {
  const homeSchedules = world.WEEKLY_SCHEDULE.filter(person => person.locationId === 'home');
  assert.ok(homeSchedules.length > 0);
  assert.ok(homeSchedules.every(person => typeof person.homeRoomId === 'string' && person.homeRoomId.length > 0));
  assert.ok(homeSchedules.every(person => ['living-room', 'kitchen', 'veranda', 'bedroom', 'entrance', 'dining-room', 'garden'].includes(person.homeRoomId)));
});

test('morning household presence is split between the living room and kitchen', () => {
  const ajja = world.peopleAt('MONDAY', 'MORNING', 'home', [], 0).find(person => person.id === 'ajja');
  const ajji = world.peopleAt('MONDAY', 'MORNING', 'home', [], 0).find(person => person.id === 'ajji');
  assert.equal(ajja?.homeRoomId, 'living-room');
  assert.equal(ajji?.homeRoomId, 'kitchen');
});

test('evening and night routines place residents in the veranda, garden, bedroom and kitchen', () => {
  const evening = world.peopleAt('MONDAY', 'EVENING', 'home', [], 0);
  assert.equal(evening.find(person => person.id === 'ajja')?.homeRoomId, 'veranda');
  assert.equal(evening.find(person => person.id === 'ajji')?.homeRoomId, 'garden');
  const night = world.peopleAt('MONDAY', 'NIGHT', 'home', [], 0);
  assert.equal(night.find(person => person.id === 'ajja')?.homeRoomId, 'bedroom');
  assert.equal(night.find(person => person.id === 'ajji')?.homeRoomId, 'kitchen');
});

test('the home explorer scopes household presence and conversation actions to the selected room', () => {
  assert.match(main, /const residentsHere = peopleAt\(day, period, 'home', state\.flags, state\.world\.dayIndex\)\s*\.filter\(resident => resident\.homeRoomId === room\.id\)/);
  assert.match(main, /const availableGrandparents = residentsHere\.filter/);
});
