import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8');

test('the eight same-period Chapter Two follow-throughs do not consume the shared period', async () => {
  const main = await read('src/main.ts');
  for (const event of [
    'chapterTwoAjjiKitchenMoment',
    'chapterTwoShankarConversation',
    'chapterTwoNandiniSampleLesson',
    'chapterTwoIshaVersion',
    'chapterTwoAppaCall',
    'chapterTwoAnanyaBridge'
  ]) {
    assert.ok(main.includes('openPersonalActivity(' + event + ', false)'), event + ' must preserve the current period');
  }

  const late = await read('src/story/chapter-two-late-mainline.ts');
  const meeraFolder = late.slice(late.indexOf("id: 'c2-83-the-folder-she-closes'"));
  assert.match(meeraFolder.slice(0, 500), /advancesTime: false/);

  const youth = await read('src/story/arcs/youth.ts');
  const kabirStopCard = youth.slice(youth.indexOf("id: 'c2-78-kabir-stop-card'"));
  assert.match(kabirStopCard.slice(0, 500), /advancesTime: false/);
});

test('the shared-period timing note preserves all eight authored date/location pairs', async () => {
  const matrix = await read('docs/CHAPTER-2-ROUTE-AND-KNOWLEDGE-MATRIX.md');
  for (const pair of [
    'C2-75', 'C2-42', 'C2-74', 'C2-46', 'C2-83', 'C2-20', 'C2-68', 'C2-22',
    'C2-72', 'C2-26', 'C2-77', 'C2-47', 'C2-78', 'C2-12', 'C2-73', 'C2-37'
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
