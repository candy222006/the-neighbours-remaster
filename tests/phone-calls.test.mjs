import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(relativePath) {
  const source = await readFile(new URL(relativePath, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

test('phone call history includes only completed family calls in newest-first order', async () => {
  const { getFamilyCallJournalTitle, getPhoneCallHistory } = await loadModule('../src/world/phone-calls.ts');
  const entries = [
    { id: '1', date: 'MONDAY', period: 'EVENING', category: 'personal', title: 'A call with Amma', body: 'First call.' },
    { id: '2', date: 'TUESDAY', period: 'NIGHT', category: 'people', title: 'Message with Amma', body: 'A message.' },
    { id: '3', date: 'WEDNESDAY', period: 'AFTERNOON', category: 'personal', title: 'A call with Akka', body: 'Second call.' },
    { id: '4', date: 'THURSDAY', period: 'MORNING', category: 'personal', title: 'A little time at the town square', body: 'An activity.' },
    { id: '5', date: 'FRIDAY', period: 'EVENING', category: 'personal', title: 'A call with Appa', body: 'Third call.' },
    { id: '6', date: 'SATURDAY', period: 'NIGHT', category: 'personal', title: 'A call with Arjun', body: 'Fourth call.' },
    { id: '7', date: 'SUNDAY', period: 'AFTERNOON', category: 'personal', title: 'A video call with Amma', body: 'An invited video-call scene.' }
  ];
  assert.deepEqual(getPhoneCallHistory(entries).map(entry => entry.id), ['7', '6', '5', '3', '1']);
});

test('phone call history does not mutate the saved journal order', async () => {
  const { getPhoneCallHistory } = await loadModule('../src/world/phone-calls.ts');
  const entries = [
    { id: '1', date: 'MONDAY', period: 'EVENING', category: 'personal', title: 'A call with Amma', body: 'First call.' },
    { id: '2', date: 'TUESDAY', period: 'NIGHT', category: 'personal', title: 'A call with Akka', body: 'Second call.' },
    { id: '3', date: 'WEDNESDAY', period: 'AFTERNOON', category: 'personal', title: 'A call with Appa', body: 'Third call.' },
    { id: '4', date: 'THURSDAY', period: 'MORNING', category: 'personal', title: 'A call with Arjun', body: 'Fourth call.' }
  ];
  getPhoneCallHistory(entries);
  assert.deepEqual(entries.map(entry => entry.id), ['1', '2', '3', '4']);
});

test('phone Calls app is connected to existing family call actions and journal history', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /id="phone-calls-view"/);
  assert.match(main, /function renderPhoneCalls\(/);
  assert.match(main, /getPhoneCallHistory\(state\.journal\)/);
  for (const character of ['lakshmi', 'raghav', 'nandini', 'arjun']) {
    assert.match(main, new RegExp("character: '" + character + "'"));
  }
  assert.match(main, /personal-call-raghav/);
  assert.match(main, /personal-call-arjun/);
  assert.match(main, /openFamilyCall\(contact\.character, 'voice'\)/);
  assert.match(main, /openFamilyCall\(contact\.character, 'video'\)/);
  assert.match(main, /renderPhoneCalls\(\)/);
  assert.match(main, /recordJournalEntry\('personal', journalTitle, choice\.response\)/);
  assert.match(main, /getFamilyCallJournalTitle\(choice\.flag, event\.title\.startsWith/);
  assert.match(main, /getVideoCallInvitation\(checkIns, contact\.character\)/);
  assert.match(main, /family-call-presentation/);
  assert.match(main, /category: 'personal',\s*completeFlag: isVideo/);
  assert.match(main, /No live camera feed or microphone connection/);
  assert.match(main, /VIDEO CALL · INVITE NEEDED/);
  assert.match(main, /if \(event\.completeFlag && !state\.flags\.includes\(event\.completeFlag\)\)/);
});


test('phone home screen launches every existing app and provides a return-home tab', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /id="phone-home-view"/);
  assert.match(main, /function renderPhoneHome\(/);
  assert.match(main, /\{ id: 'home', label: 'HOME' \}/);
  const homeStart = main.indexOf('function renderPhoneHome(): void');
  const homeEnd = main.indexOf('function renderPhone(): void', homeStart);
  assert.ok(homeStart >= 0 && homeEnd > homeStart, 'phone home renderer is a distinct function');
  const homeRenderer = main.slice(homeStart, homeEnd);
  for (const app of ['messages', 'private', 'calls', 'feed', 'contacts', 'calendar', 'notifications', 'plans', 'camera', 'gallery', 'shared']) {
    assert.match(homeRenderer, new RegExp("id: '" + app + "'"));
  }
  assert.match(main, /activePhoneTab = app\.id/);
  assert.match(main, /function openPhone\(\): void/);
  assert.match(main, /activePhoneTab = 'home'/);
  assert.match(main, /\$\('#phone-button'\)\.addEventListener\('click', openPhone\)/);
});


test('phone launcher indicators reuse the existing unread and due-reminder sources', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const helperStart = main.indexOf('function getPhoneAppIndicatorCounts():');
  const helperEnd = main.indexOf('function updatePhoneBadge():', helperStart);
  assert.ok(helperStart >= 0 && helperEnd > helperStart, 'phone indicator counts have one shared source');
  const helper = main.slice(helperStart, helperEnd);
  for (const source of [
    'unlockedPhoneMessages()',
    'phoneThreads.filter',
    'neighbourhoodPosts.filter',
    'getFamilyCheckIns(getObjectiveDayIndex())',
    'getDuePhoneReminders(state.flags, getObjectiveDayIndex(), currentPhoneReminderPeriod())'
  ]) assert.ok(helper.includes(source), 'indicator source includes ' + source);
  assert.match(helper, /private: privateThreads \+ familyCheckIns/);
  assert.match(helper, /notifications: messages \+ privateThreads \+ familyCheckIns \+ authoredPrivateMessages \+ playerOriginatedPrivateMessages \+ posts \+ reminders/);
  const homeStart = main.indexOf('function renderPhoneHome(): void');
  const homeEnd = main.indexOf('function renderPhone(): void', homeStart);
  const home = main.slice(homeStart, homeEnd);
  assert.match(home, /const indicators = getPhoneAppIndicatorCounts\(\)/);
  for (const [app, key] of [['messages','messages'],['private','private'],['feed','feed'],['calendar','calendar'],['notifications','notifications']]) {
    assert.match(home, new RegExp("id: '" + app + "'[^\\n]*count: indicators\\." + key));
  }
  assert.match(home, /phone-home-app-badge/);
  assert.match(home, /app\.count > 9 \? '9\+'/);
  assert.match(home, /app\.count \+ ' items'/);
});


test('phone notifications and contacts navigate to their exact saved item', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  for (const expected of [
    "selectedPhoneTarget: { tab: 'messages' | 'private' | 'feed' | 'calendar'; id: string } | null",
    'targetId: message.id',
    'targetId: thread.id',
    'targetId: post.id',
    'targetId: reminder.id, dayIndex: reminder.dayIndex',
    'selectedPhoneTarget = { tab: notification.tab, id: notification.targetId }',
    'element.dataset.phoneTarget === selectedPhoneTarget?.id',
    "target.scrollIntoView({ block: 'center', behavior: 'smooth' })",
    "selectedPhoneTarget = { tab: 'private', id: contact.family ? 'family-' + contact.id : contact.id }",
    'entry.dataset.phoneTarget = message.id',
    'card.dataset.phoneTarget = post.id',
    'card.dataset.phoneTarget = reminder.id'
  ]) assert.ok(main.includes(expected), 'phone navigation includes ' + expected);
});


