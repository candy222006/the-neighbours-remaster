import type { CharacterKey, LocationId } from '../types';
import { peopleAt, WORLD_DAYS, type WorldDay, type WorldPeriod } from '../../world/daily-loop';
import type { CharacterArcEvent } from './types';

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

function isAround(
  characterId: string,
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): boolean {
  const dayIndex = (week - 1) * WORLD_DAYS.length + WORLD_DAYS.indexOf(day);
  return peopleAt(day, period, locationId, flags, dayIndex)
    .some(person => person.id === characterId && person.status === 'around');
}

function callback(
  id: string,
  character: CharacterKey,
  speaker: string,
  title: string,
  locationId: LocationId,
  text: string,
  label: string,
  response: string
): CharacterArcEvent {
  return {
    id,
    character,
    speaker,
    title,
    locationId,
    completeFlag: id + '-complete',
    text,
    choices: [{ label, response, effects: [] }]
  };
}

/**
 * C2-13 is a short, optional callback window after the shared-space trial.
 * It follows the existing weekly schedule and never forces absent residents
 * into a scene. Earlier personal arcs and C2 scenes retain resolver priority.
 */
export function getChapterTwoCallbackEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  if (week !== 3 || has(flags, 'chapter-two-complete')) return null;
  const callbackWindow =
    (day === 'SATURDAY' && period === 'EVENING') ||
    (day === 'SUNDAY' && ['MORNING', 'AFTERNOON', 'EVENING'].includes(period));
  if (!callbackWindow) return null;

  if (
    has(flags, 'met-meera') &&
    !has(flags, 'c2-13-meera-complete') &&
    (locationId === 'tea' && day === 'SATURDAY' && period === 'EVENING' ||
      locationId === 'green-path' && day === 'SUNDAY' && period === 'MORNING') &&
    isAround('meera', day, period, locationId, flags, week)
  ) {
    const consent = has(flags, 'meera-arc-privacy-first') || has(flags, 'meera-arc-consent-first')
      ? 'She has kept identifiable faces out unless the people involved agreed to be included.'
      : 'She has left identifiable portraits aside until she can ask; the sequence works with places and ordinary details for now.';
    const sequence = has(flags, 'c2-meera-route-order')
      ? 'The prints follow a route through town, with room for the viewer to pause.'
      : has(flags, 'c2-meera-quiet-first')
        ? 'She starts with a quiet frame, giving the viewer room before the rest of the sequence.'
        : has(flags, 'c2-meera-light-order')
          ? 'She has grouped the frames by changing light rather than by location.'
          : 'She has chosen the order herself after laying the prints out several different ways.';
    const boundaryWasCrossed = has(flags, 'meera-arc-crossed-boundary') || has(flags, 'meera-arc-pressed-candid');
    const boundaryWasRepaired = has(flags, 'meera-arc-apologised') ||
      has(flags, 'meera-arc-accepted-boundary') ||
      has(flags, 'meera-arc-supported-boundary') ||
      has(flags, 'meera-arc-creative-alternative');
    const boundary = boundaryWasCrossed && !boundaryWasRepaired
      ? 'She keeps the prints angled towards herself; she is willing to talk about the sequence, but not to have me handle them.'
      : boundaryWasRepaired
        ? 'The earlier disagreement has not vanished, but she lets me look through the prints again and keeps the conversation focused on the work.'
        : 'She has left the prints within view, though she is still deciding which one should lead.';
    return callback(
      'c2-13-meera',
      'meera',
      'Meera',
      'A sequence she chose herself',
      locationId,
      'Meera has a few small prints arranged beside her camera. ' + consent + ' ' + sequence + ' ' + boundary +
        ' She moves one print back by a few millimetres. “I think the order is close. I still want to test it with someone who has not seen the brief.”',
      'Tell her the sequence feels clear without explaining every frame.',
      '“That is what I want. The pictures should give people somewhere to look, not tell them what they have to feel.”'
    );
  }

  if (
    has(flags, 'met-tara') &&
    !has(flags, 'c2-13-tara-complete') &&
    day === 'SATURDAY' && period === 'EVENING' && locationId === 'square' &&
    isAround('tara-nayak', day, period, locationId, flags, week)
  ) {
    const rehearsal = has(flags, 'c2-tara-intention')
      ? 'The group now starts by naming the feeling they want the transition to carry.'
      : has(flags, 'c2-tara-communication')
        ? 'The shared notes include one reference recording and a clear count for the change.'
        : has(flags, 'c2-tara-accountability')
          ? 'Tara has been more direct about naming her own changes instead of expecting the others to guess.'
          : 'The group has written the count and the transition into the shared notes.';
    return callback(
      'c2-13-tara',
      'tara-nayak',
      'Tara',
      'A change everyone can follow',
      locationId,
      'Tara is sitting on the low wall with her notebook open. Her group has tried the revised transition. ' + rehearsal +
        ' The rehearsal was not perfect; one entry came in late, and they stopped to try it again. “At least nobody had to guess what I meant this time.”',
      'Ask whether the group understood the change more easily.',
      '“Yes. We still have to practise it, but now we are working on the same version.”'
    );
  }

  if (
    has(flags, 'met-rohan') &&
    !has(flags, 'c2-13-rohan-complete') &&
    day === 'SATURDAY' && period === 'EVENING' && locationId === 'nayak-home' &&
    isAround('rohan-nayak', day, period, locationId, flags, week)
  ) {
    const plan = has(flags, 'c2-rohan-open-game')
      ? 'He has kept one game open enough for people to join or leave between rounds.'
      : has(flags, 'c2-rohan-own-fun')
        ? 'He has kept a slower game on the list because he wants to play it too.'
        : has(flags, 'c2-rohan-reciprocal')
          ? 'A friend can start the first round if Rohan or Candy cannot make it.'
          : 'He has asked one of his friends to share the setup instead of carrying the whole evening himself.';
    return callback(
      'c2-13-rohan',
      'rohan-nayak',
      'Rohan',
      'An invitation with room to miss it',
      locationId,
      'Rohan is checking a short message for the next game night. ' + plan +
        ' “I sent the time and the place. If someone cannot come, that is fine. We can still play.” He puts the phone down and returns to sorting the controllers.',
      'Ask whether the gathering can still happen if one person is absent.',
      '“Of course. It is a game night, not a headcount. People can come when they can.”'
    );
  }

  if (
    has(flags, 'met-kabir') &&
    !has(flags, 'c2-13-kabir-complete') &&
    locationId === 'shetty-home' &&
    day === 'SATURDAY' && period === 'EVENING' &&
    isAround('kabir-shetty', day, period, locationId, flags, week)
  ) {
    const feature = has(flags, 'c2-kabir-priority')
      ? 'He has kept the tree and moved the road around it.'
      : has(flags, 'c2-kabir-bus')
        ? 'He has added a tiny bus stop and a waiting place beside the road.'
        : has(flags, 'c2-kabir-own-town')
          ? 'He has changed the bridge again, this time following the layout he wanted to test.'
          : 'He has added a small feature of his own and is checking whether it fits the layout.';
    return callback(
      'c2-13-kabir',
      'kabir-shetty',
      'Kabir',
      'One more thing for the model town',
      locationId,
      'Kabir has set the cardboard town out again. ' + feature +
        ' He is checking whether the new piece leaves enough room for the road and the water channel. “I changed it because I wanted to see if it would work. I can still move it.”',
      'Ask what he wants to test next.',
      '“The water first. If that works, I will decide where the next building goes.”'
    );
  }

  if (
    has(flags, 'met-deepa-shetty') &&
    has(flags, 'c2-deepa-shade-complete') &&
    !has(flags, 'c2-13-deepa-complete') &&
    day === 'SUNDAY' && period === 'MORNING' && locationId === 'shetty-home' &&
    isAround('deepa-shetty', day, period, locationId, flags, week)
  ) {
    const approach = has(flags, 'c2-deepa-space')
      ? 'She has kept the open patch clear rather than filling every corner with pots.'
      : has(flags, 'c2-deepa-children')
        ? 'She has marked the part of the space children need to turn and play without blocking the path.'
        : has(flags, 'c2-deepa-light')
          ? 'She has marked a few hardy plants that could tolerate the changing light.'
          : 'She has made a short list of plants that might tolerate the changing light.';
    return callback(
      'c2-13-deepa',
      'deepa-shetty',
      'Deepa',
      'Plants need someone to care for them',
      locationId,
      'Deepa has a small list beside the veranda pots. ' + approach +
        ' She has not offered to bring anything yet. “First someone has to agree who will water them. A plant is not a decoration once it needs looking after.”',
      'Ask whether anyone has volunteered to care for the plants.',
      '“Not yet. I would rather wait than bring something here and leave it for somebody else to remember.”'
    );
  }

  if (
    has(flags, 'met-devika') &&
    has(flags, 'c2-devika-agreement-complete') &&
    !has(flags, 'c2-13-devika-complete') &&
    day === 'SUNDAY' && period === 'EVENING' && locationId === 'tea' &&
    isAround('devika', day, period, locationId, flags, week)
  ) {
    const exception = has(flags, 'c2-exception-essential')
      ? 'The draft now names a fallback for essential checks when a household is away.'
      : has(flags, 'c2-exception-swap')
        ? 'The rota names tasks rather than fixed households, so residents can swap when needed.'
        : has(flags, 'c2-exception-voluntary')
          ? 'The arrangement is short and explicitly voluntary.'
          : 'She has left the exception question visible for the residents to discuss; she has not recorded a decision on their behalf.';
    const boundaryWasCrossed = has(flags, 'devika-arc-crossed-boundary') || has(flags, 'devika-arc-pressured-decision');
    const boundaryWasRepaired = has(flags, 'devika-arc-apologised') || has(flags, 'devika-arc-accepted-boundary');
    const boundary = boundaryWasCrossed && !boundaryWasRepaired
      ? 'She keeps the page angled towards herself. “The decision belongs to the residents. I can explain the options; I cannot choose for them.”'
      : boundaryWasRepaired
        ? 'She turns the page towards me, though she is still careful to keep the final decision with the residents.'
        : 'She has kept the final decision with the residents and made the wording easier to explain.';
    return callback(
      'c2-13-devika',
      'devika',
      'Devika',
      'A shorter agreement',
      locationId,
      'Devika has a marked-up copy of the shared-space agreement beside her tea. ' + exception + ' ' + boundary,
      'Ask whether the residents have had time to read the shorter draft.',
      '“They have it now. The next step is theirs. I can answer questions, but I am not going to turn a draft into a decision just because it is on my tablet.”'
    );
  }

  return null;
}
