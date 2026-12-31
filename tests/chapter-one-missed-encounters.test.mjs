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
        const specifier = match[2];
        const childUrl = new URL(specifier.endsWith('.ts') ? specifier : specifier + '.ts', moduleUrl);
        const childDataUrl = await compile(childUrl);
        javascript = javascript.replace(match[0], 'from ' + JSON.stringify(childDataUrl));
      }
      return 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
    })();
    cache.set(moduleUrl.href, pending);
    return pending;
  }

  const dataUrl = await compile(new URL('../' + path, import.meta.url));
  return import(dataUrl);
}

const storySource = await readFile(new URL('../src/story/chapter-1.ts', import.meta.url), 'utf8');
const storyJs = ts.transpileModule(storySource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const { chapterOneStory } = await import('data:text/javascript;base64,' + Buffer.from(storyJs).toString('base64'));

test('Sunday neighbour visits require an established introduction and never create one themselves', async () => {
  const progression = await loadModule('src/story/progression.ts');
  const choices = chapterOneStory['sunday-neighbour-walk'].choices;
  const state = {
    relationships: {},
    memories: { ananya: [], meera: [], devika: [] },
    flags: []
  };
  const unknown = progression.getAvailableChoices(choices, state);
  assert.deepEqual(unknown.map(choice => choice.next), ['sunday-evening', 'sunday-family-video-call']);

  state.flags.push('met-ananya', 'met-meera', 'met-devika');
  const known = progression.getAvailableChoices(choices, state);
  assert.deepEqual(known.map(choice => choice.next), [
    'sunday-ananya-personal', 'sunday-meera-personal', 'sunday-devika-personal',
    'sunday-evening', 'sunday-family-video-call'
  ]);
  for (const choice of known.slice(0, 3)) progression.applyChoiceEffects(state, choice.effects);
  assert.deepEqual(state.flags, ['met-ananya', 'met-meera', 'met-devika']);
  assert.equal(state.memories.ananya.length, 1);
  assert.equal(state.memories.meera.length, 1);
  assert.equal(state.memories.devika.length, 1);
});


test('Ananya’s first introduction is unavoidable on the Tuesday route', () => {
  const teaChoices = chapterOneStory['tuesday-tea'].choices;
  assert.deepEqual(teaChoices.map(choice => choice.next), ['tuesday-regulars', 'tuesday-ananya']);
  assert.equal(chapterOneStory['tuesday-regulars'].next, 'tuesday-regulars-chat');
  assert.equal(chapterOneStory['tuesday-regulars-chat'].next, 'tuesday-ananya');
  assert.ok(chapterOneStory['tuesday-ananya'].choices.every(choice =>
    choice.effects?.some(effect => effect.flag === 'met-ananya')
  ));
});

test('attending Saturday’s shared gathering records all three main neighbours as encountered', () => {
  const flags = chapterOneStory['saturday-arrival'].enterFlags;
  assert.ok(flags.includes('met-ananya'));
  assert.ok(flags.includes('met-meera'));
  assert.ok(flags.includes('met-devika'));
});

test('Friday Ananya recovery introduces her name when the Tuesday meeting was missed', () => {
  const beat = chapterOneStory['friday-garden-ananya'];
  assert.ok(beat.enterFlags.includes('met-ananya'));
  assert.match(beat.text, /Ajji greets her by name—Ananya/i);
});

test('Saturday gathering recovery names all three neighbours for a player who missed earlier meetings', () => {
  const arrival = chapterOneStory['saturday-arrival'];
  assert.ok(arrival.enterFlags.includes('met-ananya'));
  assert.ok(arrival.enterFlags.includes('met-meera'));
  assert.ok(arrival.enterFlags.includes('met-devika'));
  assert.match(arrival.text, /Ajja points out the three people organising the work/i);
  for (const name of ['Ananya', 'Meera', 'Devika']) assert.match(arrival.text, new RegExp(name));
  assert.match(arrival.text, /I recognise the faces I have met earlier in the week and can place the others now/i);
});

test('Meera’s later arc can begin after her first proper meeting happens on Sunday', async () => {
  const meera = await loadModule('src/story/arcs/meera.ts');
  const stats = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
  const event = meera.getMeeraArcEvent('MONDAY', 'MORNING', 'green-path', ['met-meera'], stats);
  assert.ok(event);
  assert.equal(event.id, 'meera-arc-path');
});

test('Devika’s later arc can begin after a Sunday or Saturday first meeting, without the Thursday folder event', async () => {
  const devika = await loadModule('src/story/arcs/devika.ts');
  const stats = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };
  const event = devika.getDevikaArcEvent('WEDNESDAY', 'EVENING', 'tea', ['met-devika'], stats);
  assert.ok(event);
  assert.equal(event.id, 'devika-arc-tea');
});

test('Ananya’s second-week arc recognises the same missed-encounter recovery flag', async () => {
  const source = await readFile(new URL('../src/story/arcs/ananya/week-02.ts', import.meta.url), 'utf8');
  assert.match(source, /!has\(f, 'met-ananya'\)/);
  assert.ok(chapterOneStory['sunday-neighbour-walk'].choices.some(choice =>
    choice.next === 'sunday-ananya-personal' &&
    choice.requiresFlag === 'met-ananya' &&
    choice.effects?.some(effect => effect.character === 'ananya' && effect.memory)
  ));
});


