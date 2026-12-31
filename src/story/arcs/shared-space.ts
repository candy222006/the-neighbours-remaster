import type { CharacterKey, ChoiceEffect, LocationId, RelationshipStats } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import type { CharacterArcChoice, CharacterArcEvent } from './types';

type SharedSpaceLead = 'ananya' | 'meera' | 'devika';

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

function eligibleResidents(flags: string[], presentCharacters: string[]): SharedSpaceLead[] {
  const residents: SharedSpaceLead[] = [];
  if (has(flags, 'met-ananya') && presentCharacters.includes('ananya')) residents.push('ananya');
  if (has(flags, 'met-meera') && presentCharacters.includes('meera')) residents.push('meera');
  if (has(flags, 'met-devika') && presentCharacters.includes('devika')) residents.push('devika');
  return residents;
}

function leadFor(flags: string[], presentCharacters: string[]): SharedSpaceLead | null {
  return eligibleResidents(flags, presentCharacters)[0] ?? null;
}

function speakerFor(lead: SharedSpaceLead): string {
  return lead === 'ananya' ? 'Ananya' : lead === 'meera' ? 'Meera' : 'Devika';
}

function effect(
  character: SharedSpaceLead,
  changes: Partial<RelationshipStats>,
  memory: string,
  flag: string
): ChoiceEffect[] {
  return [{ character, changes, memory, flag }];
}


function sharedResidentDialogue(flags: string[], stage: 'opening' | 'trial', presentCharacters: string[]): string {
  const ananya = has(flags, 'met-ananya') && presentCharacters.includes('ananya');
  const meera = has(flags, 'met-meera') && presentCharacters.includes('meera');
  const devika = has(flags, 'met-devika') && presentCharacters.includes('devika');
  const lines: string[] = [];

  if (stage === 'opening') {
    if (ananya && meera) {
      lines.push('Ananya tilts the sketchbook towards Meera. “If I move the bench closer to the tree, the path opens up.” Meera studies the drawing. “Only if the corner stays wide enough for someone coming through with a bicycle.” Ananya shifts the pencil line. “That is why I brought the sketch instead of a final plan.”');
    }
    if (ananya && devika) {
      lines.push('Devika taps the blank space beneath the noticeboard sketch. “A place for notices is useful. A list of instructions is something else.” Ananya nods. “Then the board needs room for information, not rules nobody agreed to.”');
    }
    if (meera && devika) {
      lines.push('Meera asks whether the photographs could help residents compare the layouts. Devika answers, “They can show how the space is used. They cannot show that everyone has agreed.” Meera nods. “Good. I would rather keep those two things separate.”');
    }
  } else {
    if (ananya && meera) {
      lines.push('Ananya measures the gap beside the bench with the edge of her sketchbook. Meera watches a cyclist pass. “That turn is easier now. The photograph will not tell us whether it stays easy when the square is busier.” Ananya looks up. “Then we check it when it is busy too.”');
    }
    if (ananya && devika) {
      lines.push('Devika checks the wording on the temporary notice. “It says this is a trial. It does not assign anyone a permanent duty.” Ananya answers, “That is what I intended. I want the space tested, not a new committee created by accident.”');
    }
    if (meera && devika) {
      lines.push('Meera offers to make a second set of photographs after the bench has been used for a few days. Devika asks her to keep the captions observational. “A picture can make a temporary arrangement look officially approved.” Meera replies, “Then the caption will say when it was taken and what was still being tested.”');
    }
  }

  return lines.join(' ');
}

function privateOpeningChoices(): CharacterArcChoice[] {
  return [
    { label: 'Ask what people find inconvenient when they actually use the space.', response: 'I keep that as a private observation. I have not asked anyone or shared the thought.', effects: [{ flag: 'c2-shared-space-1-private' }] },
    { label: 'Consider trying one small change for a week before agreeing to anything permanent.', response: 'A reversible trial seems worth considering, but I have not proposed it to anyone.', effects: [{ flag: 'c2-shared-space-1-private' }] },
    { label: 'Acknowledge that I am still getting used to the place.', response: 'I am still learning how the square works. I keep that uncertainty to myself rather than pretending I know what residents should do.', effects: [{ flag: 'c2-shared-space-1-private' }] }
  ];
}

function privateTrialChoices(): CharacterArcChoice[] {
  const marker = 'c2-shared-space-2-private';
  return [
    { label: 'Keep the clear path as the first priority.', response: 'Privately, I think the clear route matters most. That is my own view, not a recommendation the residents have heard.', effects: [{ flag: marker }, { flag: 'c2-trial-private-clear-path' }] },
    { label: 'Keep a shaded sitting place, with the path marked clearly around it.', response: 'Privately, I would preserve the shaded seat while keeping the route open. I have not asked anyone to follow that preference.', effects: [{ flag: marker }, { flag: 'c2-trial-private-shade' }] },
    { label: 'Compare both layouts on different days before deciding.', response: 'Privately, I would want to see both arrangements at different times. I have not suggested a comparison to the residents.', effects: [{ flag: marker }, { flag: 'c2-trial-private-compare' }] },
    { label: 'Stay out of the decision and let the residents choose.', response: 'I leave the decision with the people who use the square. I have not taken part in their discussion or communicated a preference.', effects: [{ flag: marker }, { flag: 'c2-trial-private-observer' }] }
  ];
}

