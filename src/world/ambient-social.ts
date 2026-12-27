import type { LocationId } from '../story/types';
import { type WorldDay, type WorldPeriod } from './daily-loop';
import { resolveResidentCoPresence } from './resident-autonomy';
import type { PersonalActivityEvent } from './personal-activities';
import { getLatestSharedSocialMemory, type SocialMemoryState } from './social-memory';

export type AmbientSocialConversation = {
  id: string;
  groupId: string;
  topicId: string;
  dayIndex: number;
  period: WorldPeriod;
  locationId: LocationId;
  participantIds: readonly string[];
  visibility: 'public';
  text: string;
  joinEvent?: PersonalActivityEvent;
};

type JoinChoice = { label: string; response: string };

const MARKET_PAIR = ['ramesh-market-vendor', 'leela-market-vendor'] as const;
const GRANDPARENTS_PAIR = ['ajja', 'ajji'] as const;
const SQUARE_TRIO = ['ananya', 'meera', 'devika'] as const;
const YOUTH_TRIO = ['tara-nayak', 'isha-shetty', 'rohan-nayak'] as const;

const MARKET_MORNING_EXCHANGES = [
  'Ramesh: “The rain held off just long enough for the delivery.”\nLeela: “And the greens arrived before the sun got too strong. Good timing, aytu.”\nRamesh: “For once, everything reached the right stall.”',
  'Leela: “These curry leaves smell stronger today.”\nRamesh: “Fresh from the morning crates. The rain must have helped.”\nLeela: “Then I’ll keep the basket near the front.”',
  'Ramesh: “You have sorted the greens already?”\nLeela: “If I wait for customers, they’ll choose while I’m still tying the bundles.”\nRamesh: “Fair. My tomatoes could use the same discipline.”',
  'Leela: “The market feels busy before the heat arrives.”\nRamesh: “People know to come early. By afternoon, everyone wants to be somewhere cooler.”\nLeela: “Including us, if these baskets behave.”'
] as const;

const GRANDPARENTS_MORNING = [
  'Ajja: “The bus shelter finally has a roof that does not leak.”\nAjji: “You said that last week. It leaked on Tuesday.”\nAjja: “A small leak. Not a flood.”',
  'Ajja: “Did you see the cricket score?”\nAjji: “I saw you checking it before breakfast. The tea nearly went cold.”\nAjja: “I can do two things at once.”\nAjji: “You can. Remembering where you put the paper is the difficult part.”',
  'Ajji: “The clouds look heavy again.”\nAjja: “You say that every time you water the plants.”\nAjji: “Because you never notice the sky until it rains.”',
  'Ajja: “The old radio sounds clearer from this chair.”\nAjji: “That is because you finally stopped covering the speaker with the newspaper.”'
] as const;

const GRANDPARENTS_EVENING = [
  'Ajja: “That actor was in the film we watched years ago.”\nAjji: “You say that about every second actor.”\nAjja: “I have a good memory.”\nAjji: “For films. Not for where you kept your glasses.”',
  'Ajji: “The market had good tomatoes today.”\nAjja: “You bought enough for three meals.”\nAjji: “Then you can eat them for three meals.”',
  'Ajja: “I heard the bus route is changing again.”\nAjji: “You will read the whole notice twice and still ask me what it says.”',
  'Ajji: “You were humming that old song again.”\nAjja: “It came on the radio.”\nAjji: “It has been stuck in your head for forty years.”'
] as const;

const SQUARE_GROUP_EXCHANGES = [
  'Ananya: “If the bench stays here, people can still pass without stepping onto the grass.”\nMeera: “The light is better from this side. You can see the whole path.”\nDevika: “And have the people who use the path actually agreed to this version?”',
  'Meera: “The coffee at Corner Café was stronger today.”\nAnanya: “You say that every time you order filter coffee.”\nDevika: “Maybe it is stronger. You both review coffee more seriously than the square.”',
  'Devika: “Did either of you catch the last over?”\nAnanya: “Only the noise from the houses. I knew something happened.”\nMeera: “I got the best photo of the whole lane cheering at once.”'
] as const;