test('opening one phone alert changes only that item read or seen state', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.ok(main.includes("available.filter(message => message.id === selectedPhoneTarget?.id)"), 'group-message alert marks only its selected message read');
  assert.ok(main.includes("messages.filter(message => message.id === selectedTarget || selectedTarget === 'family-' + message.character)"), 'family alert marks only the selected check-in or selected family conversation read');
  assert.ok(main.includes("available.filter(thread => thread.id === selectedPhoneTarget?.id)"), 'private alert marks only its selected conversation read');
  assert.ok(main.includes("available.filter(post => post.id === selectedPhoneTarget?.id)"), 'neighbourhood alert marks only its selected post seen');
  assert.ok(main.includes("target.closest('details:not([open])')"), 'older family alerts expand their archive before focusing the message');
  assert.ok(main.includes('if (messagesToMarkRead.length) save(true)'), 'read state is persisted only when a visible message is marked read');
});


test('phone contacts include every immediate family member and reuse existing call actions', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const contactsStart = main.indexOf('const phoneContacts:');
  const contactsEnd = main.indexOf('const phoneThreads:', contactsStart);
  assert.ok(contactsStart >= 0 && contactsEnd > contactsStart, 'phone contacts have a dedicated directory');
  const directory = main.slice(contactsStart, contactsEnd);
  for (const [id, character] of [['lakshmi', 'lakshmi'], ['raghav', 'raghav'], ['nandini', 'nandini'], ['arjun', 'arjun']]) {
    assert.match(directory, new RegExp("id: '" + id + "'.*callCharacter: '" + character + "'"));
  }
  assert.match(directory, /privateChat: true/);
  const rendererStart = main.indexOf('function renderPhoneContacts(): void');
  const rendererEnd = main.indexOf('type PendingCafeOrder', rendererStart);
  const renderer = main.slice(rendererStart, rendererEnd);
  assert.match(renderer, /if \(contact\.privateChat === true\)/);
  assert.match(renderer, /if \(contact\.callCharacter\)/);
  assert.match(renderer, /openFamilyCall\(contact\.callCharacter!\)/);
  assert.match(renderer, /CALL ' \+ \(contact\.callCharacter/);
});


