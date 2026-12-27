import type { LocationId } from '../story/types';
import { peopleAt, type WorldDay, type WorldPeriod } from './daily-loop';
import type { PersonalActivityEvent } from './personal-activities';

export type AmbientSocialConversation = {
  id: string;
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
  'Meera: “I caught the shadow of the rain tree across the noticeboard.”\nAnanya: “That would make a lovely picture, but the date still needs to be readable.”\nDevika: “Good. We have managed to discuss a noticeboard without creating a committee.”',
  'Ananya: “The first layout looked neat until people started walking through it.”\nMeera: “That is usually when a place tells you what it needs.”\nDevika: “As long as nobody decides on behalf of the people who use it.”'
] as const;

const YOUTH_GROUP_EXCHANGES = [
  'Rohan: “If we change the rules halfway through, it is not a rematch.”\nTara: “You changed them last time.”\nIsha: “Both of you are arguing about rules nobody wrote down.”\nRohan: “That is why I am writing them down now.”',
  'Tara hums a short melody under her breath.\nIsha: “That would work as a title card if the text had enough room.”\nRohan: “I came here for a game and somehow we are reviewing a poster.”\nTara: “You can help by choosing the music.”',
  'Rohan: “The match starts too early for anyone who wants breakfast first.”\nTara: “You say that because you are always late.”\nIsha: “I am only coming if someone brings snacks.”\nRohan: “Finally, a rule everyone can agree on.”'
] as const;

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

function allPresent(present: Set<string>, participantIds: readonly string[]): boolean {
  return participantIds.every(id => present.has(id));
}

function variant<T>(items: readonly T[], dayIndex: number): T {
  const index = ((dayIndex % items.length) + items.length) % items.length;
  return items[index];
}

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
  dayIndex: number,
  period: WorldPeriod,
  locationId: LocationId,
  participantIds: readonly string[],
  text: string,
  joinTitle: string,
  joinText: string,
  joinChoices: readonly JoinChoice[]
): AmbientSocialConversation {
  const id = 'ambient-social:' + ruleId + ':day-' + dayIndex;
  return {
    id,
    dayIndex,
    period,
    locationId,
    participantIds,
    visibility: 'public',
    text,
    joinEvent: makeJoinEvent(id, joinTitle, joinText, joinChoices)
  };
}

/**
 * Resolve one deterministic, public NPC-to-NPC conversation from the authored
 * schedule. Overhearing is presentation-only. Joining is a separate,
 * optional, time-costed personal event; it records a journal entry but does
 * not alter relationship statistics or NPC memories.
 */