function privateTrialText(flags: string[]): string {
  const priorVisit = has(flags, 'c2-shared-space-1-private')
    ? 'I was here for an earlier look at the square, but I kept my thoughts to myself. The arrangement now reflects work the residents have done independently; it is not a response to a suggestion I made.'
    : has(flags, 'c2-shared-space-1-complete')
      ? 'I was part of the first conversation, but none of the residents I know is here now. The residents have continued their own work since then. I can observe the temporary arrangement without claiming that this private choice changes their next step.'
      : 'I missed the first conversation. The residents have continued their own discussion without me. I can observe the temporary arrangement, but I have not asked anyone to follow my private preference.';
  return [
    'The square is in ordinary use. The bench can still be moved, the route remains open, and the notice describes the arrangement as temporary.',
    priorVisit,
    'I walk the route from the entrance and then approach from the green path. The bench feels closer from one angle than the other. A person carrying a bag would need a little more room near the turn, while the shade makes the seat useful when the sun reaches the open side.',
    'The open patch has not been filled simply to make the square look finished. I can see why the residents have left the layout adjustable. One visit cannot tell me what they should decide, and I have no reason to turn my private impression into an instruction.',
    'I leave the square as I found it. The temporary arrangement remains in the residents’ hands.'
  ].join('\n\n');
}

function openingText(flags: string[], presentCharacters: string[]): string {

  const lead = leadFor(flags, presentCharacters) ?? 'ananya';
  const observations = [
    has(flags, 'met-ananya') && presentCharacters.includes('ananya')
      ? 'Ananya has a sketchbook open against her forearm. Three quick drawings show a wider path, a shaded bench and a noticeboard that does not block the entrance.'
      : '',
    has(flags, 'met-meera') && presentCharacters.includes('meera')
      ? 'Meera is looking across the square without lifting her camera. She watches how people move between the tree and the path, then photographs the empty stretch after people have moved through.'
      : '',
    has(flags, 'met-devika') && presentCharacters.includes('devika')
      ? has(flags, 'returned-devika-folder')
        ? 'Devika has the slim folder I returned to her tucked beneath one arm. She is looking over the noticeboard, where two new sheets have been pinned above an older announcement.'
        : 'Devika is reading the noticeboard, where two new sheets have been pinned above an older announcement.'
      : ''
  ].filter(Boolean).join(' ');

  const allThreePresent = ['ananya', 'meera', 'devika'].every(id => has(flags, 'met-' + id) && presentCharacters.includes(id));
  const weatherBeat = allThreePresent
    ? 'A gust catches the corner of Ananya’s sketchbook. Meera reaches out to stop the page folding over while Devika presses the folder against the breeze. Ananya says the wind is trying to make the drawing less final. Meera says it may be the only thing allowed to change the page today. Devika replies that if they keep holding it open, they might have to agree on something before the paper escapes. Ananya laughs and says she is not accepting a deadline from the weather. Meera lets go once the page lies flat; Devika releases the folder. The moment is brief and familiar, and nobody asks me to decide anything.'
    : '';

  const leadLine: Record<SharedSpaceLead, string> = {
    ananya: '“I have sketched a few ways to arrange the bench, but I want to understand how people actually use the path before I settle on anything.”',
    meera: '“People keep pausing under the tree, then shifting when someone comes through with a bicycle. We should look at how the space is used, not just how it photographs.”',
    devika: '“Before anyone treats the noticeboard or a rota as a rule, we should be clear about what residents have actually agreed to.”'
  };

  const eligibleCount = ['ananya', 'meera', 'devika'].filter(id => has(flags, 'met-' + id) && presentCharacters.includes(id)).length;
  const discussionContext = eligibleCount >= 2
    ? 'The residents have different ideas about what the space needs. Nobody is arguing for the sake of it; they are describing different parts of the same place.'
    : 'The resident who is here is considering one part of the square, without claiming to speak for anyone else.';
  const invitationContext = eligibleCount >= 2
    ? 'The conversation continues between them. I am invited to offer an observation, not appointed to settle the question.'
    : 'The resident turns towards me and asks what I have noticed. I am invited to offer an observation, not appointed to settle the question.';

  return 'The square is busy this afternoon. A child is balancing a paper cup on the low wall. Someone has left a folded newspaper on the bench, and one corner of the noticeboard is lifting in the breeze. ' +
    observations + ' ' + weatherBeat + ' ' + sharedResidentDialogue(flags, 'opening', presentCharacters) + ' ' +
    discussionContext + ' ' + leadLine[lead] + ' ' + invitationContext;
}

function openingAftermath(flags: string[], presentCharacters: string[]): string {
  const residents = eligibleResidents(flags, presentCharacters);
  if (residents.length >= 2) {
    const lines = [
      'The residents who are here agree that the alternatives should stay clear and that the square should be observed at more than one hour. That agreement belongs only to the people present; it does not stand in for anyone absent.',
      ...(residents.includes('ananya') ? ['Ananya turns the sketch towards the others and draws a second line beside the bench. She keeps it as a possibility, not a recommendation.'] : []),
      ...(residents.includes('meera') ? ['Meera points out that the drawing cannot show how people adjust when someone is already sitting there. She can document the space without treating a photograph as a resident’s opinion.'] : []),
      ...(residents.includes('devika') ? ['Devika makes a note distinguishing a concern from a decision. Both observations can be recorded without treating either as a final answer.'] : []),
      'Nobody assigns me a task. The people who are here continue comparing what they can observe before making their own decisions.'
    ];
    return lines.join(' ');
  }
  const resident = residents[0];
  if (resident === 'ananya') return 'Ananya returns to her sketch and keeps the second bench position as a possibility, not a recommendation. She does not ask me to confirm the next step.';
  if (resident === 'meera') return 'Meera looks from the photograph to the path and notes that another hour would give her a different view. She does not ask me to take a side.';
  if (resident === 'devika') return 'Devika records the concern as an open question rather than an agreed rule. She leaves the next step with the residents.';
  return '';
}

