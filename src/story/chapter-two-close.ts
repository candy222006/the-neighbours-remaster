import type { PersonalActivityEvent } from '../world/personal-activities';

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

function sharedSpaceReflection(flags: string[]): string {
  if (has(flags, 'c2-shared-space-2-complete')) {
    if (has(flags, 'c2-trial-clear-path')) {
      return 'The residents kept the route clear and moved the bench out of the way. The square is still ordinary, but it is easier to pass through without asking someone to move.';
    }
    if (has(flags, 'c2-trial-shade')) {
      return 'The bench stayed under the tree, with the path left open beside it. It is a small arrangement, and it can still be changed if it stops working.';
    }
    if (has(flags, 'c2-trial-compare')) {
      return 'They chose to compare the layouts through ordinary use rather than treating one afternoon as a final answer.';
    }
    if (has(flags, 'c2-trial-observer')) {
      return 'I chose to watch rather than decide. The residents kept the decision with the people who use the square every day.';
    }
    return 'I saw the residents try the layout and decide what was worth keeping. The square did not become a finished project; it became a place they could keep adjusting together.';
  }

  if (has(flags, 'c2-shared-space-1-complete')) {
    return 'I was there for the first conversation about the square, but I missed the later trial. I do not know which arrangement the residents kept, and I will not pretend I saw a decision I was not there for.';
  }

  return 'I missed the conversations about the square. The neighbourhood carried on without me, as it should. I do not know every discussion or decision; I only know the place is still part of everyone’s ordinary day.';
}

function personalCallbacks(flags: string[]): string[] {
  const notes: string[] = [];

  if (has(flags, 'c2-84-complete')) {
    notes.push('The book is on the shelf now. I had not finished it, and I did not need to finish it that morning. It was a small choice to make room for something I wanted to keep reading, not a promise to stay.');
  }

  if (
    has(flags, 'met-meera') &&
    (has(flags, 'meera-arc-privacy-first') ||
      has(flags, 'meera-arc-consent-first') ||
      has(flags, 'c2-meera-route-order') ||
      has(flags, 'c2-meera-quiet-first') ||
      has(flags, 'c2-meera-light-order'))
  ) {
    notes.push('Meera’s photographs left me paying attention to the people behind an image, not only the frame. Asking before including someone matters as much as choosing what to show.');
  }

  if (
    has(flags, 'met-devika') &&
    (has(flags, 'devika-arc-crossed-boundary') ||
      has(flags, 'devika-arc-pressured-decision') ||
      has(flags, 'c2-devika-agreement-complete'))
  ) {
    notes.push('Devika kept returning to the difference between explaining a rule and deciding it for someone else. A shared arrangement only works when the people living with it have a say.');
  }

  if (
    has(flags, 'met-ananya') &&
    (has(flags, 'ananya-arc-1-complete') ||
      has(flags, 'ananya-arc-crossed-boundary') ||
      has(flags, 'ananya-arc-complete'))
  ) {
    notes.push('Ananya’s sketches made me look at the square as a place people actually move through and use, not just a shape that looks good on paper.');
  }

  return notes;
}

/**
 * C2-14 is a date-boundary transition, not an NPC event. It is returned once
 * after C2-84 completes on Monday 6 July 2026, or after its morning window
 * has passed if the player misses it. The transition never consumes another period.
 */
export function getChapterTwoCloseEvent(
  dayIndex: number,
  flags: string[],
  periodIndex = 0
): PersonalActivityEvent | null {
  // World day index 0 is Monday 8 June 2026. C2-84 is Monday 6 July
  // (index 28), and C2-14 follows it later that morning. If C2-84 is missed,
  // close after the morning period ends, not before the player can attend it.
  const finalMorningPassed = dayIndex > 28 || (dayIndex === 28 && periodIndex > 0);
  const finalSceneCompleted = dayIndex === 28 && has(flags, 'c2-84-complete');
  if ((!finalMorningPassed && !finalSceneCompleted) || has(flags, 'chapter-two-complete')) return null;

  const notes = personalCallbacks(flags);
  const opening = dayIndex === 28
    ? 'Monday, 6 July. The date has moved on, but the neighbourhood has not turned into something else overnight. The three weeks were made of small things: doors opening, plans changing, people disagreeing and then carrying on with their day.'
    : 'The final morning has passed. The date has moved on, but the neighbourhood has not turned into something else overnight. The three weeks were made of small things: doors opening, plans changing, people disagreeing and then carrying on with their day.';
  const text = [
    opening,
    sharedSpaceReflection(flags),
    ...notes,
    'There are still things nobody has settled. That does not make the week unfinished. The people here will keep making their own decisions tomorrow, whether I am there to see them or not.'
  ].join('\n\n');

  return {
    id: 'chapter-two-date-boundary-close',
    title: 'The week turns over',
    category: 'personal',
    completeFlag: 'chapter-two-complete',
    text,
    choices: [{
      label: 'Let the week settle before moving on.',
      response: 'I let the date change without pretending everything is finished. The square will keep being used, and the people here will keep making small decisions. I can carry the moments that mattered without deciding what they all have to mean.',
      flag: 'chapter-two-close-acknowledged'
    }]
  };
}
