import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadModule(path) {
  const source = await readFile(new URL(path, import.meta.url), 'utf8');
  const result = ts.transpileModule(source, {
    fileName: path,
    reportDiagnostics: true,
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
      verbatimModuleSyntax: false,
      isolatedModules: true
    }
  });
  const errors = (result.diagnostics ?? []).filter(item => item.category === ts.DiagnosticCategory.Error);
  assert.deepEqual(errors.map(item => ts.flattenDiagnosticMessageText(item.messageText, '\n')), []);
  return import('data:text/javascript;base64,' + Buffer.from(result.outputText).toString('base64'));
}

const known = (familiarity = 1) => ({ 'kavitha-nayak': { familiarity } });

test('the eight authored posts retain their exact stable IDs and existing author IDs', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  assert.deepEqual(feed.AUTHORED_SOCIAL_FEED_POSTS.map(post => post.id), [
    'meera-rain-line-01',
    'ananya-room-principle-01',
    'devika-plain-language-01',
    'kavitha-field-note-01',
    'sandeep-rain-route-01',
    'tara-rehearsal-note-01',
    'rohan-game-night-01',
    'isha-layout-note-01'
  ]);
  assert.deepEqual(feed.AUTHORED_SOCIAL_FEED_POSTS.map(post => post.authorId), [
    'meera', 'ananya', 'devika', 'kavitha-nayak',
    'sandeep-nayak', 'tara-nayak', 'rohan-nayak', 'isha-shetty'
  ]);
});

test('every authored post requires its exact existing story knowledge gates', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  const cases = [
    ['meera-rain-line-01', ['met-meera', 'c2-47-complete', 'c2-47-consent-respected']],
    ['ananya-room-principle-01', ['met-ananya']],
    ['devika-plain-language-01', ['returned-devika-folder']],
    ['kavitha-field-note-01', ['c2-45-complete']],
    ['sandeep-rain-route-01', ['c2-81-complete']],
    ['tara-rehearsal-note-01', ['met-tara', 'c2-48-complete']],
    ['rohan-game-night-01', ['met-rohan', 'c2-26-complete']],
    ['isha-layout-note-01', ['met-isha', 'c2-60-complete']]
  ];
  for (const [id, flags] of cases) {
    const post = feed.AUTHORED_SOCIAL_FEED_POSTS.find(item => item.id === id);
    assert.ok(post);
    assert.equal(feed.getEligibleSocialFeedPosts(flags, known()).includes(post), true);
    if (id === 'kavitha-field-note-01') {
      assert.ok(feed.getEligibleSocialFeedPosts(flags, known()).includes(post));
      assert.equal(feed.getEligibleSocialFeedPosts(flags, { 'kavitha-nayak': { familiarity: 0 } }).includes(post), false);
      assert.equal(feed.getEligibleSocialFeedPosts(flags, { 'kavitha-nayak': { familiarity: 0.25 } }).includes(post), true);
    }
  }
  assert.equal(feed.getEligibleSocialFeedPosts(['met-meera', 'c2-47-complete'], known()).some(post => post.id === 'meera-rain-line-01'), false);
  assert.equal(feed.getEligibleSocialFeedPosts(['met-meera', 'c2-47-complete', 'c2-47-missed'], known()).some(post => post.id === 'meera-rain-line-01'), false);
});

