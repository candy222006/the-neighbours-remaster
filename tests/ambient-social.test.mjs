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

test('every authored neighbour home has at least one real resident-available visit window', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const homes = await loadModuleGraph('src/world/neighbour-homes.ts');
  const mapping = main.match(/const NEIGHBOUR_HOME_LOCATIONS:[\s\S]*?= \[([\s\S]*?)\n\];/);
  assert.ok(mapping, 'the home-to-world-location registry must exist');
  const entries = [...mapping[1].matchAll(/\{ homeId: '([^']+)', locationId: '([^']+)', residentIds: \[([^\]]+)\](?:, requiresFlag: '([^']+)')? \}/g)]
    .map(match => ({
      homeId: match[1],
      locationId: match[2],
      residentIds: [...match[3].matchAll(/'([^']+)'/g)].map(item => item[1]),
      requiresFlag: match[4]
    }));
  assert.equal(entries.length, homes.NEIGHBOUR_HOMES.length);
  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
  const periods = ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'];
  const progressionFlags = ['met-ananya', 'met-meera', 'met-devika', 'returned-devika-folder'];
  for (const entry of entries) {
    assert.ok(homes.getNeighbourHome(entry.homeId), entry.homeId + ' must resolve to authored room content');
    let available = false;
    for (let dayIndex = 0; dayIndex < days.length; dayIndex++) {
      for (const period of periods) {
        const flags = [...progressionFlags, ...(entry.requiresFlag ? [entry.requiresFlag] : [])];
        const people = world.allScheduledPeople(days[dayIndex], period, flags, dayIndex + 7);
        if (people.some(person => entry.residentIds.includes(person.id) && person.locationId === entry.locationId && person.status === 'around')) {
          available = true;
        }
      }
    }
    assert.ok(available, entry.homeId + ' must have at least one visit window with a resident around');
  }
});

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
  assert.ok(morning.joinEvent);
  assert.equal(morning.joinEvent.choices.length, 3);
  assert.equal(morning.joinEvent.category, 'personal');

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
  assert.equal(first.id, 'ambient-social:market-ramesh-leela:day-0');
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

test('market and daily locations render ambient exchanges with optional join actions', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /resolveAmbientSocialConversation\(currentWorldDay\(state\.world\), currentWorldPeriod\(state\.world\), state\.world\.locationId, state\.flags, state\.world\.dayIndex, state\.socialMemories\)/);
  assert.match(main, /id="market-ambient-social" hidden aria-label="A conversation nearby"/);
  assert.match(main, /id="market-ambient-social-text"/);
  assert.match(main, /id="market-ambient-social-join"/);
  assert.match(main, /className = 'daily-ambient-social'/);
  assert.match(main, /openPersonalActivity\(joinEvent\)/);
  assert.match(main, /openPersonalActivity\(marketJoinEvent\)/);
  assert.ok(main.includes('marketJoinButton.hidden = !canJoinAmbientConversation(ambientConversation, state.flags)'));
});


test('Ajja and Ajji have deterministic morning and evening conversations at home', async () => {
  const social = await loadModuleGraph('src/world/ambient-social.ts');
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  for (const period of ['MORNING', 'EVENING']) {
    const people = world.peopleAt('MONDAY', period, 'home', [], 0);
    assert.ok(people.some(person => person.id === 'ajja' && person.status === 'around'));
    assert.ok(people.some(person => person.id === 'ajji' && person.status === 'around'));
    const event = social.resolveAmbientSocialConversation('MONDAY', period, 'home', [], 0);
    assert.ok(event);
    assert.deepEqual(event.participantIds, ['ajja', 'ajji']);
    assert.match(event.text, /Ajja:/);
    assert.match(event.text, /Ajji:/);
    assert.equal(event.joinEvent.category, 'personal');
    assert.equal(event.joinEvent.choices.length, 3);
  }
});

test('Meera, Devika and Ananya converse at the square after the shared-space trial and chapter close', async () => {
  const social = await loadModuleGraph('src/world/ambient-social.ts');
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const flags = ['met-ananya', 'met-meera', 'met-devika', 'chapter-two-complete', 'c2-shared-space-2-complete'];
  const people = world.peopleAt('SATURDAY', 'AFTERNOON', 'square', flags, 26);
  for (const id of ['ananya', 'meera', 'devika']) {
    assert.ok(people.some(person => person.id === id && person.status === 'around'), id);
  }
  const event = social.resolveAmbientSocialConversation('SATURDAY', 'AFTERNOON', 'square', flags, 26);
  assert.ok(event);
  assert.deepEqual(event.participantIds, ['ananya', 'meera', 'devika']);
  assert.match(event.text, /Ananya:/);
  assert.match(event.text, /Meera:/);
  assert.match(event.text, /Devika:/);
  assert.match(event.text, /last over/);
  assert.match(social.resolveAmbientSocialConversation('SATURDAY', 'AFTERNOON', 'square', flags, 33).text, /bench/);
  assert.match(social.resolveAmbientSocialConversation('SATURDAY', 'AFTERNOON', 'square', flags, 40).text, /coffee/);
  assert.equal(social.resolveAmbientSocialConversation('SATURDAY', 'AFTERNOON', 'square', flags.filter(flag => flag !== 'chapter-two-complete'), 26), null);
  assert.equal(social.resolveAmbientSocialConversation('SATURDAY', 'AFTERNOON', 'square', flags.filter(flag => flag !== 'c2-shared-space-2-complete'), 26), null);
});

