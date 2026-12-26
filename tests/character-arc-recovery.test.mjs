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


test('younger-resident and grandparent stages are reachable through the integrated resolver at their authored slots', () => {
  const paths = [
    {
      key: 'isha-shetty',
      steps: [
        ['TUESDAY', 'AFTERNOON', 'shetty-home', [], 'isha-first-meeting'],
        ['THURSDAY', 'AFTERNOON', 'shetty-home', ['met-isha'], 'isha-arc-brief'],
        ['SATURDAY', 'MORNING', 'shetty-home', ['met-isha', 'isha-arc-1-complete'], 'isha-arc-review'],
        ['TUESDAY', 'AFTERNOON', 'shetty-home', ['met-isha', 'isha-arc-1-complete', 'isha-arc-2-complete'], 'isha-arc-close']
      ]
    },
    {
      key: 'kabir-shetty',
      steps: [
        ['SATURDAY', 'AFTERNOON', 'shetty-home', [], 'kabir-first-meeting'],
        ['SUNDAY', 'MORNING', 'shetty-home', ['met-kabir'], 'kabir-arc-bridge'],
        ['WEDNESDAY', 'EVENING', 'shetty-home', ['met-kabir', 'kabir-arc-1-complete'], 'kabir-arc-waterway'],
        ['SATURDAY', 'EVENING', 'shetty-home', ['met-kabir', 'kabir-arc-1-complete', 'kabir-arc-2-complete'], 'kabir-arc-show-and-tell']
      ]
    },
    {
      key: 'rohan-nayak',
      steps: [
        ['MONDAY', 'EVENING', 'nayak-home', [], 'rohan-first-meeting'],
        ['WEDNESDAY', 'EVENING', 'cafe', ['met-rohan'], 'rohan-arc-game-night'],
        ['FRIDAY', 'AFTERNOON', 'green-path', ['met-rohan', 'rohan-arc-1-complete'], 'rohan-arc-pressure'],
        ['SUNDAY', 'EVENING', 'nayak-home', ['met-rohan', 'rohan-arc-1-complete', 'rohan-arc-2-complete'], 'rohan-arc-close']
      ]
    },
    {
      key: 'tara-nayak',
      steps: [
        ['THURSDAY', 'AFTERNOON', 'nayak-home', [], 'tara-first-meeting'],
        ['SATURDAY', 'EVENING', 'square', ['met-tara'], 'tara-arc-arrangement'],
        ['TUESDAY', 'EVENING', 'cafe', ['met-tara', 'tara-arc-1-complete'], 'tara-arc-mistake'],
        ['FRIDAY', 'EVENING', 'nayak-home', ['met-tara', 'tara-arc-1-complete', 'tara-arc-2-complete'], 'tara-arc-close']
      ]
    },
    {
      key: 'ajja',
      steps: [
        ['MONDAY', 'AFTERNOON', 'lake', [], 'ajja-arc-walk'],
        ['THURSDAY', 'MORNING', 'home', ['ajja-arc-1-complete'], 'ajja-arc-notebook'],
        ['FRIDAY', 'AFTERNOON', 'lake', ['ajja-arc-1-complete', 'ajja-arc-2-complete'], 'ajja-arc-route'],
        ['SUNDAY', 'AFTERNOON', 'lake', ['ajja-arc-1-complete', 'ajja-arc-2-complete', 'ajja-arc-3-complete'], 'ajja-arc-close']
      ]
    },
    {
      key: 'ajji',
      steps: [
        ['TUESDAY', 'AFTERNOON', 'market', [], 'ajji-arc-cuttings'],
        ['THURSDAY', 'AFTERNOON', 'market', ['ajji-arc-1-complete'], 'ajji-arc-boundary'],
        ['SATURDAY', 'AFTERNOON', 'market', ['ajji-arc-1-complete', 'ajji-arc-2-complete'], 'ajji-arc-exchange'],
        ['SUNDAY', 'EVENING', 'home', ['ajji-arc-1-complete', 'ajji-arc-2-complete', 'ajji-arc-3-complete'], 'ajji-arc-close']
      ]
    }
  ];

  for (const path of paths) {
    for (const [day, period, location, flags, expectedId] of path.steps) {
      const event = arcs.getCharacterArcEvent(day, period, location, flags, relationships, 6);
      assert.ok(event, path.key + ' should be reachable through the integrated resolver at ' + day + ' ' + period + ' ' + location);
      assert.equal(event.id, expectedId, path.key + ' should not be hidden by a higher-priority arc');
      assert.equal(event.character, path.key);
    }
  }
});


test('Rohan’s first meeting remains available on a Nayak evening that does not overlap Tara’s closing scene', () => {
  const event = arcs.getCharacterArcEvent(
    'TUESDAY', 'EVENING', 'nayak-home', [], relationships, 6
  );
  assert.equal(event?.id, 'rohan-first-meeting');
  assert.equal(event?.character, 'rohan-nayak');
});