function openingChoices(lead: SharedSpaceLead, flags: string[], presentCharacters: string[]): CharacterArcChoice[] {
  const responses: Record<SharedSpaceLead, [string, string, string]> = {
    ananya: [
      '“Good. We should start with the part that makes someone change direction, not the part that looks untidy in a sketch.”',
      '“A temporary layout. Chalk, a movable bench, nothing that needs a contractor. That I can work with.”',
      '“Fair. We will argue about the bench without you, then. You can tell us what you notice next time.”'
    ],
    meera: [
      '“That is useful. I can photograph the space after people have moved through, but I do not want to turn anyone into an unasked-for subject.”',
      '“A trial gives us something real to compare. The place looks different when people are actually using it.”',
      '“That is fair. I can keep documenting the space without asking you to take a side.”'
    ],
    devika: [
      '“I can write down the concerns without turning them into a decision yet. Those are two different things.”',
      '“A temporary arrangement is easier to review. Nobody should be asked to agree to a permanent rule before the options are clear.”',
      '“That is a reasonable position. Being present does not make you responsible for every decision.”'
    ]
  };
  const availableResidents = eligibleResidents(flags, presentCharacters);
  const aftermath = openingAftermath(flags, presentCharacters);
  const responseFor = (choiceIndex: 0 | 1 | 2): string => [
    availableResidents
      .map(resident => availableResidents.length > 1 ? `${speakerFor(resident)}: ${responses[resident][choiceIndex]}` : responses[resident][choiceIndex])
      .join('\n\n'),
    aftermath
  ].filter(Boolean).join('\n\n');
  return [
    {
      label: 'Ask what people find inconvenient when they actually use the space.',
      response: responseFor(0),
      effects: effect(lead, { familiarity: 1, trust: 1 }, 'Candy helped the residents describe practical needs for the shared square before choosing a design.', 'c2-participation-listened')
    },
    {
      label: 'Suggest trying one small change for a week before agreeing to anything permanent.',
      response: responseFor(1),
      effects: effect(lead, { respect: 1, familiarity: 1 }, 'Candy suggested a reversible trial for the shared square rather than a permanent decision.', 'c2-participation-trial')
    },
    {
      label: 'Say you are still getting used to the place and would rather hear what the residents decide.',
      response: responseFor(2),
      effects: effect(lead, { respect: 1 }, 'Candy chose to let the residents work through the shared-space question without taking responsibility for it.', 'c2-participation-observed')
    }
  ];
}

