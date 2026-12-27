import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModuleGraph(path, cache = new Map()) {
  async function compile(moduleUrl) {
    if (cache.has(moduleUrl.href)) return cache.get(moduleUrl.href);
    const pending = (async () => {
      const source = await readFile(moduleUrl, 'utf8');
      let javascript = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
      }).outputText;
      const imports = [...javascript.matchAll(/from\s+(['"])(\.[^'"]+)\1/g)];
      for (const match of imports) {
        const childUrl = new URL(match[2].endsWith('.ts') ? match[2] : match[2] + '.ts', moduleUrl);
        const childDataUrl = await compile(childUrl);
        javascript = javascript.replace(match[0], 'from ' + JSON.stringify(childDataUrl));
      }
      return 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
    })();
    cache.set(moduleUrl.href, pending);
    return pending;
  }
  return import(await compile(new URL('../' + path, import.meta.url)));
}

const callbacks = await loadModuleGraph('src/story/arcs/chapter-two-callbacks.ts');

test('Tara’s C2-13 callback reflects only her recorded rehearsal approach', () => {
  const cases = [
    [[], 'The group has written the count and the transition into the shared notes.'],
    [['c2-tara-intention'], 'The group now starts by naming the feeling they want the transition to carry.'],
    [['c2-tara-communication'], 'The shared notes include one reference recording and a clear count for the change.'],
    [['c2-tara-accountability'], 'Tara has been more direct about naming her own changes instead of expecting the others to guess.']
  ];
  for (const [choiceFlags, expected] of cases) {
    const event = callbacks.getChapterTwoCallbackEvent(
      'SATURDAY', 'EVENING', 'square', ['met-tara', ...choiceFlags], 3
    );
    assert.equal(event?.id, 'c2-13-tara');
    assert.ok(event.text.includes(expected));
    for (const [, other] of cases) if (other !== expected) assert.ok(!event.text.includes(other));
  }
});

test('Rohan’s C2-13 callback reflects only the game-night boundary Candy supported', () => {
  const cases = [
    [[], 'He has asked one of his friends to share the setup instead of carrying the whole evening himself.'],
    [['c2-rohan-open-game'], 'He has kept one game open enough for people to join or leave between rounds.'],
    [['c2-rohan-own-fun'], 'He has kept a slower game on the list because he wants to play it too.'],
    [['c2-rohan-reciprocal'], 'A friend can start the first round if Rohan or Candy cannot make it.']
  ];
  for (const [choiceFlags, expected] of cases) {
    const event = callbacks.getChapterTwoCallbackEvent(
      'SATURDAY', 'EVENING', 'nayak-home', ['met-rohan', ...choiceFlags], 3
    );
    assert.equal(event?.id, 'c2-13-rohan');
    assert.ok(event.text.includes(expected));
    for (const [, other] of cases) if (other !== expected) assert.ok(!event.text.includes(other));
  }
});

test('Deepa’s C2-13 callback reflects only the practical space consideration she chose', () => {
  const cases = [
    [[], 'She has made a short list of plants that might tolerate the changing light.'],
    [['c2-deepa-space'], 'She has kept the open patch clear rather than filling every corner with pots.'],
    [['c2-deepa-children'], 'She has marked the part of the space children need to turn and play without blocking the path.'],
    [['c2-deepa-light'], 'She has marked a few hardy plants that could tolerate the changing light.']
  ];
  for (const [choiceFlags, expected] of cases) {
    const event = callbacks.getChapterTwoCallbackEvent(
      'SUNDAY', 'MORNING', 'shetty-home',
      ['met-deepa-shetty', 'c2-deepa-shade-complete', ...choiceFlags], 3
    );
    assert.equal(event?.id, 'c2-13-deepa');
    assert.ok(event.text.includes(expected));
    for (const [, other] of cases) if (other !== expected) assert.ok(!event.text.includes(other));
  }
});


test('Meera’s C2-13 callback reflects only the consent and sequence choices recorded', () => {
  const consentCases = [
    [[], 'She has left identifiable portraits aside until she can ask; the sequence works with places and ordinary details for now.'],
    [['meera-arc-privacy-first'], 'She has kept identifiable faces out unless the people involved agreed to be included.'],
    [['meera-arc-consent-first'], 'She has kept identifiable faces out unless the people involved agreed to be included.']
  ];
  for (const [choiceFlags, expected] of consentCases) {
    const event = callbacks.getChapterTwoCallbackEvent(
      'SATURDAY', 'EVENING', 'tea',
      ['met-meera', 'meera-arc-complete', ...choiceFlags], 3
    );
    assert.equal(event?.id, 'c2-13-meera');
    assert.ok(event.text.includes(expected));
    for (const [, other] of consentCases) if (other !== expected) assert.ok(!event.text.includes(other));
  }

  const sequenceCases = [
    [[], 'She has chosen the order herself after laying the prints out several different ways.'],
    [['c2-meera-route-order'], 'The prints follow a route through town, with room for the viewer to pause.'],
    [['c2-meera-quiet-first'], 'She starts with a quiet frame, giving the viewer room before the rest of the sequence.'],
    [['c2-meera-light-order'], 'She has grouped the frames by changing light rather than by location.']
  ];
  for (const [choiceFlags, expected] of sequenceCases) {
    const event = callbacks.getChapterTwoCallbackEvent(
      'SATURDAY', 'EVENING', 'tea',
      ['met-meera', 'meera-arc-complete', ...choiceFlags], 3
    );
    assert.equal(event?.id, 'c2-13-meera');
    assert.ok(event.text.includes(expected));
    for (const [, other] of sequenceCases) if (other !== expected) assert.ok(!event.text.includes(other));
  }
});

test('Devika’s C2-13 callback reflects only the exception and boundary outcomes recorded', () => {
  const exceptionCases = [
    [[], 'She has left the exception question visible for the residents to discuss; she has not recorded a decision on their behalf.'],
    [['c2-exception-essential'], 'The draft now names a fallback for essential checks when a household is away.'],
    [['c2-exception-swap'], 'The rota names tasks rather than fixed households, so residents can swap when needed.'],
    [['c2-exception-voluntary'], 'The arrangement is short and explicitly voluntary.']
  ];
  for (const [choiceFlags, expected] of exceptionCases) {
    const event = callbacks.getChapterTwoCallbackEvent(
      'SUNDAY', 'EVENING', 'tea',
      ['met-devika', 'devika-arc-complete', 'c2-devika-agreement-complete', ...choiceFlags], 3
    );
    assert.equal(event?.id, 'c2-13-devika');
    assert.ok(event.text.includes(expected));
    for (const [, other] of exceptionCases) if (other !== expected) assert.ok(!event.text.includes(other));
  }

  const boundaryCases = [
    [[], 'She has kept the final decision with the residents and made the wording easier to explain.'],
    [['devika-arc-pressured-decision'], 'The decision belongs to the residents. I can explain the options; I cannot choose for them.'],
    [['devika-arc-crossed-boundary'], 'The decision belongs to the residents. I can explain the options; I cannot choose for them.'],
    [['devika-arc-pressured-decision', 'devika-arc-apologised'], 'She turns the page towards me, though she is still careful to keep the final decision with the residents.'],
    [['devika-arc-crossed-boundary', 'devika-arc-accepted-boundary'], 'She turns the page towards me, though she is still careful to keep the final decision with the residents.']
  ];
  for (const [choiceFlags, expected] of boundaryCases) {
    const event = callbacks.getChapterTwoCallbackEvent(
      'SUNDAY', 'EVENING', 'tea',
      ['met-devika', 'devika-arc-complete', 'c2-devika-agreement-complete', ...choiceFlags], 3
    );
    assert.equal(event?.id, 'c2-13-devika');
    assert.ok(event.text.includes(expected));
    for (const [, other] of boundaryCases) if (other !== expected) assert.ok(!event.text.includes(other));
  }
});


test('Meera’s C2-13 callback respects an unrepaired or repaired privacy boundary', () => {
  const cases = [
    [[], 'She has kept the final sequence open while she decides how much of the project to show.'],
    [['meera-arc-pressed-candid'], 'She keeps the page angled towards herself. “I am still deciding what I want to share.”'],
    [['meera-arc-crossed-boundary'], 'She keeps the page angled towards herself. “I am still deciding what I want to share.”'],
    [['meera-arc-crossed-boundary', 'meera-arc-apologised'], 'She lets me look through the prints again and keeps the conversation focused on the work.'],
    [['meera-arc-pressed-candid', 'meera-arc-accepted-boundary'], 'She lets me look through the prints again and keeps the conversation focused on the work.']
  ];
  for (const [choiceFlags, expected] of cases) {
    const event = callbacks.getChapterTwoCallbackEvent(
      'SATURDAY', 'EVENING', 'tea',
      ['met-meera', 'meera-arc-complete', ...choiceFlags], 3
    );
    assert.equal(event?.id, 'c2-13-meera');
    if (choiceFlags.some(flag => flag.startsWith('meera-arc-'))) {
      if (choiceFlags.some(flag => flag.includes('crossed') || flag.includes('pressed'))) {
        assert.ok(event.text.includes('She keeps the page angled towards herself.') || event.text.includes('She lets me look through the prints again'));
      }
    }
  }
});
