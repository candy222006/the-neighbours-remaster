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

function record(overrides = {}) {
  return {
    id: 'ambient-social:cafe-tara-isha-rohan:day-16',
    groupId: 'youth-friends',
    dayIndex: 16,
    period: 'EVENING',
    locationId: 'cafe',
    participantIds: ['tara-nayak', 'isha-shetty', 'rohan-nayak'],
    topicId: 'cafe-tara-isha-rohan:poster-and-music',
    visibility: 'participants',
    knownBy: ['tara-nayak', 'isha-shetty', 'rohan-nayak'],
    ...overrides
  };
}

test('old saves without a social-memory field start with an empty independent ledger', async () => {
  const memory = await loadModuleGraph('src/world/social-memory.ts');
  assert.deepEqual(memory.normalizeSocialMemoryState(undefined), { version: 1, records: [] });
  assert.deepEqual(memory.normalizeSocialMemoryState({ version: 1, records: 'invalid' }), { version: 1, records: [] });
});

test('social memory accepts only valid participant-known event records and caps retained history', async () => {
  const memory = await loadModuleGraph('src/world/social-memory.ts');
  const records = Array.from({ length: 125 }, (_, index) => record({
    id: 'event-' + index,
    dayIndex: index,
    topicId: 'topic:' + index
  }));
  records.push(record({ id: 'public-leak', visibility: 'public' }));
  records.push(record({ id: 'partial-audience', knownBy: ['tara-nayak', 'isha-shetty'] }));
  records.push(record({ id: 'bad-place', locationId: 'unknown-place' }));
  const state = memory.normalizeSocialMemoryState({ version: 1, records });
  assert.equal(state.records.length, 120);
  assert.equal(state.records[0].id, 'event-5');
  assert.equal(state.records.at(-1).id, 'event-124');
  assert.equal(state.records.some(item => item.id === 'public-leak'), false);
  assert.equal(state.records.some(item => item.id === 'partial-audience'), false);
  assert.equal(state.records.some(item => item.id === 'bad-place'), false);
});

test('remembering a social conversation is idempotent and does not duplicate its participants', async () => {
  const memory = await loadModuleGraph('src/world/social-memory.ts');
  const state = memory.emptySocialMemoryState();
  assert.equal(memory.rememberSocialConversation(state, record()), true);
  assert.equal(memory.rememberSocialConversation(state, record()), false);
  assert.equal(state.records.length, 1);
  assert.deepEqual(state.records[0].knownBy, record().participantIds);
});

test('shared memory is available only to all current participants and only in later nearby world windows', async () => {
  const memory = await loadModuleGraph('src/world/social-memory.ts');
  const state = memory.normalizeSocialMemoryState({ version: 1, records: [record()] });
  const shared = memory.getLatestSharedSocialMemory(state, 'youth-friends', record().participantIds, 23, 'EVENING');
  assert.equal(shared?.id, record().id);
  assert.equal(memory.getLatestSharedSocialMemory(state, 'youth-friends', ['tara-nayak', 'isha-shetty', 'ananya'], 23, 'EVENING'), null);
  assert.equal(memory.getLatestSharedSocialMemory(state, 'youth-friends', record().participantIds, 15, 'EVENING'), null);
  assert.equal(memory.getLatestSharedSocialMemory(state, 'youth-friends', record().participantIds, 40, 'EVENING'), null);
});

test('the whole-window resolver materialises off-screen conversations without a player location', async () => {
  const social = await loadModuleGraph('src/world/ambient-social.ts');
  const flags = ['met-tara', 'met-isha', 'met-rohan', 'chapter-two-complete'];
  const events = social.resolveAmbientSocialConversationsForWindow('WEDNESDAY', 'EVENING', flags, 23);
  assert.deepEqual(events.map(event => event.groupId), ['grandparents', 'youth-friends']);
  assert.equal(events.some(event => event.locationId === 'cafe' && event.participantIds.includes('candy')), false);
  assert.equal(events.some(event => event.locationId === 'home' && event.participantIds.includes('ajja') && event.participantIds.includes('ajji')), true);
});