test('daily family-call choices use the same canonical journal titles as Recent Calls', async () => {
  const { getFamilyCallJournalTitle, getPhoneCallHistory } = await loadModule('../src/world/phone-calls.ts');
  const choices = [
    ['personal-call-lakshmi', 'A call with Amma'],
    ['personal-call-raghav', 'A call with Appa'],
    ['personal-call-nandini', 'A call with Akka'],
    ['personal-call-arjun', 'A call with Arjun']
  ];
  const entries = choices.map(([flag, expected], index) => ({
    id: String(index),
    date: 'DAY ' + index,
    period: 'EVENING',
    category: 'personal',
    title: getFamilyCallJournalTitle(flag),
    body: 'Completed family conversation.'
  }));
  assert.deepEqual(entries.map(entry => entry.title), choices.map(([, expected]) => expected));
  assert.deepEqual(getPhoneCallHistory(entries).map(entry => entry.title), choices.map(([, expected]) => expected).reverse());
  assert.equal(getFamilyCallJournalTitle('unknown-call-choice'), null);
});


test('Arjun family call uses the bounded authored replacement without changing its identity', async () => {
  const { getPersonalActivityEvent } = await loadModule('../src/world/personal-activities.ts');
  const event = getPersonalActivityEvent('family-call');
  assert.ok(event, 'existing family-call activity remains available');
  const arjun = event.choices.find(choice => choice.flag === 'personal-call-arjun');
  assert.ok(arjun, 'existing Arjun choice remains available');
  assert.equal(arjun.label, 'Call Arjun.');
  assert.equal(arjun.flag, 'personal-call-arjun');
  assert.equal(arjun.response, "He asks whether the old gate is still giving you trouble. You tell him it sticks unless you lift it a little as you pull it shut. He laughs, says he was hoping it might have improved with age, then asks whether you have started finding your way around the lane without having to think about every turn. You tell him you're getting used to the familiar bits and noticing the rest. He says that's how it happens: first you remember the places, then you start having your own small reasons to go back to them. He is between work things and doesn't keep you long. Before ending the call, he reminds you to send a picture if you find something worth showing him. You tell him you'll try to get one that isn't blurry. He says that would already be an improvement.");
});