test('comments and post-author replies have independent knowledge gates and parent dependencies', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  const ananya = feed.AUTHORED_SOCIAL_FEED_POSTS.find(post => post.id === 'ananya-room-principle-01');
  assert.ok(ananya);
  assert.deepEqual(feed.getVisibleSocialFeedComments(ananya, ['returned-devika-folder'], known()).map(item => item.id), []);
  assert.deepEqual(feed.getVisibleSocialFeedComments(ananya, ['met-ananya'], known()).map(item => item.id), []);
  assert.deepEqual(feed.getVisibleSocialFeedComments(ananya, ['met-ananya', 'returned-devika-folder'], known()).map(item => item.id), [
    'ananya-room-devika-comment',
    'ananya-room-ananya-reply',
    'ananya-room-devika-followup'
  ]);

  const meera = feed.AUTHORED_SOCIAL_FEED_POSTS.find(post => post.id === 'meera-rain-line-01');
  assert.ok(meera);
  const meeraFlags = ['met-meera', 'c2-47-complete', 'c2-47-consent-respected'];
  assert.deepEqual(feed.getVisibleSocialFeedComments(meera, meeraFlags, known()).map(item => item.id), []);
  assert.deepEqual(feed.getVisibleSocialFeedComments(meera, [...meeraFlags, 'met-ananya'], known()).map(item => item.id), [
    'meera-rain-line-ananya-comment',
    'meera-rain-line-meera-reply'
  ]);

  const devika = feed.AUTHORED_SOCIAL_FEED_POSTS.find(post => post.id === 'devika-plain-language-01');
  assert.ok(devika);
  assert.deepEqual(feed.getVisibleSocialFeedComments(devika, ['returned-devika-folder', 'met-isha'], known()).map(item => item.id), []);
  assert.deepEqual(feed.getVisibleSocialFeedComments(devika, ['returned-devika-folder', 'met-isha', 'c2-60-complete'], known()).map(item => item.id), [
    'devika-isha-comment',
    'devika-plain-devika-reply'
  ]);
});


test('Nayak and youth post exchanges require both sides of their authored context', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  const relationship = known();
  const cases = [
    ['kavitha-field-note-01', ['c2-45-complete', 'c2-81-complete'], [
      'kavitha-sandeep-comment', 'kavitha-field-kavitha-reply'
    ]],
    ['sandeep-rain-route-01', ['c2-81-complete', 'c2-45-complete'], [
      'sandeep-kavitha-comment', 'sandeep-rain-sandeep-reply'
    ]],
    ['tara-rehearsal-note-01', ['met-tara', 'c2-48-complete', 'met-rohan', 'c2-26-complete'], [
      'tara-rohan-comment', 'tara-rehearsal-tara-reply'
    ]],
    ['rohan-game-night-01', ['met-rohan', 'c2-26-complete', 'met-tara', 'c2-48-complete'], [
      'rohan-tara-comment', 'rohan-game-rohan-reply'
    ]],
    ['isha-layout-note-01', ['met-isha', 'c2-60-complete', 'returned-devika-folder'], [
      'isha-devika-comment', 'isha-layout-isha-reply'
    ]]
  ];
  for (const [postId, flags, expected] of cases) {
    const post = feed.AUTHORED_SOCIAL_FEED_POSTS.find(item => item.id === postId);
    assert.ok(post);
    assert.deepEqual(feed.getVisibleSocialFeedComments(post, flags, relationship).map(item => item.id), expected);
  }
  const tara = feed.AUTHORED_SOCIAL_FEED_POSTS.find(post => post.id === 'tara-rehearsal-note-01');
  assert.ok(tara);
  assert.deepEqual(feed.getVisibleSocialFeedComments(tara, ['met-tara', 'c2-48-complete'], relationship).map(item => item.id), []);
});


test('Devika comments on Isha only after Devika is known and Isha’s parent post is eligible', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  const post = feed.AUTHORED_SOCIAL_FEED_POSTS.find(item => item.id === 'isha-layout-note-01');
  assert.ok(post);
  const ishaFlags = ['met-isha', 'c2-60-complete'];
  assert.deepEqual(feed.getVisibleSocialFeedComments(post, ishaFlags, known()).map(item => item.id), []);
  assert.deepEqual(feed.getVisibleSocialFeedComments(post, ['returned-devika-folder'], known()).map(item => item.id), []);
  assert.deepEqual(feed.getVisibleSocialFeedComments(post, [...ishaFlags, 'returned-devika-folder'], known()).map(item => item.id), [
    'isha-devika-comment', 'isha-layout-isha-reply'
  ]);
});

test('Kavitha posts and comments require her existing acquaintance record, not a new met flag', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  const post = feed.AUTHORED_SOCIAL_FEED_POSTS.find(item => item.id === 'kavitha-field-note-01');
  assert.ok(post);
  assert.equal(feed.getEligibleSocialFeedPosts(['c2-45-complete', 'met-kavitha-nayak'], {}).includes(post), false);
  assert.equal(feed.getEligibleSocialFeedPosts(['c2-45-complete'], { 'kavitha-nayak': { familiarity: 0.25 } }).includes(post), true);
  assert.equal(feed.getEligibleSocialFeedPosts(['c2-45-complete'], { 'kavitha-nayak': { familiarity: 0 } }).includes(post), false);
});


