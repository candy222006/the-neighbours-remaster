import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  let javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  if (path.endsWith('daily-loop.ts')) {
    const placesSource = await readFile(new URL('../src/world/places.ts', import.meta.url), 'utf8');
    const placesJavascript = ts.transpileModule(placesSource, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
    }).outputText;
    const placesUrl = 'data:text/javascript;base64,' + Buffer.from(placesJavascript).toString('base64');
    javascript = javascript.replaceAll("'./places'", JSON.stringify(placesUrl));
    javascript = javascript.replaceAll('"./places"', JSON.stringify(placesUrl));
  }
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const daily = await loadModule('../src/world/daily-loop.ts');
const social = await loadModule('../src/world/social-dialogue.ts');

test('Shankar follows a recurring but non-daily tea-stall routine', () => {
  assert.equal(daily.peopleAt('MONDAY', 'MORNING', 'tea', [], 0).some(person => person.id === 'shankar-tea-regular'), true);
  assert.equal(daily.peopleAt('TUESDAY', 'MORNING', 'tea', [], 1).some(person => person.id === 'shankar-tea-regular'), false);
  assert.equal(daily.peopleAt('SATURDAY', 'AFTERNOON', 'tea', [], 5).some(person => person.id === 'shankar-tea-regular'), true);
  assert.equal(daily.peopleAt('SATURDAY', 'EVENING', 'tea', [], 5).some(person => person.id === 'shankar-tea-regular'), false);
});

test('Basavaraj appears between driving shifts rather than occupying the stall all day', () => {
  assert.equal(daily.peopleAt('TUESDAY', 'MORNING', 'tea', [], 1).some(person => person.id === 'basavaraj-tea-regular'), true);
  assert.equal(daily.peopleAt('THURSDAY', 'EVENING', 'tea', [], 3).some(person => person.id === 'basavaraj-tea-regular'), true);
  assert.equal(daily.peopleAt('WEDNESDAY', 'MORNING', 'tea', [], 2).some(person => person.id === 'basavaraj-tea-regular'), false);
  assert.equal(daily.peopleAt('MONDAY', 'AFTERNOON', 'tea', [], 0).some(person => person.id === 'basavaraj-tea-regular'), false);
});

test('the two regulars have distinct, varied Kannada-English everyday exchanges', () => {
  for (const character of ['shankar-tea-regular', 'basavaraj-tea-regular']) {
    const lines = new Set();
    for (let index = 0; index < 12; index++) {
      lines.add(social.getDailySocialExchange(character, ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'][index % 7], ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'][index % 4], index, index % 4, []));
    }
    assert.ok(lines.size >= 3, character + ' should have multiple daily exchanges');
    assert.ok([...lines].every(line => typeof line === 'string' && line.length > 50));
    assert.ok([...lines].some(line => /[ಅ-ಹ]/u.test(line)), character + ' should use natural Kannada in at least one exchange');
  }
});

test('the tea-stall panel resolves the current schedule and offers time-costed conversations only for present regulars', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /function renderTeaStallRegulars\(\): void/);
  assert.match(main, /peopleAt\(day, period, 'tea', state\.flags, state\.world\.dayIndex\)/);
  assert.match(main, /function spendTimeWithTeaRegular\(person: VisiblePerson\): void/);
  assert.match(main, /state\.world = advanceWorldTime\(state\.world\)/);
  assert.match(main, /recordJournalEntry\('people', 'A little time with '/);
  assert.match(main, /renderTeaStallRegulars\(\)/);
});
