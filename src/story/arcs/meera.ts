import type { ChoiceEffect, LocationId, RelationshipStats } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import type { CharacterArcChoice, CharacterArcEvent } from './types';

export type MeeraArcEvent = CharacterArcEvent;

const pathDays: WorldDay[] = ['MONDAY', 'WEDNESDAY', 'FRIDAY', 'SUNDAY'];
const teaDays: WorldDay[] = ['TUESDAY', 'THURSDAY', 'SATURDAY'];

function effect(changes: Partial<RelationshipStats>, memory: string, flag: string): ChoiceEffect[] {
  return [{ character: 'meera', changes, memory, flag }];
}

export function getMeeraMainlineConsentEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  const has = (flag: string) => flags.includes(flag);
  if (
    week !== 3 ||
    day !== 'FRIDAY' ||
    period !== 'MORNING' ||
    locationId !== 'green-path' ||
    has('c2-47-complete') ||
    has('c2-47-missed')
  ) return null;

  const opening = has('met-meera')
    ? ''
    : 'Meera lowers the folder slightly. “I’m Meera. I take photographs for work, mostly freelance. I have been recording the temporary layout here, but I don’t think we’ve properly met.” I introduce myself.';
  const introductionEffects = has('met-meera')
    ? []
    : effect(
        { familiarity: 1, respect: 1 },
        'Candy met Meera while she was deciding how to document the temporary layout without using an unconsented photograph.',
        'met-meera'
      );
  const c2_17Context = has('c2-17-complete')
    ? 'Meera says, “You remember the empty-layout frame I took from the green path? I kept that one. There’s another frame with a passer-by, and I’m still not comfortable using it without asking.”'
    : 'Meera says, “I’ve been recording the temporary layout from the same viewpoints. One frame includes a passer-by. It is a stronger composition, but that person never agreed to be part of a public photo essay, so I haven’t used it.”';
  const c2_49Context = has('c2-49-complete')
    ? 'Meera mentions that she sent Isha a picture of the draft caption the previous evening. She wanted to know whether the wording was easy to find beneath the image, not whether Isha approved the photograph. Isha replied that the photograph catches the eye first, while the caption gives the reader somewhere to go next. She suggested leaving a little space between the image and the text so the two do not compete. Meera says she had been thinking about the caption as a sentence and Isha had been thinking about it as part of a page. Neither view was wrong; they were answering different questions. Isha did not ask to redesign the photo essay, and Meera did not ask her to choose the images. Their exchange ended with Meera moving the caption slightly lower and Isha saying she would like to see the printed version when it is ready.'
    : 'Meera says she may ask someone who thinks about page layout to look at the caption later; the photograph and its editorial decision remain hers.';
  const sharedAfterChoice = [
      "She places the third print in a separate sleeve. The first two remain in the working folder.",
      "“I don't have to pretend I dislike the photograph just because I'm not going to use it.”",
      "She turns the sleeve over so the image is no longer visible through the paper. She says she still likes the composition. The light is good, and the movement gives the frame something the empty photographs cannot provide. But the person in it has not agreed to become part of the record, and the strength of the picture does not change that.",
      "“You can keep the photograph without making it public.”",
      "“Sari. Keeping something and using it are different decisions.”",
      "She writes a small note on the sleeve so she will remember why it was set aside. She does not mark it as a failed photograph or delete it from her work. It can remain part of her private archive without becoming evidence for the residents or an image in the shared-space sequence.",
      "Beside the two working prints she writes: *Temporary layout, photographed from the entrance and tree side; not a record of resident opinion.*",
      "The first caption reads: *A temporary arrangement at the square, photographed before the trial review.* Meera adds the date and identifies the two viewpoints. When she places the sentence beneath the bench photograph, she notices how easily a caption can sound like a complete account of a place. She changes the opening to *One view of the temporary layout* and keeps the description factual. The bench image shows the route; the tree image records the shaded sitting area. Neither image establishes whether the arrangement worked or how residents felt about it.",
      "“Does that make it sound too cautious?”",
      "“Maybe. But cautious isn't the same as vague. I can be precise about what I photographed and leave the rest open.”",
      "She reads the caption once more, removes a phrase that implied a response from residents, and saves it as a working note. If she later wants to include people's opinions, that will require a separate conversation with them; the photographs cannot supply those opinions for her.",
      "“I want someone to be able to look at this later and know what they're seeing. Not what I hoped they would see.”",
      "The caption is not final, but it is accurate enough to keep beside the two prints while she works on the sequence. She does not need to settle the title or publication order today.",
      c2_49Context,
      "“I can say what the photograph shows. I can't use the caption to tell people what the residents think.”",
      "She considers whether to include both empty-space photographs. One shows the bench and the route clearly. The other shows the tree and the shade. They are not duplicates, but they may be more useful as two separate records than as a single sequence.",
      "I look at the two empty-space photographs again. The bench image explains the route; the tree image shows why the shaded seat matters.",
      "“They answer different questions. I wouldn't treat one as a replacement for the other.”",
      "Meera agrees. She keeps both in the working selection for now and will decide the final sequence when she sees how they sit together on the page.",
      "She puts the unconsented image in the private sleeve and the two empty-space images in the working folder. The folder is still open to future work, but the editorial boundary is clear. She can decide to publish a small selection later without needing to use the most visually striking frame."
  ].join('\n\n');
  const sharedFlags = [
    { flag: 'meera-arc-2-complete' },
    { flag: 'c2-47-consent-respected' }
  ];
  const choices: CharacterArcEvent['choices'] = [
    {
      label: 'Keep it in the private folder and use the empty-space photographs.',
      response: 'Meera agrees. The sequence can show the layout without using the passer-by as visual evidence. She marks the third print not for publication.\n\n' + sharedAfterChoice,
      effects: [...introductionEffects, ...effect({ respect: 1, trust: 1 }, 'Candy supported keeping an uncertain portrait private and using the empty-space photographs.', 'c2-47-private-folder'), { flag: 'meera-arc-privacy-first' }, ...sharedFlags]
    },
    {
      label: 'Crop the person out, then review the composition again.',
      response: 'Meera tries the crop. It removes the identifiable figure, but it also removes the part of the path that helps explain the route. She decides the image is less useful than the original empty-space view.\n\n' + sharedAfterChoice,
      effects: [...introductionEffects, ...effect({ familiarity: 1, respect: 1 }, 'Candy suggested a crop, and Meera reviewed whether it still represented the space accurately.', 'c2-47-crop-review'), { flag: 'meera-arc-privacy-first' }, ...sharedFlags]
    },
    {
      label: 'Ask the person for permission if she naturally sees them again.',
      response: 'Meera says she can ask, but she will not search for the person or make the photograph’s use depend on getting a yes. If the opportunity does not arise, the image stays private.\n\n' + sharedAfterChoice,
      effects: [...introductionEffects, ...effect({ trust: 1, respect: 1 }, 'Candy suggested a low-pressure invitation only if Meera naturally meets the person again.', 'c2-47-ask-if-natural'), { flag: 'meera-arc-consent-first' }, ...sharedFlags]
    },
    {
      label: 'Leave the whole sequence unpublished until she is sure.',
      response: 'Meera says that is possible, but she does not want uncertainty about one image to stop her from using the two that are already clear and appropriate. She can publish a smaller, honest selection later.\n\n' + sharedAfterChoice,
      effects: [...introductionEffects, ...effect({ trust: 1, respect: 1 }, 'Candy supported holding the uncertain photograph private while Meera decides what the clear images can responsibly show.', 'c2-47-hold-unpublished'), { flag: 'meera-arc-privacy-first' }, ...sharedFlags]
    }
  ];
  return {
    id: 'c2-47-meera-photo-consent',
    character: 'meera',
    speaker: 'Narration',
    title: 'The photograph that stays in the folder',
    locationId: 'green-path',
    completeFlag: 'c2-47-complete',
    requiresCharacterPresence: true,
    text: [
      opening,
        "Meera has a small folder with three prints and a few contact sheets. She is not photographing the path at this moment. She has already taken the images she wanted of the empty layout and is deciding which ones are useful enough to keep in the working selection.",
        "One print shows the bench from the entrance. Another shows the tree and the shaded patch. A third includes a person at the far edge of the frame, too distant to recognise clearly, but close enough that Meera is not comfortable using it without asking.",
        "“I like this one. That's exactly why I'm not sure I should use it.”",
        "She explains that the person was not posing. They were passing through, and the camera caught them in a moment that made the composition look more complete. The image is visually strong, but the person did not agree to be part of a public photo essay.",
        "“You could crop them out.”",
        "“I could. But then I need to ask whether the crop still tells the truth about the space. If I remove the person, I might make the square look emptier than it was. If I leave them in, I may use someone else's ordinary moment without permission.”",
        "She has considered asking the person later, but she does not know whether she will see them again. She says consent after the fact can be awkward if the person feels pressured to agree because the photograph already exists.",
        "“I don't want someone to feel they have to approve a picture just because I've taken it.”",
        c2_17Context,
        "She turns to the other two prints. They show the layout without identifiable people. They are less dramatic, but they show the bench, the route and the shade clearly. They do not prove how many people used the space or whether everyone liked it."
    ].filter(Boolean).join('\n\n'),
    choices
  };
}


export function getMeeraMainlineConsentMissedEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  const has = (flag: string) => flags.includes(flag);
  const windowPassed = week > 3 || (
    week === 3 && (
      (day === 'FRIDAY' && period !== 'MORNING') ||
      day === 'SATURDAY' ||
      day === 'SUNDAY'
    )
  );
  if (!windowPassed || has('c2-47-complete') || has('c2-47-missed') || has('chapter-two-complete')) {
    return null;
  }
  return {
    id: 'c2-47-meera-photo-consent-missed',
    character: 'meera',
    speaker: 'Narration',
    title: 'A photograph kept private',
    locationId,
    completeFlag: 'c2-47-missed',
    requiresCharacterPresence: false,
    text: 'I did not catch Meera during her green-path walk. I cannot treat the missed conversation as permission. The uncertain photograph stays private for now; the two empty-space images can document the temporary layout without claiming what residents thought.',
    choices: continuation('The consent decision remains Meera’s. The safe default is privacy, not assumed approval.', [
      { flag: 'c2-47-private-folder' },
      { flag: 'meera-arc-privacy-first' },
      { flag: 'meera-arc-2-complete' }
    ])
  };
}

export function getMeeraChapterTwoEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): MeeraArcEvent | null {
  const has = (flag: string) => flags.includes(flag);
  if (
    week < 2 ||
    !has('met-meera') ||
    locationId !== 'meera-home' ||
    period !== 'EVENING' ||
    !chapterTwoHomeDays.includes(day) ||
    has('c2-meera-photo-essay-complete')
  ) return null;

  const boundaryWasCrossed = has('meera-arc-crossed-boundary') || has('meera-arc-pressed-candid');
  const boundaryWasRepaired = boundaryWasCrossed && (
    has('meera-arc-apologised') ||
    has('meera-arc-accepted-boundary') ||
    has('meera-arc-supported-boundary') ||
    has('meera-arc-creative-alternative')
  );
  const boundaryStillOpen = boundaryWasCrossed && !boundaryWasRepaired;
  const projectStatus = has('meera-arc-complete')
    ? 'The fold-out essay is finished. She has brought three prints from it to consider for a small local display; she is choosing which image should lead.'
    : has('meera-arc-3-complete')
      ? 'She has decided which images she will not compromise on. The final sequence is still open, and she is deciding how the three prints should sit together.'
      : has('meera-arc-2-complete')
        ? 'She has marked which photographs are cleared for use. The consent question is settled; the order of the prints is still open.'
        : has('meera-arc-1-complete')
          ? 'The first set of prints is ready, but she has not decided how the sequence should lead the viewer.'
          : 'She is still assembling the essay. The client has asked for a sequence, and she is deciding whether it should follow a route or the way people use a place.';

  const callbacks = [
    has('meera-arc-location-help') ? 'She has included one location from the route I suggested.' : '',
    has('meera-arc-artistic-interest') ? 'She has kept a close frame of an ordinary detail we talked about earlier.' : '',
    has('meera-arc-gave-space') ? 'She has kept the conversation about the work itself, without turning the visit into a request for help.' : '',
    has('meera-arc-privacy-first') || has('meera-arc-consent-first')
      ? 'The prints on the table avoid identifiable faces unless the people in them agreed to be included.'
      : '',
    boundaryStillOpen
      ? 'She keeps the prints angled slightly towards herself; she is asking about composition, not inviting me to handle the work.'
      : '',
    boundaryWasRepaired
      ? 'The earlier disagreement has not vanished, but she lets me look through the prints again and keeps the conversation focused on the work.'
      : ''
  ].filter(Boolean).join(' ');

  return {
    id: 'c2-meera-photo-essay',
    character: 'meera',
    speaker: 'Meera',
    title: has('meera-arc-complete') ? 'A print from the finished essay' : 'The order of ordinary things',
    locationId: 'meera-home',
    completeFlag: 'c2-meera-photo-essay-complete',
    text: 'Meera has three prints clipped to a board on the table. One shows the green path after rain; another catches the water channel beneath the footbridge; the third looks across the square from the edge of the tree’s shade. ' +
      projectStatus + ' ' + callbacks +
      ' She moves the prints around without fixing them in place. “A sequence can tell people where to look. I just do not want it to tell them what they are supposed to feel.” She looks at the three frames again. “Which order gives the place room to speak for itself?”',
    choices: [
      {
        label: 'Ask whether the viewer should follow a route through the town.',
        response: '“A route gives people a way in, but it can turn the essay into a guided walk. I want them to linger where they want.”',
        effects: effect({ familiarity: 1, respect: 1 }, 'Candy suggested a route-based sequence for Meera’s three ordinary-place photographs.', 'c2-meera-route-order')
      },
      {
        label: 'Say the quiet frame should come first, so people can look before being told what to notice.',
        response: '“That gives the first frame room to breathe. I like that. It does not ask the viewer to hurry.”',
        effects: effect({ trust: 1, respect: 1 }, 'Candy suggested opening Meera’s sequence with a quiet frame that lets the viewer look first.', 'c2-meera-quiet-first')
      },
      {
        label: 'Suggest grouping the prints by changing light rather than by location.',
        response: '“Same place, different light. That shows a town changing without turning it into a timeline.”',
        effects: effect({ familiarity: 1, respect: 1 }, 'Candy suggested arranging Meera’s photographs by changing light rather than by location.', 'c2-meera-light-order')
      }
    ]
  };
}
