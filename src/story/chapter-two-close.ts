import type { PersonalActivityEvent } from '../world/personal-activities';

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

function sharedSpaceReflection(flags: string[]): string {
  if (has(flags, 'c2-shared-space-2-complete')) {
    if (has(flags, 'c2-shared-space-2-private')) {
      const earlierParticipation = has(flags, 'c2-shared-space-1-private')
        ? 'I kept my thoughts to myself during the earlier visit.'
        : has(flags, 'c2-shared-space-1-complete')
          ? 'I was part of the first conversation, but I observed the later trial on my own.'
          : 'I missed the first conversation and observed the later arrangement on my own.';
      if (has(flags, 'c2-trial-private-clear-path')) return earlierParticipation + ' I privately preferred keeping the route clear. That later preference remained my own observation; the residents made their decisions without relying on it.';
      if (has(flags, 'c2-trial-private-shade')) return earlierParticipation + ' I privately preferred keeping a shaded place to sit while leaving the route open. I did not communicate that later preference or ask anyone to follow it.';
      if (has(flags, 'c2-trial-private-compare')) return earlierParticipation + ' I would have liked to compare both layouts at different times, but I kept that later thought to myself. The residents chose their own next step.';
      if (has(flags, 'c2-trial-private-observer')) return earlierParticipation + ' I left the later decision with the residents. The square remained theirs to shape.';
      return earlierParticipation + ' I observed the temporary arrangement on my own. I did not communicate a preference or ask anyone to follow it.';
    }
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
    if (has(flags, 'c2-shared-space-1-private')) return 'I stopped at the square and kept my thoughts to myself. I was not part of a resident conversation, and I do not know what they decided after I left.';
    return 'I was there for the first conversation about the square, but I missed the later trial. I do not know which arrangement the residents kept, and I will not pretend I saw a decision I was not there for.';
  }

  return 'I missed the conversations about the square. The neighbourhood carried on without me, as it should. I do not know every discussion or decision; I only know the place is still part of everyone’s ordinary day.';
}