test('all principal-neighbour arc stages remain available through the integrated resolver by Week Six', () => {
  const completedOtherArcs = {
    ananya: ['ananya-ch1-complete'],
    meera: ['meera-arc-complete'],
    devika: ['devika-arc-complete']
  };
  const paths = [
    {
      character: 'ananya',
      steps: [
        ['TUESDAY', 'MORNING', 'ananya', ['met-ananya'], 'ananya-ch1-w2-garden'],
        ['SATURDAY', 'MORNING', 'square', ['met-ananya', 'ananya-ch1-w2-garden-complete'], 'ananya-ch1-w2-square'],
        ['THURSDAY', 'MORNING', 'market', ['met-ananya', 'ananya-ch1-w2-garden-complete', 'ananya-ch1-w2-square-complete'], 'ananya-ch1-w3-market'],
        ['SATURDAY', 'MORNING', 'square', ['met-ananya', 'ananya-ch1-w2-garden-complete', 'ananya-ch1-w2-square-complete', 'ananya-ch1-w3-market-complete'], 'ananya-ch1-w3-rain'],
        ['TUESDAY', 'MORNING', 'ananya', ['met-ananya', 'ananya-ch1-w2-garden-complete', 'ananya-ch1-w2-square-complete', 'ananya-ch1-w3-market-complete', 'ananya-ch1-w3-rain-complete'], 'ananya-ch1-w4-garden'],
        ['FRIDAY', 'EVENING', 'tea', ['met-ananya', 'ananya-ch1-w2-garden-complete', 'ananya-ch1-w2-square-complete', 'ananya-ch1-w3-market-complete', 'ananya-ch1-w3-rain-complete', 'ananya-ch1-w4-garden-complete'], 'ananya-ch1-w4-tea'],
        ['FRIDAY', 'MORNING', 'ananya', ['met-ananya', 'ananya-ch1-w2-garden-complete', 'ananya-ch1-w2-square-complete', 'ananya-ch1-w3-market-complete', 'ananya-ch1-w3-rain-complete', 'ananya-ch1-w4-garden-complete', 'ananya-ch1-w4-tea-complete'], 'ananya-ch1-w5-garden'],
        ['SATURDAY', 'MORNING', 'square', ['met-ananya', 'ananya-ch1-w2-garden-complete', 'ananya-ch1-w2-square-complete', 'ananya-ch1-w3-market-complete', 'ananya-ch1-w3-rain-complete', 'ananya-ch1-w4-garden-complete', 'ananya-ch1-w4-tea-complete', 'ananya-ch1-w5-garden-complete'], 'ananya-ch1-w5-close']
      ]
    },
    {
      character: 'meera',
      steps: [
        ['WEDNESDAY', 'MORNING', 'green-path', ['met-meera'], 'meera-arc-path'],
        ['TUESDAY', 'EVENING', 'tea', ['met-meera', 'meera-arc-1-complete'], 'meera-arc-consent'],
        ['FRIDAY', 'MORNING', 'green-path', ['met-meera', 'meera-arc-1-complete', 'meera-arc-2-complete'], 'meera-arc-client-pressure'],
        ['THURSDAY', 'EVENING', 'tea', ['met-meera', 'meera-arc-1-complete', 'meera-arc-2-complete', 'meera-arc-3-complete'], 'meera-arc-ending']
      ]
    },
    {
      character: 'devika',
      steps: [
        ['WEDNESDAY', 'EVENING', 'tea', ['returned-devika-folder', 'devika-plain-language-talk', 'saturday-contribution-rota'], 'devika-arc-tea'],
        ['THURSDAY', 'MORNING', 'market', ['returned-devika-folder', 'devika-plain-language-talk', 'saturday-contribution-rota', 'devika-arc-1-complete'], 'devika-arc-market'],
        ['FRIDAY', 'EVENING', 'tea', ['returned-devika-folder', 'devika-plain-language-talk', 'saturday-contribution-rota', 'devika-arc-1-complete', 'devika-arc-2-complete'], 'devika-arc-boundaries'],
        ['SUNDAY', 'EVENING', 'tea', ['returned-devika-folder', 'devika-plain-language-talk', 'saturday-contribution-rota', 'devika-arc-1-complete', 'devika-arc-2-complete', 'devika-arc-3-complete'], 'devika-arc-ending']
      ]
    }
  ];

  for (const path of paths) {
    for (const [day, period, location, flags, expectedId] of path.steps) {
      const otherFlags = Object.entries(completedOtherArcs)
        .filter(([character]) => character !== path.character)
        .flatMap(([, values]) => values);
      const event = arcs.getCharacterArcEvent(
        day,
        period,
        location,
        [...flags, ...otherFlags],
        relationships,
        6
      );
      assert.ok(event, path.character + ' should still expose ' + expectedId + ' by Week Six');
      assert.equal(event.id, expectedId);
      assert.equal(event.character, path.character);
    }
  }
});
