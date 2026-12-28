import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModuleGraph(relativePath, cache = new Map()) {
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
  return import(await compile(new URL('../' + relativePath, import.meta.url)));
}

test('off-screen resident activity materializes the whole scheduled window across locations', async () => {
  const ledger = await loadModuleGraph('src/world/resident-activity-ledger.ts');
  const daily = await loadModuleGraph('src/world/daily-loop.ts');
  const scheduled = daily.allScheduledPeople('MONDAY', 'MORNING', [], 0)
    .filter(person => person.status === 'around' || person.status === 'busy');
  const state = ledger.recordResidentActivityWindow(ledger.emptyResidentActivityState(), 'MONDAY', 'MORNING', [], 0);
  const grouped = new Map();
  for (const person of scheduled) {
    const entries = grouped.get(person.id) ?? [];
    entries.push(person);
    grouped.set(person.id, entries);
  }
  const expectedIds = [...grouped.entries()]
    .filter(([, entries]) => new Set(entries.map(person => [person.locationId, person.status, person.activity, person.name, person.role].join('|'))).size === 1)
    .map(([id]) => id);
  assert.deepEqual(state.records.map(record => record.residentId).sort(), expectedIds.sort());
  assert.ok(state.records.length > 0);
  assert.ok(new Set(state.records.map(record => record.locationId)).size > 1);
  assert.ok(state.records.every(record => record.dayIndex === 0 && record.period === 'MORNING'));
  assert.ok(state.records.every(record => record.activity.length > 0));
});

test('off-screen activity materialization is deterministic, idempotent and preserves busy status', async () => {
  const ledger = await loadModuleGraph('src/world/resident-activity-ledger.ts');
  const first = ledger.recordResidentActivityWindow(ledger.emptyResidentActivityState(), 'MONDAY', 'MORNING', [], 0);
  const repeated = ledger.recordResidentActivityWindow(first, 'MONDAY', 'MORNING', [], 0);
  assert.deepEqual(repeated, first);
  assert.equal(new Set(first.records.map(record => record.id)).size, first.records.length);
  const afternoon = ledger.recordResidentActivityWindow(ledger.emptyResidentActivityState(), 'TUESDAY', 'AFTERNOON', [], 1);
  assert.ok(afternoon.records.some(record => record.status === 'busy'));
  assert.ok(first.records.some(record => record.status === 'around'));
});

test('recent resident activity is available only from an earlier completed world window', async () => {
  const ledger = await loadModuleGraph('src/world/resident-activity-ledger.ts');
  let state = ledger.recordResidentActivityWindow(ledger.emptyResidentActivityState(), 'MONDAY', 'MORNING', [], 0);
  const ajjaMorning = state.records.find(record => record.residentId === 'ajja');
  assert.ok(ajjaMorning);
  state = ledger.recordResidentActivityWindow(state, 'MONDAY', 'AFTERNOON', [], 0);
  const previous = ledger.getLatestResidentActivity(state, 'ajja', 0, 'AFTERNOON');
  assert.equal(previous?.id, ajjaMorning.id);
  assert.equal(ledger.getLatestResidentActivity(state, 'ajja', 0, 'MORNING'), null);
  assert.equal(ledger.getLatestResidentActivity(state, 'ajja', 2, 'EVENING'), null);
});

test('resident activity save normalization rejects malformed records, deduplicates and bounds history', async () => {
  const ledger = await loadModuleGraph('src/world/resident-activity-ledger.ts');
  const valid = {
    id: 'resident-activity:1:morning:ajja',
    residentId: 'ajja',
    residentName: 'Srinivasa',
    role: 'Retired',
    dayIndex: 1,
    period: 'MORNING',
    locationId: 'home',
    activity: 'Reading the paper.',
    status: 'around'
  };
  const records = Array.from({ length: 650 }, (_, index) => ({
    ...valid,
    id: 'resident-activity:' + index + ':morning:ajja',
    dayIndex: index
  }));
  const normalized = ledger.normalizeResidentActivityState({
    version: 1,
    records: [...records, valid, { ...valid, id: 'bad-location', locationId: 'unknown' }, { ...valid, id: 'bad-status', status: 'away' }]
  });
  assert.equal(normalized.records.length, 600);
  assert.equal(normalized.records.some(record => record.id === 'bad-location'), false);
  assert.equal(normalized.records.some(record => record.id === 'bad-status'), false);
  assert.equal(ledger.normalizeResidentActivityState({ version: 2, records }).records.length, 0);
  assert.deepEqual(ledger.normalizeResidentActivityState(undefined), ledger.emptyResidentActivityState());
});

test('save version twelve restores resident activity history and migrates version eleven slots', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const slots = await readFile(new URL('../tests/save-slots.test.mjs', import.meta.url), 'utf8');
  assert.match(main, /version: 12/);
  assert.match(main, /SLOT_KEY_PREFIX = 'neighbours-remaster-slot-v12-'/);
  assert.match(main, /neighbours-remaster-slot-v11-/);
  assert.match(main, /residentActivities: emptyResidentActivityState\(\)/);
  assert.match(main, /residentActivities: normalizeResidentActivityState\(candidate\.residentActivities\)/);
  assert.match(main, /recordResidentActivityWindow\(/);
  assert.match(slots, /v12-.*v11-/s);
});

