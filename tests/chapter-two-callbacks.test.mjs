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

const stats = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
const keys = [
  'ananya', 'meera', 'devika', 'isha-shetty', 'kabir-shetty',
  'kiran-shetty', 'deepa-shetty', 'rohan-nayak', 'tara-nayak',
  'sandeep-nayak', 'kavitha-nayak', 'lakshmi', 'raghav',
  'nandini', 'arjun', 'ajja', 'ajji'
];
const relationships = Object.fromEntries(keys.map(key => [key, { ...stats }]));

test('C2-13 is restricted to the post-trial Saturday-evening through Sunday-evening window', async () => {
  const callbacks = await loadModuleGraph('src/story/arcs/chapter-two-callbacks.ts');
  const flags = ['met-rohan'];
  assert.equal(callbacks.getChapterTwoCallbackEvent('SATURDAY', 'AFTERNOON', 'nayak-home', flags, 3), null);
  assert.equal(callbacks.getChapterTwoCallbackEvent('SATURDAY', 'EVENING', 'nayak-home', flags, 2), null);
  assert.equal(callbacks.getChapterTwoCallbackEvent('SUNDAY', 'NIGHT', 'nayak-home', flags, 3), null);
  assert.equal(callbacks.getChapterTwoCallbackEvent('MONDAY', 'EVENING', 'nayak-home', flags, 3), null);
  assert.equal(callbacks.getChapterTwoCallbackEvent('SATURDAY', 'EVENING', 'nayak-home', flags, 4), null);
  assert.equal(callbacks.getChapterTwoCallbackEvent('SUNDAY', 'EVENING', 'tea', ['met-devika', 'c2-devika-agreement-complete', 'chapter-two-complete'], 3), null);
});

test('each C2-13 callback is grounded in an existing around schedule window', async () => {
  const callbacks = await loadModuleGraph('src/story/arcs/chapter-two-callbacks.ts');
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const cases = [
    ['SATURDAY', 'EVENING', 'tea', ['met-meera', 'meera-arc-complete'], 'meera'],
    ['SATURDAY', 'EVENING', 'square', ['met-tara', 'tara-arc-1-complete'], 'tara-nayak'],
    ['SATURDAY', 'EVENING', 'nayak-home', ['met-rohan'], 'rohan-nayak'],
    ['SATURDAY', 'EVENING', 'shetty-home', ['met-kabir'], 'kabir-shetty'],
    ['SUNDAY', 'MORNING', 'shetty-home', ['met-deepa-shetty', 'c2-deepa-shade-complete'], 'deepa-shetty'],
    ['SUNDAY', 'EVENING', 'tea', ['met-devika', 'devika-arc-complete', 'c2-devika-agreement-complete'], 'devika']
  ];

  for (const [day, period, location, flags, id] of cases) {
    const dayIndex = 14 + ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'].indexOf(day);
    const people = world.peopleAt(day, period, location, flags, dayIndex);
    assert.ok(people.some(person => person.id === id && person.status === 'around'), id + ' schedule');
    const event = callbacks.getChapterTwoCallbackEvent(day, period, location, flags, 3);
    assert.ok(event, id + ' callback');
    assert.equal(event.character, id);
  }
});

test('C2-13 remains independent of Candy completing the shared-space trial', async () => {
  const callbacks = await loadModuleGraph('src/story/arcs/chapter-two-callbacks.ts');
  const flags = ['met-rohan'];
  const event = callbacks.getChapterTwoCallbackEvent('SATURDAY', 'EVENING', 'nayak-home', flags, 3);
  assert.equal(event.id, 'c2-13-rohan');
  assert.equal(flags.includes('c2-shared-space-2-complete'), false);
});