// These IDs are persistent save data. Keep each list aligned with its authored exchange list.
const MARKET_TOPIC_IDS = ['delivery-timing', 'fresh-curry-leaves', 'sorting-greens', 'morning-market-rush'] as const;
const GRANDPARENTS_MORNING_TOPIC_IDS = ['bus-shelter-roof', 'cricket-score', 'clouds-and-rain', 'radio-placement'] as const;
const GRANDPARENTS_EVENING_TOPIC_IDS = ['old-film', 'market-tomatoes', 'bus-route', 'old-song'] as const;
const SQUARE_TOPIC_IDS = ['bench-and-path', 'filter-coffee', 'cricket-photograph'] as const;
const YOUTH_TOPIC_IDS = ['game-rules', 'poster-and-music', 'match-and-snacks'] as const;

const YOUTH_GROUP_EXCHANGES = [
  'Rohan: “If we change the rules halfway through, it is not a rematch.”\nTara: “You changed them last time.”\nIsha: “Both of you are arguing about rules nobody wrote down.”\nRohan: “That is why I am writing them down now.”',
  'Tara hums a short melody under her breath.\nIsha: “That would work as a title card if the text had enough room.”\nRohan: “I came here for a game and somehow we are reviewing a poster.”\nTara: “You can help by choosing the music.”',
  'Rohan: “The match starts too early for anyone who wants breakfast first.”\nTara: “You say that because you are always late.”\nIsha: “I am only coming if someone brings snacks.”\nRohan: “Finally, a rule everyone can agree on.”'
] as const;

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

function allPresent(groups: readonly { residentIds: readonly string[] }[], participantIds: readonly string[]): boolean {
  return groups.some(group => participantIds.every(id => group.residentIds.includes(id)));
}

function variantIndex(items: readonly unknown[], dayIndex: number): number {
  return ((dayIndex % items.length) + items.length) % items.length;
}

export const AMBIENT_SOCIAL_LOCATIONS: readonly LocationId[] = ['market', 'home', 'square', 'cafe'];

const SOCIAL_MEMORY_CALLBACKS: Record<string, Record<string, string>> = {
  'market-regulars': {
    'market-ramesh-leela:delivery-timing': 'Leela: “The early delivery helped again.”\nRamesh: “You are going to make me responsible for the weather next.”',
    'market-ramesh-leela:fresh-curry-leaves': 'Ramesh: “The curry leaves sold quickly after you moved the basket.”\nLeela: “I told you people notice the fresh ones.”',
    'market-ramesh-leela:sorting-greens': 'Leela: “The greens were sorted before the first rush today.”\nRamesh: “I am trying not to let the tomatoes fall behind.”',
    'market-ramesh-leela:morning-market-rush': 'Ramesh: “Everyone came early again to beat the heat.”\nLeela: “Including you. You were here before me.”'
  },
  grandparents: {
    'grandparents-morning:bus-shelter-roof': 'Ajji: “The shelter roof held through the rain.”\nAjja: “I said the repair would hold.”',
    'grandparents-morning:cricket-score': 'Ajji: “You checked the score before breakfast again.”\nAjja: “I was only confirming what we discussed.”',
    'grandparents-morning:clouds-and-rain': 'Ajja: “The clouds did clear for a while.”\nAjji: “And then it rained, just as I said.”',
    'grandparents-morning:radio-placement': 'Ajji: “The radio sounds better from your chair now.”\nAjja: “Because I moved the newspaper.”',
    'grandparents-evening:old-film': 'Ajji: “You still remember that film differently.”\nAjja: “I still maintain I am right.”',
    'grandparents-evening:market-tomatoes': 'Ajja: “There are still tomatoes left from the market.”\nAjji: “Then you know what is for dinner.”',
    'grandparents-evening:bus-route': 'Ajji: “You read the bus notice twice again, did you?”\nAjja: “I wanted to be certain.”',
    'grandparents-evening:old-song': 'Ajja: “That song has been in my head all day.”\nAjji: “It has been in your head for forty years.”'
  },
  'square-friends': {
    'square-meera-devika-ananya:bench-and-path': 'Devika: “The path stayed clear after we moved the bench.”\nAnanya: “A little space makes more difference than people expect.”\nMeera: “And nobody had to move it twice.”',
    'square-meera-devika-ananya:filter-coffee': 'Meera: “I still think that coffee was stronger.”\nAnanya: “You say that every time.”\nDevika: “At least your review is consistent.”',
    'square-meera-devika-ananya:cricket-photograph': 'Meera: “I kept that photograph of everyone cheering.”\nAnanya: “You caught the whole lane at once.”\nDevika: “A rare moment of unanimous agreement.”'
  },
  'youth-friends': {
    'cafe-tara-isha-rohan:game-rules': 'Isha: “At least the rules are written down now.”\nRohan: “I said I would.”\nTara: “You left out the part where you lose.”',
    'cafe-tara-isha-rohan:poster-and-music': 'Tara: “I tried the title spacing you suggested.”\nIsha: “And there is room for the music credit this time.”\nRohan: “I am still waiting for my review of the poster.”',
    'cafe-tara-isha-rohan:match-and-snacks': 'Isha: “I brought snacks. I remembered the important rule.”\nRohan: “That was never an official rule.”\nTara: “It is now.”'
  }
};