test('outgoing family call state is single-session, validated and save-slot scoped', async () => {
  const { getPhoneCallSession, startPhoneCall, selectPhoneCallResponse, endPhoneCall } = await loadModule('../src/world/phone-calls.ts');
  const firstSlot = ['met-ananya'];
  const secondSlot = ['met-meera'];
  const started = startPhoneCall(firstSlot, 'arjun', 'voice', 4, 'EVENING');
  assert.ok(started);
  assert.deepEqual(getPhoneCallSession(started), {
    version: 1, character: 'arjun', mode: 'voice', direction: 'outgoing', phase: 'connected', startedDayIndex: 4, startedPeriod: 'EVENING'
  });
  assert.equal(startPhoneCall(started, 'lakshmi', 'voice', 4, 'EVENING'), null);
  const secondStarted = startPhoneCall(secondSlot, 'lakshmi', 'voice', 4, 'EVENING');
  assert.ok(secondStarted);
  assert.equal(secondStarted.length, 2);
  assert.equal(getPhoneCallSession(secondStarted)?.character, 'lakshmi');
  assert.equal(getPhoneCallSession(started)?.character, 'arjun');
  assert.equal(selectPhoneCallResponse(started, 'personal-call-lakshmi', 0), null);
  const selected = selectPhoneCallResponse(started, 'personal-call-arjun', 0);
  assert.ok(selected);
  assert.equal(getPhoneCallSession(selected)?.selectedChoiceIndex, 0);
  assert.equal(getPhoneCallSession(selected)?.selectedChoiceFlag, 'personal-call-arjun');
  assert.deepEqual(endPhoneCall(selected), ['met-ananya']);
});

test('active outgoing call survives dedicated save-flag retention and malformed state is discarded', async () => {
  const { getPhoneCallSession, startPhoneCall, retainPhoneCallFlags, endPhoneCall } = await loadModule('../src/world/phone-calls.ts');
  const started = startPhoneCall(['met-nandini'], 'nandini', 'video', 18, 'NIGHT');
  assert.ok(started);
  const retained = retainPhoneCallFlags(started, ['met-nandini', 'older-critical-flag']);
  assert.deepEqual(getPhoneCallSession(retained), {
    version: 1, character: 'nandini', mode: 'video', direction: 'outgoing', phase: 'connected', startedDayIndex: 18, startedPeriod: 'NIGHT'
  });
  assert.deepEqual(retainPhoneCallFlags(['phone-call-session:v1:{broken'], ['met-nandini']), ['met-nandini']);
  assert.deepEqual(endPhoneCall(retained), ['met-nandini', 'older-critical-flag']);
});

test('family call launcher resumes the saved day and selected response without duplicating history', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /startPhoneCall\(state\.flags, character, mode, getObjectiveDayIndex\(\), currentWorldPeriod\(state\.world\)\)/);
  assert.match(main, /getFamilyCheckIns\(session\.startedDayIndex\)/);
  assert.match(main, /getPhoneCallSession\(state\.flags\)/);
  assert.match(main, /selectPhoneCallResponse\(state\.flags, choice\.flag, availableChoices\.indexOf\(choice\)\)/);
  assert.match(main, /phoneCallSession\?\.selectedChoiceIndex/);
  assert.match(main, /RESUME CALL/);
  assert.match(main, /family-call-hangup/);
  assert.match(main, /state\.flags = endPhoneCall\(state\.flags\)/);
  assert.match(main, /state\.flags = retainPhoneCallFlags\(rawFlags, state\.flags\)/);
  assert.match(main, /openIncomingAppaCall\(chapterTwoAppaCall\)/);
  assert.match(main, /startIncomingPhoneCall\(state\.flags, state\.world\.dayIndex, currentWorldPeriod\(state\.world\)\)/);
  assert.match(main, /answerPhoneCall\(state\.flags\)/);
  assert.match(main, /activeCall\?\.direction === 'incoming'/);
  assert.match(main, /phone-call-session:v1:/);
});

