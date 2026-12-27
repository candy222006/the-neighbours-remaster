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

const callbacks = await loadModuleGraph('src/story/arcs/chapter-two-callbacks.ts');

test('Meera keeps her prints private after a crossed boundary until Candy repairs it', () => {
  const base = ['met-meera', 'meera-arc-complete'];
  const atCallback = flags => callbacks.getChapterTwoCallbackEvent(
    'SATURDAY', 'EVENING', 'tea', [...base, ...flags], 3
  );

  const guarded = atCallback(['meera-arc-pressed-candid']);
  assert.equal(guarded?.id, 'c2-13-meera');
  assert.match(guarded.text, /keeps the prints angled towards herself/);
  assert.match(guarded.text, /not to have me handle them/);
  assert.doesNotMatch(guarded.text, /lets me look through the prints again/);

  const repaired = atCallback(['meera-arc-crossed-boundary', 'meera-arc-apologised']);
  assert.equal(repaired?.id, 'c2-13-meera');
  assert.match(repaired.text, /lets me look through the prints again/);
  assert.doesNotMatch(repaired.text, /keeps the prints angled towards herself/);

  const accepted = atCallback(['meera-arc-pressed-candid', 'meera-arc-accepted-boundary']);
  assert.match(accepted.text, /lets me look through the prints again/);

  for (const laterChoice of ['meera-arc-supported-boundary', 'meera-arc-creative-alternative']) {
    const stillGuarded = atCallback(['meera-arc-pressed-candid', laterChoice]);
    assert.equal(stillGuarded?.id, 'c2-13-meera');
    assert.match(stillGuarded.text, /keeps the prints angled towards herself/);
    assert.doesNotMatch(stillGuarded.text, /lets me look through the prints again/);
  }

  const guardedSunday = callbacks.getChapterTwoCallbackEvent(
    'SUNDAY', 'MORNING', 'green-path',
    [...base, 'meera-arc-crossed-boundary'], 3
  );
  assert.equal(guardedSunday?.id, 'c2-13-meera');
  assert.match(guardedSunday.text, /keeps the prints angled towards herself/);

  const stillGuardedSunday = callbacks.getChapterTwoCallbackEvent(
    'SUNDAY', 'MORNING', 'green-path',
    [...base, 'meera-arc-crossed-boundary', 'meera-arc-supported-boundary'], 3
  );
  assert.equal(stillGuardedSunday?.id, 'c2-13-meera');
  assert.match(stillGuardedSunday.text, /keeps the prints angled towards herself/);

  const repairedSunday = callbacks.getChapterTwoCallbackEvent(
    'SUNDAY', 'MORNING', 'green-path',
    [...base, 'meera-arc-crossed-boundary', 'meera-arc-accepted-boundary'], 3
  );
  assert.equal(repairedSunday?.id, 'c2-13-meera');
  assert.match(repairedSunday.text, /lets me look through the prints again/);
});

test('Meera has no invented privacy conflict when no boundary was crossed', () => {
  const event = callbacks.getChapterTwoCallbackEvent(
    'SATURDAY', 'EVENING', 'tea',
    ['met-meera', 'meera-arc-complete'], 3
  );
  assert.equal(event?.id, 'c2-13-meera');
  assert.match(event.text, /left the prints within view/);
  assert.doesNotMatch(event.text, /keeps the prints angled towards herself|earlier disagreement/);
});