test('Sunday neighbour visits can be reached after either the family or solo lake outing', () => {
  const destinations = chapterOneStory['sunday-lakeside'].choices.map(choice => choice.next);
  assert.ok(destinations.includes('sunday-evening'));
  assert.ok(destinations.includes('sunday-neighbour-walk'));
});


test('the first proper Meera and Devika introductions record meeting flags across their available routes', () => {
  assert.ok(chapterOneStory['wednesday-meera-intro'].enterFlags.includes('met-meera'));
  assert.ok(chapterOneStory['thursday-devika-intro'].enterFlags.includes('met-devika'));
  assert.ok(chapterOneStory['wednesday-meera-intro'].choices.every(choice => choice.next));
  assert.equal(chapterOneStory['thursday-devika-intro'].next, 'thursday-devika-intro-response');
  assert.equal(chapterOneStory['thursday-devika-intro'].choices, undefined,
    'Devika’s two equivalent language replies should be carried in a continuous Candy response beat');
  assert.equal(chapterOneStory['thursday-devika-intro-response'].next, 'thursday-devika-chat');
});

test('Devika’s first meeting keeps the same familiarity total after the duplicate reply is consolidated', () => {
  const routes = chapterOneStory['thursday-encounter'].choices;
  assert.equal(routes.length, 2);
  const callOut = routes[0].effects.find(effect => effect.character === 'devika');
  const quiet = routes[1].effects.find(effect => effect.character === 'devika');
  assert.equal(callOut.changes.familiarity, 2);
  assert.equal(callOut.changes.trust, 1);
  assert.equal(quiet.changes.familiarity, 2);
  assert.equal(quiet.changes.respect, 1);
  assert.match(chapterOneStory['thursday-devika-intro'].text, /I’ve seen you around this week/i);
  assert.match(chapterOneStory['thursday-devika-intro-response'].text, /Howdu, avara maneyallee iddiini/i);
});


test('Saturday evening reflections remain coherent whether Candy attended the gathering or stayed home', () => {
  const home = chapterOneStory['saturday-evening-home'].text;
  const neighbourReflection = chapterOneStory['saturday-evening-neighbours'].text;
  const homeReflection = chapterOneStory['saturday-evening-home-reflection'].text;
  assert.match(home, /Ajja and Ajji fill in the parts I missed/);
  assert.match(home, /Ajji asks whether the lane feels a little more familiar now/);
  assert.match(home, /From what they describe, there was plenty/);
  assert.match(homeReflection, /It looks easy when you see them together now/);
  assert.doesNotMatch(home, /arriving at the gathering/);
  assert.match(chapterOneStory['saturday-end'].text, /I step out for a moment before dinner/);
  assert.match(chapterOneStory['saturday-end'].text, /smell of damp soil carries down the lane/);
  assert.doesNotMatch(chapterOneStory['saturday-end'].text, /I walk home with a little soil/);
  assert.match(neighbourReflection, /I ask what each of the three neighbours contributed/);
  assert.match(neighbourReflection, /Ajja says Ananya kept thinking about how the space would be used after the work was done/);
});



