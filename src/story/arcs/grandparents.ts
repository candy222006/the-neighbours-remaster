import type { CharacterKey, ChoiceEffect, LocationId, RelationshipStats } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import type { CharacterArcEvent, CharacterArcChoice } from './types';

type GrandparentKey = 'ajja' | 'ajji';

function effects(character: GrandparentKey, changes: Partial<RelationshipStats>, memory: string, flag: string): ChoiceEffect[] {
  return [{ character, changes, memory, flag }];
}

function scene(
  id: string,
  character: GrandparentKey,
  speaker: string,
  title: string,
  locationId: LocationId,
  completeFlag: string,
  text: string,
  choices: CharacterArcChoice[],
  ending?: string
): CharacterArcEvent {
  return { id, character: character as CharacterKey, speaker, title, locationId, completeFlag, text, choices, ending };
}

const has = (flags: string[], flag: string): boolean => flags.includes(flag);

export function getAjjaArcEvent(day: WorldDay, period: WorldPeriod, locationId: LocationId, flags: string[]): CharacterArcEvent | null {
  const key: GrandparentKey = 'ajja';
  if (!has(flags, 'ajja-arc-1-complete')) {
    if (day !== 'MONDAY' || period !== 'AFTERNOON' || locationId !== 'lake') return null;
    return scene('ajja-arc-walk', key, 'Srinivasa', 'A walk without errands', 'lake', 'ajja-arc-1-complete',
      'Ajja is standing near the edge of the lakeside path with a small notebook tucked beneath his arm. He has marked two places where rainwater has washed soil across the stones. “Summane nadeyona anta bande,” he says, noticing me looking at the notebook. “I was only going for a walk. Then I saw this, and I thought I should write it down before I forgot.” He turns a page. There are short notes about a loose paving stone, a branch hanging too low and a stretch of path that becomes slippery after rain. “People ask me about these things because I have lived here a long time. I do not mind helping. But sometimes I start the walk with one plan and come back with six jobs in my head.” He closes the notebook. “Retirement is supposed to give you time. Somehow everyone else keeps finding uses for it.”',
      [
        { label: 'Ask what he enjoys about the walk when he is not checking anything.', response: '“The quiet. The water before the town gets busy. Sometimes I remember to look at it properly.”', effects: effects(key, { familiarity: 1, trust: 1 }, 'Candy asked Srinivasa about the pleasure he takes in his own lakeside walks, beyond the small repairs he notices.', 'ajja-arc-enjoy-walk') },
        { label: 'Offer to help him sort the notes into what actually needs attention.', response: '“That would help. Not every loose stone needs a committee meeting. Some things can simply wait.”', effects: effects(key, { respect: 1, familiarity: 1 }, 'Candy offered practical help separating urgent neighbourhood concerns from minor observations.', 'ajja-arc-sort-notes') },
        { label: 'Suggest he leave the notebook at home for one walk this week.', response: '“Howdu, maybe I should. I can walk without carrying the whole lane in my pocket.”', effects: effects(key, { trust: 1, respect: 1 }, 'Candy encouraged Srinivasa to protect some time for himself instead of treating every walk as an errand.', 'ajja-arc-own-time') }
      ]);
  }
  if (!has(flags, 'ajja-arc-2-complete')) {
    if (day !== 'THURSDAY' || period !== 'MORNING' || locationId !== 'home') return null;
    const callback = has(flags, 'ajja-arc-enjoy-walk') ? 'He has left a blank page for things he notices simply because they interest him.'
      : has(flags, 'ajja-arc-own-time') ? 'The notebook is still on the table. He has not taken it on every walk.'
      : 'The notes are now divided into “needs attention” and “can wait”.';
    return scene('ajja-arc-notebook', key, 'Srinivasa', 'The things that can wait', 'home', 'ajja-arc-2-complete',
      'Ajja is at the dining table with his notebook open beside the newspaper. ' + callback + ' He has crossed out a few items and circled only two. “A man from the next lane asked me yesterday whether I could speak to someone about the drain cover. I told him I would look at it on Friday.” He taps the page. “I can do that. But I do not have to take responsibility for every small thing people mention. Adannella naane nodikollabekilla.” He seems slightly amused by the discovery, as though he is hearing himself say it for the first time. “I was used to being the person who knew whom to call. It became a habit. Useful, mostly. But a habit can become a timetable if you are not careful.”',
      [
        { label: 'Tell him choosing what to help with makes the help more meaningful.', response: '“That is a sensible way to put it. If I say yes to everything, I am not really choosing anything.”', effects: effects(key, { trust: 1, respect: 1 }, 'Candy affirmed Srinivasa’s decision to choose his commitments rather than accept every request automatically.', 'ajja-arc-choose') },
        { label: 'Ask whether there is something he wants to do with the time he is keeping free.', response: '“I have been meaning to read that book I bought last year. It is still waiting beside the bed.”', effects: effects(key, { familiarity: 1, trust: 1 }, 'Candy asked Srinivasa about interests and plans he wants to make room for in retirement.', 'ajja-arc-book') },
        { label: 'Suggest he can help with the drain cover on Friday and still keep the rest of the day his own.', response: '“Exactly. One thing, properly done. The rest can wait until somebody else is available.”', effects: effects(key, { respect: 1 }, 'Candy supported a practical boundary that lets Srinivasa remain helpful without surrendering his day.', 'ajja-arc-balance') }
      ]);
  }
  if (!has(flags, 'ajja-arc-3-complete')) {
    if (day !== 'FRIDAY' || period !== 'AFTERNOON' || locationId !== 'lake') return null;
    const callback = has(flags, 'ajja-arc-book') ? 'He tells me he read a few pages of the book before coming out.'
      : has(flags, 'ajja-arc-balance') ? 'He dealt with the drain cover question and left the rest of the list at home.'
      : 'He has brought the notebook, but only the page with the two useful notes is marked.';
    return scene('ajja-arc-route', key, 'Srinivasa', 'A route for more than one pace', 'lake', 'ajja-arc-3-complete',
      'Ajja is walking a shorter section of the path with a folded sheet of paper in his hand. ' + callback + ' A neighbour who sometimes joins the walk mentioned that the uneven stones near the far bend are difficult on some days. Ajja had always thought of that stretch as the best part because it is quiet and shaded. “I was planning the route around what I like. Nanage ishtavaada daari ellarigu sarihogutte antilla. That is not wrong, but it is not the only way to walk.” He shows me two possible loops: one longer, one that stays close to the smoother path. “I could mark both. People can choose. I do not need to decide what counts as a proper walk for everybody.”',
      [
        { label: 'Mark the shorter loop clearly as an equal option.', response: '“Yes. Not the lesser route. Just a different one. That distinction matters.”', effects: effects(key, { respect: 1, trust: 1 }, 'Candy encouraged Srinivasa to make the shorter lakeside route a fully valid option.', 'ajja-arc-short-loop') },
        { label: 'Ask the other walkers what would make the path comfortable for them.', response: '“I should ask before drawing the final map. I have spent enough years assuming I already know.”', effects: effects(key, { trust: 1, familiarity: 1 }, 'Candy suggested that Srinivasa include the other walkers in deciding how the route should work.', 'ajja-arc-ask-walkers') },
        { label: 'Keep both loops, but note where the longer path becomes uneven.', response: '“That is practical. People can decide how far they want to go and what they feel comfortable with that day.”', effects: effects(key, { respect: 1 }, 'Candy helped Srinivasa make the walking route clearer without removing the path he personally enjoys.', 'ajja-arc-two-loops') }
      ]);
  }
  if (!has(flags, 'ajja-arc-4-complete')) {
    if (day !== 'SUNDAY' || period !== 'AFTERNOON' || locationId !== 'lake') return null;
    const callback = has(flags, 'ajja-arc-short-loop') || has(flags, 'ajja-arc-ask-walkers')
      ? 'The shorter loop is marked clearly, and the people who use it have had a say in the route.'
      : 'Both loops are on the page, with the uneven stretch marked so nobody is surprised by it.';
    return scene('ajja-arc-close', key, 'Srinivasa', 'Keeping an afternoon for yourself', 'lake', 'ajja-arc-4-complete',
      'Ajja folds the route sheet and slips it into his pocket. ' + callback + ' He has dealt with the drain-cover question, but the rest of the notebook is still at home. “I thought retirement would feel like a long holiday. It does not. There are always people, small responsibilities and things that need attention.” He watches a pair of walkers take the shorter path. “But I am learning that being useful is one part of a life, not the whole thing.” He asks whether I would like to join him for a walk some Sunday. Not as an errand or a favour—just a walk, at whichever pace suits us. “If you are busy, another time. The path will still be here. Patti illa, kelasavoo illa—summane nadeyona.”',
      [
        { label: 'Tell him you would like to join him another Sunday.', response: '“Good. We will go without a list. I cannot promise I will not notice anything, but I can try not to write it down.”', effects: effects(key, { familiarity: 1, trust: 1 }, 'Candy accepted Srinivasa’s invitation to share a future walk for its own sake.', 'ajja-arc-walk-invite') },
        { label: 'Tell him you like that he is making time for things he enjoys.', response: '“So do I. It took me long enough to remember that I am allowed to.”', effects: effects(key, { respect: 1, trust: 1 }, 'Candy recognised Srinivasa’s effort to make room for personal interests alongside his helpfulness.', 'ajja-arc-own-life') }
      ], has(flags, 'ajja-arc-own-time') ? 'time-reclaimed' : 'shared-route');
  }
  return null;
}