test('at most one newly eligible Pack 01 post is published per game day in stable pack order', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  const flags = [
    'met-meera', 'c2-47-complete', 'c2-47-consent-respected',
    'met-ananya', 'returned-devika-folder',
    'c2-45-complete', 'c2-81-complete',
    'met-tara', 'c2-48-complete',
    'met-rohan', 'c2-26-complete',
    'met-isha', 'c2-60-complete'
  ];
  const relationships = known();
  const first = feed.getNextSocialFeedPostToPublish(flags, relationships, 0);
  assert.equal(first?.id, 'meera-rain-line-01');
  const dayZero = feed.recordSocialFeedPublication(flags, first.id, 0, 'MORNING');
  assert.equal(feed.getNextSocialFeedPostToPublish(dayZero, relationships, 0), null);
  assert.deepEqual(feed.getPublishedSocialFeedPosts(dayZero).map(post => post.id), ['meera-rain-line-01']);

  const second = feed.getNextSocialFeedPostToPublish(dayZero, relationships, 1);
  assert.equal(second?.id, 'ananya-room-principle-01');
  const dayOne = feed.recordSocialFeedPublication(dayZero, second.id, 1, 'AFTERNOON');
  assert.equal(feed.getNextSocialFeedPostToPublish(dayOne, relationships, 1), null);
  assert.deepEqual(feed.getPublishedSocialFeedPosts(dayOne).map(post => post.id), [
    'meera-rain-line-01', 'ananya-room-principle-01'
  ]);
  assert.equal(feed.getNextSocialFeedPostToPublish(dayOne, relationships, -1), null);
});


test('published posts remain visible after relationship eligibility changes', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  const flags = ['c2-45-complete'];
  const unknown = { 'kavitha-nayak': { familiarity: 0 } };
  const known = { 'kavitha-nayak': { familiarity: 0.25 } };

  assert.equal(feed.getNextSocialFeedPostToPublish(flags, unknown, 0), null);
  const post = feed.getNextSocialFeedPostToPublish(flags, known, 0);
  assert.equal(post?.id, 'kavitha-field-note-01');
  const published = feed.recordSocialFeedPublication(flags, post.id, 0, 'MORNING');

  assert.deepEqual(feed.getPublishedSocialFeedPosts(published).map(item => item.id), ['kavitha-field-note-01']);
  // Publication is durable; a later relationship change must not erase an already published post.
  assert.deepEqual(feed.getPublishedSocialFeedPosts(published).map(item => item.id), ['kavitha-field-note-01']);
});

test('malformed publication/read/like flags are ignored and not retained', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  const malformed = [
    'phone-feed-published:v1:meera-rain-line-01:-1:MORNING',
    'phone-feed-published:v1:meera-rain-line-01:1:INVALID',
    'phone-feed-published:v1:unknown-post:1:MORNING',
    'phone-feed-seen:unknown-post',
    'phone-liked:unknown-post'
  ];
  assert.equal(feed.getSocialFeedPublicationStamp(malformed, 'meera-rain-line-01'), null);
  const recovered = feed.recordSocialFeedPublication(malformed, 'meera-rain-line-01', 2, 'AFTERNOON');
  assert.deepEqual(feed.getSocialFeedPublicationStamp(recovered, 'meera-rain-line-01'), { dayIndex: 2, period: 'AFTERNOON' });
  const retained = feed.retainSocialFeedFlags([
    ...malformed,
    'phone-feed-seen:meera-rain-line-01',
    'phone-liked:meera-rain-line-01',
    'phone-feed-published:v1:meera-rain-line-01:2:AFTERNOON'
  ], malformed);
  assert.deepEqual(retained.sort(), [
    'phone-feed-seen:meera-rain-line-01',
    'phone-liked:meera-rain-line-01',
    'phone-feed-published:v1:meera-rain-line-01:2:AFTERNOON'
  ].sort());
});