function makeJoinEvent(
  conversationId: string,
  title: string,
  text: string,
  choices: readonly JoinChoice[]
): PersonalActivityEvent {
  return {
    id: 'ambient-social-join:' + conversationId,
    title,
    category: 'personal',
    completeFlag: 'ambient-social-joined:' + conversationId,
    text,
    choices: choices.map((choice, index) => ({
      label: choice.label,
      response: choice.response,
      flag: 'ambient-social-choice:' + conversationId + ':' + (index + 1)
    }))
  };
}

function conversation(
  ruleId: string,
  groupId: string,
  topicId: string,
  dayIndex: number,
  period: WorldPeriod,
  locationId: LocationId,
  participantIds: readonly string[],
  text: string,
  joinTitle: string,
  joinText: string,
  joinChoices: readonly JoinChoice[],
  socialMemories: SocialMemoryState
): AmbientSocialConversation {
  const id = 'ambient-social:' + ruleId + ':day-' + dayIndex;
  const previous = getLatestSharedSocialMemory(socialMemories, groupId, participantIds, dayIndex, period);
  const callback = previous ? SOCIAL_MEMORY_CALLBACKS[groupId]?.[previous.topicId] : undefined;
  return {
    id,
    groupId,
    topicId,
    dayIndex,
    period,
    locationId,
    participantIds,
    visibility: 'public',
    text: callback ? callback + '\n' + text : text,
    joinEvent: makeJoinEvent(id, joinTitle, joinText, joinChoices)
  };
}

/**
 * Resolve one deterministic, public NPC-to-NPC conversation from the authored
 * schedule. Overhearing is presentation-only. Joining is a separate,
 * optional, time-costed personal event; it records a journal entry but does
 * not alter player relationship statistics. Prior participant-only memories
 * are read from a separate ledger; this resolver remains pure.
 */
