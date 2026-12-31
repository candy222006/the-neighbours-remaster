import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL('../src/world/' + path + '.ts', import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

test('Meera C2-47 conversation requires the attended, consent-respecting story context', async () => {
  const content = await loadModule('phone-authored-content');
  const state = await loadModule('phone-conversations');
  const conversation = content.MEERA_C247_CONVERSATION;

  assert.equal(state.isAuthoredPhoneConversationAvailable(conversation, ['met-meera']), false);
  assert.equal(state.isAuthoredPhoneConversationAvailable(conversation, ['met-meera', 'c2-47-missed']), false);
  assert.equal(state.isAuthoredPhoneConversationAvailable(conversation, ['met-meera', 'c2-47-complete']), false);
  assert.equal(state.isAuthoredPhoneConversationAvailable(conversation, [
    'met-meera', 'c2-47-complete', 'c2-47-consent-respected'
  ]), false, 'a completed event without a recorded outcome is insufficient');
});

test('each attended C2-47 outcome unlocks the callback, while a missed scene does not', async () => {
  const content = await loadModule('phone-authored-content');
  const state = await loadModule('phone-conversations');
  const conversation = content.MEERA_C247_CONVERSATION;
  const outcomes = [
    'c2-47-private-folder',
    'c2-47-crop-review',
    'c2-47-ask-if-natural',
    'c2-47-hold-unpublished'
  ];
  for (const outcome of outcomes) {
    assert.equal(state.isAuthoredPhoneConversationAvailable(conversation, [
      'met-meera', 'c2-47-complete', 'c2-47-consent-respected', outcome
    ]), true, outcome);
  }
  assert.equal(state.isAuthoredPhoneConversationAvailable(conversation, [
    'met-meera', 'c2-47-missed', 'c2-47-private-folder'
  ]), false);
  assert.equal(state.isAuthoredPhoneConversationAvailable(conversation, [
    'met-meera', 'c2-47-complete', 'c2-47-consent-respected', 'c2-47-private-folder', 'c2-47-crop-review'
  ]), false, 'conflicting mutually exclusive outcomes are rejected');
});

test('main phone UI routes the authored message, unread state and save restoration through one definition', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /AUTHORED_PHONE_CONVERSATIONS\.filter\(conversation => isAuthoredPhoneConversationUnread/);
  assert.match(main, /function appendAuthoredPhoneConversation/);
  assert.match(main, /dataset\.phoneTarget = conversation\.id/);
  assert.match(main, /targetId: conversation\.id/);
  assert.match(main, /retainAuthoredPhoneConversationFlags\(rawFlags, restoredFlagsWithPlayerMessages, AUTHORED_PHONE_CONVERSATIONS\)/);
  const renderer = main.slice(main.indexOf('function appendAuthoredPhoneConversation'), main.indexOf('function renderPrivatePhoneThreads'));
  assert.doesNotMatch(renderer, /recordJournalEntry|state\.history\.push/);
});

test('the player can select one authored response and sees the matching saved follow-up', async () => {
  const content = await loadModule('phone-authored-content');
  const state = await loadModule('phone-conversations');
  const conversation = content.MEERA_C247_CONVERSATION;
  const eligible = ['met-meera', 'c2-47-complete', 'c2-47-consent-respected', 'c2-47-private-folder'];

  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, eligible), null);
  const replied = state.chooseAuthoredPhoneConversationResponse(eligible, conversation, 'reassure');
  assert.ok(replied);
  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, replied).id, 'reassure');
  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, replied).followUp, 'I think I needed to hear someone say it plainly. The uncertain print can stay out of the public selection until I am sure.');
  assert.notEqual(conversation.responses[0].followUp, conversation.responses[1].followUp);
  const secondReply = state.chooseAuthoredPhoneConversationResponse(eligible, conversation, 'support-time');
  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, secondReply).followUp, 'Thank you. I am glad I let the decision wait until it felt like mine. That is enough for today.');
  assert.equal(
    state.getAuthoredPhoneConversationResponse(conversation, replied).followUp,
    conversation.responses[0].followUp
  );
  assert.equal(state.chooseAuthoredPhoneConversationResponse(replied, conversation, 'support-time'), null);
});

test('conversation reply state remains isolated between independent save-slot flag sets', async () => {
  const content = await loadModule('phone-authored-content');
  const state = await loadModule('phone-conversations');
  const conversation = content.MEERA_C247_CONVERSATION;
  const eligible = ['met-meera', 'c2-47-complete', 'c2-47-consent-respected', 'c2-47-private-folder'];
  const slotOne = state.chooseAuthoredPhoneConversationResponse(eligible, conversation, 'reassure');
  const slotTwo = [...eligible];
  assert.ok(slotOne);
  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, slotOne).id, 'reassure');
  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, slotTwo), null);
});

