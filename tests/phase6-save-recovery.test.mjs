import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModuleGraph(relativePath, cache = new Map()) {
  async function compile(moduleUrl) {
    if (cache.has(moduleUrl.href)) return cache.get(moduleUrl.href);
    const pending = (async () => {
      const sourceText = await readFile(moduleUrl, 'utf8');
      let javascript = ts.transpileModule(sourceText, {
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

test('Phase 6 save recovery defaults missing v11-era world ledgers safely', async () => {
  const residents = await loadModuleGraph('src/world/resident-activity-ledger.ts');
  const social = await loadModuleGraph('src/world/social-memory.ts');

  assert.deepEqual(residents.normalizeResidentActivityState(undefined), residents.emptyResidentActivityState());
  assert.deepEqual(social.normalizeSocialMemoryState(undefined), social.emptySocialMemoryState());
  assert.deepEqual(residents.normalizeResidentActivityState({ version: 2, records: [] }), residents.emptyResidentActivityState());
  assert.deepEqual(social.normalizeSocialMemoryState({ version: 2, records: [] }), social.emptySocialMemoryState());
});

test('Phase 6 save recovery keeps valid resident and participant-only social history while rejecting corrupt records', async () => {
  const residents = await loadModuleGraph('src/world/resident-activity-ledger.ts');
  const social = await loadModuleGraph('src/world/social-memory.ts');
  const resident = {
    id: 'resident-activity:24:morning:ajja',
    residentId: 'ajja',
    residentName: 'Ajja',
    role: 'Grandfather',
    dayIndex: 24,
    period: 'MORNING',
    locationId: 'home',
    activity: 'Reading the newspaper',
    status: 'around'
  };
  const shared = {
    id: 'ambient-social:grandparents:day-24',
    groupId: 'grandparents',
    dayIndex: 24,
    period: 'MORNING',
    locationId: 'home',
    participantIds: ['ajja', 'ajji'],
    topicId: 'morning-paper',
    visibility: 'participants',
    knownBy: ['ajja', 'ajji']
  };

  const restoredResidents = residents.normalizeResidentActivityState({
    version: 1,
    records: [resident, resident, { ...resident, id: 'bad-day', dayIndex: -1 }, { ...resident, id: 'bad-place', locationId: 'unknown' }]
  });
  const restoredSocial = social.normalizeSocialMemoryState({
    version: 1,
    records: [shared, shared, { ...shared, id: 'public-leak', visibility: 'public' }, { ...shared, id: 'partial-audience', knownBy: ['ajja'] }]
  });

  assert.deepEqual(restoredResidents.records, [resident]);
  assert.deepEqual(restoredSocial.records, [shared]);
});

test('Phase 6 day-scoped household and shop state survives the same retention pipeline used by save restoration', async () => {
  const homes = await loadModuleGraph('src/world/home-rooms.ts');
  const keepsakes = await loadModuleGraph('src/world/home-keepsakes.ts');
  const ravi = await loadModuleGraph('src/world/ravi-store-stock.ts');
  const tea = await loadModuleGraph('src/world/tea-stall-stock.ts');
  const outbox = await loadModuleGraph('src/world/phone-outbox.ts');

  const day = 42;
  const photo = { id: '42-0-lakeside', background: 'lake', title: 'The lakeside', caption: 'A quiet afternoon.' };
  const photoFlag = 'phone-photo:' + photo.id + ':' + photo.background + ':' +
    encodeURIComponent(photo.title) + ':' + encodeURIComponent(photo.caption);
  const keepsakeFlag = keepsakes.getHomeKeepsakeFlag('family-photograph', photo);
  const plantFlag = homes.getHomePlantWaterFlag('jasmine-pot', day);
  const raviPurchase = ravi.recordRaviStorePurchase([], day, 'eggs', 1);
  const teaPurchase = tea.recordTeaStallPurchase([], day, 'tea', 2);
  const message = outbox.createPlayerPhoneMessage([], 'ajja', 'Ajja', 'I will be home for tea.', day, 'AFTERNOON');

  assert.equal(raviPurchase.ok, true);
  assert.equal(teaPurchase.ok, true);
  assert.ok(message);

  const rawFlags = [
    ...Array.from({ length: 520 }, (_, index) => 'older-flag:' + index),
    photoFlag,
    keepsakeFlag,
    plantFlag,
    ...raviPurchase.flags,
    ...teaPurchase.flags,
    ...message.flags,
    homes.getHomePlantWaterFlag('tulsi-plant', day - 40),
    'home-plant-watered:v1:43:unknown-plant'
  ];
  const generic = rawFlags.slice(0, 500);
  const retainedHomes = homes.retainHomePlantCareFlags(rawFlags, generic, day);
  const retainedKeepsakes = keepsakes.retainHomeKeepsakeFlags(rawFlags, retainedHomes);
  const retainedRavi = ravi.retainRaviStoreStockFlags(rawFlags, retainedKeepsakes, day);
  const retainedTea = tea.retainTeaStallStockFlags(rawFlags, retainedRavi, day);
  const restored = outbox.retainPlayerPhoneMessageFlags(rawFlags, retainedTea);

  assert.equal(homes.isHomePlantWateredToday(restored, 'jasmine-pot', day), true);
  assert.equal(homes.isHomePlantWateredToday(restored, 'tulsi-plant', day - 40), false);
  assert.deepEqual(keepsakes.getHomeKeepsake(restored, 'family-photograph'), { ...photo, hotspotId: 'family-photograph' });
  assert.deepEqual(keepsakes.getLatestPhonePhoto(restored), photo);
  assert.equal(ravi.getRaviStoreStockRemaining(restored, day, 'eggs'), raviPurchase.remaining);
  assert.equal(tea.getTeaStallStockRemaining(restored, day, 'tea'), teaPurchase.remaining);
  assert.equal(outbox.getPlayerPhoneMessages(restored).length, 1);
  assert.equal(outbox.getPlayerPhoneMessages(restored)[0].body, 'I will be home for tea.');
});

test('public-place visit counts and return callbacks survive the Phase 6 save retention pipeline', async () => {
  const visits = await loadModuleGraph('src/world/public-place-visits.ts');
  const first = visits.recordPublicPlaceVisit('provision', 42, 0, []);
  const second = visits.recordPublicPlaceVisit('provision', 42, 1, first.flags);
  const callbackFlags = visits.markPublicPlaceReturnCallback('provision-ravi', second.visitCount, second.flags);
  const rawFlags = [...Array.from({ length: 520 }, (_, index) => 'older-flag:' + index), ...callbackFlags];
  const retained = visits.retainPublicPlaceVisitFlags(rawFlags, rawFlags.slice(0, 500), 42);

  assert.equal(visits.getPublicPlaceVisitCount('provision', retained), 2);
  assert.equal(visits.hasPublicPlaceReturnCallback('provision-ravi', 2, retained), true);
  assert.ok(retained.includes('public-place-last-visit:provision:42:1'));
});

test('festival attendance and choice flags survive the generic save cap through the Phase 6 restore helper', async () => {
  const calendar = await loadModuleGraph('src/world/calendar.ts');
  const rawFlags = [
    ...Array.from({ length: 520 }, (_, index) => 'older-flag:' + index),
    'festival-monsoon-market-stalls',
    'festival-monsoon-market-2026-visited',
    'festival-lake-lights-watched',
    'festival-independence-ceremony',
    'unrelated-late-flag'
  ];
  const retained = calendar.retainFestivalActivityFlags(rawFlags, rawFlags.slice(0, 500));

  assert.ok(retained.includes('festival-monsoon-market-stalls'));
  assert.ok(retained.includes('festival-monsoon-market-2026-visited'));
  assert.ok(retained.includes('festival-lake-lights-watched'));
  assert.ok(retained.includes('festival-independence-ceremony'));
  assert.equal(retained.includes('unrelated-late-flag'), false);
});

test('the live save writer and restore path include every Phase 6 persistent ledger and retention helper', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const saveStart = main.indexOf('function save(quiet = false): boolean');
  const saveEnd = main.indexOf('function restoreSave(raw: string): boolean', saveStart);
  const save = main.slice(saveStart, saveEnd);
  const restoreStart = main.indexOf('function restoreSave(raw: string): boolean');
  const restoreEnd = main.indexOf('\nfunction load()', restoreStart);
  const restore = main.slice(restoreStart, restoreEnd);

  assert.ok(saveStart >= 0 && saveEnd > saveStart);
  assert.ok(restoreStart >= 0 && restoreEnd > restoreStart);
  // save() serializes the complete typed state object; fields are declared on
  // the state model and reconstructed explicitly by restoreSave().
  assert.match(save, /JSON\.stringify\(state\)/);
  for (const field of ['socialMemories', 'residentActivities', 'economy', 'flags', 'journal', 'history']) {
    assert.match(main, new RegExp('\\b' + field + '\\??\\s*:'));
    assert.match(restore, new RegExp('\\b' + field + '\\s*:'));
  }
  for (const helper of [
    'normalizeSocialMemoryState(candidate.socialMemories)',
    'normalizeResidentActivityState(candidate.residentActivities)',
    'retainFestivalActivityFlags(',
    'retainHomeKeepsakeFlags(rawFlags,',
    'retainHomePlantCareFlags(rawFlags,',
    'retainRaviStoreStockFlags(rawFlags,',
    'retainTeaStallStockFlags(rawFlags,',
    'retainPlayerPhoneMessageFlags(rawFlags,',
    'retainPublicPlaceVisitFlags(rawFlags,'
  ]) assert.ok(restore.includes(helper), 'restoreSave must apply ' + helper);

  assert.match(restore, /retainFestivalActivityFlags\\(\\s*rawFlags,/);
  assert.match(main, /version: 12/);
  assert.match(main, /PREVIOUS_SLOT_KEY_PREFIXES = \[.*v11-.*v10-.*v9-.*v8-/);
});
