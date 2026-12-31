import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

test('player messages are normalized, bounded and stored in save flags', async () => {
  const outbox = await loadModule('../src/world/phone-outbox.ts');
  const created = outbox.createPlayerPhoneMessage([], 'lane-residents', 'Lane Residents', '  Hello   everyone.\n\nSee you soon.  ', 8, 'AFTERNOON');
  assert.ok(created);
  assert.equal(created.message.id, 'player-message-1');
  assert.equal(created.message.body, 'Hello everyone.\n\nSee you soon.');
  assert.deepEqual(outbox.getPlayerPhoneMessages(created.flags), [created.message]);
  assert.equal(outbox.createPlayerPhoneMessage([], 'lane-residents', 'Lane Residents', '   ', 8, 'AFTERNOON'), null);
  assert.equal(outbox.createPlayerPhoneMessage([], 'lane-residents', 'Lane Residents', 'x'.repeat(outbox.PLAYER_PHONE_MESSAGE_MAX_LENGTH + 1), 8, 'AFTERNOON'), null);
  assert.equal(outbox.createPlayerPhoneMessage([], 'lane-residents', 'Lane Residents', 'Hello', -1, 'AFTERNOON'), null);
  assert.equal(outbox.createPlayerPhoneMessage([], 'lane-residents', 'Lane Residents', 'Hello', 8, 'INVALID'), null);
  assert.equal(outbox.createPlayerPhoneMessage([], 'Bad Recipient!', 'Someone', 'Hello', 8, 'MORNING'), null);
  assert.equal(outbox.createPlayerPhoneMessage([], 'ananya', '   ', 'Hello', 8, 'MORNING'), null);
});

test('player messages keep stable IDs and chronological ordering', async () => {
  const outbox = await loadModule('../src/world/phone-outbox.ts');
  const first = outbox.createPlayerPhoneMessage([], 'lane-residents', 'Lane Residents', 'First note', 3, 'EVENING');
  const second = outbox.createPlayerPhoneMessage(first.flags, 'lane-residents', 'Lane Residents', 'Second note', 4, 'MORNING');
  const third = outbox.createPlayerPhoneMessage(second.flags, 'lane-residents', 'Lane Residents', 'Third note', 3, 'NIGHT');
  assert.deepEqual(outbox.getPlayerPhoneMessages(third.flags).map(message => message.id), [
    'player-message-1', 'player-message-3', 'player-message-2'
  ]);
  assert.equal(third.message.id, 'player-message-3');
});

test('the saved outbox is capped and survives the general save-flag retention cap', async () => {
  const outbox = await loadModule('../src/world/phone-outbox.ts');
  let flags = [];
  for (let i = 0; i < 101; i += 1) {
    const next = outbox.createPlayerPhoneMessage(flags, 'lane-residents', 'Lane Residents', 'Message ' + i, i, 'MORNING');
    assert.ok(next);
    flags = next.flags;
  }
  const messages = outbox.getPlayerPhoneMessages(flags);
  assert.equal(messages.length, 100);
  assert.equal(messages[0].id, 'player-message-2');
  assert.equal(messages.at(-1).id, 'player-message-101');
  const retained = outbox.retainPlayerPhoneMessageFlags(flags, ['older-story-flag']);
  assert.equal(outbox.getPlayerPhoneMessages(retained).length, 100);
  assert.ok(retained.includes('older-story-flag'));
  assert.ok(retained.every(flag => flag === 'older-story-flag' || flag.startsWith('phone-player-message:v1:')));
});

test('group chat composer renders sent messages without inventing NPC replies or unread notifications', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /id="phone-message-composer"/);
  assert.match(main, /maxlength="300"/);
  assert.match(main, /state\.flags\.includes\('joined-lane-group'\)/);
  assert.match(main, /createPlayerPhoneMessage\(state\.flags, 'lane-residents', 'Lane Residents', draft\.value/);
  assert.match(main, /getPlayerPhoneMessages\(state\.flags, 'lane-residents'\)/);
  assert.match(main, /bubble\.className = 'phone-message phone-message-outgoing'/);
  assert.ok(main.includes("recordJournalEntry('people', 'Note to Lane Residents'"));
  assert.match(main, /draft\.value = ''/);
  assert.match(main, /It is not delivered to neighbours and does not create an automatic reply/);
  const indicators = main.slice(main.indexOf('function getPhoneAppIndicatorCounts'), main.indexOf('function updatePhoneBadge'));
  assert.doesNotMatch(indicators, /getPlayerPhoneMessages/);
});