test('conversation read state is available only after its authored prerequisite and remains idempotent', async () => {
  const content = await loadModule('phone-authored-content');
  const state = await loadModule('phone-conversations');
  const conversation = content.MEERA_C247_CONVERSATION;

  assert.equal(state.isAuthoredPhoneConversationUnread(conversation, ['met-meera']), false);
  const eligible = ['met-meera', 'c2-47-complete', 'c2-47-consent-respected', 'c2-47-private-folder'];
  assert.equal(state.isAuthoredPhoneConversationUnread(conversation, eligible), true);
  const read = state.markAuthoredPhoneConversationRead(eligible, conversation);
  assert.equal(state.isAuthoredPhoneConversationUnread(conversation, read), false);
  assert.deepEqual(state.markAuthoredPhoneConversationRead(read, conversation), read);
});

test('conflicting saved replies are discarded instead of choosing an arbitrary answer', async () => {
  const content = await loadModule('phone-authored-content');
  const state = await loadModule('phone-conversations');
  const conversation = content.MEERA_C247_CONVERSATION;
  const eligible = ['met-meera', 'c2-47-complete', 'c2-47-consent-respected', 'c2-47-private-folder'];
  const conflicting = [
    ...eligible,
    'phone-conversation:v1:meera-c2-47:read',
    'phone-conversation:v1:meera-c2-47:reply:reassure',
    'phone-conversation:v1:meera-c2-47:reply:support-time'
  ];
  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, conflicting), null);
  const retained = state.retainAuthoredPhoneConversationFlags(conflicting, eligible, [conversation]);
  assert.ok(retained.includes('phone-conversation:v1:meera-c2-47:read'));
  assert.equal(retained.some(flag => flag.startsWith('phone-conversation:v1:meera-c2-47:reply:')), false);
  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, retained), null);

  const duplicate = state.retainAuthoredPhoneConversationFlags([
    ...eligible,
    'phone-conversation:v1:meera-c2-47:reply:reassure',
    'phone-conversation:v1:meera-c2-47:reply:reassure'
  ], eligible, [conversation]);
  assert.equal(duplicate.filter(flag => flag === 'phone-conversation:v1:meera-c2-47:reply:reassure').length, 1);
});

test('save retention keeps eligible story prerequisites beyond the generic flag window', async () => {
  const content = await loadModule('phone-authored-content');
  const state = await loadModule('phone-conversations');
  const conversation = content.MEERA_C247_CONVERSATION;
  const rawFlags = [
    ...Array.from({ length: 520 }, (_, index) => 'old-flag-' + index),
    'met-meera',
    'c2-47-complete',
    'c2-47-consent-respected',
    'c2-47-private-folder',
    'phone-conversation:v1:meera-c2-47:read',
    'phone-conversation:v1:meera-c2-47:reply:reassure'
  ];
  const retained = state.retainAuthoredPhoneConversationFlags(rawFlags, rawFlags.slice(0, 500), [conversation]);
  assert.ok(retained.includes('met-meera'));
  assert.ok(retained.includes('c2-47-complete'));
  assert.ok(retained.includes('c2-47-consent-respected'));
  assert.ok(retained.includes('c2-47-private-folder'));
  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, retained).id, 'reassure');
});

test('save retention preserves valid conversation state, rejects malformed flags and isolates definitions', async () => {
  const content = await loadModule('phone-authored-content');
  const state = await loadModule('phone-conversations');
  const conversation = content.MEERA_C247_CONVERSATION;
  const flags = [
    'story-flag',
    'met-meera',
    'c2-47-complete',
    'c2-47-consent-respected',
    'c2-47-private-folder',
    'phone-conversation:v1:meera-c2-47:read',
    'phone-conversation:v1:meera-c2-47:reply:reassure',
    'phone-conversation:v1:meera-c2-47:reply:unknown',
    'phone-conversation:v1:unknown:read',
    'phone-conversation:v1:meera-c2-47:unknown'
  ];
  const retained = state.retainAuthoredPhoneConversationFlags(flags, ['story-flag', 'met-meera', 'c2-47-complete', 'c2-47-consent-respected', 'c2-47-private-folder'], [conversation]);
  assert.deepEqual(retained, [
    'story-flag',
    'met-meera',
    'c2-47-complete',
    'c2-47-consent-respected',
    'c2-47-private-folder',
    'phone-conversation:v1:meera-c2-47:read',
    'phone-conversation:v1:meera-c2-47:reply:reassure'
  ]);
  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, retained).id, 'reassure');
});


