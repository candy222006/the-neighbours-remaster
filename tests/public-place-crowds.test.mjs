import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModuleGraph(path, cache = new Map()) {
  async function compile(moduleUrl) {
    if (cache.has(moduleUrl.href)) return cache.get(moduleUrl.href);
    const pending = (async () => {
      const source = await readFile(moduleUrl, 'utf8');
      let javascript = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
      }).outputText;
      const imports = [...javascript.matchAll(/from\\s+(['\"])(\\.[^'\"]+)\\1/g)];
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
  return import(await compile(new URL('../' + path, import.meta.url)));
}

test('public-place crowd summaries are schedule-derived and limited to public businesses', async () => {
  const crowds = await loadModuleGraph('src/world/public-place-crowds.ts');
  const daily = await loadModuleGraph('src/world/daily-loop.ts');
  const marketMorning = daily.peopleAt('MONDAY', 'MORNING', 'market', [], 0);
  const market = crowds.getPublicPlaceCrowdSummary('market', marketMorning);
  assert.deepEqual(market, { level: 'STEADY', count: 2, label: 'STEADY · 2 SCHEDULED' });

  const marketAfternoon = daily.peopleAt('TUESDAY', 'AFTERNOON', 'market', [], 1);
  const afternoon = crowds.getPublicPlaceCrowdSummary('market', marketAfternoon);
  assert.equal(afternoon?.count, 3);
  assert.equal(afternoon?.level, 'STEADY');

  assert.equal(crowds.getPublicPlaceCrowdSummary('lane', []), null);
  assert.equal(crowds.getPublicPlaceCrowdSummary('home', []), null);
});

test('crowd levels count only people scheduled at the selected business, including busy staff', async () => {
  const crowds = await loadModuleGraph('src/world/public-place-crowds.ts');
  const people = [
    { locationId: 'cafe', status: 'around' },
    { locationId: 'cafe', status: 'busy' },
    { locationId: 'cafe', status: 'around' },
    { locationId: 'cafe', status: 'busy' },
    { locationId: 'market', status: 'around' },
    { locationId: 'cafe', status: 'elsewhere' }
  ];
  assert.deepEqual(crowds.getPublicPlaceCrowdSummary('cafe', people), {
    level: 'BUSY', count: 4, label: 'BUSY · 4 SCHEDULED'
  });
  assert.deepEqual(crowds.getPublicPlaceCrowdSummary('tea', []), {
    level: 'QUIET', count: 0, label: 'QUIET · 0 SCHEDULED'
  });
});

test('map and daily place lists display schedule-derived presence without creating saved crowd state', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getPublicPlaceCrowdSummary\(location\.id, presence\)/);
  assert.match(main, /getPublicPlaceCrowdSummary\(place\.id, scheduledPeople\)/);
  assert.match(main, /statusPresenceLabel \+ \(crowd \? ' · ' \+ crowd\.label : ''\)/);
  assert.match(main, /type\.textContent = place\.type \+ \(crowd \? ' · ' \+ crowd\.label : ''\)/);
  assert.doesNotMatch(main, /public-place-crowd:/);
});