function trialText(flags: string[], presentCharacters: string[]): string {
  const callback = has(flags, 'c2-shared-space-1-private')
    ? 'The residents have continued their own discussion since my earlier visit. I kept my thoughts private, so the arrangement reflects their decisions rather than a suggestion from me.'
    : has(flags, 'c2-participation-trial')
      ? 'The chalk marks are still visible from the first conversation. The bench has been moved just enough to test the walking line, and nobody has fixed anything permanently.'
      : has(flags, 'c2-participation-listened')
        ? 'The residents have kept the notes from the first conversation. The practical concerns are written in the words people used, not rewritten as a design brief.'
        : has(flags, 'c2-participation-observed')
        ? 'The residents have continued without assigning me a role. I am seeing the arrangement now, not claiming to have shaped it.'
        : has(flags, 'c2-shared-space-1-complete')
          ? 'The residents have continued the discussion since our first conversation. A few small changes have been tried, and the square looks a little different from last week.'
          : 'I missed the first conversation. The temporary arrangement reflects the residents’ own discussion and observations; I did not communicate a preference or take part in that decision.';

  const observations = [
    has(flags, 'met-ananya') && presentCharacters.includes('ananya') ? 'Ananya checks the distance between the bench and the path, then steps back to see it from the entrance.' : '',
    has(flags, 'met-meera') && presentCharacters.includes('meera') ? 'Meera compares the empty-space photographs from the previous week and points out where people naturally pause.' : '',
    has(flags, 'met-devika') && presentCharacters.includes('devika') ? 'Devika has a short draft ready, but she does not read it aloud unless someone asks.' : ''
  ].filter(Boolean).join(' ');

  const residentFollowThrough = [
    has(flags, 'met-ananya') && presentCharacters.includes('ananya')
      ? 'Ananya places the two drawings beside each other. She points to the route line and the space where someone might stand before sitting down. “The drawings were never meant to predict every movement. They show the trade-off clearly enough for the residents to decide what they want to test again.” She adds that if the bench moves, the turn should be checked while somebody is sitting there; an empty bench makes every route look wider.'
      : '',
    has(flags, 'met-meera') && presentCharacters.includes('meera')
      ? 'Meera looks at the photographs on her camera. She has not included faces or framed anyone as an example. The pictures show the bench, the path and the changing shade. “A photograph can help people remember where something was, but it cannot tell them whether a person felt comfortable passing through.”'
      : '',
    has(flags, 'met-devika') && presentCharacters.includes('devika')
      ? 'Devika turns the temporary notice towards the group. It says the layout is still being tested and that residents can raise a concern without accepting a permanent duty. “We can record what we decided to try. We should not write that everyone has agreed to maintain it indefinitely.”'
      : ''
  ].filter(Boolean).join(' ');

  const householdNotes = [
    has(flags, 'c2-deepa-light') ? 'Deepa’s point about the shade moving after eleven is still in my mind; the bench needs to be judged at more than one time of day.' : '',
    has(flags, 'c2-deepa-children') ? 'Deepa’s point about how children use the open patch stays in the discussion; a clear path matters as much as a place to sit.' : '',
    has(flags, 'c2-deepa-space') ? 'Deepa’s reminder that an empty patch can still be useful has kept the group from filling every corner.' : '',
    has(flags, 'c2-kiran-safety') ? 'Kiran’s distinction between a rocking surface stone and a deeper problem remains a note for inspection, not a promise of repair.' : '',
    has(flags, 'c2-kiran-boundary') ? 'Kiran can offer a quick look when he is passing, but nobody is treating that as a professional inspection.' : '',
    has(flags, 'c2-kiran-sequence') ? 'The residents have kept the layout decision separate from any paid repair work, as Kiran suggested.' : '',
    has(flags, 'c2-ajji-share') ? 'Ajji has offered a hardy cutting for the square, without taking responsibility for every plant.' : '',
    has(flags, 'c2-ajji-practical') ? 'Ajji’s point remains in the notes: plants should be added only if someone is willing to care for them.' : '',
    has(flags, 'c2-ajji-small') ? 'Ajji has offered a small contribution and kept the plan modest.' : '',
    has(flags, 'c2-meera-route-order') ? 'Meera has arranged the prints as a route through the spaces people use, without turning it into a guided walk.' : '',
    has(flags, 'c2-meera-quiet-first') ? 'Meera is opening the sequence with a quiet frame, giving people time to look before telling them what to notice.' : '',
    has(flags, 'c2-meera-light-order') ? 'Meera is grouping the prints by changing light rather than by location.' : '',
    has(flags, 'c2-devika-clear') ? 'Devika’s draft keeps the exception for anyone unable to contribute in the main text, not in a footnote.' : '',
    has(flags, 'c2-devika-sequence') ? 'The agreement sets out who checks and calls for repairs before it mentions shared costs.' : '',
    has(flags, 'c2-devika-plain') ? 'The agreement is short without hiding whether contributions are voluntary or what people agree to.' : '',
    has(flags, 'c2-exception-essential') ? 'The draft now separates essential checks from routine rota jobs, so an absence does not leave a safety concern without a fallback.' : '',
    has(flags, 'c2-exception-swap') ? 'The rota names tasks rather than fixed households, allowing residents to swap when needed without losing track of the work.' : '',
    has(flags, 'c2-exception-voluntary') ? 'The arrangement stays small and voluntary; nobody is treated as committed simply because they did not object.' : '',
    has(flags, 'c2-kabir-priority') ? 'Kabir kept the tree and widened the road around it, making room for more than one use.' : '',
    has(flags, 'c2-kabir-bus') ? 'Kabir has added a bus stop and a tiny waiting area; a route needs places to pause as well as places to pass through.' : '',
    has(flags, 'c2-kabir-own-town') ? 'Kabir moved the bridge again because he wanted to test the layout he chose himself.' : '',
    has(flags, 'c2-rohan-open-game') ? 'Rohan has chosen an open game that people can join or leave without stopping the evening.' : '',
    has(flags, 'c2-rohan-own-fun') ? 'Rohan has kept a slower game he actually wants to play, not only what everyone else might like.' : '',
    has(flags, 'c2-rohan-reciprocal') ? 'Rohan has planned something for early arrivals that still works if Candy cannot make it.' : '',
    has(flags, 'c2-isha-distance-test') ? 'Isha has kept the distance test beside the revised print, checking whether the first thing a reader notices matches the intended message.' : '',
    has(flags, 'c2-isha-hierarchy') ? 'Isha has moved the event, date and location ahead of the decorative elements so readers can find the essentials quickly.' : '',
    has(flags, 'c2-isha-balance') ? 'Isha has kept the illustration while reducing its space enough for the important information to remain clear.' : ''
  ].filter(Boolean).join(' ');

  const lead = leadFor(flags, presentCharacters) ?? 'ananya';
  const leadLine: Record<SharedSpaceLead, string> = {
    ananya: '“We have seen how people use it. Now we can adjust the layout around the clear path and the places where people actually pause.”',
    meera: '“The photographs show where people pause and where they move through. It is easier to talk about the space when we can see how it is being used.”',
    devika: '“We have enough to review the arrangement. We should record what worked and leave the parts that need adjustment open.”'
  };

  const eligibleCount = ['ananya', 'meera', 'devika'].filter(id => has(flags, 'met-' + id) && presentCharacters.includes(id)).length;
  const discussionContext = eligibleCount >= 2
    ? 'Someone asks whether the bench can stay where it is. Another resident says the path is easier to pass. A third points out that the noticeboard still needs a cover when the rain comes sideways. The arrangement is useful because it can still change.'
    : 'The present resident considers the bench, the walking route and the noticeboard as separate questions. The arrangement is useful because it can still change.';

  const reviewConversation = eligibleCount >= 2
    ? 'The residents who are here keep the bench position, the walking route and the noticeboard cover as separate questions. The lead asks everyone to distinguish what they saw from what they think should happen next. The observations do not cancel one another: the bench was easier to reach closer to the tree, the wider route mattered more when it was occupied, and the shade had moved by a later visit. The next useful step is to keep the arrangement temporary and check the route when the bench is occupied. The noticeboard cover can be considered separately. Nobody needs to create a committee, collect a fee or promise a weekly shift before the residents know whether the arrangement works.'
    : eligibleCount === 1
      ? 'The resident keeps the bench position, the walking route and the noticeboard cover as separate questions. She distinguishes what she has seen from what she would like to examine next. The next useful step is to keep the arrangement temporary and check the route when the bench is occupied. The noticeboard cover can be considered separately; neither question needs a committee, fee or weekly shift.'
      : '';

  return callback + ' ' + observations + ' ' + sharedResidentDialogue(flags, 'trial', presentCharacters) + ' ' + residentFollowThrough + ' ' + householdNotes + ' ' +
    discussionContext + ' ' + reviewConversation + ' ' + leadLine[lead];
}