export function getAjjiArcEvent(day: WorldDay, period: WorldPeriod, locationId: LocationId, flags: string[], week: number = 1): CharacterArcEvent | null {
  const key: GrandparentKey = 'ajji';
  if (!has(flags, 'ajji-arc-1-complete')) {
    if (day !== 'TUESDAY' || period !== 'AFTERNOON' || locationId !== 'market') return null;
    return scene('ajji-arc-cuttings', key, 'Saraswathi', 'A few plants of her own', 'market', 'ajji-arc-1-complete',
      'Ajji is standing beside a stall with a small paper list folded in her hand. There are vegetables in one bag and two little plant pots in the other. “I came for coriander and came back looking at these,” she says, lifting one pot. “The veranda has space for a few more things if I move the old stand.” She has been thinking about a small exchange of cuttings with a couple of neighbours. Not a large event, just a table where people can leave a healthy cutting and take one home. “I like growing things. I also like giving them away. But I do not want to turn it into another responsibility where everyone expects me to organise the whole thing. Idu chennagide alva? Aadare ellavannoo naane nodikolloke aagalla.” She looks at the plants again. “Swalpa swalpa. A small start is enough.”',
      [
        { label: 'Ask which plants she would like to grow for herself first.', response: '“Jasmine, definitely. And something useful for the kitchen. I should choose what I enjoy before I start planning for everyone else.”', effects: effects(key, { familiarity: 1, trust: 1 }, 'Candy asked Saraswathi to put her own gardening interests first when choosing the new plants.', 'ajji-arc-own-plants') },
        { label: 'Suggest keeping the exchange small and letting others bring what they have.', response: '“That is the idea. I can offer a few cuttings without becoming the person responsible for every pot.”', effects: effects(key, { respect: 1, trust: 1 }, 'Candy supported Saraswathi’s idea of a shared plant exchange with clear, manageable boundaries.', 'ajji-arc-small-exchange') },
        { label: 'Offer to help her carry the pots home and find a place for them.', response: '“You can carry the light one. I know exactly where the other two are going.”', effects: effects(key, { familiarity: 1, respect: 1 }, 'Candy offered practical help with Saraswathi’s new plants.', 'ajji-arc-carry-pots') }
      ]);
  }
  if (!has(flags, 'ajji-arc-2-complete')) {
    if (day !== 'THURSDAY' || period !== 'AFTERNOON' || locationId !== 'market') return null;
    const callback = has(flags, 'ajji-arc-own-plants') ? 'She has chosen a jasmine cutting and one kitchen herb she has wanted to grow again.'
      : has(flags, 'ajji-arc-small-exchange') ? 'She has written down two simple rules: bring a healthy cutting, and take only what you can care for.'
      : 'The new pots are on the veranda now, and she has kept the exchange list short.';
    return scene('ajji-arc-boundary', key, 'Saraswathi', 'A small exchange, not another job', 'market', 'ajji-arc-2-complete',
      'Ajji is back at the market with her list, but she has crossed out several things. ' + callback + ' A neighbour heard about the plant exchange and suggested that Ajji should collect everyone’s plants, label them and keep track of who takes what. “That sounds like a very efficient way to make a pleasant idea tiring,” she says. “Ayyo, gida hanchodu olleyadu. Aadare adara javabdari nannade aagabaradu.” She is happy to help people get started, but she does not want to become responsible for every plant after it leaves the table. “If someone takes a cutting, they should decide where it goes and how to look after it. I can share what I know. I cannot do the growing for them.”',
      [
        { label: 'Keep the exchange informal and let each person care for their own plant.', response: '“Exactly. I can give advice if someone asks. I do not need a register and a timetable.”', effects: effects(key, { trust: 1, respect: 1 }, 'Candy supported Saraswathi in keeping the plant exchange informal and shared.', 'ajji-arc-informal') },
        { label: 'Suggest a small note with the plant name and basic care tips.', response: '“A little note is useful. That is sharing knowledge, not taking responsibility for the plant.”', effects: effects(key, { familiarity: 1, respect: 1 }, 'Candy suggested a practical way for Saraswathi to share plant knowledge without managing other people’s plants.', 'ajji-arc-care-note') },
        { label: 'Ask what she would like the exchange to feel like when it is working well.', response: '“Easy. People stop for a few minutes, talk about what grows in their homes, and leave with something small. That is enough.”', effects: effects(key, { trust: 1, familiarity: 1 }, 'Candy asked Saraswathi to define the atmosphere she wants rather than the tasks she could take on.', 'ajji-arc-feeling') }
      ]);
  }
  if (!has(flags, 'ajji-arc-3-complete')) {
    if (day !== 'SATURDAY' || period !== 'AFTERNOON' || locationId !== 'market') return null;
    const callback = has(flags, 'ajji-arc-care-note') ? 'A few cuttings have small handwritten care notes beside them.'
      : has(flags, 'ajji-arc-informal') ? 'There is no register, only a few healthy cuttings arranged on the table.'
      : 'The table is simple, with enough space for people to talk without forming a queue.';
    return scene('ajji-arc-exchange', key, 'Saraswathi', 'What to share and what to keep', 'market', 'ajji-arc-3-complete',
      'The little plant exchange is happening beside the market stall. ' + callback + ' Ajji has brought several rooted cuttings, but she has kept one jasmine plant back for the veranda. A neighbour asks whether she can have that one too. Ajji smiles and shakes her head gently. “Idu maatra nannadu. Hoo bidovaregoo kaaytini. This one is staying with me. I have been waiting for it to flower.” She does not sound guilty. She has spent years making sure everyone in the house has what they need; this small project is teaching her that sharing does not mean giving away every thing she likes. She hands over another cutting and explains how much sunlight it prefers.',
      [
        { label: 'Tell her it is good to keep something she has been looking forward to.', response: '“I am keeping that one. I can share the others and still have a plant that is only mine.”', effects: effects(key, { trust: 1, respect: 1 }, 'Candy affirmed Saraswathi’s choice to keep a plant she especially wanted for herself.', 'ajji-arc-keep-jasmine') },
        { label: 'Ask how she decided which cuttings were ready to share.', response: '“The roots are strong enough. If I give away a weak cutting just to be generous, it may not survive. Better to wait.”', effects: effects(key, { familiarity: 1, respect: 1 }, 'Candy asked Saraswathi about the care and judgement behind sharing her plants.', 'ajji-arc-ready-cuttings') },
        { label: 'Offer to help her explain the care notes to someone who is new to plants.', response: '“You can help with that one. Start with the sunlight. People always forget to ask where the plant will live.”', effects: effects(key, { familiarity: 1, trust: 1 }, 'Candy helped Saraswathi share practical gardening knowledge during the exchange.', 'ajji-arc-share-knowledge') }
      ]);
  }
  if (!has(flags, 'ajji-arc-4-complete')) {
    if (week < 3 || day !== 'SUNDAY' || period !== 'EVENING' || locationId !== 'home') return null;
    const callback = has(flags, 'ajji-arc-keep-jasmine') ? 'The jasmine she kept is on the veranda, in the place she chose for it.'
      : has(flags, 'ajji-arc-ready-cuttings') ? 'She has a small tray ready for the next exchange, with only the cuttings that have rooted properly.'
      : 'The exchange went smoothly, and she has kept the care notes for the next time.';
    const closingScene = scene('ajji-arc-close', key, 'Saraswathi', 'A corner that belongs to her', 'home', 'ajji-arc-4-complete',
      'Ajji is on the veranda, checking the new arrangement of pots. ' + callback + ' The exchange was small. A few people brought cuttings, a few took them home, and nobody needed a list of duties. She seems pleased by how ordinary it felt. “I have always liked keeping plants. I think I had started treating it like one more thing to finish before the day was done.” She adjusts a pot and steps back. “Now I want to keep a little time for it because I enjoy it. Not because someone needs me to. Idakke swalpa samaya idtini.” She asks whether I would like to help her choose another plant next week. She is already thinking about where it might go.',
      [
        { label: 'Tell her you would like to help choose the next plant.', response: '“Then we will look properly. No rushing, and no buying something just because it is pretty.”', effects: effects(key, { familiarity: 1, trust: 1 }, 'Candy accepted Saraswathi’s invitation to share a future gardening outing.', 'ajji-arc-next-plant') },
        { label: 'Tell her the veranda feels more like her space now.', response: '“It does. A small corner, but I can look at it and know I chose every pot there.”', effects: effects(key, { respect: 1, trust: 1 }, 'Candy recognised Saraswathi’s effort to make room for a personal interest of her own.', 'ajji-arc-own-space') }
      ], has(flags, 'ajji-arc-own-plants') ? 'garden-kept-personal' : 'shared-garden');
    closingScene.advancesTime = false;
    return closingScene;
  }
  return null;
}