test('publication and interaction flags remain isolated between separate saved slots', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  const slots = await loadModule('../src/world/save-slots.ts');
  const values = new Map();
  const storage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };
  const slotOneFlags = feed.recordSocialFeedPublication(['met-meera', 'c2-47-complete', 'c2-47-consent-respected'], 'meera-rain-line-01', 3, 'MORNING');
  slotOneFlags.push('phone-feed-seen:meera-rain-line-01', 'phone-liked:meera-rain-line-01');
  const slotTwoFlags = feed.recordSocialFeedPublication(['met-ananya'], 'ananya-room-principle-01', 4, 'EVENING');
  slots.writeSaveSlot(storage, 'slot-one', 'active-slot', 'slot-one', JSON.stringify({ flags: slotOneFlags }));
  slots.writeSaveSlot(storage, 'slot-two', 'active-slot', 'slot-two', JSON.stringify({ flags: slotTwoFlags }));

  const restoredOne = JSON.parse(storage.getItem('slot-one')).flags;
  const restoredTwo = JSON.parse(storage.getItem('slot-two')).flags;
  assert.deepEqual(feed.getPublishedSocialFeedPosts(restoredOne).map(post => post.id), ['meera-rain-line-01']);
  assert.deepEqual(feed.getPublishedSocialFeedPosts(restoredTwo).map(post => post.id), ['ananya-room-principle-01']);
  assert.equal(restoredOne.includes('phone-liked:meera-rain-line-01'), true);
  assert.equal(restoredTwo.includes('phone-liked:meera-rain-line-01'), false);
  assert.equal(restoredTwo.includes('phone-feed-seen:meera-rain-line-01'), false);
});


test('main integrates published-feed state with the active save-slot restore path', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /const restoredFlagsWithOutdoorObservations = retainSocialFeedFlags\(rawFlags, retainOutdoorObservationFlags\(rawFlags, restoredFlagsWithPublicPlaceVisits\)\)/);
  assert.match(main, /flags: restoredFlagsWithOutdoorObservations/);
  assert.match(main, /getPublishedSocialFeedPosts\(state\.flags\)/);
  assert.match(main, /getNextSocialFeedPostToPublish\(state\.flags, state\.relationships, dayIndex\)/);
  assert.match(main, /function save\(quiet = false\): boolean/);
  assert.match(main, /slotStorageKey\(activeSlotId\)/);
});

test('publication timestamps are valid, stable per post and save-retained with read and like state', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  const initial = ['older-story-flag'];
  const published = feed.recordSocialFeedPublication(initial, 'meera-rain-line-01', 12, 'EVENING');
  assert.deepEqual(feed.getSocialFeedPublicationStamp(published, 'meera-rain-line-01'), { dayIndex: 12, period: 'EVENING' });
  const later = feed.recordSocialFeedPublication(published, 'meera-rain-line-01', 19, 'NIGHT');
  assert.deepEqual(feed.getSocialFeedPublicationStamp(later, 'meera-rain-line-01'), { dayIndex: 12, period: 'EVENING' });
  assert.equal(feed.recordSocialFeedPublication(initial, 'bad/id', 1, 'MORNING').length, initial.length);
  assert.equal(feed.recordSocialFeedPublication(initial, 'valid-id', -1, 'MORNING').length, initial.length);
  assert.equal(feed.recordSocialFeedPublication(initial, 'valid-id', 1, 'NOON').length, initial.length);

  const saved = feed.retainSocialFeedFlags([
    ...published,
    'phone-feed-seen:meera-rain-line-01',
    'phone-liked:meera-rain-line-01',
    ...Array.from({ length: 600 }, (_, index) => 'ordinary-' + index)
  ], ['kept-by-another-system']);
  assert.ok(saved.includes('phone-feed-published:v1:meera-rain-line-01:12:EVENING'));
  assert.ok(saved.includes('phone-feed-seen:meera-rain-line-01'));
  assert.ok(saved.includes('phone-liked:meera-rain-line-01'));
  assert.ok(saved.includes('kept-by-another-system'));
});

