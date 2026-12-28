import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/world/social-dialogue.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const social = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

const characters = ['ajja', 'ajji', 'isha-shetty', 'kabir-shetty', 'rohan-nayak', 'tara-nayak', 'shankar-tea-regular', 'basavaraj-tea-regular'];
const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
const periods = ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'];

test('every younger resident and grandparent has varied, character-specific everyday dialogue', () => {
  for (const character of characters) {
    const lines = new Set();
    for (let index = 0; index < 12; index++) {
      lines.add(social.getDailySocialExchange(character, days[index % days.length], periods[index % periods.length], index, index % 4, []));
    }
    assert.ok(lines.size >= 3, character + ' should not repeat one generic daily line');
    assert.ok([...lines].every(line => typeof line === 'string' && line.length > 40));
  }
});

test('everyday dialogue remembers the completed story arcs', () => {
  const callbacks = [
    ['isha-shetty', 'isha-arc-3-complete', 'personal design'],
    ['kabir-shetty', 'kabir-arc-3-complete', 'cardboard town'],
    ['rohan-nayak', 'rohan-arc-3-complete', 'game night'],
    ['tara-nayak', 'tara-arc-3-complete', 'campus performance'],
    ['ajja', 'ajja-arc-4-complete', 'afternoon free'],
    ['ajji', 'ajji-arc-4-complete', 'exchange went well']
  ];
  for (const [character, flag, expected] of callbacks) {
    const line = social.getDailySocialExchange(character, 'MONDAY', 'MORNING', 0, 0, [flag]);
    assert.ok(line.toLowerCase().includes(expected), character + ' callback should reference the completed story');
  }
});

test('Isha and Tara everyday exchanges remain friendship-only', () => {
  for (const character of ['isha-shetty', 'tara-nayak']) {
    for (let index = 0; index < 8; index++) {
      const line = social.getDailySocialExchange(character, days[index % days.length], periods[index % periods.length], index, index % 4, []);
      assert.doesNotMatch(line, /\bcrush\b|\bromantic\b|\bboyfriend\b|\bgirlfriend\b|\bdate me\b/i);
    }
  }
});

test('Kabir daily dialogue stays age-appropriate and focused on curiosity or play', () => {
  for (let index = 0; index < 8; index++) {
    const line = social.getDailySocialExchange('kabir-shetty', days[index % days.length], periods[index % periods.length], index, index % 4, []);
    assert.doesNotMatch(line, /college|career|deadline|relationship status/i);
  }
});

test('daily social dialogue is integrated into the existing time-costing interaction', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getDailySocialExchange\(person\.id, day, period, state\.world\.dayIndex, state\.world\.periodIndex, state\.flags\)/);
  assert.match(main, /state\.world = advanceWorldTime\(state\.world\)/);
  assert.match(main, /recordJournalEntry\('people', 'A little time with '/);
});

test('unknown characters keep the safe generic fallback', () => {
  assert.equal(social.getDailySocialExchange('unknown-person', 'MONDAY', 'MORNING', 0, 0, []), null);
});


test('grandparents home offers everyday conversations only for residents scheduled around', async () => {
  const dailySource = await readFile(new URL('../src/world/daily-loop.ts', import.meta.url), 'utf8');
  const standaloneSource = dailySource.replace(
    "import { isKnownTownLocation } from './places';",
    'const isKnownTownLocation = () => true;'
  );
  const dailyJavascript = ts.transpileModule(standaloneSource, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  const daily = await import('data:text/javascript;base64,' + Buffer.from(dailyJavascript).toString('base64'));
  for (const character of ['ajja', 'ajji']) {
    const windows = [];
    for (let dayIndex = 0; dayIndex < 28; dayIndex++) {
      for (const day of days) {
        for (const period of periods) {
          const person = daily.peopleAt(day, period, 'home', [], dayIndex)
            .find(candidate => candidate.id === character && candidate.status === 'around');
          if (person) windows.push({ person, day, period, dayIndex });
        }
      }
    }
    assert.ok(windows.length > 0, character + ' should have at least one scheduled home conversation window');
    const { person, day, period, dayIndex } = windows[0];
    assert.ok(social.getDailySocialExchange(character, day, period, dayIndex, periods.indexOf(period), []));
    assert.equal(person.locationId, 'home');
  }
});

test('grandparents home renders schedule-gated social actions and refreshes after the time cost', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  const homeStart = main.indexOf('function renderHomeExploration(): void');
  const homeEnd = main.indexOf('\nfunction renderNeighbourHomeExploration()', homeStart);
  assert.ok(homeStart >= 0 && homeEnd > homeStart);
  const home = main.slice(homeStart, homeEnd);
  assert.match(home, /const residentsHere = peopleAt\(day, period, 'home', state\.flags, state\.world\.dayIndex\)/);
  assert.match(home, /const homePresence = \$\('#neighbour-home-presence'\)/);
  assert.match(home, /homePresence\.replaceChildren\(\)/);
  assert.match(home, /presenceLabel\.textContent = 'HOUSEHOLD RIGHT NOW'/);
  assert.match(home, /resident\.status === 'around' \? 'AVAILABLE' : 'BUSY'/);
  assert.match(home, /No household members are scheduled to be here this period\./);
  assert.doesNotMatch(home, /resident\.activity/);
  assert.match(home, /person\.id === 'ajja' \|\| person\.id === 'ajji'/);
  assert.match(home, /person\.status === 'around'/);
  assert.match(home, /talk\.addEventListener\('click', \(\) => spendTimeWithPerson\(person\)\)/);
  assert.match(home, /homeStory\.hidden = homeStory\.childElementCount === 0/);

  const socialStart = main.indexOf('function spendTimeWithPerson(person: VisiblePerson): void');
  const socialEnd = main.indexOf('\nfunction showDailyLife()', socialStart);
  assert.ok(socialStart >= 0 && socialEnd > socialStart);
  const interaction = main.slice(socialStart, socialEnd);
  assert.match(interaction, /daily-social:/);
  assert.match(interaction, /advanceWorldTimeWithinNeighbourHomeVisit\(\)/);
  assert.match(interaction, /if \(!\$\('#home-exploration-modal'\)\.hidden\) renderHomeExploration\(\)/);
  assert.match(interaction, /else renderDailyLife\(\)/);
});