test('C2-13 outcomes adapt only to recorded choices and do not claim private knowledge', async () => {
  const callbacks = await loadModuleGraph('src/story/arcs/chapter-two-callbacks.ts');
  const meera = callbacks.getChapterTwoCallbackEvent(
    'SATURDAY', 'EVENING', 'tea',
    ['met-meera', 'meera-arc-complete', 'meera-arc-consent-first', 'c2-meera-quiet-first'], 3
  );
  assert.match(meera.text, /identifiable faces out unless the people involved agreed/);
  assert.match(meera.text, /starts with a quiet frame/);

  const devika = callbacks.getChapterTwoCallbackEvent(
    'SUNDAY', 'EVENING', 'tea',
    ['met-devika', 'devika-arc-complete', 'c2-devika-agreement-complete', 'devika-arc-pressured-decision'], 3
  );
  assert.match(devika.text, /decision belongs to the residents/);
  assert.match(devika.text, /has not recorded a decision on their behalf/);

  const kabir = callbacks.getChapterTwoCallbackEvent(
    'SATURDAY', 'EVENING', 'shetty-home', ['met-kabir'], 3
  );
  assert.match(kabir.text, /added a small feature of his own and is checking whether it fits the layout/);
  assert.doesNotMatch(kabir.text, /the one I suggested/);
});

test('C2-13 callbacks are one-shot and carry no forced relationship progression', async () => {
  const callbacks = await loadModuleGraph('src/story/arcs/chapter-two-callbacks.ts');
  const event = callbacks.getChapterTwoCallbackEvent(
    'SATURDAY', 'EVENING', 'square', ['met-tara', 'tara-arc-1-complete'], 3
  );
  assert.equal(event.id, 'c2-13-tara');
  assert.equal(event.completeFlag, 'c2-13-tara-complete');
  assert.equal(event.choices.length, 1);
  assert.deepEqual(event.choices[0].effects, []);
  assert.equal(callbacks.getChapterTwoCallbackEvent(
    'SATURDAY', 'EVENING', 'square',
    ['met-tara', 'tara-arc-1-complete', 'c2-13-tara-complete'], 3
  ), null);
});

test('unfinished character arcs and household scenes keep priority over C2-13 callbacks', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');

  const tara = arcs.getCharacterArcEvent(
    'SATURDAY', 'EVENING', 'square', ['met-tara'], relationships, 3
  );
  assert.equal(tara.id, 'tara-arc-arrangement');

  const kabir = arcs.getCharacterArcEvent(
    'SATURDAY', 'EVENING', 'shetty-home', ['met-kabir', 'kabir-arc-1-complete', 'kabir-arc-2-complete'], relationships, 3
  );
  assert.equal(kabir.id, 'kabir-arc-show-and-tell');

  const deepa = arcs.getCharacterArcEvent(
    'SUNDAY', 'MORNING', 'shetty-home', ['met-deepa-shetty'], relationships, 3
  );
  assert.equal(deepa.id, 'c2-deepa-shade');
});

test('the integrated resolver exposes a callback only after the existing arc has been completed', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const flags = [
    'met-tara', 'tara-arc-1-complete', 'tara-arc-2-complete', 'tara-arc-3-complete'
  ];
  const event = arcs.getCharacterArcEvent('SATURDAY', 'EVENING', 'square', flags, relationships, 3);
  assert.equal(event.id, 'c2-13-tara');

  const afterCallback = arcs.getCharacterArcEvent(
    'SATURDAY', 'EVENING', 'square', [...flags, 'c2-13-tara-complete'], relationships, 3
  );
  assert.equal(afterCallback.id, 'c2-37-hour-after-first-try');
});