test('Tara, Isha and Rohan meet at the cafe on Wednesday evening after Chapter Two', async () => {
  const social = await loadModuleGraph('src/world/ambient-social.ts');
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const flags = ['met-tara', 'met-isha', 'met-rohan', 'chapter-two-complete'];
  const people = world.peopleAt('WEDNESDAY', 'EVENING', 'cafe', flags, 23);
  for (const id of ['tara-nayak', 'isha-shetty', 'rohan-nayak']) {
    assert.ok(people.some(person => person.id === id && person.status === 'around'), id);
  }
  const event = social.resolveAmbientSocialConversation('WEDNESDAY', 'EVENING', 'cafe', flags, 23);
  assert.ok(event);
  assert.deepEqual(event.participantIds, ['tara-nayak', 'isha-shetty', 'rohan-nayak']);
  assert.match(event.text, /Rohan:/);
  assert.match(event.text, /Tara:/);
  assert.match(event.text, /Isha:/);

  const beforeClose = ['met-tara', 'met-isha', 'met-rohan'];
  assert.equal(social.resolveAmbientSocialConversation('WEDNESDAY', 'EVENING', 'cafe', beforeClose, 16), null);
  assert.ok(world.peopleAt('WEDNESDAY', 'EVENING', 'cafe', beforeClose, 16).some(person => person.id === 'rohan-nayak'));
  assert.equal(world.peopleAt('WEDNESDAY', 'EVENING', 'cafe', beforeClose, 16).some(person => person.id === 'tara-nayak' || person.id === 'isha-shetty'), false);
  assert.ok(world.peopleAt('SATURDAY', 'EVENING', 'nayak-home', flags, 26).some(person => person.id === 'rohan-nayak'));
});

test('joining an ambient conversation is optional, one-shot for that world day and does not mutate resolver flags', async () => {
  const social = await loadModuleGraph('src/world/ambient-social.ts');
  const flags = ['met-ananya', 'met-meera', 'met-devika', 'chapter-two-complete', 'c2-shared-space-2-complete'];
  const before = [...flags];
  const event = social.resolveAmbientSocialConversation('SATURDAY', 'AFTERNOON', 'square', flags, 26);
  assert.ok(event?.joinEvent);
  assert.deepEqual(flags, before);
  assert.ok(event.joinEvent.completeFlag.startsWith('ambient-social-joined:'));
  assert.equal(new Set(event.joinEvent.choices.map(choice => choice.flag)).size, 3);
  assert.equal(event.joinEvent.choices.every(choice => choice.flag.startsWith('ambient-social-choice:')), true);
  assert.deepEqual(social.resolveAmbientSocialConversation('SATURDAY', 'AFTERNOON', 'square', flags, 26), event);
  assert.equal(flags.includes(event.joinEvent.completeFlag), false);
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.ok(main.includes('marketJoinButton.hidden = !canJoinAmbientConversation(ambientConversation, state.flags)'));
  assert.ok(main.includes('if (joinEvent && canJoinAmbientConversation(ambientConversation, state.flags))'));
});

test('completing an ambient join records its one-shot flag and hides the join on the next render', async () => {
  const social = await loadModuleGraph('src/world/ambient-social.ts');
  const activities = await loadModuleGraph('src/world/personal-activities.ts');
  const flags = ['met-ananya', 'met-meera', 'met-devika', 'chapter-two-complete', 'c2-shared-space-2-complete'];
  const event = social.resolveAmbientSocialConversation('SATURDAY', 'AFTERNOON', 'square', flags, 26);
  assert.ok(event?.joinEvent);
  assert.equal(social.canJoinAmbientConversation(event, flags), true);
  const selectedChoice = event.joinEvent.choices[1];
  activities.applyPersonalActivityCompletionFlags(flags, event.joinEvent, selectedChoice);
  assert.ok(flags.includes(selectedChoice.flag));
  assert.ok(flags.includes(event.joinEvent.completeFlag));
  assert.equal(social.canJoinAmbientConversation(event, flags), false);
  activities.applyPersonalActivityCompletionFlags(flags, event.joinEvent, selectedChoice);
  assert.equal(flags.filter(flag => flag === selectedChoice.flag).length, 1);
  assert.equal(flags.filter(flag => flag === event.joinEvent.completeFlag).length, 1);
  const nextDay = social.resolveAmbientSocialConversation('SATURDAY', 'AFTERNOON', 'square', flags, 33);
  assert.ok(nextDay?.joinEvent);
  assert.equal(social.canJoinAmbientConversation(nextDay, flags), true);
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.ok(main.includes('marketJoinButton.hidden = !canJoinAmbientConversation(ambientConversation, state.flags)'));
  assert.ok(main.includes('if (joinEvent && canJoinAmbientConversation(ambientConversation, state.flags))'));
  assert.ok(main.includes('applyPersonalActivityCompletionFlags(state.flags, event, choice)'));
});