export function getGrandparentCharacterArcEvent(day: WorldDay, period: WorldPeriod, locationId: LocationId, flags: string[], week: number = 1): CharacterArcEvent | null {
  return getAjjaArcEvent(day, period, locationId, flags)
    ?? getAjjiArcEvent(day, period, locationId, flags, week);
}


export function getAjjiChapterTwoEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  const key: GrandparentKey = 'ajji';
  if (
    week < 2 ||
    locationId !== 'home' ||
    period !== 'EVENING' ||
    !['TUESDAY', 'WEDNESDAY', 'FRIDAY'].includes(day) ||
    has(flags, 'c2-ajji-cuttings-complete')
  ) return null;

  const plantHistory = has(flags, 'ajji-arc-3-complete')
    ? 'The market exchange has already happened, and the jasmine she kept for the veranda is still there. The cutting for the square is a different one.'
    : has(flags, 'ajji-arc-2-complete')
      ? 'She has already decided that the exchange should stay small and that people should take only what they can care for.'
      : has(flags, 'ajji-arc-1-complete')
        ? has(flags, 'ajji-arc-own-plants')
          ? 'She has kept a jasmine and a kitchen herb for herself before deciding what else she can share.'
          : 'She has already chosen a few cuttings she is comfortable sharing.'
        : 'She is still deciding which cuttings she can spare without emptying her own pots.';

  return scene(
    'c2-ajji-cuttings',
    key,
    'Saraswathi',
    'A few cuttings, no committee',
    'home',
    'c2-ajji-cuttings-complete',
    'Ajji has put three small cuttings on the veranda table. One is in a glass of water, another is wrapped in a damp cloth, and the third is already in a small pot with fresh soil. She checks the leaves before deciding where each one should go. ' +
      plantHistory +
      ' “This one is doing well. The other one needs another day.” She asks whether I want a cutting, but says I should take it only if I actually want to look after it. She does not want a plant to become another obligation. I ask whether she gives them away often. “When I have enough. I do not cut a plant just because someone asks once.” She likes seeing a plant settle into a new pot and may ask how it is doing later, but she will not come to inspect it. ' +
      'The conversation turns to the square. She has heard people are discussing the shade and the bench. Plants might make one corner pleasant, but they also take up space and need water. “I can look after the plants here because I know where they are. I can move them when the light changes. The square is different.” She might offer one small cutting if residents choose a suitable place and someone genuinely agrees to care for it; she will not promise daily watering or bring several pots to make the place look finished. She points to the strongest roots and explains the light it needs. “Maybe one for the square, if there is a place and someone has actually agreed to look after it. Not because an empty corner makes people uncomfortable.” She adds that the tree already gives useful shade. If I cannot look after a plant, I should not take one; I can enjoy hers without owning one. ' +
      'Ajja passes through and asks whether the plants are being given away again. Ajji says only one, and only if I want it. He admits he once forgot to water a cutting. “I remember,” she says, which is why she has not offered him another. They laugh. She returns the remaining cuttings to their usual place. The square layout remains undecided, and she has not joined a committee or promised public maintenance.',
    [
      {
        label: 'Accept the cutting and look after it at home.',
        response: 'Ajji wraps the roots carefully and explains where to place it for the first few days. She gives me the basic care information, without assigning a daily schedule.',
        effects: effects(key, {}, 'Candy accepted one of Ajji’s cuttings as a personal household detail, separate from any public-square planting.', 'c2-ajji-personal-cutting-accepted')
      },
      {
        label: 'Leave the cutting with Ajji.',
        response: 'Ajji puts it back in its pot without disappointment. “You can enjoy looking at mine without owning one.”',
        effects: effects(key, {}, 'Candy declined Ajji’s cutting because he was unsure he could care for it; Ajji was perfectly comfortable keeping it.', 'c2-ajji-personal-cutting-declined')
      }
    ]
  );}
