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

const ananya = await loadModuleGraph('src/story/arcs/ananya.ts');
const stats = { familiarity: 3, trust: 3, chemistry: 0, affection: 0, respect: 3 };
const beforeFinalScene = [
  'met-ananya',
  'ananya-ch1-w2-garden-complete',
  'ananya-ch1-w2-square-complete',
  'ananya-ch1-w3-market-complete',
  'ananya-ch1-w3-rain-complete',
  'ananya-ch1-w4-garden-complete',
  'ananya-ch1-w4-tea-complete',
  'ananya-ch1-w5-garden-complete'
];

test('Ananya’s final scene is not offered again after its own completion flag is saved', () => {
  const event = ananya.getAnanyaArcEvent(
    'SATURDAY', 'MORNING', 'square', beforeFinalScene, stats, 5
  );
  assert.equal(event?.id, 'ananya-ch1-w5-close');
  assert.equal(event?.completeFlag, 'ananya-ch1-close-complete');

  const afterCompletion = ananya.getAnanyaArcEvent(
    'SATURDAY',
    'MORNING',
    'square',
    [...beforeFinalScene, event.completeFlag],
    stats,
    5
  );
  assert.equal(afterCompletion, null);
});