test('shared memory is usable at day fourteen and expires at day fifteen', async () => {
  const memory = await loadModuleGraph('src/world/social-memory.ts');
  const state = memory.normalizeSocialMemoryState({ version: 1, records: [record()] });
  assert.equal(memory.getLatestSharedSocialMemory(state, 'youth-friends', record().participantIds, 30, 'EVENING')?.id, record().id);
  assert.equal(memory.getLatestSharedSocialMemory(state, 'youth-friends', record().participantIds, 31, 'EVENING'), null);
});

test('same-day memory is visible only to later periods, never the same or a future period', async () => {
  const memory = await loadModuleGraph('src/world/social-memory.ts');
  const morning = record({ period: 'MORNING' });
  const state = memory.normalizeSocialMemoryState({ version: 1, records: [morning] });
  assert.equal(memory.getLatestSharedSocialMemory(state, 'youth-friends', morning.participantIds, 16, 'EVENING')?.id, morning.id);
  assert.equal(memory.getLatestSharedSocialMemory(state, 'youth-friends', morning.participantIds, 16, 'MORNING'), null);
  const evening = { ...morning, id: 'ambient-social:cafe-tara-isha-rohan:day-16-evening', period: 'EVENING' };
  const futureState = memory.normalizeSocialMemoryState({ version: 1, records: [evening] });
  assert.equal(memory.getLatestSharedSocialMemory(futureState, 'youth-friends', evening.participantIds, 16, 'MORNING'), null);
});

test('the youth group recalls a previous shared topic only when every participant knows it', async () => {
  const social = await loadModuleGraph('src/world/ambient-social.ts');
  const flags = ['met-tara', 'met-isha', 'met-rohan', 'chapter-two-complete'];
  const previous = social.resolveAmbientSocialConversation('WEDNESDAY', 'EVENING', 'cafe', flags, 16);
  assert.ok(previous);
  const sharedMemory = record({
    id: previous.id,
    groupId: previous.groupId,
    dayIndex: previous.dayIndex,
    period: previous.period,
    locationId: previous.locationId,
    participantIds: [...previous.participantIds],
    topicId: previous.topicId,
    knownBy: [...previous.participantIds]
  });
  const current = social.resolveAmbientSocialConversation('WEDNESDAY', 'EVENING', 'cafe', flags, 23, { version: 1, records: [sharedMemory] });
  assert.ok(current);
  assert.match(current.text, /I tried the title spacing you suggested/);
  assert.match(current.text, /The match starts too early/);

  const incompleteAudience = { ...sharedMemory, knownBy: ['tara-nayak', 'isha-shetty'] };
  const withoutSharedKnowledge = social.resolveAmbientSocialConversation('WEDNESDAY', 'EVENING', 'cafe', flags, 23, { version: 1, records: [incompleteAudience] });
  assert.ok(withoutSharedKnowledge);
  assert.doesNotMatch(withoutSharedKnowledge.text, /I tried the title spacing you suggested/);
});

test('market, grandparents and square groups recall only their own shared topics', async () => {
  const social = await loadModuleGraph('src/world/ambient-social.ts');
  const cases = [
    {
      previous: ['MONDAY', 'MORNING', 'market', [], 0],
      current: ['TUESDAY', 'MORNING', 'market', [], 1],
      expected: /early delivery helped again/
    },
    {
      previous: ['MONDAY', 'MORNING', 'home', [], 0],
      current: ['MONDAY', 'EVENING', 'home', [], 0],
      expected: /shelter roof held through the rain/
    },
    {
      previous: ['SATURDAY', 'AFTERNOON', 'square', ['met-ananya', 'met-meera', 'met-devika', 'chapter-two-complete', 'c2-shared-space-2-complete'], 26],
      current: ['SATURDAY', 'AFTERNOON', 'square', ['met-ananya', 'met-meera', 'met-devika', 'chapter-two-complete', 'c2-shared-space-2-complete'], 33],
      expected: /I kept that photograph of everyone cheering/
    }
  ];
  for (const scenario of cases) {
    const previous = social.resolveAmbientSocialConversation(...scenario.previous);
    assert.ok(previous);
    const memory = {
      id: previous.id,
      groupId: previous.groupId,
      dayIndex: previous.dayIndex,
      period: previous.period,
      locationId: previous.locationId,
      participantIds: [...previous.participantIds],
      topicId: previous.topicId,
      visibility: 'participants',
      knownBy: [...previous.participantIds]
    };
    const current = social.resolveAmbientSocialConversation(...scenario.current, { version: 1, records: [memory] });
    assert.ok(current);
    assert.match(current.text, scenario.expected);
  }
});

