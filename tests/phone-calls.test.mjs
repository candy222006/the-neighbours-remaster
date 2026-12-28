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
  const { getPhoneCallHistory } = await loadModule('../src/world/phone-calls.ts');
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
  assert.match(main, /recordJournalEntry\('personal', event\.title, choice\.response\)/);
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
  for (const app of ['messages', 'private', 'calls', 'feed', 'contacts', 'calendar', 'notifications', 'plans', 'camera', 'gallery']) {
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
  assert.match(helper, /notifications: messages \+ privateThreads \+ familyCheckIns \+ posts \+ reminders/);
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
  assert.match(main, /selectedPhoneTarget: \\{ tab: 'messages' \\| 'private' \\| 'feed' \\| 'calendar'; id: string \\} \\| null/);
  for (const target of ['message.id', 'thread.id', 'post.id', 'reminder.id']) assert.ok(main.includes('targetId: ' + target));
  assert.match(main, /selectedPhoneTarget = \\{ tab: notification.tab, id: notification.targetId \\}/);
  assert.match(main, /element\\.dataset\\.phoneTarget === selectedPhoneTarget\\?\\.id/);
  assert.match(main, /target\\.scrollIntoView\\(\\{ block: 'center', behavior: 'smooth' \\}\\)/);
  assert.match(main, /selectedPhoneTarget = \\{ tab: 'private', id: contact\\.family \\? 'family-' \\+ contact\\.id : contact\\.id \\}/);
  assert.match(main, /entry\\.dataset\\.phoneTarget = message\\.id/);
  assert.match(main, /card\\.dataset\\.phoneTarget = post\\.id/);
  assert.match(main, /card\\.dataset\\.phoneTarget = reminder\\.id/);
});
