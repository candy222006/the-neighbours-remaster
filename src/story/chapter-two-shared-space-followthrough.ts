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


function c232Event(text: string): PersonalActivityEvent {
  return {
    id: 'c2-32-hour-when-nobody-stops',
    title: 'The hour when nobody stops',
    category: 'personal',
    completeFlag: 'c2-32-complete',
    text,
    choices: [{
      label: 'Continue.',
      response: 'The seat works for tonight. Tomorrow it can be somewhere else if that is what the house needs.',
      flag: 'c2-32-evening-seen'
    }]
  };
}

/** C2-32 is the Sunday-evening family scene; both grandparents must be naturally present. */
export function getChapterTwoFamilyEveningEvent(
  dayIndex: number,
  periodIndex: number,
  locationId: string,
  flags: string[],
  presentPeople: string[]
): { event: PersonalActivityEvent; advancesTime: false } | null {
  if (dayIndex !== 20 || periodIndex !== 2 || locationId !== 'home' ||
      (!has(flags, 'c2-66-complete') && !has(flags, 'c2-66-missed')) ||
      has(flags, 'c2-32-complete') || has(flags, 'c2-32-missed') ||
      !presentPeople.includes('ajja') || !presentPeople.includes('ajji')) return null;
  return { event: c232Event("The square is nearly empty when I pass it on the way home. The bench is unoccupied. The tree moves slightly in the evening air. Nothing looks wrong. There simply isn't anyone there at that moment.\n\nAt home, Ajja is on the veranda with the radio playing softly. Ajji is moving a small seat away from the doorway. It is one of the light wooden ones that can be carried with one hand. Ajja looks up from his chair.\n\nAJJA: I thought we were keeping it there.\n\nAJJI: We were. It keeps getting in the way when someone carries something through.\n\nAJJA: It is easy enough to move.\n\nAJJI: Then it is easy enough to put back.\n\nThey both pause. Ajja says he likes having the seat near the doorway because he can sit there after his walk. Ajji says she likes the passage clear, especially when she has a tray or a bag in her hands. Neither is angry. They are describing two ordinary uses of the same space.\n\nI ask whether they want me to move it.\n\nAjji says I can if I want, but she does not want to make it my job. Ajja says it is not heavy. They look at each other, then at the seat.\n\nI reach for the seat, but Ajji lifts one hand.\n\nAJJI: Wait. Let me try the passage with the tray before we move it. If we shift it every time someone passes, we'll spend the evening moving furniture.\n\nAjja looks at the narrow space beside the doorway.\n\nAJJA: It was fine there yesterday.\n\nAJJI: Yesterday nobody carried the tray through while you were sitting on it.\n\nShe picks up the tray and tries to pass. Its edge catches against the seat. She stops, looks at the gap, then steps back. I move the seat towards the veranda wall, leaving enough room for Ajja to pull it closer when he wants to sit. Ajji walks through again, this time without turning sideways.\n\nAJJI: That works for tonight.\n\nAJJA: Tonight, then.\n\nHe tests the seat, moving it a little nearer to the wall. Ajji checks the passage once more and returns to the kitchen. When I sit nearby, Ajja turns the radio down but does not switch it off.\n\nAfter a while, he asks whether I expected the square to be busier.\n\nI say I had imagined people would be there most evenings.\n\nAJJA: Some evenings, yes. Not every evening.\n\nHe says he likes having somewhere nearby where he can sit for a few minutes without needing to make plans with anyone. Sometimes he wants to talk. Sometimes he wants to watch the lane and go home. He does not expect the square to provide company every time he visits.\n\nI ask whether he minds when someone he knows walks past without stopping.\n\nAJJA: Not at all. They may have somewhere to be. I may have nothing to say. We can still be neighbours.\n\nHe remembers that when I was younger, the visits were short. He used to point out things along the walk because there was always another place to show me before I went home. Now I am staying longer. He does not need to fill every quiet moment with a tour or an explanation.\n\nAJJA: You don't have to make a visit out of every evening.\n\nAjji carries the tray through the doorway and puts it down. She asks whether I have eaten enough. I say yes. She looks at the plate anyway, as if the answer is only one piece of evidence.\n\nAJJI: You say yes very quickly.\n\nCANDY: I did eat.\n\nAJJI: I didn't ask whether you ate. I asked whether it was enough.\n\nAjja looks over the rim of his cup.\n\nAJJA: This is a more difficult question than the bench.\n\nAjji tells him not to encourage me. She moves the tray closer and sits down for a few minutes. The conversation drifts to a small repair in the kitchen and whether the fan in the back room is making a new sound. Ajja says he will look at it tomorrow. Ajji says he can look, but she does not want him taking the cover off unless he has the right screwdriver.\n\nAJJA: I have the right screwdriver.\n\nAJJI: You have several screwdrivers. That is not the same thing.\n\nHe gives me a look that suggests this is an old argument. I ask whether they always disagree about small things.\n\nAJJA: Only the important ones.\n\nAJJI: He means the things I notice before he does.\n\nAjja laughs and leaves the radio playing. The seat stays where it works for tonight.\n\nAjja settles back into his chair and turns the radio up by one small notch. A presenter introduces an old song. Ajja recognises it before the first notes have finished.\n\nAJJA: This one used to come on when we were travelling.\n\nAjji pauses in the doorway.\n\nAJJI: You say that about every song.\n\nAJJA: Not every song. Only the good ones.\n\nShe says he remembers the tune because he likes the singer, not because it was playing on a particular journey. Ajja insists he heard it on a rainy bus ride years ago: the window fogged, the road slowed, and the conductor asked people to move their bags away from the aisle.\n\nI ask whether they were travelling together.\n\nAjji says they were travelling together to visit relatives and spent most of the ride discussing whether they had packed enough food. Ajja says that was important; Ajji replies that he had packed enough for twice as many people as were travelling.\n\nBefore the song reaches its second verse, Ajja asks whether I remember the road. I remember the bus window and the bags in the aisle, but not the destination. He thinks for a moment, then admits he may have combined two journeys: one had the rain, another the crowded bus and extra food.\n\nAJJA: I remember the rain. Maybe I've put it on the wrong trip.\n\nAJJI: Ayyo, that is a convenient way to defend a story when the dates have gone missing. Ajja tells her she remembers the destination differently every time too. She replies that she remembers the destination perfectly; she simply refuses to pretend the bus ride was an adventure.\n\nAjja says they were tired when they arrived and went straight to the house. Ajji says they first had to find the food bag he had packed separately and then forgotten. He says it was safe; she says it was safe because she found it.\n\nTheir versions do not quite match, but neither tries to prove the other wrong. Ajja remembers the road and the song; Ajji remembers the bag, the delay and getting everyone where they needed to be.\n\nAJJI: He remembers the part that sounds good when he tells it. I remember what we had to do.\n\nAJJA: We were both on the bus. We just paid attention to different things.\n\nShe gives him a look that says she is not conceding the argument, but she does not continue it. The song has moved on. Ajja taps the arm of his chair once, quietly keeping time.\n\nI ask whether they still travel together when they can.\n\nAjji says they still travel together, though they do not always choose the same kind of day. Ajja likes early starts and seeing how far they can go before lunch; she prefers knowing where they will stop and whether they can sit comfortably. Sometimes they take the longer route for him; sometimes they return early because she has had enough of the heat.\n\nAJJA: We don't have to enjoy every minute in the same way.\n\nHe says that when they were younger, they sometimes mistook different preferences for disagreement about the whole trip. Now one can continue while the other turns back. Ajji teases him for calling a long route \"just a little farther\"; he says she is ready to leave before finding her sandals. Their smiles make the familiar argument feel safe.\n\nI look at the seat near the wall. It works for both of them tonight; tomorrow they may want it somewhere else. They have made the adjustment they need without turning it into a permanent agreement.\n\nAjja asks whether I have found that staying longer changes the way I remember a place. I say that a short visit leaves me with the things we did. This time I remember what happened between them: the radio being turned down, someone moving a chair, the kitchen light going off, the same conversation continuing after nobody has anything important to say.\n\nAJJA: You stay longer, you see what we do when we're not showing you around.\n\nAjji says that is probably because I have stopped asking what we are doing next. I tell her I still ask sometimes. She says she knows; she has heard me.\n\nAJJI: The radio is better.\n\nAjja stops humming and laughs. He says she has never appreciated a live performance. She tells him that she appreciates one when it is in tune.\n\nThe song continues beneath their conversation. Nobody tries to turn the memory into a lesson or settle which details belong to which journey. Ajji returns to her chair with the tray; Ajja leaves the radio where it is. Their different memories can stay different."), advancesTime: false };
}