export function resolveAmbientSocialConversation(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  dayIndex: number
): AmbientSocialConversation | null {
  const present = new Set(
    peopleAt(day, period, locationId, flags, dayIndex)
      .filter(person => person.status === 'around')
      .map(person => person.id)
  );

  if (locationId === 'market' && period === 'MORNING' && allPresent(present, MARKET_PAIR)) {
    return conversation(
      'market-ramesh-leela',
      dayIndex,
      period,
      locationId,
      MARKET_PAIR,
      variant(MARKET_MORNING_EXCHANGES, dayIndex),
      'A word with Ramesh and Leela',
      'You pause beside the produce stalls. Ramesh and Leela make room without stopping their work. You can add a thought, ask about the market or simply let them carry on.',
      [
        { label: 'Ask Ramesh how the rain affected the deliveries.', response: 'Ramesh checks the stacked crates. “We lost a little time, but nothing important. The early delivery made up for it.” Leela adds that the greens look better after a wet night.' },
        { label: 'Ask Leela what looks freshest today.', response: 'Leela points out the greens and curry leaves. “Take what you will use. Fresh does not mean you need to buy too much.” Ramesh nods from the next stall.' },
        { label: 'Tell them the market seems busier earlier these days.', response: '“People have learned,” Ramesh says. Leela laughs. “Or they have learned that I run out of patience after the sun gets hot.”' }
      ]
    );
  }

  if (locationId === 'home' && period === 'MORNING' && allPresent(present, GRANDPARENTS_PAIR)) {
    return conversation(
      'grandparents-morning',
      dayIndex,
      period,
      locationId,
      GRANDPARENTS_PAIR,
      variant(GRANDPARENTS_MORNING, dayIndex),
      'A morning conversation with Ajja and Ajji',
      'Ajja has folded the newspaper onto his lap while Ajji finishes sorting the breakfast things. They pause when you come closer, leaving room for you to join in.',
      [
        { label: 'Ask Ajja about the cricket score.', response: 'Ajja brightens and gives you the score from memory. Ajji corrects one detail without looking up. He insists the important part is that he remembered most of it.' },
        { label: 'Ask Ajji what she found at the market.', response: 'Ajji tells you which vegetables looked fresh and which ones she left behind. Ajja says she inspected every basket as if she were choosing a new car.' },
        { label: 'Tease them about who remembers things better.', response: 'Ajji answers immediately. Ajja takes a moment, then says he was allowing her to finish. Neither of them looks particularly convinced.' }
      ]
    );
  }

  if (locationId === 'home' && period === 'EVENING' && allPresent(present, GRANDPARENTS_PAIR)) {
    return conversation(
      'grandparents-evening',
      dayIndex,
      period,
      locationId,
      GRANDPARENTS_PAIR,
      variant(GRANDPARENTS_EVENING, dayIndex),
      'An evening conversation with Ajja and Ajji',
      'The radio is playing softly on the veranda. Ajja and Ajji are talking over it, comfortable enough to disagree without either needing to win.',
      [
        { label: 'Ask Ajja about the old film.', response: 'Ajja starts explaining the plot, including a detail that Ajji says he has remembered incorrectly. They continue the argument together, both smiling.' },
        { label: 'Ask Ajji about the plants on the veranda.', response: 'Ajji points out a new leaf and explains what she has changed in the watering routine. Ajja claims he noticed it first. She lets him have that one.' },
        { label: 'Ask what they are listening to.', response: 'Ajja names the song before the singer. Ajji supplies the singer, then remembers where they first heard it. The story takes longer than the song.' }
      ]
    );
  }

  if (
    locationId === 'square' &&
    day === 'SATURDAY' &&
    period === 'AFTERNOON' &&
    has(flags, 'chapter-two-complete') &&
    has(flags, 'c2-shared-space-2-complete') &&
    ['met-ananya', 'met-meera', 'met-devika'].every(flag => has(flags, flag)) &&
    allPresent(present, SQUARE_TRIO)
  ) {
    return conversation(
      'square-meera-devika-ananya',
      dayIndex,
      period,
      locationId,
      SQUARE_TRIO,
      variant(SQUARE_GROUP_EXCHANGES, dayIndex),
      'A conversation at the square',
      'Ananya, Meera and Devika are talking near the edge of the square. They leave a little space as you approach, but the conversation was already going before you arrived.',
      [
        { label: 'Ask Meera what caught her eye today.', response: 'Meera points to the shifting shadow across the noticeboard. Ananya immediately starts explaining how the board could be easier to read. Devika reminds both of them that the people using it should get a say.' },
        { label: 'Ask Ananya how she decides whether a layout works.', response: 'Ananya says she watches how people move through a place before deciding where anything belongs. Meera agrees that the best details are often the ones nobody notices until they are missing.' },
        { label: 'Ask Devika whether the volunteer rota is settled.', response: 'Devika says it is settled for now, not forever. “If it stops working for the people doing it, we change it.” Ananya says that sounds like a design principle too.' }
      ]
    );
  }

  if (
    locationId === 'square' &&
    day === 'SATURDAY' &&
    period === 'EVENING' &&
    has(flags, 'chapter-two-complete') &&
    ['met-tara', 'met-isha', 'met-rohan'].every(flag => has(flags, flag)) &&
    allPresent(present, YOUTH_TRIO)
  ) {
    return conversation(
      'square-tara-isha-rohan',
      dayIndex,
      period,
      locationId,
      YOUTH_TRIO,
      variant(YOUTH_GROUP_EXCHANGES, dayIndex),
      'A catch-up with Tara, Isha and Rohan',
      'Tara, Isha and Rohan have taken over one end of the low wall. They are comparing notes about college, games and whatever they are planning next. Rohan shifts his bag to make room.',
      [
        { label: 'Ask Rohan which game they are arguing about.', response: 'Rohan explains the rules, Tara immediately points out the part he has left out, and Isha asks whether either of them has considered writing the rules down first.' },
        { label: 'Ask Tara what she has been practising.', response: 'Tara taps the rhythm on the wall and describes the new transition. Isha starts thinking about how the event poster should look; Rohan asks whether the music will finish before the snacks do.' },
        { label: 'Ask Isha what she is working on outside class.', response: 'Isha mentions a small personal layout idea. Tara asks if it can use the new colour palette, and Rohan says he will judge it only after seeing whether the title is readable from across the square.' }
      ]
    );
  }

  return null;
}