test('the save layer records each eligible group event once per world window and migrates v8/v9/v10 slots', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /version: 11/);
  assert.match(main, /neighbours-remaster-slot-v11-/);
  assert.match(main, /PREVIOUS_SLOT_KEY_PREFIXES = \['neighbours-remaster-slot-v10-', 'neighbours-remaster-slot-v9-', 'neighbours-remaster-slot-v8-'\]/);
  assert.match(main, /socialMemories: normalizeSocialMemoryState\(candidate\.socialMemories\)/);
  assert.match(main, /resolveAmbientSocialConversationsForWindow\(day, period, state\.flags, state\.world\.dayIndex, state\.socialMemories\)/);
  assert.match(main, /rememberSocialConversation\(state\.socialMemories/);
  assert.match(main, /recordAmbientSocialMemoriesForCurrentWindow\(\)/);
  const dailyLifeStart = main.indexOf('function renderDailyLife()');
  const recordWindow = main.indexOf('recordAmbientSocialMemoriesForCurrentWindow();', dailyLifeStart);
  const chapterClose = main.indexOf('const chapterTwoClose', dailyLifeStart);
  assert.ok(recordWindow >= 0 && recordWindow < chapterClose);
  assert.match(main, /visibility: 'participants'/);
  assert.match(main, /save\(true\)/);
});


test('every shared time advance records off-screen social activity in the new world window', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const recorderStart = main.indexOf('function recordAmbientSocialMemoriesForCurrentWindow(persist = true): void');
  const recorderEnd = main.indexOf('\nfunction renderDailyLife()', recorderStart);
  const recorder = main.slice(recorderStart, recorderEnd);
  assert.ok(recorderStart >= 0 && recorderEnd > recorderStart);
  assert.match(recorder, /if \(changed && persist\) save\(true\)/);

  const advanceStart = main.indexOf('function advanceWorldTimeWithinNeighbourHomeVisit(): void');
  const advanceEnd = main.indexOf('\nfunction performNeighbourHomeAction', advanceStart);
  const advance = main.slice(advanceStart, advanceEnd);
  const clockAdvance = advance.indexOf('state.world = advanceWorldTime(state.world)');
  const visitSync = advance.indexOf('synchronizeNeighbourHomeVisitDay(activeNeighbourVisit, state.world.dayIndex)');
  const socialRecord = advance.indexOf('recordAmbientSocialMemoriesForCurrentWindow(false)');
  assert.ok(clockAdvance >= 0 && visitSync > clockAdvance && socialRecord > visitSync,
    'advance, active-visit synchronization and off-screen social recording must happen in that order');

  for (const functionName of ['renderComputerProjects', 'renderFreelanceWork', 'renderComputerArticle']) {
    const start = main.indexOf('function ' + functionName + '(');
    const end = main.indexOf('\nfunction ', start + 1);
    const body = main.slice(start, end < 0 ? main.length : end);
    assert.ok(start >= 0, 'missing time-costed computer action: ' + functionName);
    assert.match(body, /advanceWorldTimeWithinNeighbourHomeVisit\(\)/,
      functionName + ' must use the shared time-advance path');
    assert.match(body, /advanceWorldTimeWithinNeighbourHomeVisit\(\)[\s\S]{0,180}save\(true\)/,
      functionName + ' must persist the newly materialized world window');
  }
});