const trialOutcome = (flags: string[]): string => {
  if (has(flags, 'c2-28-bench-moved')) return 'The bench has shifted slightly. The change opens room near the turn, though the seat receives less shade at this hour.';
  if (has(flags, 'c2-28-notice-improved')) return 'The bench remains in its original position. The notice is easier to read from the green-path approach.';
  if (has(flags, 'c2-28-open-patch')) return 'The open area remains free of furniture and permanent markings. People pass through, pause and play there at different times.';
  if (has(flags, 'c2-28-wait-for-observations')) return 'The arrangement remains unchanged after the first follow-through period. No physical adjustment was made.';
  return 'The original temporary arrangement from C2-12 remains in use. I do not know of an additional C2-28 change.';
};

const conclusionLines: Record<EligibleResident, string> = {
  ananya: 'Ananya says the arrangement has had enough ordinary use to keep it for now, but not enough to call it finished. She does not want to adjust it every time someone notices a small difference.',
  meera: 'Meera says her photographs show a few different hours, but cannot tell them how everyone felt. She is willing to keep them as a dated record, not proof of agreement.',
  devika: 'Devika says the note can describe what is being kept for now without promising a permanent rule or another meeting.',
  'kiran-shetty': 'Kiran keeps the paving report separate. The layout discussion cannot claim that an inspection or repair has taken place.',
  'deepa-shetty': 'Deepa says the open patch is useful because it has not been assigned to one group or one purpose.'
};

