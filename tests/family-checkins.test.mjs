import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const family = await loadModule('src/story/family-checkins.ts');

test('Amma and Akka have a distinct incoming check-in on every day from the first day through Week Six', () => {
  for (let dayIndex = 0; dayIndex < 42; dayIndex++) {
    const messages = family.getFamilyCheckIns(dayIndex);
    const today = messages.filter(message => message.dayIndex === dayIndex);
    assert.equal(today.length, 2, 'day ' + dayIndex + ' should have two family check-ins');
    assert.deepEqual(today.map(message => message.character).sort(), ['lakshmi', 'nandini']);
    assert.equal(today[0].week, Math.floor(dayIndex / 7) + 1);
    assert.equal(today[0].weekday, ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'][dayIndex % 7]);
  }
});

test('family check-in history is cumulative, stable and uniquely identified', () => {
  const messages = family.getFamilyCheckIns(41);
  assert.equal(messages.length, 84);
  assert.equal(new Set(messages.map(message => message.id)).size, 84);
  assert.equal(new Set(messages.map(message => message.prompt)).size, 84);
  assert.deepEqual(messages.slice(0, 2).map(message => message.id), [
    'family-lakshmi-day-0',
    'family-nandini-day-0'
  ]);
  assert.deepEqual(messages.slice(-2).map(message => message.id), [
    'family-lakshmi-day-41',
    'family-nandini-day-41'
  ]);
  assert.equal(family.getFamilyCheckIns(0).length, 2);
  assert.equal(family.getFamilyCheckIns(6).length, 14);
  assert.equal(family.getFamilyCheckIns(7).length, 16);
});

test('daily messages and replies are substantial, character-specific and non-romantic', () => {
  const messages = family.getFamilyCheckIns(41);
  for (const message of messages) {
    assert.ok(message.prompt.length >= 55, message.id + ' needs a real conversational message');
    assert.ok(message.name.includes(message.character === 'lakshmi' ? 'Amma' : 'Akka'));
    assert.equal(message.replies.length, 2);
    assert.deepEqual(message.replies.map(reply => reply.id), ['share', 'light']);
    assert.ok(message.replies.every(reply => reply.label.length > 8 && reply.response.length > 35));
    assert.doesNotMatch(message.prompt + message.replies.map(reply => reply.response).join(' '), /romance|date night|crush|flirt/i);
  }
});

test("Nandini's daily messages follow the course timeline established by her Week Two story arc", () => {
  const weekTwo = family.getFamilyCheckIns(13).filter(message => message.character === 'nandini' && message.week === 2);
  assert.equal(weekTwo.length, 7);
  assert.match(weekTwo.find(message => message.dayIndex === 8).prompt, /first design-course session/i);
  assert.doesNotMatch(weekTwo.map(message => message.prompt).join(' '), /nearly signed up/i);
  assert.match(weekTwo.find(message => message.dayIndex === 11).prompt, /looking back at the notes/i);
});

test('the first day establishes both family voices before the Friday story calls', async () => {
  const chapter = await loadModule('src/story/chapter-1.ts');
  assert.equal(chapter.chapterOneStory['tuesday-breakfast'].day, 'TUESDAY');
  assert.equal(chapter.chapterOneStory['tuesday-breakfast'].period, 'MORNING');
  const firstDay = family.getFamilyCheckIns(0);
  const amma = firstDay.find(message => message.character === 'lakshmi');
  const akka = firstDay.find(message => message.character === 'nandini');
  assert.match(amma.prompt, /Reached safely/i);
  assert.match(akka.prompt, /proper photo of the room/i);
  assert.match(akka.prompt, /Ajji/i);
});

test('check-in history clamps safely to the authored six-week window', () => {
  assert.equal(family.getFamilyCheckIns(-10).length, 2);
  assert.equal(family.getFamilyCheckIns(1000).length, 84);
  assert.equal(family.getFamilyCheckIns(Number.NaN).length, 2);
});

test('the in-world phone exposes family chats, contacts, notifications and direct calls from the start', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /import \{ getFamilyCheckIns, type FamilyCheckIn, type FamilyCheckInCharacter \} from '\.\/story\/family-checkins'/);
  assert.match(main, /family: true/);
  assert.match(main, /getFamilyCheckIns\(getObjectiveDayIndex\(\)\)/);
  assert.match(main, /function renderFamilyPhoneThreads/);
  assert.match(main, /function openFamilyCall/);
  assert.match(main, /CALL AMMA/);
  assert.match(main, /CALL AKKA/);
  assert.match(main, /const known = phoneContacts\.filter\(contact => contact\.family \|\| state\.flags\.includes\(contact\.flag\)\)/);
  assert.match(main, /Family · ' \+ message\.name/);
  assert.match(main, /for \(let index = state\.readBeats\.length - 1; index >= 0; index--\)/);
  assert.match(main, /const previouslyRead = story\[state\.readBeats\[index\]\]/);
});

test('optional story-mode calls and family arcs do not advance or rewrite the Chapter One clock', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /if \(state\.mode === 'free-roam'\) advanceCharacterTime\(\)/);
  assert.match(main, /function advanceCharacterTime\(\): void \{\s*state\.player = advanceCharacterNeedsPeriod\(state\.player\);\s*state\.world = advanceWorldTime\(state\.world\);\s*\}/);
  assert.match(main, /if \(state\.mode === 'free-roam'\) renderDailyLife\(\)/);
  const arcs = await loadModule('src/story/arcs/family.ts');
  assert.equal(arcs.getFamilyCharacterArcEvent('lakshmi', [], 2).id, 'lakshmi-arc-w2-walk');
  assert.equal(arcs.getFamilyCharacterArcEvent('nandini', [], 2).id, 'nandini-arc-w2-course');
});
