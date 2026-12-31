import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8');

test('the Chapter Two same-period follow-throughs do not consume the shared period', async () => {
  const main = await read('src/main.ts');
  for (const event of [
    'chapterTwoAjjiKitchenMoment',
    'chapterTwoShankarConversation',
    'chapterTwoNandiniSampleLesson',
    'chapterTwoIshaVersion',
    'chapterTwoAnanyaBridge'
  ]) {
    assert.ok(main.includes('openPersonalActivity(' + event + ', false)'), event + ' must preserve the current period');
  }
  assert.ok(main.includes('openIncomingAppaCall(chapterTwoAppaCall)'), 'C2-72 must enter the incoming-call flow');
  assert.ok(main.includes('openPersonalActivity(incomingEvent, false)'), 'answering C2-72 must preserve the current period');

  const late = await read('src/story/chapter-two-late-mainline.ts');
  const meeraFolder = late.slice(late.indexOf("id: 'c2-83-the-folder-she-closes'"));
  assert.match(meeraFolder.slice(0, 500), /advancesTime: false/);

  const youth = await read('src/story/arcs/youth.ts');
  const kabirStopCard = youth.slice(youth.indexOf("id: 'c2-78-kabir-stop-card'"));
  assert.match(kabirStopCard.slice(0, 500), /advancesTime: false/);

  const rohanInvite = youth.slice(youth.indexOf("id: 'c2-58-rohan-invitation'"));
  assert.match(rohanInvite.slice(0, 500), /advancesTime: false/);
});

test('the shared-period timing note preserves all nine authored date/location pairs', async () => {
  const matrix = await read('docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md');
  for (const pair of [
    'C2-75', 'C2-42', 'C2-74', 'C2-46', 'C2-83', 'C2-20', 'C2-68', 'C2-22',
    'C2-72', 'C2-26', 'C2-77', 'C2-47', 'C2-78', 'C2-12', 'C2-73', 'C2-37',
    'C2-58', 'C2-44'
  ]) assert.ok(matrix.includes(pair), pair + ' must remain in the documented calendar');
});


test('same-period travel and non-advancing personal activities preserve the shared window', async () => {
  const main = await read('src/main.ts');
  assert.match(
    main,
    /function openPersonalActivity\(event: PersonalActivityEvent, advanceTime = true\): void/
  );
  assert.match(
    main,
    /if \(state\.mode === 'free-roam' && advanceTime\) advanceWorldTimeWithinNeighbourHomeVisit\(\)/
  );

  const loop = await read('src/world/daily-loop.ts');
  assert.match(
    loop,
    /export function travelToPlace\(state: WorldState, locationId: LocationId\): WorldState \{\s*return \{ \.\.\.state, locationId \};\s*\}/
  );
});

test('the dated route table lists non-time interactions before time-consuming scenes in shared periods', async () => {
  const matrix = await read('docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md');
  const route = matrix.slice(matrix.indexOf('## 2. Intended main-story sequence'));
  const rows = route.split(/\r?\n/).filter(line => /^\| (Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d{2} Jun/.test(line));
  const indexOfScene = id => rows.findIndex(line => line.includes('| C2-' + id + ' |'));
  const orderedBefore = [
    ['75', '42'], ['74', '46'], ['55', '24'], ['69', '24'],
    ['83', '20'], ['68', '22'], ['72', '26'], ['77', '47'],
    ['57', '53'], ['81', '21'], ['78', '12'], ['73', '37'], ['58', '44'], ['60', '65']
  ];
  for (const [first, later] of orderedBefore) {
    const firstIndex = indexOfScene(first);
    const laterIndex = indexOfScene(later);
    assert.ok(firstIndex >= 0, 'missing C2-' + first + ' from dated route');
    assert.ok(laterIndex >= 0, 'missing C2-' + later + ' from dated route');
    assert.ok(firstIndex < laterIndex,
      'C2-' + first + ' must be listed before C2-' + later + ' so the shared period remains available');
  }
});