/** C2-71 closes the shared-space thread without inventing resident attendance or consensus. */
export function getChapterTwoTrialConclusionEvent(
  dayIndex: number,
  periodIndex: number,
  locationId: string,
  flags: string[],
  eligibleResidentIds: string[]
): { event: PersonalActivityEvent; advancesTime: false } | null {
  if (dayIndex !== 20 || periodIndex !== 2 || locationId !== 'square' ||
      (!has(flags, 'c2-32-complete') && !has(flags, 'c2-32-missed')) ||
      has(flags, 'c2-71-complete') || has(flags, 'c2-71-missed')) return null;

  const allowed: EligibleResident[] = ['ananya', 'meera', 'devika', 'kiran-shetty', 'deepa-shetty'];
  const residents = eligibleResidentIds.filter((id): id is EligibleResident =>
    allowed.includes(id as EligibleResident) && has(flags, 'met-' + id)
  );
  const text = [
    'The square has had a day of ordinary use around the temporary arrangement. The notice remains temporary, the bench is still available to anyone who wants to sit, and the open patch remains available for passing, pausing or play. Nothing looks newly built or permanently fixed.',
    'I approach the noticeboard. The temporary arrangement is visible from the path, whether anyone is there to discuss it or not. The first thing to consider is what has actually changed, not what anyone hoped would happen. Someone uses the bench while another person passes behind them. The route remains open, though a person carrying a large bag moves closer to the tree. The open patch is used differently at different times, and nobody needs to assign it a single purpose.',
    has(flags, 'c2-28-complete') ? trialOutcome(flags) : 'I missed the earlier review. The original temporary arrangement has continued in ordinary use. I do not assign a C2-28 outcome or claim to know what the residents decided.',
    has(flags, 'c2-66-complete') ? 'The first follow-through has already begun. It was a limited next step, not a permanent layout decision or a new responsibility.' : '',
    'The paving report remains separate from the layout review. The visible uneven edge was reported without inventing a cause; no inspection or repair is declared complete. The noticeboard cover is another practical question, but nobody has volunteered to build, buy or maintain one. A drawing does not become a work order, and photographs are not proof of consent.',
    residents.length >= 2
      ? 'The residents compare what they have seen at different hours. One would prefer to stop revisiting the arrangement and let people use it; another thinks the time so far is not enough to understand how it behaves in different weather. They listen without pretending the difference has disappeared. They agree to keep the current temporary arrangement for ordinary use, provided the note does not imply that every concern has been settled. No new committee, maintenance rota, payment agreement or permanent layout is created. If a specific concern appears, residents can raise it through their usual conversations.'
      : residents.length === 1
        ? conclusionLines[residents[0]] + ' The resident says the current temporary arrangement can remain in place for now, while still being easy to change. This is a report of a decision reached through ordinary conversations, not a new choice made with me.'
        : 'I look at the visible arrangement without knowing what the residents decided at this review. The bench is still a place to sit, the path is still a way through and the open patch is still open. I do not invent a resident decision, dialogue or a passerby exchange.',
    'Nobody asks me to approve the wording or take responsibility for the square. The temporary arrangement can remain visible without turning into a duty that follows someone home. I leave by the green path. The place has not become perfect, and it does not need to.'
  ].filter(Boolean).join('\\n\\n');

  return {
    event: {
      id: 'c2-71-what-the-trial-leaves-behind',
      title: 'What the trial leaves behind',
      category: 'personal',
      completeFlag: 'c2-71-complete',
      text,
      choices: [{
        label: 'Continue.',
        response: 'The temporary arrangement remains in ordinary use. I have not been asked to approve it, monitor it or make it permanent.',
        flag: residents.length ? 'c2-71-resident-review-heard' : 'c2-71-candy-only-seen'
      }]
    },
    advancesTime: false
  };
}