test('all six C2-13 callbacks are reachable through the integrated resolver at their authored windows', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const cases = [
    ['SATURDAY', 'EVENING', 'tea', ['met-meera', 'meera-arc-complete'], 'meera', 'c2-13-meera', 19],
    ['SUNDAY', 'MORNING', 'green-path', ['met-meera', 'meera-arc-complete'], 'meera', 'c2-13-meera', 20],
    ['SATURDAY', 'EVENING', 'square', ['met-tara', 'tara-arc-1-complete', 'tara-arc-2-complete', 'tara-arc-3-complete'], 'tara-nayak', 'c2-13-tara', 19],
    ['SATURDAY', 'EVENING', 'nayak-home', ['met-rohan'], 'rohan-nayak', 'c2-13-rohan', 19],
    ['SATURDAY', 'EVENING', 'shetty-home', ['met-kabir'], 'kabir-shetty', 'c2-13-kabir', 19],
    ['SUNDAY', 'MORNING', 'shetty-home', ['met-deepa-shetty', 'c2-deepa-shade-complete'], 'deepa-shetty', 'c2-13-deepa', 20],
    ['SUNDAY', 'EVENING', 'tea', ['met-devika', 'devika-arc-complete', 'c2-devika-agreement-complete'], 'devika', 'c2-13-devika', 20]
  ];

  for (const [day, period, location, flags, residentId, eventId, dayIndex] of cases) {
    const people = world.peopleAt(day, period, location, flags, dayIndex);
    assert.ok(people.some(person => person.id === residentId && person.status === 'around'), residentId + ' must be around');
    const event = arcs.getCharacterArcEvent(day, period, location, flags, relationships, 3);
    assert.equal(event.id, eventId, residentId + ' integrated callback');
  }
});

test('C2-13 callbacks cannot reopen after the date-boundary close through the integrated resolver', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const flags = ['met-rohan', 'chapter-two-complete'];
  assert.equal(arcs.getCharacterArcEvent('SATURDAY', 'EVENING', 'nayak-home', flags, relationships, 3), null);
  assert.equal(arcs.getCharacterArcEvent('SATURDAY', 'EVENING', 'nayak-home', flags, relationships, 4), null);
});


test('Kabir’s Saturday show-and-tell resolves before his C2-13 callback, which then remains reachable in the same period', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const before = arcs.getCharacterArcEvent(
    'SATURDAY', 'EVENING', 'shetty-home', ['met-kabir', 'kabir-arc-1-complete', 'kabir-arc-2-complete'], relationships, 3
  );
  assert.equal(before?.id, 'kabir-arc-show-and-tell');

  const after = arcs.getCharacterArcEvent(
    'SATURDAY', 'EVENING', 'shetty-home', [
      'met-kabir', 'kabir-arc-2-complete', 'kabir-arc-3-complete'
    ], relationships, 3
  );
  assert.equal(after?.id, 'c2-13-kabir');
});


test('Meera and Devika personal arc endings keep priority over C2-13 until explicitly completed', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const world = await loadModuleGraph('src/world/daily-loop.ts');

  const meeraFlags = ['met-meera', 'meera-arc-1-complete', 'meera-arc-2-complete', 'meera-arc-3-complete'];
  const meeraPeople = world.peopleAt('SATURDAY', 'EVENING', 'tea', meeraFlags, 19);
  assert.ok(meeraPeople.some(person => person.id === 'meera' && person.status === 'around'));
  const meeraEnding = arcs.getCharacterArcEvent('SATURDAY', 'EVENING', 'tea', meeraFlags, relationships, 3);
  assert.equal(meeraEnding?.id, 'meera-arc-ending');
  const meeraCallback = arcs.getCharacterArcEvent(
    'SATURDAY', 'EVENING', 'tea', [...meeraFlags, 'meera-arc-complete'], relationships, 3
  );
  assert.equal(meeraCallback?.id, 'c2-13-meera');

  const devikaFlags = [
    'met-devika', 'devika-arc-1-complete', 'devika-arc-2-complete',
    'devika-arc-3-complete', 'c2-devika-agreement-complete'
  ];
  const devikaPeople = world.peopleAt('SUNDAY', 'EVENING', 'tea', devikaFlags, 20);
  assert.ok(devikaPeople.some(person => person.id === 'devika' && person.status === 'around'));
  const devikaEnding = arcs.getCharacterArcEvent('SUNDAY', 'EVENING', 'tea', devikaFlags, relationships, 3);
  assert.equal(devikaEnding?.id, 'devika-arc-ending');
  const devikaCallback = arcs.getCharacterArcEvent(
    'SUNDAY', 'EVENING', 'tea', [...devikaFlags, 'devika-arc-complete'], relationships, 3
  );
  assert.equal(devikaCallback?.id, 'c2-13-devika');
});