test('Ananya C2-46 conversation requires both exact story prerequisites', async () => {
  const content = await loadModule('phone-authored-content');
  const state = await loadModule('phone-conversations');
  const conversation = content.ANANYA_C246_CONVERSATION;

  assert.equal(state.isAuthoredPhoneConversationAvailable(conversation, ['met-ananya']), false);
  assert.equal(state.isAuthoredPhoneConversationAvailable(conversation, ['c2-46-complete']), false);
  assert.equal(state.isAuthoredPhoneConversationAvailable(conversation, ['met-ananya', 'c2-46-missed']), false);
  assert.equal(state.isAuthoredPhoneConversationAvailable(conversation, ['met-ananya', 'c2-46-complete']), true);
  assert.deepEqual(conversation.requiredFlags, ['met-ananya', 'c2-46-complete']);
  assert.equal(conversation.requiredExactlyOneFlags, undefined);
});

test('Ananya C2-46 responses preserve Avi authored wording and converge without extra effects', async () => {
  const content = await loadModule('phone-authored-content');
  const state = await loadModule('phone-conversations');
  const conversation = content.ANANYA_C246_CONVERSATION;
  const eligible = ['met-ananya', 'c2-46-complete'];

  assert.equal(conversation.id, 'ananya-c2-46');
  assert.equal(conversation.recipientId, 'ananya');
  assert.equal(conversation.message, "The client sent a note after trying the chair arrangement. The route to the window is easier now, but the corner beside the cabinet is still darker than they expected. I'm going back to look at the room at the hour they usually use it before suggesting anything about the lamp.");
  const observe = state.chooseAuthoredPhoneConversationResponse(eligible, conversation, 'observe-the-room');
  const leave = state.chooseAuthoredPhoneConversationResponse(eligible, conversation, 'leave-the-decision');
  assert.ok(observe);
  assert.ok(leave);
  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, observe).followUp,
    "Exactly. The picture showed me what changed, not how the room feels at that hour. I'll look first, then talk through options with them.");
  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, leave).followUp,
    "No, but it was a useful start. I don't want to replace something just to make a drawing look finished. The room belongs to them; the next decision does too.");
  assert.equal(state.chooseAuthoredPhoneConversationResponse(observe, conversation, 'leave-the-decision'), null);
  assert.deepEqual(observe.filter(flag => flag.startsWith('phone-conversation:v1:')), [
    'phone-conversation:v1:ananya-c2-46:reply:observe-the-room'
  ]);
});

test('Ananya C2-46 read and reply state survives retention and remains isolated by save slot', async () => {
  const content = await loadModule('phone-authored-content');
  const state = await loadModule('phone-conversations');
  const conversation = content.ANANYA_C246_CONVERSATION;
  const eligible = ['met-ananya', 'c2-46-complete'];
  const slotOne = state.chooseAuthoredPhoneConversationResponse(
    state.markAuthoredPhoneConversationRead(eligible, conversation), conversation, 'observe-the-room'
  );
  const slotTwo = [...eligible];
  const raw = [...Array.from({ length: 520 }, (_, index) => 'old-flag-' + index), ...slotOne];
  const retained = state.retainAuthoredPhoneConversationFlags(raw, raw.slice(0, 500), [
    content.MEERA_C247_CONVERSATION, conversation
  ]);
  assert.ok(retained.includes('met-ananya'));
  assert.ok(retained.includes('c2-46-complete'));
  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, retained).id, 'observe-the-room');
  assert.equal(state.isAuthoredPhoneConversationUnread(conversation, retained), false);
  assert.equal(state.getAuthoredPhoneConversationResponse(conversation, slotTwo), null);
});

test('Ananya authored message is routed through the existing Private thread, unread badge and exact Alerts target', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const content = await loadModule('phone-authored-content');
  assert.ok(content.AUTHORED_PHONE_CONVERSATIONS.some(item => item.id === 'ananya-c2-46'));
  assert.match(main, /for \(const conversation of AUTHORED_PHONE_CONVERSATIONS\.filter\(item => item\.recipientId === thread\.id\)\)/);
  assert.match(main, /targetId: conversation\.id/);
  assert.match(main, /data-phone-target/);
  assert.match(main, /authoredPrivateMessages/);
});
