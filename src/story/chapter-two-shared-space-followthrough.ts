import type { PersonalActivityEvent } from '../world/personal-activities';

type EligibleResident = 'ananya' | 'meera' | 'devika' | 'kiran-shetty' | 'deepa-shetty';

type FollowThroughResult = {
  event: PersonalActivityEvent;
  advancesTime: boolean;
};

const has = (flags: string[], flag: string): boolean => flags.includes(flag);

const residentLines: Record<EligibleResident, string> = {
  ananya: 'Ananya watches someone pass while another person is seated, then closes her notebook. “It matters more when someone is actually using the seat. Otherwise we are measuring an empty shape.” She says the current arrangement is usable for now, but she does not want to keep adjusting it without a specific reason.',
  meera: 'Meera stands a little farther away, her camera still in its bag. “I could photograph the change, but I would still need to say what the picture does not show.” She would rather keep a few honest records than create a sequence that looks more conclusive than it is.',
  devika: 'Devika reads the temporary note once more. “The note should say what changed. It should not make the change sound more settled than it is.” She keeps the wording short and avoids promising that the arrangement will remain permanent.',
  'kiran-shetty': 'Kiran looks at the uneven edge near the path. He says the paving report remains separate from the layout discussion; the residents cannot turn a visible concern into a claim that an inspection or repair has happened.',
  'deepa-shetty': 'Deepa looks towards the open patch. She says it is useful precisely because it has not been assigned to one group or one purpose. People can pass through, pause or play without the residents deciding what the space must become.'
};

function c228Outcome(flags: string[]): string {
  if (has(flags, 'c2-28-bench-moved')) {
    return 'The bench has shifted by a small amount, enough to open the turn near the entrance. A faint chalk mark remains beside its earlier position. The seat catches less shade at this hour, and the residents have not decided whether that trade-off is worth keeping.';
  }
  if (has(flags, 'c2-28-notice-improved')) {
    return 'The bench has not moved. A second copy of the temporary notice is positioned where someone approaching from the green path can read it without stepping into the walking line. The wording still describes a trial, not a permanent decision.';
  }
  if (has(flags, 'c2-28-open-patch')) {
    return 'The open patch remains free of furniture or new markings. A small note says the space is being left available for passing, pausing and play. Nobody has assigned it a single purpose.';
  }
  if (has(flags, 'c2-28-wait-for-observations')) {
    return 'The arrangement is unchanged. The temporary notice remains in place, and there is no new instruction. Waiting has not become a failure or an obligation to watch the square every day.';
  }
  return 'The temporary arrangement from the earlier trial remains in use. I do not know of an additional change or a decision made after my visit.';
}

function buildText(flags: string[], residents: EligibleResident[]): string {
  const attendedC228 = has(flags, 'c2-28-complete');
  const opening = 'The square is familiar, but I take a moment to notice how the temporary arrangement is being used today. The noticeboard is still near the entrance, the tree throws shade across the open patch, and the bench is still the same bench. I cannot tell from the arrangement alone what the residents discussed or whether they decided to change anything.';
  const outcome = attendedC228
    ? 'The residents considered the one observation passed on after my visit alongside the notes they were already comparing. It was one view, not an instruction; they chose only a limited next step. ' + c228Outcome(flags)
    : 'I missed the earlier review. The temporary arrangement from the original trial is still in use, but I do not assign it a new outcome or pretend I heard a discussion that I missed.';
  const ordinaryUse = 'I walk through the square once, then return by the other side. A person crosses with a shopping bag. Someone sits beneath the tree, looking towards the road. A child slows near the open patch, then continues after an adult calls from the path. Nobody is repeating a movement for the sake of a test. A woman arrives with a cloth bag, pauses near the bench and sits for a minute before continuing towards the market lane. A little later, someone approaches the noticeboard from the green path, reads the temporary note and continues without entering the square.';
  const limits = 'The arrangement works in these moments, but one afternoon cannot answer every question. The residents have not agreed who would pay for a permanent change, whether the bench should stay in one position through another season or what should happen if a different concern appears. Those questions are not hidden; they are simply not part of this small follow-through. A temporary arrangement can be useful without becoming a promise to keep it forever. The square has ordinary users who were not part of the discussion, and their needs may change from one day to the next.';
  let residentText = '';
  if (residents.length === 1) {
    residentText = residentLines[residents[0]];
    residentText += ' I ask what they have noticed about the temporary arrangement. They describe only what they have seen and do not ask me to monitor the square or report back.';
  } else if (residents.length >= 2) {
    residentText = residents.map(id => residentLines[id]).join('\n\n');
    residentText += '\n\nThose present agree that the current temporary arrangement is usable for now, but not settled permanently. They do not create a schedule for checking the square. Anyone who notices a specific problem can raise it through ordinary neighbourhood conversations; nobody is assigned to watch the place or report back. The paving concern remains separate from the layout discussion.';
  }
  const close = residents.length
    ? 'The conversation ends without a vote. The people who have work return to it; the others continue through the square. The next step is small enough that nobody needs to rearrange a week around it.'
    : 'No one I know is here to explain what the residents decided. I see the temporary arrangement and the ordinary use around it, but I do not invent a resident conversation or a decision.';
  return [opening, outcome, ordinaryUse, limits, residentText, close, 'I leave by the green path. Behind me, the bench, notice and open patch remain part of the same ordinary place. The temporary arrangement is still being used; I do not know what the residents may decide next.'].filter(Boolean).join('\n\n');
}

/**
 * C2-66 follows C2-28. The attended path is available in the same Sunday
 * afternoon; if C2-28 was missed, this neutral recovery appears on Sunday
 * evening and leaves that period available for the C2-71 conclusion.
 */
export function getChapterTwoFirstFollowThroughEvent(
  dayIndex: number,
  periodIndex: number,
  locationId: string,
  flags: string[],
  eligibleResidentIds: string[]
): FollowThroughResult | null {
  if (dayIndex !== 20 || locationId !== 'square' ||
      has(flags, 'c2-66-complete') || has(flags, 'c2-66-missed')) return null;

  const attendedPath = has(flags, 'c2-28-complete') && periodIndex === 1;
  const missedPath = has(flags, 'c2-28-missed') && periodIndex === 2;
  if (!attendedPath && !missedPath) return null;

  const allowed: EligibleResident[] = ['ananya', 'meera', 'devika', 'kiran-shetty', 'deepa-shetty'];
  const residents = eligibleResidentIds.filter((id): id is EligibleResident =>
    allowed.includes(id as EligibleResident) && has(flags, 'met-' + id)
  );
  const event: PersonalActivityEvent = {
    id: 'c2-66-first-follow-through',
    title: 'The first follow-through',
    category: 'personal',
    completeFlag: 'c2-66-complete',
    text: buildText(flags, residents),
    choices: [{
      label: 'Continue.',
      response: 'The temporary arrangement remains open to ordinary use. Nobody has been given a new duty, and the residents can decide what deserves another conversation.',
      flag: 'c2-66-follow-through-seen'
    }]
  };
  return { event, advancesTime: attendedPath };
}