test('recent routine context is shown only when a resident is actually around at the current location', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const start = main.indexOf('for (const person of localPeople)');
  const end = main.indexOf('const schedule =', start);
  const cards = main.slice(start, end);
  assert.match(cards, /if \(person\.status === 'around'\)/);
  assert.match(cards, /getLatestPublicResidentActivity\(/);
  assert.match(cards, /daily-person-recent-activity/);
  assert.match(cards, /EARLIER TODAY|YESTERDAY/);
  assert.match(main, /recordResidentActivityWindow\(\s*state\.residentActivities,\s*day,\s*period,\s*state\.flags,\s*state\.world\.dayIndex/);
});

test('conflicting multi-location resident entries are excluded while unambiguous routines are recorded', async () => {
  const ledger = await loadModuleGraph('src/world/resident-activity-ledger.ts');
  const scheduled = [
    { id: 'ambiguous-resident', name: 'Resident A', role: 'Neighbour', locationId: 'home', activity: 'Reading', status: 'around' },
    { id: 'ambiguous-resident', name: 'Resident A', role: 'Neighbour', locationId: 'market', activity: 'Shopping', status: 'around' },
    { id: 'busy-resident', name: 'Resident B', role: 'Shopkeeper', locationId: 'provision', activity: 'Restocking shelves', status: 'busy' },
    { id: 'away-resident', name: 'Resident C', role: 'Neighbour', locationId: 'lane', activity: 'Away', status: 'away' }
  ];
  const state = ledger.recordResidentActivityEntries(ledger.emptyResidentActivityState(), scheduled, 'MORNING', 5);
  assert.deepEqual(state.records.map(record => record.residentId), ['busy-resident']);
  assert.equal(state.records[0].status, 'busy');
  assert.equal(state.records[0].activity, 'Restocking shelves');
});

test('a resident schedule update refreshes the current window instead of keeping stale activity', async () => {
  const ledger = await loadModuleGraph('src/world/resident-activity-ledger.ts');
  const initial = [{
    id: 'ananya', name: 'Ananya Rao', role: 'Interior designer',
    locationId: 'square', activity: 'Coordinating community work', status: 'around'
  }];
  const changed = [{
    id: 'ananya', name: 'Ananya Rao', role: 'Interior designer',
    locationId: 'lane', activity: 'Organising the lane clean-up', status: 'around'
  }];
  let state = ledger.recordResidentActivityEntries(ledger.emptyResidentActivityState(), initial, 'MORNING', 12);
  state = ledger.recordResidentActivityEntries(state, changed, 'MORNING', 12);
  assert.equal(state.records.length, 1);
  assert.equal(state.records[0].locationId, 'lane');
  assert.equal(state.records[0].activity, 'Organising the lane clean-up');
  state = ledger.recordResidentActivityEntries(state, [
    ...changed,
    { ...changed[0], locationId: 'square', activity: 'At the square' }
  ], 'MORNING', 12);
  assert.equal(state.records.length, 0);
});

test('only earlier public-place routines become encounter context; household routines stay private', async () => {
  const ledger = await loadModuleGraph('src/world/resident-activity-ledger.ts');
  const publicState = ledger.recordResidentActivityEntries(ledger.emptyResidentActivityState(), [{
    id: 'ananya', name: 'Ananya Rao', role: 'Interior designer',
    locationId: 'market', activity: 'Picking up fresh vegetables', status: 'around'
  }], 'MORNING', 20);
  assert.equal(
    ledger.getLatestPublicResidentActivity(publicState, 'ananya', 20, 'AFTERNOON')?.locationId,
    'market'
  );
  const privateState = ledger.recordResidentActivityEntries(ledger.emptyResidentActivityState(), [{
    id: 'ananya', name: 'Ananya Rao', role: 'Interior designer',
    locationId: 'ananya', activity: 'Sorting personal papers at home', status: 'around'
  }], 'MORNING', 20);
  assert.equal(ledger.getLatestPublicResidentActivity(privateState, 'ananya', 20, 'AFTERNOON'), null);
  assert.equal(ledger.getLatestPublicResidentActivity(publicState, 'ananya', 20, 'MORNING'), null);
});

test('encounter journal records reuse the same public routine context shown on the resident card', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getLatestPublicResidentActivity\(\s*state\.residentActivities,\s*person\.id/);
  assert.match(main, /const routineNote = earlierRoutine && earlierPlace/);
  assert.match(main, /recordJournalEntry\('people', 'A little time with ' \+ person\.name, exchange \+ \(routineNote/);
  assert.doesNotMatch(main, /getLatestResidentActivity\(/);
});
