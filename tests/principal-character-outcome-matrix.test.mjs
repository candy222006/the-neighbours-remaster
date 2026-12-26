import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadSimpleModule(path) {
  const source = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const sharedUrl = 'data:text/javascript;base64,' + Buffer.from(
  ts.transpileModule(await readFile(new URL('../src/story/arcs/ananya/shared.ts', import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText
).toString('base64');
const ananyaSource = await readFile(new URL('../src/story/arcs/ananya/week-05.ts', import.meta.url), 'utf8');
const ananyaJavascript = ts.transpileModule(ananyaSource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText.replace("from './shared';", "from '" + sharedUrl + "';");
const ananya = await import('data:text/javascript;base64,' + Buffer.from(ananyaJavascript).toString('base64'));
const meera = await loadSimpleModule('src/story/arcs/meera.ts');

const ananyaBase = ['ananya-ch1-w4-tea-complete', 'ananya-ch1-w5-garden-complete'];
const ananyaContext = (flags, stats) => ananya.getAnanyaWeekFive({
  day: 'SATURDAY',
  period: 'MORNING',
  locationId: 'square',
  week: 5,
  flags: [...ananyaBase, ...flags],
  stats
});
const ananyaStats = { familiarity: 3, trust: 3, chemistry: 0, affection: 0, respect: 3 };

test('Ananya final outcome matrix covers distance, repair, cordiality, warmth, spark and trusted-neighbour branches', () => {
  const cases = [
    { ending: 'careful-distance', flags: ['ananya-ch1-pressed-romance'], stats: ananyaStats, choices: 2 },
    { ending: 'repaired-boundary', flags: ['ananya-ch1-boundary', 'ananya-ch1-boundary-respected'], stats: ananyaStats, choices: 3 },
    { ending: 'careful-distance', flags: ['ananya-ch1-boundary'], stats: { ...ananyaStats, trust: 2, respect: 2 }, choices: 2 },
    { ending: 'distance', flags: ['ananya-ch1-w3-rushed'], stats: { ...ananyaStats, trust: 2, respect: 2 }, choices: 2 },
    { ending: 'cordial', flags: [], stats: { ...ananyaStats, trust: 1 }, choices: 2 },
    { ending: 'unresolved-spark', flags: ['ananya-ch1-mutual-spark'], stats: ananyaStats, choices: 3 },
    { ending: 'trusted-neighbour', flags: ['ananya-ch1-w3-list-help'], stats: { ...ananyaStats, trust: 4, respect: 4 }, choices: 3 },
    { ending: 'warm-neighbour', flags: [], stats: ananyaStats, choices: 3 },
    { ending: 'cordial', flags: [], stats: { ...ananyaStats, trust: 2, respect: 2 }, choices: 2 }
  ];

  for (const scenario of cases) {
    const event = ananyaContext(scenario.flags, scenario.stats);
    assert.ok(event, scenario.ending + ' should produce a final event');
    assert.equal(event.ending, scenario.ending);
    assert.equal(event.choices.length, scenario.choices, scenario.ending + ' should present the matching closing choices');
  }
});

const meeraBase = ['met-meera', 'meera-arc-1-complete', 'meera-arc-2-complete', 'meera-arc-3-complete'];
const meeraStats = { familiarity: 2, trust: 1, chemistry: 1, affection: 0, respect: 2 };
const meeraEnding = (flags, stats = meeraStats) =>
  meera.getMeeraArcEvent('THURSDAY', 'EVENING', 'tea', [...meeraBase, ...flags], stats);

test('Meera final outcome matrix preserves creative, trusted, repaired and distant outcomes', () => {
  const cases = [
    { ending: 'warm-familiarity', flags: [], stats: meeraStats },
    { ending: 'creative-collaborator', flags: ['meera-arc-location-help'], stats: meeraStats },
    { ending: 'trusted-friend', flags: ['meera-arc-consent-first'], stats: meeraStats },
    { ending: 'repaired-boundary', flags: ['meera-arc-crossed-boundary'], stats: { ...meeraStats, respect: 3 } },
    { ending: 'cordial-distance', flags: ['meera-arc-crossed-boundary'], stats: { ...meeraStats, respect: 0 } }
  ];

  for (const scenario of cases) {
    const event = meeraEnding(scenario.flags, scenario.stats);
    assert.ok(event, scenario.ending + ' should produce a final event');
    assert.equal(event.ending, scenario.ending);
  }
});