function personalCallbacks(flags: string[]): string[] {
  const notes: string[] = [];

  if (has(flags, 'c2-28-complete')) {
    notes.push('The man who spoke with me passed my observation along; the residents considered it but made their own choice.');
    if (has(flags, 'c2-28-bench-moved')) {
      notes.push('I remember that the next step was a small, reversible adjustment and another look at the walking route. The seat might lose a little shade, but the residents wanted to see what changed before deciding anything further.');
    } else if (has(flags, 'c2-28-notice-improved')) {
      notes.push('The bench stayed where it was. The next step was to make the temporary arrangement easier to understand from the green-path approach, without confusing a visibility problem with a layout problem.');
    } else if (has(flags, 'c2-28-open-patch')) {
      notes.push('They left that part of the square unassigned. It could remain useful for passing, pausing or play without being filled just to make the plan look complete.');
    } else if (has(flags, 'c2-28-wait-for-observations')) {
      notes.push('Nothing new was moved or rewritten. The current arrangement remained temporary while people continued using it in ordinary ways.');
    }
  }

  if (has(flags, 'c2-47-complete')) {
    if (has(flags, 'c2-47-private-folder')) {
      notes.push('I remember the third print going into its own sleeve while the two empty-space views stayed in the working folder. Meera did not have to use the most striking image to make the sequence honest.');
    } else if (has(flags, 'c2-47-crop-review')) {
      notes.push('I remember Meera testing the crop and deciding that it removed the part of the path that made the photograph useful. The original stayed private; the empty-space views carried the record.');
    } else if (has(flags, 'c2-47-ask-if-natural')) {
      notes.push('I remember that Meera left the possibility open without searching for the person or making publication depend on a yes. The image remained private unless a natural opportunity arose.');
    } else if (has(flags, 'c2-47-hold-unpublished')) {
      notes.push('I remember that Meera was willing to wait, but she did not let one uncertain photograph make the two appropriate images unusable. A smaller, honest selection remained possible.');
    }
  }

  if (has(flags, 'c2-61-complete')) {
    notes.push('I remember Meera’s provisional working title, *Between showers*. She had not decided whether the sequence would become anything public, and she was still free to change its order. The title belonged to her work, not to a promise she had made to me.');
  }

  if (has(flags, 'c2-57-complete')) {
    notes.push('If I spoke with Amma and Nandini on the call, I remember that Nandini was comparing the course with the time she actually had, not deciding from the description alone. She had not enrolled, and I do not assume that she has now. The decision remains hers.');
  }

  if (has(flags, 'c2-20-complete')) {
    notes.push('If I visited the Shetty home while Kabir was building his model, I remember that he left the bus-stop question open. He could test the turning space, but he had not decided where people should wait. It was his model, and he could change it.');
  }

  if (has(flags, 'c2-67-complete')) {
    notes.push('If I went to the lake with Ajja and Ajji, I remember the lamps set back from the water and the small groups sharing the path. The evening was a gathering, not a performance; when we left, the lake was still there in its ordinary darkness.');
  }

  if (has(flags, 'c2-65-complete')) {
    notes.push('If I walked through the Monsoon Welcome Market, I remember the stalls under the awnings and how the town felt busier without becoming unfamiliar. People browsed, vendors served the next customers, and the market carried on without everyone needing to gather in one place.');
  }

  if (has(flags, 'c2-79-complete')) {
    notes.push('If I spent the morning at Corner Café, I remember taking a quiet pause between errands. Nikhil let me settle without turning the visit into an appointment or asking me to join a plan. The café carried on around me, and I left with no new obligation.');
  }
  if (has(flags, 'c2-82-complete')) {
    notes.push('If I sat with Ajja and Ajji on the last Sunday evening, I remember that nobody treated it as a farewell. They had their own plans for Monday, and I could enjoy being there without promising when I would return.');
  }

  if (has(flags, 'c2-80-complete')) {
    notes.push('Kiran showed me that the paving report had been acknowledged, but no inspection or repair had been promised. He left responsibility with the people handling the report.');
  }
  if (has(flags, 'c2-81-complete')) {
    notes.push('Sandeep adjusted a delivery window rather than asking a driver to rush through poor conditions. The team kept responsibility for its own route.');
  }
  if (has(flags, 'c2-46-complete')) {
    notes.push('If I visited Ananya for the client-room follow-up, I remember that the client tried moving the chair before waiting for a finished drawing. The route became easier to use, but the corner still needed a lighting check. Ananya left that next decision with the people who live in the room; the project was not finished just because one adjustment helped.');
  }

  if (has(flags, 'c2-83-complete')) {
    notes.push('Meera kept her monsoon photo essay private and unfinished by choice. The folder remains hers, with no publication plan or request for approval.');
  }

  if (has(flags, 'c2-76-complete')) {
    notes.push('I met Sahana at the pharmacy and saw how she helps people read labels without exposing their private questions. I left without buying anything.');
  }
  if (has(flags, 'c2-77-complete')) {
    notes.push('I visited Ananya while her children tested their paper bridge. I was a neighbour sharing the room, not a helper or substitute parent.');
  }

  if (has(flags, 'c2-75-complete')) {
    notes.push('Ajji and I shared breakfast in the kitchen. She kept the meal and her own routine in her hands; I was simply company for a little of the morning.');
  }

  if (has(flags, 'c2-69-complete')) {
    notes.push('Tara and her group kept the phrase she wanted while changing the cue around it. They can test the shared transition again; it was not declared a final performance arrangement.');
  }

  if (has(flags, 'c2-74-complete')) {
    notes.push('Shankar described the small routines of people who wait at bus stops. I heard his perspective alongside Basavaraj; it did not turn into a transport task or a new responsibility.');
  }

  if (has(flags, 'c2-73-complete')) {
    notes.push('Nandini tried the course sample, found the weekly commitment less flexible than she expected, and chose to compare one more course before deciding. The choice remained hers; no enrolment or visit date was made.');
  }

  if (has(flags, 'c2-70-complete')) {
    notes.push('Kavitha showed me the field notebook she keeps for her own interest in biology. She did not turn it into a lesson or ask me to collect anything.');
  }

  if (has(flags, 'c2-72-complete')) {
    notes.push('Appa and I had a direct, ordinary conversation during the longer stay. He missed me without asking me to return or promising a visit date.');
  }

  if (has(flags, 'c2-64-complete')) {
    notes.push('A brief power cut brought a few ordinary sounds and lights from the neighbouring homes into view. It passed without becoming an emergency, a meeting or a new responsibility.');
  }

  if (has(flags, 'c2-68-complete')) {
    notes.push('Isha chose the revised version of her composition after hearing what her classmate noticed. The feedback helped her think; it did not make the decision for her.');
  }

  if (has(flags, 'c2-66-complete')) {
    if (has(flags, 'c2-28-complete')) {
      notes.push('I remember the visible state of the limited next step the residents selected after Sunday’s review. Any eligible residents who were present discussed its first ordinary use; if none were present, I saw only the arrangement and did not learn what they thought. It was still a trial. The first ordinary afternoon gave them something to observe, not a final answer.');
    } else if (has(flags, 'c2-28-missed')) {
      notes.push('I remember the original temporary arrangement still in place, with no additional change visible to me. Any residents present discussed current use rather than a choice I had missed; if none were present, I saw only the visible arrangement and did not know what the residents had decided.');
    }
  }

  if (has(flags, 'c2-32-complete')) {
    notes.push('Ajja and Ajji moved the veranda seat to make room for both of their ordinary routines. They did not need to agree about every detail to make the space work for tonight.');
  }

  if (has(flags, 'c2-71-complete')) {
    notes.push(has(flags, 'c2-71-resident-review-heard')
      ? 'I heard the residents describe what they were keeping for now. Their decision remained temporary, and they did not ask me to approve or supervise it.'
      : 'I saw the square after the temporary trial, but no resident was there to explain the decision. I left without pretending to know what they had agreed.');
  }

  if (has(flags, 'c2-84-complete')) {
    notes.push('The book is on the shelf now. I had not finished it, and I did not need to finish it that night. It was a small choice to make room for something I wanted to keep reading, not a promise to stay.');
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
 * after the final Sunday 28 June night window has passed, whether C2-84
 * was attended or missed. The transition never consumes another period.
 */
export function getChapterTwoCloseEvent(
  dayIndex: number,
  flags: string[],
  periodIndex = 0
): PersonalActivityEvent | null {
  // World day index 0 is Monday 8 June 2026. Chapter Two's two-week span
  // ends after Sunday 28 June (index 20). If the player has unlocked C2-80,
  // let its Monday 29 June evening reply (or missed marker) resolve before C2-14.
  // Without a C2-80 prerequisite, the date-boundary close can appear Monday morning.
  const kiranReplyPrerequisite = [
    'c2-kiran-repair-complete',
    'c2-44-complete',
    'c2-20-complete',
    'c2-21-complete'
  ].some(flag => has(flags, flag));
  const kiranReplyResolved = has(flags, 'c2-80-complete') || has(flags, 'c2-80-missed');
  const finalDayPassed = dayIndex > 21 || (
    dayIndex === 21 &&
    (!kiranReplyPrerequisite || (periodIndex > 2 && kiranReplyResolved))
  );
  if (!finalDayPassed || has(flags, 'chapter-two-complete')) return null;

  const notes = personalCallbacks(flags);
  const opening = 'Monday, 29 June. The date has moved on, but the neighbourhood has not turned into something else overnight. The two weeks were made of small things: doors opening, plans changing, people disagreeing and then carrying on with their day.';
  const text = [
    opening,
    sharedSpaceReflection(flags),
    ...notes,
    'My phone lights up on the desk. Arjun has sent a message.',
    '**ARJUN:** Still playing that same game, or have you finally escaped?',
    'I smile at the screen. I tell him I stopped playing it a while ago. I had kept returning because it was familiar, even after the fun had thinned out.',
    '**ARJUN:** You were loyal to that thing for years. I thought you\'d be playing it when you were forty.',
    '**CANDY:** At this rate, I\'ll be forty before I find something else.',
    'He replies with a laughing emoji, then asks whether I have found another game. I tell him not really. I have been trying a few things, but nothing has settled into a routine.',
    '**ARJUN:** No rush. You don\'t have to replace one habit with another just to fill the space.',
    'I read that twice. It sounds more thoughtful than I expect from him, which probably means he will make a joke about it in the next message.',
    '**CANDY:** Since when did you become sensible?',
    '**ARJUN:** Don\'t tell anyone. It will ruin my reputation.',
    'I put the phone down before the conversation turns into another round of teasing. There is no plan to play together or a promise to find something new. It is enough to know he thought to ask. The old game can remain something I used to play; I do not need to make its absence into a problem that must be solved during this stay.',
    'There are still things nobody has settled. That does not make these two weeks unfinished. The people here will keep making their own decisions tomorrow, whether I am there to see them or not.'
  ].join('\n\n');

  return {
    id: 'chapter-two-date-boundary-close',
    title: 'The week turns over',
    category: 'personal',
    completeFlag: 'chapter-two-complete',
    text,
    choices: [{
      label: 'Let the two weeks settle before moving on.',
      response: 'I let the date change without pretending everything is finished. The square will keep being used, and the people here will keep making small decisions. I can carry the moments that mattered without deciding what they all have to mean.',
      flag: 'chapter-two-close-acknowledged'
    }]
  };
}