function trialOutcomeAftermath(choiceIndex: 0 | 1 | 2 | 3, flags: string[], presentCharacters: string[]): string {
  const residents = eligibleResidents(flags, presentCharacters);
  if (residents.length === 0) return '';
  const byResident: Record<SharedSpaceLead, [string, string, string, string]> = {
    ananya: [
      'Ananya returns to the chalk line and adjusts the bench just enough to preserve the wider turn. She checks the approach from the entrance and walks the route herself rather than judging the drawing from beside the bench.',
      'Ananya marks the walking edge around the shaded bench and checks the turn from the entrance. She leaves enough room for someone to pass without asking the person sitting there to move every time.',
      'Ananya keeps both sketches and marks the two positions as alternatives rather than moving the bench back and forth without a reason.',
      'Ananya keeps the two layout sketches without asking anyone to choose immediately.'
    ],
    meera: [
      'Meera offers to photograph the layout from the same entrance point after the check. She keeps the camera on the arrangement and avoids treating a passer-by as proof that the route works.',
      'Meera points out that the shade will move during the day. One comfortable hour cannot prove the position works at every hour, so the same seat can be compared later.',
      'Meera says the comparison will only be useful if the photographs are taken from the same viewpoints; otherwise a change in angle could look like a change in the layout.',
      'Meera can record the different views without making a photograph stand in for a resident’s opinion.'
    ],
    devika: [
      'Devika notes that the clear route is the priority for this part of the trial, without turning one temporary position into a permanent measurement.',
      'Devika records that the shaded sitting place is being retained during the trial, without promising that it will remain comfortable in every season.',
      'Devika adds the time and position to the notes without promising that someone will inspect the square every day.',
      'Devika records the residents’ own next step rather than adding my preference to the note.'
    ]
  };
  const lines = residents.map(resident => byResident[resident][choiceIndex]);
  if (choiceIndex === 3 && residents.length >= 2) {
    lines.push('The residents keep the bench position separate from the noticeboard cover. They may differ about which question should be answered first, but they can review the route and shade separately. The next step remains theirs; my choice not to direct it is not treated as a problem.');
  } else if (choiceIndex === 3) {
    lines.push('The resident keeps the bench position separate from the noticeboard cover and leaves the next step open without treating my choice as a decision for anyone else.');
  } else if (choiceIndex === 2) {
    lines.push('The same route can be compared in ordinary use at different periods. A missed day is not a failed test, and nobody has to rearrange a routine to produce a perfect record.');
  } else if (choiceIndex === 1) {
    lines.push('The arrangement remains open to review, with the route question separate from the shade question.');
  } else {
    lines.push('The next step is a temporary review of the route while the bench is occupied. Nobody is asked to watch it continuously.');
  }
  lines.push('The selected response is not binding. The layout remains temporary, the noticeboard cover remains a separate question, and I am not asked to maintain the chalk marks, check the bench or collect comments.');
  return lines.join(' ');
}

function trialChoices(lead: SharedSpaceLead, flags: string[], presentCharacters: string[]): CharacterArcChoice[] {
  const responses: Record<SharedSpaceLead, [string, string, string, string]> = {
    ananya: [
      '“Then the clear route stays the priority. We can move the bench without losing the shade entirely.”',
      '“All right. The sitting place matters too. We will keep the path clear around it and test the turn again.”',
      '“That is sensible. We can compare both layouts on different days instead of arguing from one afternoon.”',
      '“That is fine. The residents can make the call. You do not have to be part of every decision.”'
    ],
    meera: [
      '“I can photograph the route after the adjustment. The picture should show whether people can pass without having to pose for it.”',
      '“The shade is part of how people use the square. We can keep it and still leave enough room to move.”',
      '“Let us see how it feels at different times. One afternoon is not the whole week.”',
      '“That is all right. I can keep an eye on how the space changes without asking you to take responsibility.”'
    ],
    devika: [
      '“Then the agreement should describe the clear route as the first priority, while leaving the exact bench position open to review.”',
      '“We can record that the sitting area stays, provided the route remains accessible. The wording should match what people have actually agreed.”',
      '“A short review period is reasonable. It is better to change a trial than pretend an uncertain decision is final.”',
      '“That is entirely fine. The residents can decide without assigning you a role.”'
    ]
  };
  const availableResidents = eligibleResidents(flags, presentCharacters);
  const responseFor = (choiceIndex: 0 | 1 | 2 | 3): string => [
    availableResidents
      .map(resident => availableResidents.length > 1 ? `${speakerFor(resident)}: ${responses[resident][choiceIndex]}` : responses[resident][choiceIndex])
      .join('\n\n'),
    trialOutcomeAftermath(choiceIndex, flags, presentCharacters)
  ].filter(Boolean).join('\n\n');
  return [
    {
      label: 'Keep the clear path as the first priority.',
      response: responseFor(0),
      effects: effect(lead, { respect: 1, trust: 1 }, 'Candy supported keeping a clear walking route through the shared square.', 'c2-trial-clear-path')
    },
    {
      label: 'Keep a shaded sitting place, with the path marked clearly around it.',
      response: responseFor(1),
      effects: effect(lead, { familiarity: 1, respect: 1 }, 'Candy supported retaining a shaded sitting place while keeping the walking route clear.', 'c2-trial-shade')
    },
    {
      label: 'Compare both layouts on different days before deciding.',
      response: responseFor(2),
      effects: effect(lead, { trust: 1, familiarity: 1 }, 'Candy suggested comparing the temporary layouts across more than one day before the residents decide.', 'c2-trial-compare')
    },
    {
      label: 'Stay out of the decision and let the residents choose.',
      response: responseFor(3),
      effects: effect(lead, { respect: 1 }, 'Candy left the final shared-space decision with the residents.', 'c2-trial-observer')
    }
  ];
}

