import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/story/chapter-1.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const { chapterOneStory: story } = await import(
  'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64')
);

test('both Tuesday afternoon homecoming routes lead into the optional evening choice', () => {
  assert.equal(story['tuesday-homecoming-kitchen'].next, 'tuesday-evening');
  assert.equal(story['tuesday-homecoming-veranda'].next, 'tuesday-evening');
  assert.equal(story['tuesday-evening'].day, 'TUESDAY');
  assert.equal(story['tuesday-evening'].period, 'EVENING');
  assert.equal(story['tuesday-evening'].choices.length, 3);
});

test('Tuesday evening offers distinct family, veranda and quiet-time routes that converge cleanly', () => {
  const entry = story['tuesday-evening'];
  const targets = entry.choices.map(choice => choice.next);
  assert.deepEqual(targets, [
    'tuesday-evening-table',
    'tuesday-evening-veranda',
    'tuesday-evening-quiet'
  ]);

  for (const target of targets) {
    const scene = story[target];
    assert.ok(scene, 'missing route ' + target);
    assert.equal(scene.day, 'TUESDAY');
    assert.equal(scene.period, 'EVENING');
    assert.equal(scene.next, 'wednesday-morning');
    assert.ok(scene.text.length > 500, target + ' should feel like a complete short scene');
  }
});

test('the quiet-time route is a valid choice, not a penalty or a hidden relationship gate', () => {
  const quietChoice = story['tuesday-evening'].choices.find(choice => choice.next === 'tuesday-evening-quiet');
  assert.ok(quietChoice);
  assert.equal(quietChoice.effects, undefined);
  assert.match(story['tuesday-evening-quiet'].text, /Neither makes the choice sound like a rejection/);
  assert.doesNotMatch(story['tuesday-evening-quiet'].text, /missed the conversation|should have stayed/i);
});

test('Tuesday evening routes do not assume which afternoon homecoming option Candy chose', () => {
  for (const id of ['tuesday-evening', 'tuesday-evening-table', 'tuesday-evening-veranda', 'tuesday-evening-quiet']) {
    assert.doesNotMatch(story[id].text, /the vegetables I sorted|the tea stall story I told him/i);
  }
  assert.doesNotMatch(story['tuesday-evening-table'].text, /the shop, tea stall and square/i);
  assert.match(story['tuesday-evening-quiet'].text, /I go downstairs and join them/);
});