test('video family calls retain their distinct Recent Calls title', async () => {
  const { getFamilyCallJournalTitle, getPhoneCallHistory } = await loadModule('../src/world/phone-calls.ts');
  assert.equal(getFamilyCallJournalTitle('personal-call-lakshmi', 'video'), 'A video call with Amma');
  assert.equal(getFamilyCallJournalTitle('personal-call-nandini', 'video'), 'A video call with Akka');
  const history = getPhoneCallHistory([{
    id: 'video-1', date: 'MONDAY', period: 'EVENING', category: 'personal',
    title: getFamilyCallJournalTitle('personal-call-lakshmi', 'video'), body: 'An invited illustrated scene.'
  }]);
  assert.deepEqual(history.map(entry => entry.title), ['A video call with Amma']);
});

test('incoming Appa call has a resumable ringing, answered and response-selected lifecycle', async () => {
  const {
    getPhoneCallSession, startIncomingPhoneCall, answerPhoneCall,
    selectPhoneCallResponse, retainPhoneCallFlags, endPhoneCall, startPhoneCall
  } = await loadModule('../src/world/phone-calls.ts');
  const ringing = startIncomingPhoneCall(['met-ananya'], 17, 'EVENING');
  assert.ok(ringing);
  assert.deepEqual(getPhoneCallSession(ringing), {
    version: 1, character: 'raghav', mode: 'voice', direction: 'incoming', phase: 'ringing',
    startedDayIndex: 17, startedPeriod: 'EVENING', sourceEventId: 'c2-72-call-from-appa'
  });
  assert.equal(startIncomingPhoneCall([], 16, 'EVENING'), null);
  assert.equal(startIncomingPhoneCall([], 17, 'AFTERNOON'), null);
  assert.equal(startPhoneCall(ringing, 'arjun', 'voice', 17, 'EVENING'), null);
  const answered = answerPhoneCall(ringing);
  assert.ok(answered);
  assert.equal(getPhoneCallSession(answered)?.phase, 'connected');
  assert.equal(answerPhoneCall(answered), null);
  const selected = selectPhoneCallResponse(answered, 'c2-72-appa-call-heard', 0);
  assert.ok(selected);
  assert.equal(getPhoneCallSession(selected)?.phase, 'response-selected');
  assert.equal(getPhoneCallSession(selected)?.selectedChoiceFlag, 'c2-72-appa-call-heard');
  const retained = retainPhoneCallFlags(selected, ['met-ananya', 'older-critical-flag']);
  assert.equal(getPhoneCallSession(retained)?.sourceEventId, 'c2-72-call-from-appa');
  assert.deepEqual(endPhoneCall(retained), ['met-ananya', 'older-critical-flag']);
});

test('legacy outgoing call sessions remain readable after the incoming-call extension', async () => {
  const { getPhoneCallSession } = await loadModule('../src/world/phone-calls.ts');
  const legacy = 'phone-call-session:v1:' + JSON.stringify({
    version: 1, character: 'arjun', mode: 'voice', startedDayIndex: 4,
    startedPeriod: 'EVENING', selectedChoiceFlag: 'personal-call-arjun', selectedChoiceIndex: 0
  });
  assert.deepEqual(getPhoneCallSession([legacy]), {
    version: 1, character: 'arjun', mode: 'voice', direction: 'outgoing', phase: 'response-selected',
    startedDayIndex: 4, startedPeriod: 'EVENING',
    selectedChoiceFlag: 'personal-call-arjun', selectedChoiceIndex: 0
  });
});

test('completed incoming Appa call appears in journal-derived Recent Calls history', async () => {
  const { getPhoneCallHistory } = await loadModule('../src/world/phone-calls.ts');
  const history = getPhoneCallHistory([{
    id: 'appa-1', date: 'THURSDAY', period: 'EVENING', category: 'personal',
    title: 'A call from Appa', body: 'The existing Chapter Two conversation.'
  }]);
  assert.deepEqual(history.map(entry => entry.title), ['A call from Appa']);
});