export function resolveAmbientSocialConversation(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  dayIndex: number,
  socialMemories: SocialMemoryState = { version: 1, records: [] }
): AmbientSocialConversation | null {
  const coPresence = resolveResidentCoPresence(day, period, flags, dayIndex);
  const presentGroups = coPresence.groups.filter(group => group.locationId === locationId);

  if (locationId === 'market' && period === 'MORNING' && allPresent(presentGroups, MARKET_PAIR)) {
    const index = variantIndex(MARKET_MORNING_EXCHANGES, dayIndex);
    return conversation(
      'market-ramesh-leela',
      'market-regulars',
      'market-ramesh-leela:' + MARKET_TOPIC_IDS[index],
      dayIndex,
      period,
      locationId,
      MARKET_PAIR,
      MARKET_MORNING_EXCHANGES[index],
      'A word with Ramesh and Leela',
      'You pause beside the produce stalls. Ramesh and Leela make room without stopping their work. You can add a thought, ask about the market or simply let them carry on.',
      [
        { label: 'Ask Ramesh how the rain affected the deliveries.', response: 'Ramesh checks the stacked crates. “We lost a little time, but nothing important. The early delivery made up for it.” Leela adds that the greens look better after a wet night.' },
        { label: 'Ask Leela what looks freshest today.', response: 'Leela points out the greens and curry leaves. “Take what you will use. Fresh does not mean you need to buy too much.” Ramesh nods from the next stall.' },
        { label: 'Tell them the market seems busier earlier these days.', response: '“People have learned,” Ramesh says. Leela laughs. “Or they have learned that I run out of patience after the sun gets hot.”' }
      ],
      socialMemories
    );
  }

  if (locationId === 'home' && period === 'MORNING' && allPresent(presentGroups, GRANDPARENTS_PAIR)) {
    const index = variantIndex(GRANDPARENTS_MORNING, dayIndex);
    return conversation(
      'grandparents-morning',
      'grandparents',
      'grandparents-morning:' + GRANDPARENTS_MORNING_TOPIC_IDS[index],
      dayIndex,
      period,
      locationId,
      GRANDPARENTS_PAIR,
      GRANDPARENTS_MORNING[index],
      'A morning conversation with Ajja and Ajji',
      'Ajja has folded the newspaper onto his lap while Ajji finishes sorting the breakfast things. They pause when you come closer, leaving room for you to join in.',
      [
        { label: 'Ask Ajja about the cricket score.', response: 'Ajja brightens and gives you the score from memory. Ajji corrects one detail without looking up. He insists the important part is that he remembered most of it.' },
        { label: 'Ask Ajji what she found at the market.', response: 'Ajji tells you which vegetables looked fresh and which ones she left behind. Ajja says she inspected every basket as if she were choosing a new car.' },
        { label: 'Tease them about who remembers things better.', response: 'Ajji answers immediately. Ajja takes a moment, then says he was allowing her to finish. Neither of them looks particularly convinced.' }
      ],
      socialMemories
    );
  }

  if (locationId === 'home' && period === 'EVENING' && allPresent(presentGroups, GRANDPARENTS_PAIR)) {
    const index = variantIndex(GRANDPARENTS_EVENING, dayIndex);
    return conversation(
      'grandparents-evening',
      'grandparents',
      'grandparents-evening:' + GRANDPARENTS_EVENING_TOPIC_IDS[index],
      dayIndex,
      period,
      locationId,
      GRANDPARENTS_PAIR,
      GRANDPARENTS_EVENING[index],
      'An evening conversation with Ajja and Ajji',
      'The radio is playing softly on the veranda. Ajja and Ajji are talking over it, comfortable enough to disagree without either needing to win.',
      [
        { label: 'Ask Ajja about the old film.', response: 'Ajja starts explaining the plot, including a detail that Ajji says he has remembered incorrectly. They continue the argument together, both smiling.' },
        { label: 'Ask Ajji about the plants on the veranda.', response: 'Ajji points out a new leaf and explains what she has changed in the watering routine. Ajja claims he noticed it first. She lets him have that one.' },
        { label: 'Ask what they are listening to.', response: 'Ajja names the song before the singer. Ajji supplies the singer, then remembers where they first heard it. The story takes longer than the song.' }
      ],
      socialMemories
    );
  }

  if (
    locationId === 'square' &&
    day === 'SATURDAY' &&
    period === 'AFTERNOON' &&
    has(flags, 'chapter-two-complete') &&
    has(flags, 'c2-shared-space-2-complete') &&
    ['met-ananya', 'met-meera', 'met-devika'].every(flag => has(flags, flag)) &&
    allPresent(presentGroups, SQUARE_TRIO)
  ) {
    const index = variantIndex(SQUARE_GROUP_EXCHANGES, dayIndex);
    return conversation(
      'square-meera-devika-ananya',
      'square-friends',
      'square-meera-devika-ananya:' + SQUARE_TOPIC_IDS[index],
      dayIndex,
      period,
      locationId,
      SQUARE_TRIO,
      SQUARE_GROUP_EXCHANGES[index],
      'A conversation at the square',
      'Ananya, Meera and Devika are talking near the edge of the square. They leave a little space as you approach, but the conversation was already going before you arrived.',
      [
        { label: 'Ask Meera about the photo she took of the lane.', response: 'Meera shows you the frame. Ananya spots a detail in the background, and Devika says the cheering was louder than the match commentary.' },
        { label: 'Ask Ananya whether the café coffee was worth the walk.', response: 'Ananya says it was, although Meera insists the cup she got was stronger. Devika declares that neither of them is qualified to review coffee before lunch.' },
        { label: 'Ask Devika whether she watched the match.', response: 'Devika says she caught the last over at a neighbour’s place. Ananya admits she only followed the score through the shouting, while Meera is still pleased with her photograph.' }
      ],
      socialMemories
    );
  }

  if (
    locationId === 'cafe' &&
    day === 'WEDNESDAY' &&
    period === 'EVENING' &&
    has(flags, 'chapter-two-complete') &&
    ['met-tara', 'met-isha', 'met-rohan'].every(flag => has(flags, flag)) &&
    allPresent(presentGroups, YOUTH_TRIO)
  ) {
    const index = variantIndex(YOUTH_GROUP_EXCHANGES, dayIndex);
    return conversation(
      'cafe-tara-isha-rohan',
      'youth-friends',
      'cafe-tara-isha-rohan:' + YOUTH_TOPIC_IDS[index],
      dayIndex,
      period,
      locationId,
      YOUTH_TRIO,
      YOUTH_GROUP_EXCHANGES[index],
      'A catch-up with Tara, Isha and Rohan',
      'Tara, Isha and Rohan have taken a table near the café window. They are comparing notes about college, games and whatever they are planning next. Rohan shifts his bag to make room.',
      [
        { label: 'Ask Rohan which game they are arguing about.', response: 'Rohan explains the rules, Tara immediately points out the part he has left out, and Isha asks whether either of them has considered writing the rules down first.' },
        { label: 'Ask Tara what she has been practising.', response: 'Tara taps the rhythm on the wall and describes the new transition. Isha starts thinking about how the event poster should look; Rohan asks whether the music will finish before the snacks do.' },
        { label: 'Ask Isha what she is working on outside class.', response: 'Isha mentions a small personal layout idea. Tara asks if it can use the new colour palette, and Rohan says he will judge it only after seeing whether the title is readable from across the square.' }
      ],
      socialMemories
    );
  }

  return null;
}

/**
 * Materialise the eligible conversations for a complete world window rather
 * than only the place Candy is visiting. This keeps off-screen NPC activity
 * deterministic and bounded to the four authored social locations.
 */
export function resolveAmbientSocialConversationsForWindow(
  day: WorldDay,
  period: WorldPeriod,
  flags: string[],
  dayIndex: number,
  socialMemories: SocialMemoryState = { version: 1, records: [] }
): AmbientSocialConversation[] {
  return AMBIENT_SOCIAL_LOCATIONS
    .map(locationId => resolveAmbientSocialConversation(day, period, locationId, flags, dayIndex, socialMemories))
    .filter((event): event is AmbientSocialConversation => event !== null);
}


/** Whether the current public conversation still offers its one optional join. */
export function canJoinAmbientConversation(
  event: AmbientSocialConversation | null,
  flags: readonly string[]
): boolean {
  const completeFlag = event?.joinEvent?.completeFlag;
  return Boolean(event?.joinEvent && (!completeFlag || !flags.includes(completeFlag)));
}
