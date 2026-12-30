import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/story/chapter-1.ts', import.meta.url), 'utf8');
const screenplay = await readFile(new URL('../docs/CHAPTER-1-SCRIPT.md', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const { chapterOneStory } = await import('data:text/javascript;base64,' + Buffer.from(javascript).toString('base64'));

test('Ajji uses familiar ninu consistently and her garden, reading and tea lines sound natural', () => {
  const text = Object.values(chapterOneStory).map(beat => beat.text ?? '').join(' ');
  assert.match(text, /beru koleyutte/i);
  assert.doesNotMatch(text, /beeru koleyutte/i);
  assert.match(text, /ide brand/i);
  assert.doesNotMatch(text, /idee brand/i);
  assert.match(text, /ninu ondu batte kattidre repair agutta/i);
  assert.match(text, /ninu banda mele manege matte kale bandide/i);
  assert.match(text, /eradu odidre ninage bejaar aagabahudu/i);
  assert.match(text, /ninagagi chaha tandiddive/i);
  assert.doesNotMatch(text, /\bneevu\b/i, 'Ajji addresses Candy with familiar singular ninu, not polite neevu');
});

test('Romanised Kannada uses simple spoken spellings and normal English loanwords', () => {
  const playerText = Object.values(chapterOneStory)
    .flatMap(beat => [beat.text ?? '', ...(beat.choices ?? []).map(choice => choice.label ?? '')])
    .join(' ');
  assert.doesNotMatch(playerText, /\b(?:aaytaa|aaytu|haudu|tunbaa|beeku|naanu|neenu|thumba|aayta|hoogona|ii|haay|saari|saasive|beeda|glauvs|biskat|hoogoona|hoogoonavaa|hooguva|hoogi|kaanuttide|hagadare|badalaayitaa|bandiddiiyaa|badukideyaa|aagtideyaa|maadtiiyaa|parishiilisabahudaa|biiloo|nijavaagiyuu|iirulli|tunbikondittu|tunbide|phail|phoon|tenshan)\b/i);
  assert.match(playerText, /\bRao\b/);
  assert.match(playerText, /\bDevika Menon\b/i);
  assert.match(playerText, /\bfile\b/i);
  assert.match(playerText, /\btension\b/i);
  assert.match(playerText, /\bphone\b/i);
  assert.match(playerText, /\bgloves\b/i);
  assert.match(playerText, /\bbiscuit\b/i);
  assert.match(playerText, /\bsorry\b/i);
  assert.match(playerText, /\bee vaara\b/i);
  assert.match(playerText, /\baytu\b/i);
  assert.match(playerText, /\bbeda\b/i);
});

test('Chapter One keeps parenthetical English translations selective', () => {
  const playerText = Object.values(chapterOneStory)
    .flatMap(beat => [beat.text ?? '', ...(beat.choices ?? []).map(choice => choice.label ?? '')])
    .join('\\n');
  const translations = [...playerText.matchAll(/\\b(?:ayyo|howdu|gottu|sari|maga|banni|baa|illi|illa|nimma|nanna|tumba|kelasa|maatu|beda|andre|yaake|hege|chennagide|dhanyavaada|svalpa|beku|aytu|ninu|neenu|nanu|hogona)\\b[^()\\n]{0,120}\\([A-Za-z][^()\\n]{4,180}\\)/gi)];
  assert.ok(translations.length <= 16, 'count only English glosses attached to Romanised Kannada player text');
});


test('Devika return scene keeps Candy in first-person narration', () => {
  assert.match(chapterOneStory['thursday-devika-return'].text, /Thank you\. nijavaagi upakaara aytu/i);
  assert.doesNotMatch(chapterOneStory['thursday-devika-return'].text, /She takes the folder|gives me a brief, appreciative nod/i);
});

test('every day of Week One includes readable Romanised Kannada in authored dialogue', () => {
  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
  for (const day of days) {
    const dialogue = Object.values(chapterOneStory)
      .filter(beat => beat.day === day && beat.speaker !== 'Narration')
      .map(beat => beat.text)
      .join(' ');
    assert.match(dialogue, /\b(?:ayyo|howdu|gottu|sari|maga|banni|baa|illi|illa|nimma|nanna|tumba|kelasa|maatu|beda|andre|yaake|hege|chennagide|dhanyavaada|svalpa|beku|aytu|oppikondu|baradiddare|ulidavarige|tondare|sanje|amele)\b/i, day + ' should retain Romanised spoken Kannada, not only English narration');
  }
});


test('every authored Week One scene is reachable from the prologue and every route closes on Sunday', () => {
  const reachable = new Set();
  const pending = ['prologue'];
  while (pending.length) {
    const id = pending.pop();
    if (reachable.has(id)) continue;
    const beat = chapterOneStory[id];
    assert.ok(beat, 'every story destination must exist: ' + id);
    reachable.add(id);
    if (beat.next) pending.push(beat.next);
    for (const choice of beat.choices ?? []) pending.push(choice.next);
  }
  assert.deepEqual([...reachable].sort(), Object.keys(chapterOneStory).sort(), 'no authored scene should be orphaned from the first-week entry');

  const visiting = new Set();
  const completed = new Set();
  function verifyRoute(id) {
    if (id === 'sunday-end') return;
    assert.ok(chapterOneStory[id], 'route destination must exist: ' + id);
    assert.equal(visiting.has(id), false, 'story route must not contain a cycle at ' + id);
    if (completed.has(id)) return;
    visiting.add(id);
    const beat = chapterOneStory[id];
    const choices = ['sunday-evening', 'sunday-evening-followup'].includes(id)
      ? (beat.choices ?? []).filter(choice => !choice.requiresNotFlag)
      : (beat.choices ?? []);
    const destinations = [
      ...(beat.next ? [beat.next] : []),
      ...choices.map(choice => choice.next)
    ];
    assert.ok(destinations.length > 0, 'only the Sunday ending may be terminal: ' + id);
    for (const destination of destinations) verifyRoute(destination);
    visiting.delete(id);
    completed.add(id);
  }
  verifyRoute('prologue');
  const terminals = Object.entries(chapterOneStory)
    .filter(([, beat]) => !beat.next && !(beat.choices ?? []).length)
    .map(([id]) => id);
  assert.deepEqual(terminals, ['sunday-end']);
});


test('afternoon lane scenes use an afternoon-specific environment treatment', () => {
  for (const id of ['friday-noticeboard', 'friday-notice-read', 'friday-neighbour-note', 'sunday-neighbour-walk']) {
    assert.equal(chapterOneStory[id].period, 'AFTERNOON', id + ' remains an afternoon scene');
    assert.equal(chapterOneStory[id].background, 'afternoon-lane', id + ' should not use the morning lane palette');
  }
  assert.match(chapterOneStory['friday-noticeboard'].text, /I take in the main details/i);
  assert.doesNotMatch(chapterOneStory['friday-noticeboard'].text, /I read the notice twice/i);
  assert.match(chapterOneStory['friday-notice-read'].text, /A few residents want to clear the overgrown edge/i);
  assert.match(chapterOneStory['friday-neighbour-note'].text, /Someone has written a list of plants/i);
});

test('every Chapter One scene carries explicit day and period metadata', () => {
  const missing = Object.entries(chapterOneStory)
    .filter(([, beat]) => !beat.day || !beat.period)
    .map(([id]) => id);
  assert.deepEqual(missing, []);
  assert.equal(chapterOneStory.arrival.day, 'MONDAY');
  assert.equal(chapterOneStory['veranda-evening'].period, 'EVENING');
  assert.equal(chapterOneStory['tuesday-later'].day, 'TUESDAY');
  assert.equal(chapterOneStory['tuesday-ananya'].period, 'MORNING');
});


test('every Chapter One day and period matches the daily world clock', () => {
  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
  const periods = ['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT'];
  for (const [id, beat] of Object.entries(chapterOneStory)) {
    assert.ok(days.includes(beat.day), id + ' must use a valid chapter day');
    assert.ok(periods.includes(beat.period), id + ' must use a period supported by the daily world clock');
  }
});


test('every contextual callback flag has an authored setter in Week One', () => {
  const required = [...source.matchAll(/["']?requiresFlag["']?\s*:\s*['"]([^'"]+)['"]/g)].map(match => match[1]);
  const produced = [...source.matchAll(/["']?flag["']?\s*:\s*['"]([^'"]+)['"]/g)].map(match => match[1]);
  const entered = [...source.matchAll(/["']?enterFlags["']?\s*:\s*\[([^\]]+)\]/g)]
    .flatMap(match => [...match[1].matchAll(/['"]([^'"]+)['"]/g)].map(value => value[1]));
  const missing = [...new Set(required.filter(flag => !produced.includes(flag) && !entered.includes(flag)))];
  assert.deepEqual(missing, [], 'every hidden contextual callback must have a reachable authored event that sets its flag');
  assert.doesNotMatch(source, /requiresRelationship/);
});


test('every contextual callback can be reached after a route sets its required flag', () => {
  const setters = new Map();
  const addSetter = (flag, destination) => {
    if (!setters.has(flag)) setters.set(flag, []);
    setters.get(flag).push(destination);
  };
  for (const [id, beat] of Object.entries(chapterOneStory)) {
    for (const flag of beat.enterFlags ?? []) addSetter(flag, id);
    for (const choice of beat.choices ?? []) {
      for (const effect of choice.effects ?? []) {
        if (effect.flag) addSetter(effect.flag, choice.next);
      }
    }
  }
  const canReach = (start, target) => {
    const visited = new Set();
    const pending = [start];
    while (pending.length) {
      const id = pending.pop();
      if (id === target) return true;
      if (visited.has(id)) continue;
      visited.add(id);
      const beat = chapterOneStory[id];
      if (!beat) continue;
      if (beat.next) pending.push(beat.next);
      for (const choice of beat.choices ?? []) pending.push(choice.next);
    }
    return false;
  };
  for (const [id, beat] of Object.entries(chapterOneStory)) {
    for (const choice of beat.choices ?? []) {
      if (!choice.requiresFlag) continue;
      const possibleSetters = setters.get(choice.requiresFlag) ?? [];
      assert.ok(
        possibleSetters.some(start => canReach(start, id)),
        id + ' has a callback requiring ' + choice.requiresFlag + ' but no path can set it first'
      );
    }
  }
});


test('Saturday dinner reflection contains no duplicated realisation phrase', () => {
  assert.match(chapterOneStory['saturday-evening-home-reflection'].text, /I realise I know only a fraction/);
  assert.doesNotMatch(chapterOneStory['saturday-evening-home-reflection'].text, /I realise I realise/);
});


test('Devika uses measured Kannada in familiar conversations, not only her introduction', () => {
  for (const id of [
    'thursday-devika-boundaries',
    'thursday-devika-personal',
    'saturday-team-maintenance-devika',
    'sunday-devika-personal'
  ]) {
    assert.match(
      chapterOneStory[id].text,
      /\b(?:ayyo|howdu|gottu|sari|maga|banni|baa|illi|illa|nimma|nanna|tumba|kelasa|maatu|beda|andre|yaake|hege|chennagide|dhanyavaada|svalpa|beku|aytu|oppikondu|baradiddare|ulidavarige|tondare|sanje|amele)\b/i,
      id + ' should carry Devika’s natural Kannada-English voice'
    );
  }
  assert.match(chapterOneStory['thursday-devika-personal'].text, /nemmadi/);
  assert.match(chapterOneStory['sunday-devika-personal'].text, /kelasa maatu beda/i);
});

test('Ananya, Meera and Devika retain distinct conversational voices', () => {
  const ananya = [
    chapterOneStory['tuesday-ananya-open'].text,
    chapterOneStory['tuesday-ananya-work-chat'].text,
    chapterOneStory['saturday-team-maintenance-ananya'].text
  ].join(' ');
  const meera = [
    chapterOneStory['wednesday-meera-photo-eye'].text,
    chapterOneStory['wednesday-meera-client-work'].text,
    chapterOneStory['saturday-team-maintenance-meera'].text
  ].join(' ');
  const devika = [
    chapterOneStory['thursday-devika-boundaries'].text,
    chapterOneStory['thursday-devika-personal'].text,
    chapterOneStory['saturday-team-maintenance-devika'].text
  ].join(' ');

  assert.match(ananya, /school pickup|garden emergency/i);
  assert.match(ananya, /school bags go|leave enough room for people to pass/i);
  assert.match(meera, /something people stopped noticing/i);
  assert.match(meera, /does not want a before-and-after picture/i);
  assert.match(devika, /deliberate about it/i);
  assert.match(devika, /three people volunteer for one day each/i);
});


test('Ananya and Devika retain natural Kannada in their quieter Week One exchanges', () => {
  assert.match(
    chapterOneStory['tuesday-ananya'].text,
    /ninu Srinivasa uncle avara mommaga alva/i,
    'Ananya’s quiet exchange should retain its existing natural conversational detail'
  );
  assert.match(
    chapterOneStory['saturday-team-devika'].text,
    /Neeru haakoke belaku bekilla/i,
    'Devika should retain her dry, familiar voice in Romanised Kannada during the practical watering-rota exchange'
  );
});


test('Srinivasa keeps reflective advice grounded in everyday neighbourhood details', () => {
  assert.match(chapterOneStory.neighbours.text, /small practical things: keeping a parcel until someone gets home/i);
  assert.match(chapterOneStory.neighbours.text, /Time beku, aste/i);
  assert.match(chapterOneStory['tuesday-homecoming-veranda'].text, /Come by a few more times\. Then you'll know which stall you like better\./);
  assert.match(chapterOneStory['wednesday-homecoming'].text, /most people still give directions by the tea stall or the old bus stop/i);
  assert.match(chapterOneStory['wednesday-homecoming-gate'].text, /if it starts sticking/i);
  assert.match(chapterOneStory['thursday-homecoming-neighbour'].text, /doesn't have to be available every minute/);
  assert.match(chapterOneStory['saturday-evening-home'].text, /Remembering to water them next week/);
  assert.match(chapterOneStory['saturday-evening-home'].text, /Ajja and Ajji fill in the parts I missed/);
  assert.match(chapterOneStory['saturday-evening-home'].text, /The best part, he adds, often comes after the work/);
  assert.doesNotMatch(chapterOneStory['saturday-evening-home'].text, /Ajja says[^.]+\. Ajja adds/);

  assert.match(chapterOneStory['saturday-evening-home-reflection'].text, /all the times they had to get used to one another/);
  assert.match(chapterOneStory['sunday-grandfather-memory-callback'].text, /spent enough time in the house/);
  assert.match(chapterOneStory['arrival-grandfather-family'].text, /The house changed even though we stayed/);

  const revisedScenes = [
    chapterOneStory.neighbours.text,
    chapterOneStory['tuesday-homecoming-veranda'].text,
    chapterOneStory['wednesday-homecoming'].text,
    chapterOneStory['wednesday-homecoming-gate'].text,
    chapterOneStory['thursday-homecoming-neighbour'].text,
    chapterOneStory['saturday-evening-home'].text,
    chapterOneStory['saturday-evening-home-reflection'].text,
    chapterOneStory['sunday-grandfather-memory-callback'].text
  ].join(' ');
  assert.doesNotMatch(
    revisedScenes,
    /best way to know a neighbourhood is to let it become ordinary|You learn a place by returning to it|A place should be useful on an ordinary day|Small repairs are easier before they become large repairs|A good neighbour is not somebody who is always available|A shared space is easy to start and harder to maintain|familiarity looks effortless from outside|You do not notice them all at once/
  );
});


test('Tuesday dinner conversation avoids repeating the same location phrase', () => {
  const dinner = chapterOneStory['tuesday-evening-table'].text;
  assert.match(dinner, /Ajji asks whether I am starting to find my way around/);
  assert.doesNotMatch(dinner, /getting around the places I stopped along the lane/);
});

test('family conversations keep speaker attributions varied and readable', () => {
  const amma = chapterOneStory['friday-call-amma'].text;
  assert.equal((amma.match(/\bshe asks\b/gi) ?? []).length, 1);
  assert.match(amma, /“You settling in\?”/);

  const saturday = chapterOneStory['saturday-evening-home'].text;
  assert.equal((saturday.match(/\bAjja says\b/gi) ?? []).length, 2);
  assert.doesNotMatch(saturday, /Ajja says[^.]+\. Ajja says/);

  const garden = chapterOneStory['saturday-evening-garden'].text;
  assert.equal((garden.match(/\bAjji says\b/gi) ?? []).length, 1);
  assert.match(garden, /She still checks them when she goes out to hang the washing/);
});

test('Saraswathi shows care through practical details rather than polished maxims', () => {
  assert.match(chapterOneStory['arrival-grandmother-memory'].text, /I don't want every old thing sitting here just because it belonged to us/);
  assert.match(chapterOneStory['sunday-grandmother-memory-callback'].text, /the charger is there because she remembers I once borrowed one/i);
  assert.match(chapterOneStory['sunday-grandmother-memory-callback'].text, /blue-lidded tin/i);

  const revisedScenes = [
    chapterOneStory['arrival-grandmother-memory'].text,
    chapterOneStory['sunday-grandmother-memory-callback'].text
  ].join(' ');
  assert.doesNotMatch(
    revisedScenes,
    /house to become a museum|some habits arrive so gradually|People make room for what they care about|turn everything you enjoy into a job/
  );
});


test('Meera talks about photographs through specific moments, not polished maxims', () => {
  assert.match(chapterOneStory['wednesday-meera-photo-eye'].text, /If I ask them to pose, they stop doing whatever caught my eye/);
  assert.match(chapterOneStory['wednesday-meera-path-walk'].text, /I keep stopping even when the camera is in my bag/);
  assert.match(chapterOneStory['saturday-meera-personal'].text, /mud on their hands, and nobody noticed I was taking it/);
  assert.match(chapterOneStory['sunday-meera-photo-detail'].text, /Nobody else has to like them/);
  assert.match(chapterOneStory['sunday-meera-photo-detail'].text, /road outside was still wet/);
  assert.match(chapterOneStory['sunday-meera-print-detail'].text, /I'd rather ask before I hand it over/);

  const revisedScenes = [
    chapterOneStory['wednesday-meera-photo-eye'].text,
    chapterOneStory['wednesday-meera-path-walk'].text,
    chapterOneStory['saturday-meera-personal'].text,
    chapterOneStory['sunday-meera-photo-detail'].text,
    chapterOneStory['sunday-meera-print-detail'].text
  ].join(' ');
  assert.doesNotMatch(
    revisedScenes,
    /photograph can be beautiful without turning its subject into decoration|People think the camera is the part that makes you notice things|That is the picture I want to keep\. Not because it is perfect\. Because it is true|A private photograph is one I do not have to defend|A picture can mean something different to the person inside it/
  );
});


test('Meera’s personal-photo and return-walk choices receive matching responses', () => {
  const clientRoute = chapterOneStory['wednesday-meera-personal-work'].choices;
  assert.deepEqual(clientRoute.map(choice => choice.next), [
    'wednesday-meera-personal-photo',
    'wednesday-meera-path-walk'
  ]);
  assert.ok(clientRoute[0].effects?.some(effect => effect.flag === 'meera-shared-personal-photo'));

  const photoEyeRoute = chapterOneStory['wednesday-meera-photo-eye'].choices;
  assert.equal(photoEyeRoute[0].next, 'wednesday-meera-personal-photo');
  assert.ok(photoEyeRoute[0].effects?.some(effect => effect.flag === 'meera-shared-personal-photo'));

  const personalPhoto = chapterOneStory['wednesday-meera-personal-photo'];
  assert.match(personalPhoto.text, /She scrolls to a photograph of a rain-darkened wall/);
  assert.match(personalPhoto.text, /I do print some of my own photographs/);
  assert.equal(personalPhoto.choices[0].next, 'wednesday-meera-photo-reaction');

  const reaction = chapterOneStory['wednesday-meera-photo-reaction'];
  assert.match(reaction.text, /That is the part I nearly cropped out/);
  assert.equal(reaction.next, 'wednesday-meera-path-walk');
  assert.equal(chapterOneStory['wednesday-meera-path-walk'].choices[0].next, 'wednesday-meera-close-extra');
  assert.match(chapterOneStory['wednesday-meera-close-extra'].text, /Maybe\. If I get a morning without a deadline, I can let you know/);
});

test('Sunday Devika reading prompts do not pre-empt the player’s question', () => {
  const scene = chapterOneStory['sunday-devika-personal'];
  assert.deepEqual(scene.choices.map(choice => choice.next), [
    'sunday-evening',
    'sunday-evening',
    'sunday-devika-reading',
    'sunday-family-video-call'
  ]);
  assert.doesNotMatch(scene.text, /We talk about the book for a little while/i);
  assert.match(scene.text, /waits to see whether I want to ask anything else/i);
  assert.match(chapterOneStory['sunday-devika-reading'].text, /A novel\. No contracts, no case notes/i);
});

test('Friday noticeboard details do not assume Candy has met Ananya', () => {
  const note = chapterOneStory['friday-neighbour-note'];
  assert.doesNotMatch(note.text, /Ananya/);
  assert.match(note.text, /Someone has written a list of plants/);
  assert.equal(note.next, 'friday-home');
});

test('Ananya speaks about family time and design through ordinary practical details', () => {
  assert.match(chapterOneStory['saturday-ananya-personal'].text, /They'll move one anyway\. I might as well let them choose which/);
  assert.match(chapterOneStory['saturday-team-maintenance-ananya'].text, /leave enough room for people to pass/);
  assert.match(chapterOneStory['sunday-ananya-hobby'].text, /If I put it away every time someone calls/);
  assert.match(chapterOneStory['sunday-ananya-routine-detail'].text, /leave the lunch boxes on the counter, make tea and sit here for ten minutes/);
  assert.match(chapterOneStory['sunday-ananya-work-detail'].text, /The back is a mess\. I don't mind/);

  const revisedScenes = [
    chapterOneStory['saturday-ananya-personal'].text,
    chapterOneStory['saturday-team-maintenance-ananya'].text,
    chapterOneStory['sunday-ananya-hobby'].text,
    chapterOneStory['sunday-ananya-routine-detail'].text,
    chapterOneStory['sunday-ananya-work-detail'].text
  ].join(' ');
  assert.doesNotMatch(
    revisedScenes,
    /their neighbourhood too|That is the trick\. Sometimes you have to finish the ten minutes you promised yourself|the day starts bargaining for them|quiet moment does not have to be earned|something can look simple without being simple to make|We cannot make everyone use it in the same way/
  );
});


test('Devika explains her work plainly and keeps her private reading life understated', () => {
  assert.match(chapterOneStory['thursday-devika-plain-language'].text, /both sides read the same line and each thinks it says something different/);
  assert.match(chapterOneStory['thursday-devika-plain-language'].text, /I go back and read the clause again/);
  assert.match(chapterOneStory['thursday-devika-client-pressure'].text, /Whether they use it is up to them/);
  assert.match(chapterOneStory['sunday-devika-reading'].text, /Nobody is waiting for me to explain it/);
  assert.match(chapterOneStory['sunday-devika-reading-detail'].text, /I don't have to know the answer/);
  assert.match(chapterOneStory['sunday-devika-free-day'].text, /not checking the time straight away/);

  const revisedScenes = [
    chapterOneStory['thursday-devika-plain-language'].text,
    chapterOneStory['thursday-devika-client-pressure'].text,
    chapterOneStory['sunday-devika-reading'].text,
    chapterOneStory['sunday-devika-reading-detail'].text,
    chapterOneStory['sunday-devika-free-day'].text
  ].join(' ');
  assert.doesNotMatch(
    revisedScenes,
    /A sentence can look harmless until you ask who has to do what|hiding behind five technical words|give them a fair picture, not to make the choice for them|read a page and let it be a page|luxury to be a reader instead of the person expected to know what happens next|negotiate with the clock/
  );
});

function stripQuotedDialogue(text) {
  let result = '';
  let quote = null;
  for (let i = 0; i < text.length; i += 1) {
    const character = text[i];
    const previous = text[i - 1] ?? '';
    const next = text[i + 1] ?? '';

    if (quote) {
      if (character === '\\') {
        i += 1;
        continue;
      }
      if (quote === 'single') {
        if (character === "'" && previous && !/\s/.test(previous) && (!next || /[\s.,!?;:)\]}"”]/.test(next))) {
          quote = null;
        }
      } else if (character === quote) {
        quote = null;
      }
      continue;
    }

    if (character === '“') {
      quote = '”';
      continue;
    }
    if (character === '‘' && (!previous || /[\s([{,:;.!?]/.test(previous)) && next && !/\s/.test(next)) {
      quote = '’';
      continue;
    }
    if (character === '”' || character === '’') continue;
    if (character === '"') {
      quote = character;
      continue;
    }
    if (character === "'" && (!previous || /[\s([{,:;.!?]/.test(previous)) && next && !/\s/.test(next)) {
      quote = 'single';
      continue;
    }
    result += character;
  }
  return result;
}

test('all Chapter One narration stays inside Candy’s first-person perspective', () => {
  const narration = Object.entries(chapterOneStory)
    .filter(([, beat]) => beat.speaker === 'Narration');

  assert.ok(narration.length > 0, 'Chapter One should contain authored first-person narration');
  const violations = [];
  for (const [id, beat] of narration) {
    // Direct quotations can contain another character's words; only audit Candy's unquoted narration.
    const unquotedNarration = stripQuotedDialogue(beat.text).replace(/\([^)]*\)/g, '');
    if (/\b(?:you|your|yours|yourself)\b/i.test(unquotedNarration)) {
      violations.push(id + ': second-person address');
    }
    if (/\bCandy(?:'s)?\b/i.test(unquotedNarration)) {
      violations.push(id + ': narrator referred to by name');
    }
  }
  assert.match(chapterOneStory['friday-noticeboard'].text, /“If you do not have any/);
  assert.deepEqual(violations, [], 'narration must remain inside Candy’s first-person perspective');
});

test('Candy’s direct Chapter One dialogue avoids casual bro filler and repeated deferential address', () => {
  const directDialogue = Object.values(chapterOneStory)
    .filter(beat => beat.speaker === 'Candy')
    .map(beat => beat.text)
    .join(' ');
  assert.doesNotMatch(directDialogue, /\bbro\b/i);
  assert.ok((directDialogue.match(/\bsir\b/gi) ?? []).length <= 1);
  assert.ok((directDialogue.match(/\bmadam\b/gi) ?? []).length <= 1);
});


test('Romanised Kannada uses the agreed simple spellings and readable English loanwords', () => {
  assert.match(chapterOneStory.grandfather.text, /howdu, maharaya bandiddane/i);
  assert.match(chapterOneStory.grandfather.choices[1].label, /traffic/i);
  assert.match(chapterOneStory.room.text, /room melgade ide/i);
  assert.match(chapterOneStory['wednesday-meera-intro'].text, /nanu Meera/i);
  assert.match(chapterOneStory['traffic-reply'].text, /nidhanavagi hogbeku/i);
  assert.match(chapterOneStory['tuesday-breakfast-chat'].text, /ivattu horage hodare angadiyinda kottambari kuda tandubidu/i);
  assert.doesNotMatch(source, /\b(?:hoodare|kottanbari)\b/i);
  assert.doesNotMatch(source, /\b(?:traaphik|ruum|phootoo|kyaameraa|bryaandaa|peepar|nootis|beekari|mahaaraaya|bandiddaane|sudhaarisilla)\b/i);
});

test('Chapter One contains no Kannada Unicode in player-facing story source', () => {
  assert.doesNotMatch(source, /[\u0C80-\u0CFF]/);
});

test('low-stakes neighbour replies stay visible while advancing with one CONTINUE action', () => {
  const expected = {
    'saturday-ananya-personal': /I ask which plant she would let them choose/i,
    'saturday-meera-personal': /I tell her the candid frame feels more alive/i,
    'saturday-devika-personal': /I wish her a peaceful five minutes/i
  };
  for (const [id, response] of Object.entries(expected)) {
    const beat = chapterOneStory[id];
    assert.equal(beat.speaker, 'Narration');
    assert.equal(beat.next, 'saturday-team');
    assert.equal(beat.choices, undefined, id + ' should not present a low-stakes choice menu');
    assert.match(beat.text, response, id + ' must retain the selected player response in visible text');
  }
});

test('duplicate-destination dialogue prompts become speaker-attributed continuous replies', () => {
  const cases = [
    ['tuesday-shop', 'tuesday-shop-chat', 'tuesday-shop-chat', 'tuesday-shopkeeper-directions', /nanage angadi ashtu nenapilla/i],
    ['wednesday-meera-hello', 'wednesday-meera-response', 'wednesday-meera-response', 'wednesday-meera-work', /I’m staying with Srinivasa and Saraswathi/i],
    ['thursday-devika-hello', 'thursday-devika-response', 'thursday-devika-response', 'thursday-devika-intro', /It looked important, and I did not want the rain to get to it/i],
    ['thursday-devika-intro', 'thursday-devika-intro-response', 'thursday-devika-intro-response', 'thursday-devika-chat', /Howdu, avara maneyallee iddiini/i],
    ['friday-call-appa', 'friday-call-appa-response', 'friday-call-appa-response', 'saturday-morning', /pass on his regards and try to enjoy the time instead of rushing/i]
  ];
  for (const [id, nextId, responseId, replyNext, response] of cases) {
    const beat = chapterOneStory[id];
    const reply = chapterOneStory[responseId];
    assert.equal(beat.next, nextId, id + ' should continue through the authored reply beat');
    assert.equal(beat.choices, undefined, id + ' should not ask the player to choose between replies with identical outcomes');
    assert.equal(reply.speaker, responseId === 'friday-call-appa-response' ? 'Narration' : 'Candy',
      responseId + ' must preserve its authored speaker attribution');
    assert.equal(reply.next, replyNext, responseId + ' should preserve the original onward destination');
    assert.match(reply.text, response, responseId + ' must retain the spoken response in the visible scene');
  }
  const shopkeeperDirections = chapterOneStory['tuesday-shopkeeper-directions'];
  assert.equal(shopkeeperDirections.speaker, 'Narration');
  assert.equal(shopkeeperDirections.next, 'tuesday-shop-followup');
  assert.match(shopkeeperDirections.text, /He laughs.*points down the junction/i);
  assert.match(shopkeeperDirections.text, /Biscuit nenapide andre saaku/i);
  assert.doesNotMatch(chapterOneStory['tuesday-shop-chat'].text, /I don't remember much about the shop/i);
  assert.doesNotMatch(chapterOneStory['tuesday-shop-chat'].text, /chaha angadi allee ide/i);
});

test('Tuesday mixed-action scenes use narration instead of making characters narrate themselves', () => {
  for (const id of [
    'tuesday-breakfast-help',
    'tuesday-breakfast-chat',
    'tuesday-shop-followup',
    'tuesday-shopkeeper-directions'
  ]) {
    assert.equal(chapterOneStory[id].speaker, 'Narration', id + ' contains Candy POV action and multiple speakers');
  }
  assert.match(chapterOneStory['tuesday-breakfast-help'].text, /I put a few snacks into the tin/i);
  assert.match(chapterOneStory['tuesday-shop-followup'].text, /I ask whether he has been here long/i);
  assert.equal(chapterOneStory['tuesday-ananya-open'].speaker, 'Narration');
  for (const id of ['tuesday-ananya-brief', 'tuesday-ananya-task', 'tuesday-ananya-bye']) {
    assert.equal(chapterOneStory[id].speaker, 'Ananya', id + ' should remain Ananya dialogue');
    assert.doesNotMatch(chapterOneStory[id].text, /\b(?:she|her)\b/i, id + ' must not narrate Ananya in third person while her portrait speaks');
  }
});

test('Wednesday Meera encounters keep character portraits on spoken dialogue only', () => {
  assert.equal(chapterOneStory['wednesday-meera-response'].speaker, 'Candy');
  assert.match(chapterOneStory['wednesday-meera-response'].text, /I’m staying with Srinivasa and Saraswathi/i);
  for (const id of [
    'wednesday-meera-photo',
    'wednesday-meera-close',
    'wednesday-meera-photo-followup',
    'wednesday-meera-client-work',
    'wednesday-meera-photo-eye',
    'wednesday-meera-give-space',
    'wednesday-meera-close-extra',
    'wednesday-evening-detail',
    'wednesday-evening-places',
    'wednesday-tell-meera',
    'wednesday-evening-bakery'
  ]) {
    assert.equal(chapterOneStory[id].speaker, 'Narration', id + ' contains Candy POV action or multiple speakers');
  }
  for (const id of [
    'wednesday-meera-wait',
    'wednesday-meera-work',
    'wednesday-meera-brief',
    'wednesday-meera-brief-followup',
    'wednesday-evening-quiet-extra',
    'wednesday-quiet'
  ]) {
    assert.notEqual(chapterOneStory[id].speaker, 'Narration', id + ' should retain its actual speaking character');
  }
  assert.match(chapterOneStory['wednesday-meera-work'].text, /trying to finish a small set of photographs/i);
  assert.match(chapterOneStory['wednesday-evening-quiet-extra'].text, /If you’re free, you can come with me/i);
});

test('Thursday market and Devika scenes separate spoken dialogue from Candy POV action', () => {
  for (const id of ['thursday-list', 'thursday-route', 'thursday-shopping', 'thursday-rain-story', 'thursday-devika-story']) {
    assert.equal(chapterOneStory[id].speaker, 'Narration', id + ' contains action or more than one speaker');
  }
  for (const id of ['thursday-devika-hello', 'thursday-devika-return', 'thursday-devika-intro', 'thursday-devika-chat', 'thursday-devika-help', 'thursday-quiet']) {
    assert.notEqual(chapterOneStory[id].speaker, 'Narration', id + ' should retain its actual speaking character');
  }
  assert.match(chapterOneStory['thursday-devika-intro'].text, /nanu Devika Menon/i);
  assert.match(chapterOneStory['thursday-devika-intro-response'].text, /Howdu, avara maneyallee iddiini/i);
  assert.match(chapterOneStory['thursday-shopping'].text, /I accept the next size/i);
});

test('Prologue, Tuesday and Friday family exchanges use narration for mixed dialogue and action', () => {
  const mixedScenes = [
    'prologue-motivation-neighbourhood',
    'prologue-motivation-rhythm',
    'warm-reply',
    'tuesday-later',
    'friday-call-nandini',
    'friday-nandini-course',
    'friday-nandini-banter',
    'friday-call-arjun',
    'friday-call-arjun-settled',
    'friday-call-arjun-busy',
    'friday-call-amma',
    'friday-amma-her-day',
    'friday-amma-room',
    'friday-call-appa',
    'friday-nandini-course-talk',
    'friday-nandini-course-interest',
    'friday-nandini-course-plan',
    'friday-nandini-room-tour',
    'friday-amma-walk',
    'friday-amma-room-detail'
  ];
  for (const id of mixedScenes) {
    assert.equal(chapterOneStory[id].speaker, 'Narration', id + ' contains Candy POV action or more than one speaker');
  }
  assert.match(chapterOneStory['warm-reply'].text, /I give her a quick hug/i);
  assert.match(chapterOneStory['tuesday-later'].text, /I decide to stretch my legs/i);
  assert.match(chapterOneStory['friday-call-nandini'].text, /I tap the video-call icon/i);
  assert.match(chapterOneStory['friday-nandini-course'].text, /that sounds like a practical concern, not just nerves/i);
  assert.doesNotMatch(chapterOneStory['friday-nandini-course'].text, /try one session before deciding/i);
  assert.match(chapterOneStory['friday-nandini-course-plan'].text, /One session\. That sounds manageable/i);
  assert.match(chapterOneStory['friday-call-amma'].text, /I start a video call/i);
  assert.match(chapterOneStory['friday-call-appa'].text, /I tell him Ajja seems to have a list already/i);
});

test('Friday and Saturday mixed exchanges use narration while direct replies retain their speakers', () => {
  for (const id of ['friday-reading', 'friday-garden', 'friday-call-appa-response', 'saturday-arrival-undecided', 'saturday-arrival-reconsidered', 'saturday-supplies', 'saturday-home-kitchen', 'saturday-home-tools', 'saturday-home-later', 'saturday-home-return-work', 'saturday-home-return-people', 'saturday-ananya', 'saturday-meera', 'saturday-devika']) {
    assert.equal(chapterOneStory[id].speaker, 'Narration', id + ' contains Candy POV action or multiple speakers');
  }
  for (const id of ['friday-prepare', 'friday-undecided', 'friday-decline', 'saturday-arrival-accepted']) {
    assert.notEqual(chapterOneStory[id].speaker, 'Narration', id + ' should remain a direct character reply');
  }
  assert.match(chapterOneStory['saturday-home-kitchen'].text, /My first attempt slips loose/i);
  assert.match(chapterOneStory['saturday-home-tools'].text, /I ask whether he is going to supervise/i);
});

test('Prologue and grandparents scenes distinguish spoken lines from multi-speaker narration', () => {
  assert.equal(chapterOneStory['prologue-motivation'].speaker, 'Nandini');
  assert.equal(chapterOneStory['prologue-motivation-grandparents'].speaker, 'Narration');
  assert.equal(chapterOneStory['town-changes'].speaker, 'Narration');
  assert.equal(chapterOneStory['neighbours'].speaker, 'Narration');
  assert.equal(chapterOneStory['traffic-reply'].speaker, 'Srinivasa');
  assert.equal(chapterOneStory['dinner-full'].speaker, 'Narration');
  assert.equal(chapterOneStory['dinner-more'].speaker, 'Narration');
  for (const id of ['arrival-grandfather-memory', 'arrival-grandfather-house', 'arrival-grandmother-memory', 'arrival-grandmother-routine']) {
    assert.equal(chapterOneStory[id].speaker, 'Narration', id + ' contains multiple speakers or narrated action');
  }
  for (const id of ['road-reply', 'coffee-first', 'arrival-grandfather-family', 'arrival-grandmother-help']) {
    assert.notEqual(chapterOneStory[id].speaker, 'Narration', id + ' should remain direct character dialogue');
  }
  assert.match(chapterOneStory['prologue-motivation-grandparents'].text, /I say I want to be there for the ordinary parts/i);
  assert.match(chapterOneStory['arrival-grandmother-help'].text, /I will give you at least one day/i);
});

test('Sunday family and closing scenes separate spoken replies from shared narration', () => {
  for (const id of ['sunday-family', 'sunday-home', 'sunday-close-quiet', 'sunday-close-town']) {
    assert.notEqual(chapterOneStory[id].speaker, 'Narration', id + ' should remain a direct character reply');
  }
  for (const id of ['sunday-home-kitchen', 'sunday-home-radio', 'sunday-home-call-choice', 'sunday-relationship-ananya', 'sunday-relationship-meera', 'sunday-relationship-devika', 'sunday-close-people']) {
    assert.equal(chapterOneStory[id].speaker, 'Narration', id + ' contains actions or more than one speaker');
  }
  assert.match(chapterOneStory['sunday-relationship-ananya'].text, /I ask Ajja about Ananya/i);
  assert.match(chapterOneStory['sunday-home-kitchen'].text, /I ask whether Sunday lunch is always this elaborate/i);
});

test('Sunday optional neighbour scenes keep Candy POV actions out of character dialogue panels', () => {
  for (const id of [
    'sunday-ananya-personal', 'sunday-meera-personal', 'sunday-devika-personal',
    'sunday-family-call-nandini', 'sunday-family-call-arjun',
    'sunday-family-call-amma', 'sunday-family-call-appa',
    'sunday-grandfather-memory-callback', 'sunday-grandmother-memory-callback',
    'sunday-ananya-hobby', 'sunday-meera-private-archive', 'sunday-devika-reading',
    'sunday-ananya-work-detail', 'sunday-meera-photo-detail', 'sunday-meera-print-detail',
    'sunday-devika-reading-detail', 'sunday-devika-free-day'
  ]) {
    assert.equal(chapterOneStory[id].speaker, 'Narration', id + ' contains action or multiple speakers');
  }
  assert.equal(chapterOneStory['sunday-ananya-routine-detail'].speaker, 'Ananya');
  assert.match(chapterOneStory['sunday-family-call-amma'].text, /I tell her it is strange at first/i);
  assert.match(chapterOneStory['sunday-meera-personal'].text, /I find Meera sorting/i);
});

test('Tuesday and Wednesday follow-up exchanges use narration for mixed dialogue and action', () => {
  for (const id of [
    'tuesday-ananya-garden-chat', 'tuesday-ananya-work-chat', 'tuesday-ananya-personal-life',
    'tuesday-homecoming', 'tuesday-homecoming-kitchen', 'tuesday-homecoming-veranda', 'tuesday-evening-table',
    'wednesday-meera-personal-work', 'wednesday-meera-personal-photo', 'wednesday-meera-path-walk',
    'wednesday-homecoming', 'wednesday-homecoming-memory', 'wednesday-homecoming-gate'
  ]) {
    assert.equal(chapterOneStory[id].speaker, 'Narration', id + ' includes Candy POV action or multiple speakers');
  }
  assert.match(chapterOneStory['tuesday-homecoming'].text, /I tell her the shopkeeper remembered her usual brand/i);
  assert.match(chapterOneStory['wednesday-meera-path-walk'].text, /We walk only as far as the bend/i);
});

test('Thursday Devika route and Saturday maintenance exchanges use the correct narration layer', () => {
  assert.equal(chapterOneStory['thursday-devika-work'].speaker, 'Devika');
  for (const id of [
    'thursday-devika-plain-language', 'thursday-devika-client-pressure',
    'thursday-devika-deadline', 'thursday-devika-boundaries', 'thursday-devika-personal',
    'thursday-homecoming', 'thursday-homecoming-kitchen', 'thursday-homecoming-neighbour',
    'saturday-team-maintenance-ananya', 'saturday-team-maintenance-devika'
  ]) {
    assert.equal(chapterOneStory[id].speaker, 'Narration', id + ' contains action or multiple speakers');
  }
  assert.match(chapterOneStory['thursday-devika-plain-language'].text, /two people use the same ordinary word/i);
  assert.match(chapterOneStory['saturday-team-maintenance-devika'].text, /record of what we actually agreed/i);
});

test('tea-stall regulars are named and differentiated by their everyday work', () => {
  const first = chapterOneStory['tuesday-regulars'];
  const followup = chapterOneStory['tuesday-regulars-chat'];
  assert.equal(first.speaker, 'Narration');
  assert.equal(followup.speaker, 'Narration');
  assert.match(first.text, /Shankar, a retired bus conductor/i);
  assert.match(first.text, /Basavaraj, an auto-rickshaw driver/i);
  assert.match(followup.text, /Shankar asks/i);
  assert.match(followup.text, /Basavaraj cuts in/i);
  assert.match(followup.text, /bus-stop notice board/i);
  assert.match(followup.text, /his passengers still wait in the wrong place/i);
  assert.doesNotMatch(first.text + followup.text, /Regular 1|Regular 2/);
});

test('tea-stall conversation stays in place until Candy leaves for Ananya’s garden', () => {
  const first = chapterOneStory['tuesday-regulars'];
  const followup = chapterOneStory['tuesday-regulars-chat'];
  assert.match(first.text, /take my first sip/i);
  assert.doesNotMatch(first.text, /as I leave/i);
  assert.match(followup.text, /finish the tea, thank the owner and head towards Ananya’s garden/i);
  assert.equal(followup.next, 'tuesday-ananya');
});

test('Saturday group exchanges use first-person narration when several neighbours speak', () => {
  const scenes = [
    'saturday-team-ananya',
    'saturday-team-meera',
    'saturday-team-devika',
    'saturday-team-rota',
    'saturday-team-tools',
    'saturday-chat',
    'saturday-chat-meera',
    'saturday-chat-devika',
    'saturday-team-maintenance-meera'
  ];
  for (const id of scenes) {
    const beat = chapterOneStory[id];
    assert.equal(beat.speaker, 'Narration', id + ' contains more than one speaking character');
    assert.match(beat.text, /\bI\b/, id + ' should remain in Candy’s first-person perspective');
  }
});

test('family group conversations use first-person narration when grandparents share the exchange', () => {
  const scenes = [
    'saturday-evening-home',
    'saturday-evening-home-reflection',
    'saturday-evening-garden',
    'saturday-evening-neighbours',
    'sunday-family-chat',
    'sunday-family-tea',
    'sunday-family-changes'
  ];
  for (const id of scenes) {
    const beat = chapterOneStory[id];
    assert.equal(beat.speaker, 'Narration', id + ' contains more than one speaking family member');
    assert.match(beat.text, /\bI\b/, id + ' should remain in Candy’s first-person perspective');
  }
});


test('Friday Arjun call choices keep the reassurance and work-update branches distinct', () => {
  const settled = chapterOneStory['friday-call-arjun-settled'].text;
  const busy = chapterOneStory['friday-call-arjun-busy'].text;
  assert.match(settled, /comfortable corner to sit/i);
  assert.match(settled, /glad I have a few weeks there/i);
  assert.doesNotMatch(settled, /deadlines landed together|cupboard near the dining table/i);
  assert.match(busy, /deadlines landed together/i);
  assert.match(busy, /cupboard near the dining table/i);
  assert.equal(chapterOneStory['friday-call-arjun-settled'].next, 'saturday-morning');
  assert.equal(chapterOneStory['friday-call-arjun-busy'].next, 'saturday-morning');
});


test('Romanised Kannada meaning is carried by context rather than parenthetical translations', () => {
  for (const id of ['wednesday-ask', 'friday-noticeboard', 'saturday-ananya', 'saturday-devika', 'sunday-close-people']) {
    assert.doesNotMatch(chapterOneStory[id].text, /\([^)]{3,120}\)/, id + ' should not append a parenthetical translation');
  }
  assert.match(chapterOneStory['wednesday-ask-followup'].text, /I follow the green path/i);
  assert.match(chapterOneStory['friday-noticeboard'].text, /residents will share the work/i);
  assert.match(chapterOneStory['saturday-ananya'].text, /look twice at the labels/i);
  assert.match(chapterOneStory['saturday-devika'].text, /compare the names and addresses/i);
  assert.match(chapterOneStory['sunday-close-people'].text, /I have time to learn the rest/i);
  assert.doesNotMatch(chapterOneStory['sunday-close-people'].text, /no need to get to know everyone in one day/i);
});


test('mixed Chapter One exchanges keep action in Candy POV narration and preserve direct character beats', () => {
  assert.equal(chapterOneStory['arrival-kitchen'].speaker, 'Saraswathi');
  assert.equal(chapterOneStory['arrival-kitchen'].next, 'arrival-kitchen-offer');
  assert.equal(chapterOneStory['arrival-kitchen-offer'].speaker, 'Narration');
  assert.deepEqual(
    chapterOneStory['arrival-kitchen-offer'].choices.map(choice => choice.next),
    ['arrival-help', 'arrival-rest', 'arrival-grandmother-memory']
  );

  assert.equal(chapterOneStory['arrival-help'].speaker, 'Narration', 'Candy’s offer and Ajji’s response share a first-person action beat');
  assert.equal(chapterOneStory['arrival-rest'].speaker, 'Narration', 'Ajji’s line is followed by Candy POV action and observation');
  assert.match(chapterOneStory['arrival-help'].text, /“nanu help madtini, ajji\.”/i);
  assert.match(chapterOneStory['arrival-rest'].text, /“sari, kutko\. You have time\.”/i);

  assert.equal(chapterOneStory['arrival-coffee-chat'].speaker, 'Srinivasa');
  assert.equal(chapterOneStory['arrival-coffee-chat'].next, 'arrival-coffee-question');
  assert.equal(chapterOneStory['arrival-coffee-question'].speaker, 'Narration');
  assert.deepEqual(
    chapterOneStory['arrival-coffee-question'].choices.map(choice => choice.next),
    ['arrival-family-chat', 'arrival-town-chat', 'arrival-quiet-chat', 'arrival-grandfather-memory']
  );

  assert.equal(chapterOneStory['wednesday-ask'].speaker, 'Srinivasa');
  assert.equal(chapterOneStory['wednesday-ask'].next, 'wednesday-ask-followup');
  assert.equal(chapterOneStory['wednesday-ask-followup'].speaker, 'Narration');
  assert.equal(chapterOneStory['wednesday-ask-followup'].next, 'wednesday-path');

  for (const id of [
    'arrival-family-chat',
    'arrival-town-chat',
    'thursday-market-chat',
    'friday-garden-ananya',
    'friday-ananya-work',
    'friday-gloves',
    'tuesday-evening-veranda'
  ]) {
    assert.equal(chapterOneStory[id].speaker, 'Narration', id + ' contains Candy POV action or multiple speakers');
  }

  assert.ok(chapterOneStory['arrival-kitchen-offer'].text.includes('First eat.'));
  assert.match(chapterOneStory['arrival-kitchen-offer'].text, /glances towards the stairs/i);
  assert.ok(chapterOneStory['arrival-coffee-question'].text.includes("you haven't told us what you've been doing lately."));
  assert.ok(chapterOneStory['wednesday-ask'].text.includes('hasiru dari hididu hogu.'));
  assert.match(chapterOneStory['wednesday-meera-brief'].text, /Evening hottige ee dari innu chennagirutte/i);
  assert.match(chapterOneStory['wednesday-meera-brief'].text, /sari, Candy/i);
  assert.doesNotMatch(chapterOneStory['wednesday-meera-brief'].text, /few weeks|run into each other again/i);
  assert.doesNotMatch(chapterOneStory['wednesday-meera-brief-followup'].text, /No worries|keep you standing here/i);
  assert.doesNotMatch(chapterOneStory['wednesday-meera-close'].text, /repeats my name|Candy/i);
  assert.match(chapterOneStory['wednesday-meera-close'].text, /nanu hogbeku/i);
  assert.doesNotMatch(chapterOneStory['wednesday-meera-close-extra'].text, /kelavu vara|few more weeks|run into each other again/i);
  assert.match(chapterOneStory['wednesday-meera-close-extra'].text, /watch that muddy turn near the stream/i);
});


test('Sunday night closing scene uses the living-room environment described by its narration', () => {
  const ending = chapterOneStory['sunday-end'];
  assert.equal(ending.day, 'SUNDAY');
  assert.equal(ending.period, 'NIGHT');
  assert.equal(ending.background, 'living-room');
  assert.match(ending.text, /fan turns slowly above the living room/i);
  assert.match(ending.text, /Ajja’s newspaper is folded on the armrest/i);
});

test('guest-room arrival beats use the bedroom environment', () => {
  for (const id of ['settle-room', 'arrival-unpack', 'arrival-window', 'arrival-grandmother-routine']) {
    assert.equal(chapterOneStory[id].background, 'bedroom', id + ' takes place in Candy’s guest room');
  }
  assert.match(chapterOneStory['settle-room'].text, /guest room/i);
  assert.match(chapterOneStory['arrival-unpack'].text, /carry my bag upstairs.*wardrobe/i);
  assert.match(chapterOneStory['arrival-window'].text, /desk lamp|window/i);
});

test('Friday personal and family-call room scenes use the bedroom environment', () => {
  for (const id of ['friday-personal-evening', 'friday-personal-notebook', 'friday-amma-room', 'friday-amma-room-detail']) {
    assert.equal(chapterOneStory[id].background, 'bedroom', id + ' is staged in Candy’s guest room');
  }
  assert.match(chapterOneStory['friday-amma-room'].text, /old desk and the window that looks onto the garden/i);
  assert.match(chapterOneStory['friday-amma-room-detail'].text, /desk, the cupboard and the window/i);
});

test('Sunday quiet-rest scene uses the upstairs bedroom environment', () => {
  const rest = chapterOneStory['sunday-home-rest'];
  assert.equal(rest.background, 'bedroom');
  assert.match(rest.text, /quiet room upstairs/i);
  assert.match(rest.text, /fan turns above me/i);
});

test('important Romanised Kannada meaning is clear from nearby English', () => {
  assert.match(chapterOneStory['sunday-close-town'].text, /ondu uru andre angadigala patti matra alla/i);
  assert.match(chapterOneStory['sunday-close-town'].text, /A town is more than a list of shops/i);
  assert.match(chapterOneStory['sunday-morning'].text, /It is Sunday\. Shall we go out this morning/i);
  assert.match(chapterOneStory['saturday-task-choice'].text, /Which group would you like to join/i);
  assert.match(chapterOneStory['traffic-reply'].text, /Traffic is always part of this road/i);
});

 
test('Chapter One keeps repeated without-constructions under control', () => {
  assert.ok((source.match(/\bwithout\b/gi) ?? []).length <= 30,
    'avoid leaning on repeated without-phrasing when a direct sentence is clearer');
});


test('Chapter One screenplay tea-stall voices and Kannada spelling match the runtime guide', () => {
  const teaStart = screenplay.indexOf('## T04 — Tea stall (optional)');
  const teaEnd = screenplay.indexOf('## T05 — Ananya near the gate', teaStart);
  assert.ok(teaStart >= 0 && teaEnd > teaStart, 'the T04 tea-stall section must be present and bounded');
  const tea = screenplay.slice(teaStart, teaEnd);
  assert.doesNotMatch(tea, /\bRegular [12]\b/);
  assert.match(tea, /Shankar, a retired bus conductor/i);
  assert.match(tea, /Basavaraj, an auto-rickshaw driver/i);
  assert.ok(tea.includes('**Shankar:**'));
  assert.ok(tea.includes('**Basavaraj:**'));

  const callbackStart = screenplay.indexOf('[FUTURE CALLBACK PROPOSAL');
  const callbackEnd = screenplay.indexOf('## U05 — Closing image', callbackStart);
  assert.ok(callbackStart >= 0 && callbackEnd > callbackStart, 'the proposal block must be present and bounded');
  const callback = screenplay.slice(callbackStart, callbackEnd);
  assert.match(callback, /kaleyoke aytu/i);
  assert.doesNotMatch(callback, /\baaytu\b/i);

  const storyStart = screenplay.indexOf('# PROLOGUE — BEFORE THE STAY');
  const storyEnd = screenplay.indexOf('## Runtime story expansion addendum', storyStart);
  assert.ok(storyStart >= 0 && storyEnd > storyStart, 'the player-facing screenplay body must be bounded');
  const playerStory = screenplay.slice(storyStart, storyEnd);
  assert.doesNotMatch(playerStory, /\b(?:naanu|neenu|aaytu|aayta|aaytaa|hoogoona|beeda|saasive|kaanuttide)\b/i);
  assert.doesNotMatch(playerStory, /[\u0C80-\u0CFF]/);
  for (const sceneId of Object.keys(chapterOneStory)) {
    assert.ok(screenplay.includes(sceneId), `screenplay reconciliation must retain runtime scene ${sceneId}`);
  }
});