test('player messages are retained and length-limited during save restoration', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /phone-player-message:v1:'\) \? 4096/);
  assert.match(main, /flag\.startsWith\('phone-player-message:v1:'\)/);
  assert.match(main, /retainPlayerPhoneMessageFlags\(rawFlags, restoredFlagsWithTeaStallStock\)/);
  assert.match(main, /flags: restoredFlagsWithOutdoorObservations/);
});


test('player messages are separated by recipient while legacy group messages remain readable', async () => {
  const outbox = await loadModule('../src/world/phone-outbox.ts');
  const group = outbox.createPlayerPhoneMessage([], 'lane-residents', 'Lane Residents', 'Hello group', 2, 'MORNING');
  const privateNote = outbox.createPlayerPhoneMessage(group.flags, 'ananya', 'Ananya Rao', 'I will message before I come by.', 2, 'AFTERNOON');
  assert.equal(outbox.getPlayerPhoneMessages(privateNote.flags, 'lane-residents').length, 1);
  assert.equal(outbox.getPlayerPhoneMessages(privateNote.flags, 'ananya')[0].recipientName, 'Ananya Rao');
  assert.equal(outbox.getPlayerPhoneMessages(privateNote.flags, 'meera').length, 0);
  const legacyFlag = 'phone-player-message:v1:' + encodeURIComponent(JSON.stringify({
    id: 'player-message-50', body: 'Older group note', dayIndex: 1, period: 'EVENING'
  }));
  const legacy = outbox.getPlayerPhoneMessages([legacyFlag]);
  assert.equal(legacy[0].recipientId, 'lane-residents');
  assert.equal(legacy[0].recipientName, 'Lane Residents');
});

test('private family and neighbour threads expose local composers without adding story replies', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /appendPlayerPhoneComposer\(card, character, character === 'lakshmi'/);
  assert.match(main, /appendPlayerPhoneComposer\(card, thread\.id, thread\.name\)/);
  assert.match(main, /appendPlayerPhoneMessages\(card, character\)/);
  assert.match(main, /appendPlayerPhoneMessages\(card, thread\.id\)/);
  assert.match(main, /It is not delivered to the recipient and does not create a reply or story effect/);
  assert.match(main, /createPlayerPhoneMessage\(state\.flags, recipientId, recipientName/);
  assert.match(main, /label\.htmlFor = draft\.id/);
  assert.match(main, /state\.history\.push\(mode === 'comment'/);
});


test('private and group free-text composers are explicitly local notes, not delivered chat', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /Save a private note for ' \+ recipientName/);
  assert.match(main, /Write a private note…/);
  assert.match(main, /send\.textContent = mode === 'comment' \? 'POST COMMENT' : 'SAVE NOTE'/);
  assert.match(main, /composerLabel\.textContent = 'Save a local note to Lane Residents'/);
  assert.match(main, /draft\.placeholder = 'Write a local note…'/);
  assert.match(main, /send\.textContent = 'SAVE NOTE'/);
  assert.match(main, /It is not delivered to the recipient/);
  assert.match(main, /It is not delivered to neighbours/);
});

test('player comments stay attached to their original social post', async () => {
  const outbox = await loadModule('../src/world/phone-outbox.ts');
  const comment = outbox.createPlayerPhoneMessage([], 'social-post-ananya-plants', 'Ananya Rao', 'The jasmine looks lovely.', 5, 'AFTERNOON');
  assert.ok(comment);
  assert.equal(outbox.getPlayerPhoneMessages(comment.flags, 'social-post-ananya-plants')[0].body, 'The jasmine looks lovely.');
  assert.equal(outbox.getPlayerPhoneMessages(comment.flags, 'social-post-meera-light').length, 0);
});

test('neighbourhood posts have local comment composers without changing like or read state', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /appendPlayerPhoneMessages\(card, 'social-post-' \+ post\.id, 'YOUR COMMENTS'\)/);
  assert.match(main, /appendPlayerPhoneComposer\(card, 'social-post-' \+ post\.id, post\.author, 'comment'\)/);
  assert.match(main, /Comments do not create automatic replies or relationship changes/);
  assert.match(main, /Neighbourhood feed — commented on /);
  assert.match(main, /phone-liked:' \+ post\.id/);
  assert.match(main, /phone-feed-seen:' \+ post\.id/);
});