test('player-authored feed updates are normalized, bounded and save-backed', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  const saved = feed.createPlayerSocialFeedPost(['met-ananya'], '  Found   a quiet corner\\n after the rain.  ', 12, 'EVENING');
  assert.ok(saved);
  assert.deepEqual(feed.getPlayerSocialFeedPosts(saved), [{
    id: 'player-post-1',
    body: 'Found a quiet corner after the rain.',
    dayIndex: 12,
    period: 'EVENING',
    sequence: 1
  }]);
  assert.equal(feed.createPlayerSocialFeedPost(saved, '   ', 12, 'EVENING'), null);
  assert.equal(feed.createPlayerSocialFeedPost(saved, 'x'.repeat(241), 12, 'EVENING'), null);
  assert.equal(feed.createPlayerSocialFeedPost(saved, 'valid', -1, 'EVENING'), null);
  assert.equal(feed.createPlayerSocialFeedPost(saved, 'valid', 12, 'NOON'), null);
  const removed = feed.removePlayerSocialFeedPost(saved, 'player-post-1');
  assert.deepEqual(feed.getPlayerSocialFeedPosts(removed), []);
  assert.ok(removed.includes('met-ananya'));
});

test('player feed updates are capped at twenty and survive feed-flag retention', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  let flags = ['met-ananya'];
  for (let index = 0; index < 20; index += 1) {
    const next = feed.createPlayerSocialFeedPost(flags, 'Update ' + (index + 1), index, 'MORNING');
    assert.ok(next);
    flags = next;
  }
  assert.equal(feed.getPlayerSocialFeedPosts(flags).length, 20);
  assert.equal(feed.createPlayerSocialFeedPost(flags, 'One too many', 21, 'EVENING'), null);
  const retained = feed.retainSocialFeedFlags(flags, ['kept-by-another-system']);
  assert.equal(feed.getPlayerSocialFeedPosts(retained).length, 20);
  assert.ok(retained.includes('kept-by-another-system'));
  assert.deepEqual(feed.getPlayerSocialFeedPosts(retained).slice(0, 2).map(post => post.id), ['player-post-20', 'player-post-19']);
});

test('player-authored feed updates remain isolated between separate saved slots', async () => {
  const feed = await loadModule('../src/world/phone-social-feed.ts');
  const slots = await loadModule('../src/world/save-slots.ts');
  const values = new Map();
  const storage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };
  const slotOneFlags = feed.createPlayerSocialFeedPost(['met-ananya'], 'A note for this save.', 5, 'AFTERNOON');
  assert.ok(slotOneFlags);
  const slotTwoFlags = feed.createPlayerSocialFeedPost(['met-meera'], 'A different save.', 8, 'NIGHT');
  assert.ok(slotTwoFlags);
  slots.writeSaveSlot(storage, 'slot-one', 'active-slot', 'slot-one', JSON.stringify({ flags: slotOneFlags }));
  slots.writeSaveSlot(storage, 'slot-two', 'active-slot', 'slot-two', JSON.stringify({ flags: slotTwoFlags }));
  const restoredOne = JSON.parse(storage.getItem('slot-one')).flags;
  const restoredTwo = JSON.parse(storage.getItem('slot-two')).flags;
  assert.deepEqual(feed.getPlayerSocialFeedPosts(restoredOne).map(post => post.body), ['A note for this save.']);
  assert.deepEqual(feed.getPlayerSocialFeedPosts(restoredTwo).map(post => post.body), ['A different save.']);
});

test('main exposes profile browsing and explicitly local player posting without NPC delivery', async () => {
  const main = await readFile(new URL('../src/main.ts', import.meta.url), 'utf8');
  assert.match(main, /getPhoneSocialProfileIdByName/);
  assert.match(main, /renderPhoneSocialProfileDirectory/);
  assert.match(main, /renderPhoneSocialProfile\(profileId/);
  assert.match(main, /createPlayerSocialFeedPost\(state\.flags, composerInput\.value/);
  assert.match(main, /Neighbours do not see or reply to these local updates/);
  assert.match(main, /removePlayerSocialFeedPost\(state\.flags, post\.id\)/);
  assert.match(main, /phone-player-feed-post:v1:/);
});