export function getC241OptionalEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number,
  presentCharacters: string[]
): CharacterArcEvent | null {
  if (
    week !== 3 ||
    day !== 'SUNDAY' ||
    period !== 'MORNING' ||
    locationId !== 'shetty-home' ||
    has(flags, 'chapter-two-complete') ||
    has(flags, 'c2-41-complete') ||
    has(flags, 'c2-28-morning-complete') ||
    !presentCharacters.includes('deepa-shetty') ||
    !presentCharacters.includes('kabir-shetty')
  ) return null;

  const metDeepa = has(flags, 'met-deepa-shetty');
  const metKabir = has(flags, 'met-kabir');
  const introductions = [
    !metDeepa ? 'A woman at the veranda table looks up. “I’m Deepa, Isha and Kabir’s mother.”' : '',
    !metKabir ? 'A boy beside the cardboard town looks up. “I’m Kabir. This is my town.” I introduce myself, and he turns the model towards me.' : ''
  ].filter(Boolean);
  const c278Context = has(flags, 'c2-78-complete')
    ? 'Kabir remembers showing me the loose stop card. He says he has been thinking about the figure that could not reach it easily.'
    : 'Kabir explains that he made a small card for the bus to stop beside the road, but has not worked out the walking route. I have not seen the earlier test.';
  const c220Context = has(flags, 'c2-20-complete')
    ? 'The road already turns around the tree and leaves the open patch available.'
    : 'Kabir briefly explains that he changed the bend so the bus can reach both buildings without taking the tree’s space. I have not seen the earlier road-width test.';

  const text = [
    ...introductions,
    'Kabir has put the cardboard town back together. The road bends around the tree, and the paper bus can reach both buildings. A small stop card sits beside the road, still loose rather than glued to the base.',
    'Deepa is sorting a few things on the veranda table. She glances at the model when Kabir moves one of the paper figures from a building towards the stop.',
    '“You have kept the stop where you can move it,” Deepa says.',
    '“I don’t know if people can get there yet,” Kabir replies.',
    c278Context,
    c220Context,
    'He places one figure beside the second building and another near the stop. “The bus can come here. But this person has to get across the whole town.”',
    'Deepa asks him to show where the person would walk. Kabir lays a narrow strip of card from the building towards the stop. It crosses the bus’s turning space.',
    '“What happens if the bus comes through while someone is walking there?” Deepa asks.',
    'Kabir moves the bus along the road. It catches the strip and pushes it aside. He tries the strip closer to the tree, but then the figure has to pass through the open patch.',
    '“I don’t want the road to go through the tree. And I don’t want people to walk where the bus turns.”',
    'He takes another strip and places it beside the road instead of across it. The figure can follow the edge, but the path ends before it reaches the waiting place.',
    'Deepa asks whether the path needs to be straight. Kabir bends the strip around the open patch. The figure can reach the stop without crossing the bus’s turning space. He tests it from the other building, then moves the bus through the bend again.',
    '“It works from here too. The path is longer, but the bus can still turn.”',
    'He checks the open patch. It remains mostly clear, and the tree has not moved. The path is only a strip of card; he can change it if he finds a better route.',
    'I ask whether the path works for both buildings. Kabir tests the figure from each side, notices that one route is still awkward, shifts the strip slightly and tries again.',
    'I ask what happens when two people arrive together. Kabir places a second figure beside the first. They can wait without standing in the road, though he wants to make the waiting space a little wider.',
    'I let him test the route without suggesting a layout. Deepa watches as Kabir moves the bus and both figures through the model. He adjusts the strip himself and leaves it loose.',
    'Kabir takes a pencil and marks a small line where the path meets the waiting place. He does not name the stop or glue anything down. The bus route, path and open patch can still change independently.',
    '“I think people can get there now. I still have to see if the bus can come back the other way.”',
    'Deepa says he can test that another day. She does not turn the unfinished model into homework or ask him to complete it for anyone. Kabir puts the figures beside the model and leaves the path where it is.',
    'He asks whether the model should look exactly like the real town. “A little. But I can change things.”',
    'Deepa says that is the point of making a model. It can help him think about where people move without proving that one arrangement will work for everyone outside. If I mention the square, she keeps the distinction clear: Kabir’s model is his own town, not a vote or a design instruction for the residents.',
    'The visit ends with Kabir keeping ownership of the next test. Deepa has helped him think about access without taking over. I have joined the conversation without becoming the person who approves the model.'
  ].join('\n\n');

  const effects: ChoiceEffect[] = [
    ...(!metDeepa ? [{
      character: 'deepa-shetty' as CharacterKey,
      changes: { familiarity: 1, respect: 1 },
      memory: 'Candy met Deepa during Kabir’s optional model-town visit and heard her distinguish a child’s model from a real neighbourhood decision.',
      flag: 'met-deepa-shetty'
    }] : []),
    ...(!metKabir ? [{
      character: 'kabir-shetty' as CharacterKey,
      changes: { familiarity: 1, respect: 1 },
      memory: 'Candy met Kabir while he tested a pedestrian path to the waiting place in his cardboard town.',
      flag: 'met-kabir'
    }] : [])
  ];

  return {
    id: 'c2-41-path-to-stop',
    character: 'kabir-shetty',
    speaker: 'Narration',
    title: 'The path to the stop',
    locationId: 'shetty-home',
    completeFlag: 'c2-41-complete',
    advancesTime: false,
    text,
    choices: [{
      label: 'Finish the visit.',
      response: 'Kabir leaves the path loose so he can test the return route another day. Deepa leaves the next decision with him. The model remains his, and nothing from it becomes an instruction for the real square.',
      effects
    }]
  };
}

