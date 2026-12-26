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

test('Ramesh and Leela have a valid shared morning presence at the market', async () => {
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const people = world.peopleAt('MONDAY', 'MORNING', 'market', [], 0);
  assert.ok(people.some(person => person.id === 'ramesh-market-vendor' && person.status === 'around'));
  assert.ok(people.some(person => person.id === 'leela-market-vendor' && person.status === 'around'));
});

test('the ambient market exchange requires both residents to be around at the same location and period', async () => {
  const social = await loadModuleGraph('src/world/ambient-social.ts');
  const morning = social.resolveAmbientSocialConversation('MONDAY', 'MORNING', 'market', [], 0);
  assert.ok(morning);
  assert.deepEqual(morning.participantIds, ['ramesh-market-vendor', 'leela-market-vendor']);
  assert.equal(morning.visibility, 'public');
  assert.match(morning.text, /Ramesh:/);
  assert.match(morning.text, /Leela:/);

  assert.equal(social.resolveAmbientSocialConversation('MONDAY', 'AFTERNOON', 'market', [], 0), null);
  assert.equal(social.resolveAmbientSocialConversation('MONDAY', 'MORNING', 'tea', [], 0), null);
  assert.equal(social.resolveAmbientSocialConversation('MONDAY', 'EVENING', 'market', [], 0), null);
});

test('the same world window resolves the same exchange and a later day can select another authored exchange', async () => {
  const social = await loadModuleGraph('src/world/ambient-social.ts');
  const first = social.resolveAmbientSocialConversation('MONDAY', 'MORNING', 'market', [], 0);
  const repeated = social.resolveAmbientSocialConversation('MONDAY', 'MORNING', 'market', [], 0);
  const nextDay = social.resolveAmbientSocialConversation('TUESDAY', 'MORNING', 'market', [], 1);

  assert.deepEqual(repeated, first);
  assert.equal(first.id, 'ambient-social:v1:day-0:morning:market:ramesh-leela');
  assert.notEqual(nextDay.text, first.text);
});

test('the presentation-only resolver does not mutate flags or include Candy as a participant', async () => {
  const social = await loadModuleGraph('src/world/ambient-social.ts');
  const flags = ['met-ananya', 'met-devika'];
  const before = [...flags];
  const event = social.resolveAmbientSocialConversation('THURSDAY', 'MORNING', 'market', flags, 3);

  assert.ok(event);
  assert.deepEqual(flags, before);
  assert.equal(event.participantIds.includes('candy'), false);
  assert.equal(event.dayIndex, 3);
});

test('the market renders the ambient exchange as a passive observation, not a player interaction', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /resolveAmbientSocialConversation\(currentWorldDay\(state\.world\), currentWorldPeriod\(state\.world\), state\.world\.locationId, state\.flags, state\.world\.dayIndex\)/);
  assert.match(main, /id="market-ambient-social" hidden aria-label="A conversation nearby"/);
  assert.match(main, /id="market-ambient-social-text"/);
});
