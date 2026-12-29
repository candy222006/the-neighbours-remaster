import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadTypeScript(path) {
  const source = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  const javascript = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));
}

const { chapterOneStory: story } = await loadTypeScript('src/story/chapter-1.ts');
const progression = await loadTypeScript('src/story/progression.ts');

function blankState(flags = []) {
  return { relationships: {}, memories: {}, flags: [...flags] };
}

function callbackReturnTargets(choice) {
  const beat = story[choice.next];
  if (beat.next) return [beat.next];
  return (beat.choices ?? []).map(option => story[option.next]?.next);
}

test('Sunday callback choices are one-shot and return to the follow-up hub', () => {
  const initial = story['sunday-evening'].choices;
  const followup = story['sunday-evening-followup'];
  const callbacks = initial.filter(choice => choice.requiresNotFlag);

  assert.equal(callbacks.length, 6);
  assert.deepEqual(callbacks.map(choice => choice.next).sort(), [
    'sunday-community-callback',
    'sunday-grandfather-memory-callback',
    'sunday-grandmother-memory-callback',
    'sunday-relationship-ananya',
    'sunday-relationship-devika',
    'sunday-relationship-meera'
  ]);
  assert.deepEqual(followup.choices, initial);
  for (const choice of callbacks) {
    assert.ok(choice.effects?.some(effect => effect.flag === choice.requiresNotFlag),
      choice.next + ' must consume its own one-shot flag');
    assert.deepEqual(callbackReturnTargets(choice), ['sunday-evening-followup'],
      choice.next + ' must return to the follow-up hub after its optional detail');
  }
  assert.deepEqual(initial.filter(choice => !choice.requiresNotFlag).map(choice => choice.next), [
    'sunday-close-people',
    'sunday-close-quiet',
    'sunday-close-town'
  ]);
});

test('repeated Sunday callback hub uses a concise transition rather than replaying long atmosphere', () => {
  const followup = story['sunday-evening-followup'];
  const words = followup.text.trim().split(/\s+/).filter(Boolean).length;
  assert.ok(words <= 16, 'the follow-up text repeats after each callback and should stay concise');
  assert.match(followup.text, /conversation settles back into the easy quiet of the veranda/i);
});

test('the player can take multiple unlocked Sunday callbacks before choosing the chapter close', () => {
  const choices = story['sunday-evening'].choices;
  const requiredFlags = choices.map(choice => choice.requiresFlag).filter(Boolean);
  const state = blankState(requiredFlags);
  let available = progression.getAvailableChoices(choices, state);
  assert.equal(available.length, 9);

  const first = available.find(choice => choice.next === 'sunday-relationship-ananya');
  assert.ok(first);
  progression.applyChoiceEffects(state, first.effects);
  assert.equal(story[first.next].next, 'sunday-evening-followup');

  available = progression.getAvailableChoices(story['sunday-evening-followup'].choices, state);
  assert.ok(!available.some(choice => choice.next === first.next), 'the first callback should not repeat');
  assert.ok(available.some(choice => choice.next === 'sunday-relationship-meera'), 'other callbacks should remain available');

  const second = available.find(choice => choice.next === 'sunday-relationship-meera');
  progression.applyChoiceEffects(state, second.effects);
  available = progression.getAvailableChoices(story['sunday-evening-followup'].choices, state);
  assert.ok(!available.some(choice => choice.next === second.next), 'the second callback should not repeat');

  let completed = 2;
  while (true) {
    const next = available.find(choice => choice.requiresNotFlag);
    if (!next) break;
    progression.applyChoiceEffects(state, next.effects);
    completed++;
    available = progression.getAvailableChoices(story['sunday-evening-followup'].choices, state);
  }

  assert.equal(completed, 6);
  assert.deepEqual(available.map(choice => choice.next), [
    'sunday-close-people',
    'sunday-close-quiet',
    'sunday-close-town'
  ]);
});

test('negative story-flag requirements hide only the callback already consumed', () => {
  const choices = story['sunday-evening-followup'].choices;
  const earnedFlags = choices.map(choice => choice.requiresFlag).filter(Boolean);
  const state = blankState([...earnedFlags, 'sunday-callback-seen:sunday-relationship-ananya']);
  const available = progression.getAvailableChoices(choices, state);
  assert.ok(!available.some(choice => choice.next === 'sunday-relationship-ananya'));
  assert.ok(available.some(choice => choice.next === 'sunday-relationship-meera'));
  assert.ok(available.some(choice => choice.next === 'sunday-close-people'));
});