export function getC228MainlineEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  if (week !== 3) return null;

  if (
    day === 'SUNDAY' &&
    period === 'MORNING' &&
    locationId === 'green-path' &&
    !has(flags, 'c2-28-morning-complete') &&
    !has(flags, 'c2-41-complete')
  ) {
    const meeraPresent = has(flags, '__meera-present');
    const metMeera = has(flags, 'met-meera');
    const meeraIntroduction = meeraPresent
      ? metMeera
        ? 'Meera stands just beyond the tree’s shade with her camera lowered. “You came back to the green path. Either you like the shade or you’re beginning to suspect this is where the interesting things happen.”'
        : 'Meera stands just beyond the tree’s shade with her camera lowered. “I’m Meera. I take photographs for work, mostly freelance. You’re staying with Srinivasa uncle, right? I have seen you around, but we haven’t properly met.” I introduce myself. She gestures towards the path.'
      : '';
    const meeraConversation = meeraPresent
      ? [
          'She asks whether I want to walk towards the square.',
          'The first visit is quiet. The bench is mostly in shade, and the path is clear. From the entrance, the noticeboard is easy to see. The route looks comfortable.',
          'Meera asks what a photograph would leave out if she recorded the square now.',
          'I say it would not show how the place feels when people are there.',
          '“Exactly. An empty view can show the layout. It cannot tell us whether the layout works when people use it.”',
          'She keeps the camera down. We look at the bench from the green-path side. The tree and the seat line up differently from this angle. The route is still open, but the approach feels narrower than it did from the entrance.',
          'Meera says she can record the physical arrangement later, but she does not want to use a photograph as a substitute for watching how people move. She also does not want the camera to turn an ordinary passer-by into evidence for a decision they never agreed to.',
          'I ask whether she thinks the residents should choose the bench position today.',
          '“They can choose a next step. They don’t have to pretend it answers every question.”'
        ].join('\n\n')
      : [
          'I make the same comparison on my own. The square looks clear from the entrance. From the green path, the tree and bench overlap. Neither view is false, but each leaves something out.'
        ].join('\n\n');
    const meeraEffects: ChoiceEffect[] = meeraPresent
      ? [
          ...(!metMeera ? effect('meera', { familiarity: 1, respect: 1 }, 'Candy met Meera during the quiet green-path walk and heard her distinguish an empty photograph from a space being used.', 'met-meera') : []),
          ...effect('meera', { familiarity: 1, respect: 1 }, 'Candy and Meera compared the quiet view from the green path without treating a photograph as proof of how the square works.', 'c2-28-morning-meera-present')
        ]
      : [];
    return {
      id: 'c2-28-morning-quiet-view',
      character: 'meera',
      speaker: 'Narration',
      title: 'The quiet view',
      locationId: 'green-path',
      completeFlag: 'c2-28-morning-complete',
      requiresCharacterPresence: false,
      advancesTime: false,
      text: [
        'The morning begins on the green path. The trees are still holding the cooler air from the night, and the square is quiet beyond them.',
        meeraIntroduction,
        meeraConversation,
        'I leave the path before the day gets busy. The morning segment ends here. I can go home, visit another place or spend the rest of the morning however I like.'
      ].filter(Boolean).join('\n\n'),
      choices: [{
        label: 'Finish the morning walk.',
        response: 'I leave the green path and let the quiet view stay a small observation, not a conclusion about the trial.',
        effects: meeraEffects
      }]
    };
  }

  if (
    day === 'SUNDAY' &&
    period === 'AFTERNOON' &&
    locationId === 'square' &&
    !has(flags, 'c2-28-complete') &&
    !has(flags, 'c2-28-missed')
  ) {
    const morningContext = has(flags, 'c2-28-morning-complete')
      ? has(flags, 'c2-28-morning-meera-present')
        ? 'I remember the morning walk with Meera. The entrance view was clear, but the green-path approach made the tree and bench overlap. An empty photograph could show the layout; it could not tell us how the route felt when people were there.'
        : 'I made the quiet comparison on my own. The square looked clear from the entrance, while the green-path approach made the tree and bench overlap. Neither view was false, but each left something out.'
      : has(flags, 'c2-41-complete')
        ? 'I spent the morning with Deepa and Kabir. Kabir tested a loose path from the second building to the waiting place without crossing the bus’s turning space. His model helped him think about access, but it does not prove anything about the real square.'
        : 'If I did not see the morning view, the noticeboard note gives me the basic comparison: the entrance view was clear, while the green-path approach made the bench look closer to the route. It does not pretend I witnessed it myself.';
    const sharedOutcome = 'I give him my answer. He listens, then says he will pass it along when he next speaks with the residents. He does not promise that they will follow it; they will compare it with their own notes and decide for themselves.';
    const recordedOutcomes = [
      'The note records a small, reversible bench adjustment and another look at the walking route. The seat may lose a little shade, but the turn has more room.',
      'The bench stays where it is. The note records that the next test is making the notice easier to see from the green-path approach, without treating a visibility problem as a layout problem.',
      'The note records that the open patch will remain unassigned. It stays available for passing, pausing or play rather than receiving furniture simply to make the plan look complete.',
      'The current arrangement remains provisional. The residents make no new physical or notice change until they have a clearer reason to do so.'
    ];
    const outcomeClosing = 'Whichever limited step is selected, nobody orders permanent furniture, calls a contractor or receives a new maintenance duty. The two periods have not produced one perfect answer. They have given the residents a more useful description of what changes between a quiet hour and a busy one, and a next step that remains reversible. The surface concern remains separate and still needs the appropriate inspection route. The trial has not solved drainage or created a maintenance duty.';
    return {
      id: 'c2-28-busy-square-observation',
      character: 'meera',
      speaker: 'Narration',
      title: 'Two hours, two different squares',
      locationId: 'square',
      completeFlag: 'c2-28-complete',
      requiresCharacterPresence: false,
      advancesTime: false,
      text: [
        'Later that afternoon, I walk into the town square on my own. I have not stayed on the green path or followed Meera. The square is busier now. A person is reading the noticeboard. Someone else is waiting near the tree. Two people approach from opposite directions and slow down as they reach the bench.',
        morningContext,
        'The temporary arrangement has not stopped them passing. It has made one of them step closer to the edge than they expected. A person turns back to retrieve something left beside the bench, and the route changes again.',
        'The bench has shifted a little from where it began. Someone has moved it to make room for a bag, then left it in a position that still keeps the route open. Nobody has called a meeting to correct it. The adjustment is small, and the space is still usable.',
        'The residents’ notes are short. One describes the route near the occupied bench. Another records that the notice was easy to see from the entrance but harder to read from the green-path side. A third says the open patch remained useful after the afternoon became busy.',
        'The notes describe what happened, not a consensus. The bench remains adjustable, provided the walking route stays clear; the diagram is not a permanent rule.',
        'I stop beside the noticeboard long enough to read the rest of the sheet. The first lines describe the trial in plain language: the arrangement is temporary, the bench may be adjusted, and the open patch has not been assigned a permanent use. There is no list of people responsible for watching the square. There is no suggestion that someone must attend every review to have an opinion.',
        'A man standing near the board reads the heading twice. He looks towards the bench, then back at the paper.',
        '“So they’re still trying it?”',
        'I say that is how I understand it. The note describes what the residents are observing, not a final decision. He nods and says he sometimes sits there after walking back from the market. The shade reaches the bench at a useful time, but he has also had to move his bag when people pass close behind him.',
        '“If they’re still comparing things, what do you think the residents should try next?”',
        'I tell him I can offer one observation, not settle the layout. There is no formal contact route and no expectation that I keep collecting comments.',
        'A little later, a woman arrives with a folded umbrella while a child rides a small bicycle in a slow loop around the open patch. The child turns before reaching the bench, then pauses near the tree. The woman waits without calling across the square; when the child starts again, she moves towards the path. The patch gives the bicycle room to turn and lets the woman wait without standing in the walking line. A few minutes later, both have moved on.',
        'The shade remains useful, the open patch is usable, and the route still asks people to make small adjustments. One afternoon cannot settle whether the bench should move, the notice should change position or the arrangement should simply remain in place longer. It can show why those questions should stay separate.'
      ].join('\n\n'),
      choices: [
        {
          label: 'Move the bench slightly and observe the route again.',
          response: 'The adjustment is reversible. It gives the residents a clear comparison without claiming the new position is final. The seat may lose a little shade, but the path has more room near the turn. ' + sharedOutcome + '\n\n' + recordedOutcomes[0] + '\n\n' + outcomeClosing,
          effects: [{ flag: 'c2-28-bench-moved' }]
        },
        {
          label: 'Keep the bench where it is and improve the notice from the green-path side.',
          response: 'That may solve an information problem without changing the physical arrangement. The two questions should not be confused. The notice can be made easier to see while the bench remains in its current position. ' + sharedOutcome + '\n\n' + recordedOutcomes[1] + '\n\n' + outcomeClosing,
          effects: [{ flag: 'c2-28-notice-improved' }]
        },
        {
          label: 'Leave the open patch untouched and record that as an intentional choice.',
          response: 'Not adding furniture is not the same as forgetting the space. The open area remains available for passing, pausing or play. Nobody is asked to give it a permanent purpose. ' + sharedOutcome + '\n\n' + recordedOutcomes[2] + '\n\n' + outcomeClosing,
          effects: [{ flag: 'c2-28-open-patch' }]
        },
        {
          label: 'Make no further change until the residents have more observations.',
          response: 'Waiting is also a decision. The current arrangement remains temporary, and nobody is assigned to monitor it. The residents can continue using the space without treating every small movement as a new test. ' + sharedOutcome + '\n\n' + recordedOutcomes[3] + '\n\n' + outcomeClosing,
          effects: [{ flag: 'c2-28-wait-for-observations' }]
        }
      ]
    };
  }

  return null;
}