test('Saturday neighbour reflections remain coherent when all first meetings were missed', () => {
  const overview = chapterOneStory['saturday-evening-home-reflection'].text;
  const followup = chapterOneStory['saturday-evening-neighbours'].text;
  assert.match(overview, /the neighbours' names come up as Ajja and Ajji remember small moments/);
  assert.match(overview, /I realise I know only a fraction of what each person brought to it/);
  assert.equal((overview.match(/It looks easy when you see them together now/g) ?? []).length, 1);
  assert.doesNotMatch(overview, /Ananya thought about how the space would be used|Meera noticed people at work|Devika kept the jobs clear and fair/);
  assert.match(followup, /I ask what each of the three neighbours contributed/);
  assert.match(followup, /Ananya kept thinking about how the space would be used after the work was done/);
  assert.match(followup, /Meera noticed what people were doing and asked before taking photographs/);
  assert.match(followup, /Devika made sure the jobs were clear/);
  assert.doesNotMatch(followup, /what I have learned about the three neighbours this week/);
  assert.match(followup, /They describe small moments/);
});

test('the Saturday neighbour reflection choice matches its three-character response', () => {
  const choice = chapterOneStory['saturday-evening-home-reflection'].choices.find(item => item.next === 'saturday-evening-neighbours');
  assert.equal(choice?.label, 'Talk about what each neighbour brought to the gathering.');
});


test('Ananya’s optional Friday garden introduction records her meeting flag', () => {
  assert.ok(chapterOneStory['friday-garden-ananya'].enterFlags.includes('met-ananya'));
});


test('the Sunday family group call remains accessible after either lake or neighbourhood outings', () => {
  for (const id of ['sunday-home', 'sunday-home-kitchen', 'sunday-home-radio', 'sunday-home-rest', 'sunday-lakeside', 'sunday-neighbour-walk', 'sunday-ananya-personal', 'sunday-meera-personal', 'sunday-devika-personal']) {
    const beat = chapterOneStory[id];
    const choice = beat.choices?.find(item => item.next === 'sunday-family-video-call')
      ?? (beat.next === 'sunday-home-call-choice'
        ? chapterOneStory['sunday-home-call-choice'].choices.find(item => item.next === 'sunday-family-video-call')
        : undefined);
    assert.ok(choice, id + ' should preserve access to the family group call');
    assert.deepEqual(
      choice.effects.map(effect => effect.character).sort(),
      ['arjun', 'lakshmi', 'nandini', 'raghav']
    );
  }
});


test('Saturday task choices record contributions while the Sunday community callback follows attendance', async () => {
  const progression = await loadModule('src/story/progression.ts');
  const routes = [
    { scene: 'saturday-ananya', flag: 'saturday-contribution-ananya', character: 'ananya' },
    { scene: 'saturday-meera', flag: 'saturday-contribution-meera', character: 'meera' },
    { scene: 'saturday-devika', flag: 'saturday-contribution-devika', character: 'devika' }
  ];
  assert.equal(chapterOneStory['saturday-task-choice'].choices.length, 3);
  const attendanceFlags = chapterOneStory['saturday-arrival'].enterFlags;
  assert.ok(attendanceFlags.includes('attended-saturday-gathering'));
  for (const route of routes) {
    const choice = chapterOneStory['saturday-task-choice'].choices.find(item => item.next === route.scene);
    assert.ok(choice, route.scene + ' should remain one of the three actual task choices');
    assert.ok(choice.effects.some(effect => effect.flag === route.flag), route.scene + ' must record the contribution');
    assert.ok(choice.effects.some(effect => effect.character === route.character && effect.memory), route.scene + ' must preserve a character memory');
    const state = {
      relationships: { [route.character]: { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 } },
      memories: { [route.character]: [] },
      flags: [...attendanceFlags]
    };
    progression.applyChoiceEffects(state, choice.effects);
    assert.ok(state.flags.includes(route.flag));
    assert.equal(state.memories[route.character].length, 1);
    const sundayChoices = progression.getAvailableChoices(chapterOneStory['sunday-evening'].choices, state);
    assert.ok(sundayChoices.some(item => item.next === 'sunday-community-callback'),
      'attending the gathering should unlock one general community callback, not a task-specific prompt');
  }
});



test('every Week One scene and contextual callback is reachable with flags earned on the same route', async () => {
  const progression = await loadModule('src/story/progression.ts');
  const requiredFlags = new Set(
    Object.values(chapterOneStory)
      .flatMap(beat => (beat.choices ?? []).flatMap(choice =>
        [choice.requiresFlag, choice.requiresNotFlag].filter(Boolean)
      ))
  );
  const reachableScenes = new Set();
  const reachableCallbacks = new Set();
  const visitedStates = new Set();
  const queue = [{ id: 'prologue', flags: [] }];
  let cursor = 0;

  while (cursor < queue.length) {
    const current = queue[cursor++];
    const beat = chapterOneStory[current.id];
    assert.ok(beat, 'route points to a missing scene: ' + current.id);
    const flags = [...new Set([
      ...current.flags,
      ...(beat.enterFlags ?? []).filter(flag => requiredFlags.has(flag))
    ])].sort();
    const stateKey = current.id + '|' + flags.join(',');
    if (visitedStates.has(stateKey)) continue;
    visitedStates.add(stateKey);
    const state = { relationships: {}, memories: {}, flags };
    reachableScenes.add(current.id);

    const choices = progression.getAvailableChoices(beat.choices ?? [], state);
    if (choices.length) {
      for (const choice of choices) {
        if (choice.requiresFlag) reachableCallbacks.add(current.id + '|' + choice.requiresFlag);
        const nextFlags = [
          ...flags,
          ...(choice.effects ?? []).map(effect => effect.flag).filter(flag => flag && requiredFlags.has(flag))
        ];
        queue.push({ id: choice.next, flags: nextFlags });
      }
    } else if (beat.next) {
      queue.push({ id: beat.next, flags });
    }
  }

  assert.deepEqual(
    [...reachableScenes].sort(),
    Object.keys(chapterOneStory).sort(),
    'every authored scene must be reachable without bypassing contextual flag requirements'
  );
  for (const [id, beat] of Object.entries(chapterOneStory)) {
    for (const choice of beat.choices ?? []) {
      if (!choice.requiresFlag) continue;
      assert.ok(
        reachableCallbacks.has(id + '|' + choice.requiresFlag),
        id + ' contains a contextual callback that cannot be reached after earning ' + choice.requiresFlag
      );
    }
  }
});


test('Wednesday evening only offers the Meera conversation after Candy meets her', async () => {
  const progression = await loadModule('src/story/progression.ts');
  const choices = chapterOneStory['wednesday-evening'].choices;
  const meeraChoice = choices.find(choice => choice.next === 'wednesday-evening-detail');
  assert.equal(meeraChoice?.requiresFlag, 'met-meera');

  const missedState = { relationships: {}, memories: {}, flags: [] };
  const missedChoices = progression.getAvailableChoices(choices, missedState);
  assert.ok(!missedChoices.some(choice => choice.next === 'wednesday-evening-detail'));
  assert.ok(missedChoices.some(choice => choice.next === 'wednesday-evening-places'));

  const metState = { relationships: {}, memories: {}, flags: ['met-meera'] };
  const metChoices = progression.getAvailableChoices(choices, metState);
  assert.ok(metChoices.some(choice => choice.next === 'wednesday-evening-detail'));

  assert.equal(chapterOneStory['wednesday-meera-missed'].next, 'wednesday-afternoon');
  assert.match(chapterOneStory['wednesday-homecoming'].text, /morning outing helped me get my bearings/i);
  assert.match(chapterOneStory['wednesday-homecoming'].text, /old path she used to walk/i);
  assert.match(chapterOneStory['wednesday-homecoming'].text, /back gate has started catching/i);
  assert.doesNotMatch(chapterOneStory['wednesday-homecoming'].text, /path bending towards the flowering hedge|traffic fades behind the trees|noticed how people use the path at different times/i);
  assert.doesNotMatch(chapterOneStory['wednesday-homecoming'].text, /Meera|woman with a camera|photographer|watercourse|dog walker|children arguing/i);
  assert.match(chapterOneStory['wednesday-evening-places'].text, /describe the route I took and the small details that stayed with me/i);
});


test('Wednesday evening summaries stay accurate across both morning routes', () => {
  const places = chapterOneStory['wednesday-evening-places'].text;
  const meera = chapterOneStory['wednesday-evening-detail'].text;
  assert.match(places, /describe the route I took and the small details that stayed with me/i);
  assert.match(places, /main road is busiest before lunch/i);
  assert.doesNotMatch(places, /green strip behind the houses|flowering hedge|traffic faded|small square/i);
  assert.match(meera, /describe the walk and the route back towards the main road/i);
  assert.doesNotMatch(meera, /describe the path and the square/i);
  assert.match(meera, /I mention the photographer near the hedge/i);
  assert.match(chapterOneStory['wednesday-tell-meera'].text, /Meera olleya hudugi/i);
  assert.match(chapterOneStory['wednesday-tell-meera'].text, /asks whether she was working or taking pictures for herself/i);
  assert.doesNotMatch(places, /I have not gone in yet|bakery changes its display/i);
  assert.doesNotMatch(meera, /I have not gone in yet|bakery changes its display/i);
  assert.equal(chapterOneStory['wednesday-evening-places'].next, 'wednesday-evening-bakery');
  assert.equal(chapterOneStory['wednesday-tell-meera'].next, 'wednesday-evening-bakery');
  assert.equal(chapterOneStory['wednesday-evening-bakery'].next, 'wednesday-end');
  assert.match(chapterOneStory['wednesday-evening-bakery'].text, /I tell him I have not gone in yet/i);
  assert.match(chapterOneStory['wednesday-evening-bakery'].text, /Your grandmother knows which things are fresh/i);
});


test('Wednesday shared end-of-day summary does not assume the optional square route', () => {
  const summary = chapterOneStory['wednesday-end'].text;
  assert.match(summary, /green strip, the junction and the turns between the houses/i);
  assert.doesNotMatch(summary, /small square|watercourse/i);
});

test('Tuesday tea-stall visit is recorded whether Candy orders tea or declines it', () => {
  const choices = chapterOneStory['tuesday-tea'].choices;
  assert.equal(choices.length, 2);
  for (const choice of choices) {
    assert.ok(choice.effects?.some(effect => effect.flag === 'visited-tea-stall'));
    assert.ok(!choice.effects?.some(effect => effect.character === 'ananya'));
  }
  assert.doesNotMatch(chapterOneStory['tuesday-end'].text, /tea in my system/i);
  assert.doesNotMatch(chapterOneStory['tuesday-homecoming'].text, /the regulars/i);
});

test('Thursday rain route completes shopping before the Devika encounter and homecoming', () => {
  assert.equal(chapterOneStory['thursday-awning'].next, 'thursday-shopping');
  assert.equal(chapterOneStory['thursday-shopping'].next, 'thursday-market-chat');
  assert.equal(chapterOneStory['thursday-market-chat'].next, 'thursday-encounter');
  assert.match(chapterOneStory['thursday-list'].text, /small bunch of coriander/i);
  assert.match(chapterOneStory['thursday-shopping'].text, /smaller one is finished today/i);
  assert.match(chapterOneStory['thursday-market-chat'].text, /buy a small packet of mustard seeds/i);
  assert.match(chapterOneStory['thursday-homecoming'].text, /smaller jaggery packet was out of stock/i);
  assert.doesNotMatch(chapterOneStory['thursday-homecoming'].text, /folder slipped from her tote|Devika/i);
  assert.ok(chapterOneStory['thursday-home'].choices.some(choice => choice.next === 'thursday-devika-story'));
  assert.match(chapterOneStory['thursday-devika-story'].text, /Devika Menon/i);
  assert.equal(chapterOneStory['thursday-quiet'].next, 'thursday-end');
});


test('Sunday community callback is gated by Saturday attendance and stays within the attended gathering', () => {
  const callbackChoice = chapterOneStory['sunday-evening'].choices.find(item => item.next === 'sunday-community-callback');
  assert.equal(callbackChoice?.requiresFlag, 'attended-saturday-gathering');
  assert.ok(chapterOneStory['saturday-arrival'].enterFlags.includes('attended-saturday-gathering'));
  assert.equal(chapterOneStory['sunday-community-callback'].next, 'sunday-evening-followup');
  assert.match(chapterOneStory['sunday-community-callback'].text, /shared corner looked different by the time everyone finished on Saturday/i);
  assert.match(chapterOneStory['sunday-community-callback'].text, /Devika has a draft rota/i);
  assert.match(chapterOneStory['sunday-community-callback'].text, /check that the days still work for everyone/i);
  assert.doesNotMatch(chapterOneStory['sunday-community-callback'].text, /tea-stall|Tuesday|I will check with them tomorrow|I'll check the drain/i);
});


test('Tuesday homecoming does not claim Candy heard the tea-stall regulars when he declined tea', () => {
  const recap = chapterOneStory['tuesday-homecoming-veranda'].text;
  assert.match(recap, /describe the tea stall and how the owner offered me a drink/i);
  assert.doesNotMatch(recap, /owner recognising the family/i);
  assert.match(chapterOneStory['tuesday-end'].text, /recognise people as well as places/i);
  assert.doesNotMatch(chapterOneStory['tuesday-end'].text, /one new name to remember/i);
  assert.doesNotMatch(recap, /describe the tea stall and the men arguing/i);
  assert.match(recap, /The regulars have been arguing about the road for years/i);
});


test('Thursday shopping list is prepared before every route reaches the market', () => {
  const choices = chapterOneStory['thursday-morning'].choices;
  assert.deepEqual(choices.map(choice => choice.next), ['thursday-market', 'thursday-list', 'thursday-route']);
  assert.match(chapterOneStory['thursday-morning'].text, /List baredu ittiddiini/i);
  assert.match(chapterOneStory['thursday-morning'].text, /small bunch of coriander/i);
  assert.equal(chapterOneStory['thursday-list'].next, 'thursday-market');
  assert.match(chapterOneStory['thursday-list'].text, /reads it back: coffee powder, jaggery, mustard seeds and a small bunch of coriander/i);
  assert.equal(chapterOneStory['thursday-route'].next, 'thursday-market');
});


test('Friday closing narration stays true across the mutually exclusive morning choices', () => {
  const morning = chapterOneStory['friday-morning'].choices;
  assert.deepEqual(morning.map(choice => choice.next), ['friday-reading', 'friday-garden', 'friday-path']);
  assert.doesNotMatch(chapterOneStory['friday-end'].text, /a little reading, a walk, a few household jobs/i);
  assert.match(chapterOneStory['friday-end'].text, /ordinary rhythm of the house and the neighbourhood/i);
});


test('Saturday support choices keep their own memories without individual Sunday callback prompts', () => {
  const toolsChoice = chapterOneStory['saturday-team-choice'].choices.find(choice => choice.next === 'saturday-team-tools');
  assert.ok(toolsChoice?.effects?.some(effect => effect.flag === 'saturday-contribution-tools'));
  assert.match(chapterOneStory['saturday-team-tools'].text, /spare cloth from her tote and wraps it around her camera bag/i);

  const devikaChoice = chapterOneStory['saturday-task-choice'].choices.find(choice => choice.next === 'saturday-devika');
  assert.ok(devikaChoice?.effects?.some(effect => effect.flag === 'saturday-contribution-devika'));

  const listeningChoice = chapterOneStory['saturday-team-choice'].choices.find(choice => choice.next === 'saturday-team-listen');
  assert.ok(listeningChoice?.effects?.some(effect => effect.flag === 'saturday-contribution-listened'));
  assert.match(chapterOneStory['saturday-team-listen'].text, /lets the neighbour finish/i);

  const sundayChoices = chapterOneStory['sunday-evening'].choices;
  assert.ok(!sundayChoices.some(choice =>
    ['saturday-contribution-tools', 'saturday-contribution-devika', 'saturday-contribution-listened'].includes(choice.requiresFlag)
  ), 'individual contribution callbacks are deferred rather than exposed as separate veranda prompts');
  assert.match(chapterOneStory['sunday-community-callback'].text, /shared corner looked different by the time everyone finished on Saturday/i);
  assert.doesNotMatch(chapterOneStory['sunday-community-callback'].text, /spare cloth|two houses might still have been assigned the same plants|let somebody else take the lead/i);
});

test('Sunday neighbour visits are offered only after Candy has met each neighbour', () => {
  const walk = chapterOneStory['sunday-neighbour-walk'];
  for (const [id, flag] of [
    ['sunday-ananya-personal', 'met-ananya'],
    ['sunday-meera-personal', 'met-meera'],
    ['sunday-devika-personal', 'met-devika']
  ]) {
    const choice = walk.choices.find(option => option.next === id);
    assert.equal(choice?.requiresFlag, flag, id + ' must require its first-meeting flag');
    assert.ok(!choice?.effects?.some(effect => effect.flag === flag), id + ' must not invent the first meeting during a follow-up visit');
  }
});

test('Sunday Meera visit choice matches the studio scene and Friday notebook stays route-neutral', () => {
  const meeraChoice = chapterOneStory['sunday-neighbour-walk'].choices.find(choice => choice.next === 'sunday-meera-personal');
  assert.match(meeraChoice?.label ?? '', /Meera’s studio/i);
  assert.equal(chapterOneStory['sunday-meera-personal'].background, 'meera-studio');
  assert.match(chapterOneStory['friday-personal-notebook'].text, /first coffee on the veranda/i);
  assert.doesNotMatch(chapterOneStory['friday-personal-notebook'].text, /Ananya|Meera|Devika|shopkeeper|tea-stall owner/i);
});


test('Ananya’s lane WhatsApp group requires Candy to accept the invitation', () => {
  const invite = chapterOneStory['tuesday-ananya-task'];
  assert.equal(invite.choices.length, 2);
  assert.equal(invite.choices[0].next, 'tuesday-ananya-group-joined');
  assert.ok(invite.choices[0].effects?.some(effect => effect.flag === 'joined-lane-group'));
  assert.equal(invite.choices[1].next, 'tuesday-end');
  assert.ok(!invite.choices[1].effects?.some(effect => effect.flag === 'joined-lane-group'));
  assert.match(chapterOneStory['tuesday-ananya-group-joined'].text, /Ananya has added me to the lane group/i);
});


test('Friday notebook uses household moments available on every route', () => {
  const notebook = chapterOneStory['friday-personal-notebook'].text;
  assert.match(notebook, /first coffee on the veranda/i);
  assert.match(notebook, /the way the house changes after dinner/i);
  assert.doesNotMatch(notebook, /papers that slipped from her folder|photograph had permission|Ananya|Meera|Devika/i);
});


test('Friday notebook remains truthful when Candy misses optional shop and neighbour introductions', () => {
  const notebook = chapterOneStory['friday-personal-notebook'].text;
  assert.match(notebook, /first coffee on the veranda/i);
  assert.match(notebook, /Some things I joined; others I only noticed from the house/i);
  assert.doesNotMatch(notebook, /people I have encountered: the shopkeeper|tea-stall owner|Ananya|Meera|Devika/i);
  assert.doesNotMatch(notebook, /papers that slipped from her folder|photograph had permission/i);
});


test('Saturday stay-home routes do not send Candy back to the shared corner at evening', () => {
  for (const id of ['saturday-home-return-work', 'saturday-home-return-people', 'saturday-home-return-quiet']) {
    assert.equal(chapterOneStory[id].next, 'saturday-home-end', id + ' must remain on the stay-home route');
  }
  const homeEnd = chapterOneStory['saturday-home-end'];
  assert.equal(homeEnd.next, 'saturday-evening-home');
  assert.match(homeEnd.text, /tea Ajja brought back/i);
  assert.doesNotMatch(homeEnd.text, /I step out|pass the shared corner|Meera checks one last photograph/i);
  assert.equal(chapterOneStory['saturday-end'].next, 'saturday-evening-home');
  assert.match(chapterOneStory['saturday-end'].text, /When I pass the shared corner/i);
});

test('Saturday shared dinner conversation is route-neutral after the gathering recap', () => {
  const home = chapterOneStory['saturday-evening-home'].text;
  assert.match(home, /Ajja and Ajji fill in the parts I missed/);
  assert.match(home, /whether the lane feels a little more familiar now/);
  assert.match(home, /By evening, dinner is simple/i);
  assert.doesNotMatch(home, /step into a quieter house than the shared corner|quieter than the square/i);
  assert.match(home, /I say it does, though I'm still learning where I fit/i);
  assert.match(home, /the gathering was one busy morning/i);
  assert.doesNotMatch(home, /She asks how the gathering went|where to stand and when to speak/i);
});


test('Sunday family video call does not assume Candy visited optional Week One destinations', () => {
  const arjun = chapterOneStory['sunday-family-call-arjun'].text;
  assert.match(arjun, /tea stall is the town's most important landmark/i);
  assert.match(arjun, /getting used to the house and the lane/i);
  assert.doesNotMatch(arjun, /I tell him I have been there|the market, the green path|Saturday's neighbourhood gathering|finally meeting people/i);
  assert.equal(chapterOneStory['sunday-family-call-arjun'].next, 'sunday-family-call-amma');
});


test('all three principal neighbour introductions recover in Week Two if missed throughout Week One', async () => {
  const ananya = await loadModuleGraph('src/story/arcs/ananya.ts');
  const meera = await loadModule('src/story/arcs/meera.ts');
  const devika = await loadModule('src/story/arcs/devika.ts');
  const stats = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };

  const recoveries = [
    {
      event: ananya.getAnanyaArcEvent('TUESDAY', 'MORNING', 'ananya', [], stats, 2),
      id: 'ananya-first-meeting-recovery',
      completeFlag: 'ananya-ch1-w2-garden-complete',
      meetingFlag: 'met-ananya'
    },
    {
      event: meera.getMeeraArcEvent('MONDAY', 'MORNING', 'green-path', [], stats, 2),
      id: 'meera-first-meeting-recovery',
      completeFlag: 'meera-arc-1-complete',
      meetingFlag: 'met-meera'
    },
    {
      event: devika.getDevikaArcEvent('WEDNESDAY', 'EVENING', 'tea', [], stats, 2),
      id: 'devika-first-meeting-recovery',
      completeFlag: 'devika-arc-1-complete',
      meetingFlag: 'met-devika'
    }
  ];

  for (const recovery of recoveries) {
    assert.ok(recovery.event, recovery.id + ' should be offered after a missed Week One introduction');
    assert.equal(recovery.event.id, recovery.id);
    assert.equal(recovery.event.completeFlag, recovery.completeFlag);
    assert.ok(recovery.event.choices.length > 0);
    assert.ok(
      recovery.event.choices.every(choice => choice.effects?.some(effect => effect.flag === recovery.meetingFlag)),
      recovery.id + " must record the meeting regardless of the player's reply"
    );
  }
});

test('principal-neighbour first-meeting recovery does not appear during Week One', async () => {
  const ananya = await loadModuleGraph('src/story/arcs/ananya.ts');
  const meera = await loadModule('src/story/arcs/meera.ts');
  const devika = await loadModule('src/story/arcs/devika.ts');
  const stats = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };

  assert.equal(ananya.getAnanyaArcEvent('TUESDAY', 'MORNING', 'ananya', [], stats, 1), null);
  assert.equal(meera.getMeeraArcEvent('MONDAY', 'MORNING', 'green-path', [], stats, 1), null);
  assert.equal(devika.getDevikaArcEvent('WEDNESDAY', 'EVENING', 'tea', [], stats, 1), null);
});


test('missed first-meeting recoveries hand off to each neighbour’s next scheduled story stage', async () => {
  const ananya = await loadModuleGraph('src/story/arcs/ananya.ts');
  const meera = await loadModule('src/story/arcs/meera.ts');
  const devika = await loadModule('src/story/arcs/devika.ts');
  const stats = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };

  const followups = [
    {
      name: 'Ananya',
      selector: ananya.getAnanyaArcEvent,
      flags: ['met-ananya', 'ananya-ch1-w2-garden-complete'],
      day: 'SATURDAY',
      period: 'MORNING',
      location: 'square',
      expected: 'ananya-ch1-w2-square'
    },
    {
      name: 'Meera',
      selector: (day, period, location, flags, _stats, week) =>
        meera.getMeeraMainlineConsentEvent(day, period, location, flags, week),
      flags: ['met-meera', 'meera-arc-1-complete'],
      day: 'FRIDAY',
      period: 'MORNING',
      location: 'green-path',
      week: 3,
      expected: 'c2-47-meera-photo-consent'
    },
    {
      name: 'Devika',
      selector: devika.getDevikaArcEvent,
      flags: ['met-devika', 'devika-arc-1-complete'],
      day: 'THURSDAY',
      period: 'MORNING',
      location: 'market',
      expected: 'devika-arc-market'
    }
  ];

  for (const followup of followups) {
    const event = followup.selector(
      followup.day,
      followup.period,
      followup.location,
      followup.flags,
      stats,
      followup.week ?? 2
    );
    assert.ok(event, followup.name + ' should continue after the missed first-meeting recovery');
    assert.equal(event.id, followup.expected);
    assert.notEqual(event.id, followup.name.toLowerCase() + '-first-meeting-recovery');
  }
});

test('a completed Week Two first-meeting recovery is not replayed at its original recovery slot', async () => {
  const ananya = await loadModuleGraph('src/story/arcs/ananya.ts');
  const meera = await loadModule('src/story/arcs/meera.ts');
  const devika = await loadModule('src/story/arcs/devika.ts');
  const stats = { familiarity: 0, trust: 0, chemistry: 0, affection: 0, respect: 0 };

  assert.equal(
    ananya.getAnanyaArcEvent('TUESDAY', 'MORNING', 'ananya', ['met-ananya', 'ananya-ch1-w2-garden-complete'], stats, 2),
    null
  );
  assert.equal(
    meera.getMeeraArcEvent('MONDAY', 'MORNING', 'green-path', ['met-meera', 'meera-arc-1-complete'], stats, 2),
    null
  );
  assert.equal(
    devika.getDevikaArcEvent('WEDNESDAY', 'EVENING', 'tea', ['met-devika', 'devika-arc-1-complete'], stats, 2),
    null
  );
});

test('quiet Saturday garden memory does not promise an unimplemented Sunday tour', () => {
  const memory = chapterOneStory['saturday-evening-garden'].text;
  assert.match(memory, /The old patch is smaller now, but a few plants remain/i);
  assert.match(memory, /checks them when she goes out to hang the washing/i);
  assert.doesNotMatch(memory, /show me the corner in the morning|tomorrow morning/i);
});

test('Tuesday shop, tea-stall and Ananya introductions form one continuous route', () => {
  assert.equal(chapterOneStory['tuesday-shop'].next, 'tuesday-shop-chat');
  assert.equal(chapterOneStory['tuesday-shop-chat'].next, 'tuesday-shopkeeper-directions');
  assert.equal(chapterOneStory['tuesday-shopkeeper-directions'].next, 'tuesday-shop-followup');
  assert.equal(chapterOneStory['tuesday-shop-followup'].next, 'tuesday-tea');

  const [orderTea, declineTea] = chapterOneStory['tuesday-tea'].choices;
  assert.equal(orderTea.next, 'tuesday-regulars');
  assert.equal(declineTea.next, 'tuesday-ananya');
  assert.equal(chapterOneStory['tuesday-regulars'].next, 'tuesday-regulars-chat');
  assert.equal(chapterOneStory['tuesday-regulars-chat'].next, 'tuesday-ananya');
  assert.match(chapterOneStory['tuesday-regulars'].text, /Shankar/);
  assert.match(chapterOneStory['tuesday-regulars-chat'].text, /Basavaraj/);
});

test('Saturday evening family scenes retain their clock metadata and Sunday handoff', () => {
  const ids = [
    'saturday-evening-home',
    'saturday-evening-home-reflection',
    'saturday-evening-garden',
    'saturday-evening-neighbours'
  ];
  for (const id of ids) {
    const beat = chapterOneStory[id];
    assert.equal(beat.background, 'living-room', id + ' keeps the family setting');
    assert.equal(beat.day, 'SATURDAY', id + ' stays on Saturday');
    assert.equal(beat.period, 'EVENING', id + ' stays in the evening');
  }
  assert.equal(chapterOneStory['saturday-evening-home'].next, 'saturday-evening-home-reflection');
  assert.equal(chapterOneStory['saturday-evening-garden'].next, 'sunday-morning');
  assert.equal(chapterOneStory['saturday-evening-neighbours'].next, 'sunday-morning');
  assert.ok(chapterOneStory['saturday-evening-home-reflection'].choices.length > 0);
});

test('Thursday market directions are given once before Candy buys the mustard seeds', () => {
  const shopping = chapterOneStory['thursday-shopping'].text;
  const followup = chapterOneStory['thursday-market-chat'].text;
  assert.match(shopping, /points out the next shop/i);
  assert.match(followup, /follow the directions he gave me/i);
  assert.doesNotMatch(followup, /points out the shop where I can find mustard seeds/i);
  assert.equal(chapterOneStory['thursday-market-chat'].next, 'thursday-encounter');
});


test('Monday veranda choices lead to distinct conversations rather than duplicate neighbourhood exposition', () => {
  const changes = chapterOneStory['town-changes'].text;
  const neighbours = chapterOneStory.neighbours.text;
  assert.notEqual(changes, neighbours);
  assert.match(changes, /Give it a few days/);
  assert.match(neighbours, /small practical things/);
  assert.match(neighbours, /newcomers are included/i);
});


test('Saturday gathering dialogue respects every Friday attendance decision', () => {
  const ananyaTask = chapterOneStory['saturday-ananya'].text;
  assert.match(ananyaTask, /ninna ajji helidru, ninu belagge barabahudu anta/i);
  assert.doesNotMatch(ananyaTask, /ninna ajji helidru ninu sahaya maadtiiya anta/i);

  const supplies = chapterOneStory['saturday-morning'].choices.find(choice => choice.next === 'saturday-supplies');
  assert.equal(supplies?.label, 'Help Ajji pack the supplies, then join them.');
  assert.equal(chapterOneStory['saturday-supplies'].next, 'saturday-arrival');

  for (const id of ['friday-prepare', 'friday-undecided', 'friday-decline']) {
    assert.ok(chapterOneStory[id], id + ' must remain a valid Friday attendance outcome');
  }
  assert.ok(chapterOneStory['saturday-arrival-accepted']);
  assert.ok(chapterOneStory['saturday-arrival-undecided']);
  assert.ok(chapterOneStory['saturday-arrival-reconsidered']);
});


test('every Thursday market approach reaches Devika’s first introduction before Chapter Two', () => {
  const story = chapterOneStory;
  assert.deepEqual(story['thursday-morning'].choices.map(choice => choice.next), [
    'thursday-market', 'thursday-list', 'thursday-route'
  ]);
  assert.equal(story['thursday-list'].next, 'thursday-market');
  assert.equal(story['thursday-route'].next, 'thursday-market');
  assert.deepEqual(story['thursday-market'].choices.map(choice => choice.next), [
    'thursday-shopping', 'thursday-awning'
  ]);
  assert.equal(story['thursday-awning'].next, 'thursday-shopping');
  assert.equal(story['thursday-shopping'].next, 'thursday-market-chat');
  assert.equal(story['thursday-market-chat'].next, 'thursday-encounter');
  assert.deepEqual(story['thursday-encounter'].choices.map(choice => choice.next), [
    'thursday-devika-hello', 'thursday-devika-return'
  ]);
  assert.equal(story['thursday-devika-hello'].next, 'thursday-devika-response');
  assert.equal(story['thursday-devika-response'].next, 'thursday-devika-intro');
  assert.equal(story['thursday-devika-return'].next, 'thursday-devika-intro');
  assert.ok(story['thursday-devika-intro'].enterFlags.includes('met-devika'));
});
