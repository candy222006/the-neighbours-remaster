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
      const imports = [...javascript.matchAll(/from\s+(['"])(\.[^'"]+)\1/g)];
      for (const match of imports) {
        const specifier = match[2];
        const childUrl = new URL(specifier.endsWith('.ts') ? specifier : specifier + '.ts', moduleUrl);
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

const arcs = await loadModuleGraph('src/story/arcs/index.ts');
const stats = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
const relationships = { ananya: stats, meera: stats, devika: stats };

test('Devika’s Thursday market stage returns after Ananya’s higher-priority overlapping scene is completed', () => {
  const flags = [
    'met-ananya',
    'ananya-ch1-w2-garden-complete',
    'ananya-ch1-w2-square-complete',
    'met-devika',
    'devika-arc-1-complete'
  ];

  const priorityScene = arcs.getCharacterArcEvent(
    'THURSDAY', 'MORNING', 'market', flags, relationships, 3
  );
  assert.equal(priorityScene?.id, 'ananya-ch1-w3-market');

  const afterPriorityScene = arcs.getCharacterArcEvent(
    'THURSDAY',
    'MORNING',
    'market',
    [...flags, priorityScene.completeFlag],
    relationships,
    4
  );
  assert.equal(afterPriorityScene?.id, 'devika-arc-market');
});

test('Devika’s tea-stall stage returns after Ananya’s overlapping Friday tea scene is completed', () => {
  const flags = [
    'met-ananya',
    'ananya-ch1-w2-garden-complete',
    'ananya-ch1-w2-square-complete',
    'ananya-ch1-w3-market-complete',
    'ananya-ch1-w3-rain-complete',
    'ananya-ch1-w4-garden-complete',
    'met-devika'
  ];

  const priorityScene = arcs.getCharacterArcEvent(
    'FRIDAY', 'EVENING', 'tea', flags, relationships, 4
  );
  assert.equal(priorityScene?.id, 'ananya-ch1-w4-tea');

  const afterPriorityScene = arcs.getCharacterArcEvent(
    'FRIDAY',
    'EVENING',
    'tea',
    [...flags, priorityScene.completeFlag],
    relationships,
    5
  );
  assert.equal(afterPriorityScene?.id, 'devika-arc-tea');
});