export function getSharedSpaceArcEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number,
  presentCharacters: string[]
): CharacterArcEvent | null {
  if (has(flags, 'chapter-two-complete')) return null;
  if (day !== 'SATURDAY' || period !== 'AFTERNOON' || locationId !== 'square') return null;
  const lead = leadFor(flags, presentCharacters);

  if (!has(flags, 'c2-shared-space-1-complete') && week < 3) {
    if (week < 2) return null;
    return lead
      ? {
          id: 'c2-shared-space-opening',
          character: lead as CharacterKey,
          speaker: speakerFor(lead),
          title: 'A place people use differently',
          locationId: 'square',
          completeFlag: 'c2-shared-space-1-complete',
          text: openingText(flags, presentCharacters),
          choices: openingChoices(lead, flags, presentCharacters)
        }
      : {
          id: 'c2-shared-space-opening',
          character: 'candy',
          speaker: 'Narration',
          title: 'A place people use differently',
          locationId: 'square',
          completeFlag: 'c2-shared-space-1-complete',
          requiresCharacterPresence: false,
          text: [
            'The square is busy this afternoon. A child balances a paper cup on the low wall while a cyclist slows near the bend. The bench, tree and noticeboard are all being used in ordinary ways.',
            'I do not see anyone I know well enough to join in a conversation. I watch how people pass the bench, where they pause and how the noticeboard sits beside the entrance. I can form an impression, but I have not spoken to a resident or changed anyone’s plan.',
            'The square belongs to the people who use it every day. I can notice what works for me without pretending that my view is a decision.'
          ].join('\n\n'),
          choices: privateOpeningChoices()
        };
  }

  if (!has(flags, 'c2-shared-space-2-complete')) {
    if (week < 3) return null;
    return lead
      ? {
          id: 'c2-shared-space-trial',
          character: lead as CharacterKey,
          speaker: speakerFor(lead),
          title: 'A week on the ground',
          locationId: 'square',
          completeFlag: 'c2-shared-space-2-complete',
          text: trialText(flags, presentCharacters),
          choices: trialChoices(lead, flags, presentCharacters)
        }
      : {
          id: 'c2-shared-space-trial',
          character: 'candy',
          speaker: 'Narration',
          title: 'A week on the ground',
          locationId: 'square',
          completeFlag: 'c2-shared-space-2-complete',
          requiresCharacterPresence: false,
          text: privateTrialText(flags),
          choices: privateTrialChoices()
        };
  }

  return null;
}