test('all six C2-13 callbacks stay one-shot through the integrated resolver', async () => {
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const cases = [
    ['SATURDAY', 'EVENING', 'tea', [
      'met-meera', 'meera-arc-complete', 'c2-13-meera-complete', 'c2-47-missed'
    ], 'Meera'],
    ['SATURDAY', 'EVENING', 'square', [
      'met-tara', 'tara-arc-1-complete', 'tara-arc-2-complete',
      'tara-arc-3-complete', 'c2-13-tara-complete'
    ], 'Tara'],
    ['SATURDAY', 'EVENING', 'nayak-home', [
      'met-rohan', 'c2-13-rohan-complete'
    ], 'Rohan'],
    ['SATURDAY', 'EVENING', 'shetty-home', [
      'met-kabir', 'kabir-arc-1-complete', 'kabir-arc-2-complete',
      'kabir-arc-3-complete', 'c2-13-kabir-complete'
    ], 'Kabir'],
    ['SUNDAY', 'MORNING', 'shetty-home', [
      'met-deepa-shetty', 'c2-deepa-shade-complete', 'c2-13-deepa-complete'
    ], 'Deepa'],
    ['SUNDAY', 'EVENING', 'tea', [
      'met-devika', 'devika-arc-complete', 'c2-devika-agreement-complete',
      'c2-13-devika-complete'
    ], 'Devika']
  ];

  for (const [day, period, location, flags, resident] of cases) {
    const event = arcs.getCharacterArcEvent(day, period, location, flags, relationships, 3);
    if (resident === 'Tara') {
      assert.equal(event?.id, 'c2-37-hour-after-first-try', 'the one-shot callback is complete and the separate mainline scene remains reachable');
    } else if (resident === 'Rohan') {
      assert.equal(event?.id, 'c2-47-meera-photo-consent-missed',
        'the completed Rohan callback stays closed while the separate missed-consent recovery remains available');
    } else {
      assert.notEqual(event?.id, 'c2-13-' + resident.toLowerCase(),
        resident + ' callback must not reopen after its completion flag');
    }
  }
});


test('Meera’s alternate C2-13 windows share one completion flag in either visit order', async () => {
  const callbacks = await loadModuleGraph('src/story/arcs/chapter-two-callbacks.ts');
  const arcs = await loadModuleGraph('src/story/arcs/index.ts');
  const world = await loadModuleGraph('src/world/daily-loop.ts');
  const baseFlags = ['met-meera', 'meera-arc-complete', 'c2-47-missed'];
  const windows = [
    ['SATURDAY', 'EVENING', 'tea', 19],
    ['SUNDAY', 'MORNING', 'green-path', 20]
  ];

  for (const [first, second] of [[windows[0], windows[1]], [windows[1], windows[0]]]) {
    const [firstDay, firstPeriod, firstLocation, firstIndex] = first;
    const [secondDay, secondPeriod, secondLocation, secondIndex] = second;
    const firstPeople = world.peopleAt(firstDay, firstPeriod, firstLocation, baseFlags, firstIndex);
    assert.ok(firstPeople.some(person => person.id === 'meera' && person.status === 'around'));

    const firstEvent = arcs.getCharacterArcEvent(
      firstDay, firstPeriod, firstLocation, baseFlags, relationships, 3
    );
    assert.equal(firstEvent?.id, 'c2-13-meera');
    assert.equal(firstEvent?.completeFlag, 'c2-13-meera-complete');

    const completedFlags = [...baseFlags, firstEvent.completeFlag];
    const secondPeople = world.peopleAt(secondDay, secondPeriod, secondLocation, completedFlags, secondIndex);
    assert.ok(secondPeople.some(person => person.id === 'meera' && person.status === 'around'));

    assert.equal(callbacks.getChapterTwoCallbackEvent(
      secondDay, secondPeriod, secondLocation, completedFlags, 3
    ), null);
    assert.equal(arcs.getCharacterArcEvent(
      secondDay, secondPeriod, secondLocation, completedFlags, relationships, 3
    ), null);
  }
});
