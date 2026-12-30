import type { ChoiceEffect, LocationId, RelationshipStats } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import type { CharacterArcChoice, CharacterArcEvent } from './types';

export type MeeraArcEvent = CharacterArcEvent;

const pathDays: WorldDay[] = ['MONDAY', 'WEDNESDAY', 'FRIDAY', 'SUNDAY'];
const teaDays: WorldDay[] = ['TUESDAY', 'THURSDAY', 'SATURDAY'];

function effect(changes: Partial<RelationshipStats>, memory: string, flag: string): ChoiceEffect[] {
  return [{ character: 'meera', changes, memory, flag }];
}

function continuation(response: string, effects: ChoiceEffect[] = []): CharacterArcChoice[] {
  return [{ label: 'Continue', response, effects }];
}

export function getMeeraFreelanceScopeEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  const has = (flag: string) => flags.includes(flag);
  if (
    week !== 3 ||
    day !== 'WEDNESDAY' ||
    period !== 'MORNING' ||
    locationId !== 'green-path' ||
    has('c2-59-complete') ||
    has('c2-59-missed') ||
    has('chapter-two-complete')
  ) return null;

  const opening = has('met-meera')
    ? ''
    : 'Meera looks up from the message. “I’m Meera. I take photographs for work, mostly freelance. I think I’ve seen you around the green path, but we haven’t properly met. You’re staying with your grandparents, right?” I introduce myself.';
  const introductionEffects = has('met-meera')
    ? []
    : effect(
        { familiarity: 1, respect: 1 },
        'Candy met Meera while she was reviewing the scope of a freelance photography assignment.',
        'met-meera'
      );

  return {
    id: 'c2-59-meera-freelance-scope',
    character: 'meera',
    speaker: 'Narration',
    title: 'The work she has not agreed to',
    locationId: 'green-path',
    completeFlag: 'c2-59-complete',
    requiresCharacterPresence: true,
    advancesTime: false,
    text: [
      opening,
      "Meera is standing near the low wall with her camera bag open beside her. Her phone vibrates. She reads the message, then checks the date on the original assignment in her notebook.",
      "**MEERA:** I thought this job was finished.",
      "I ask what happened.",
      "She shows me the message, keeping the client's name and photographs turned away. The original agreement was for a small set of images. The client now wants several additional frames from a different angle and asks whether Meera can include them before the same delivery date without changing the fee.",
      "**MEERA:** They aren't asking for anything strange. They just want more than we originally discussed.",
      "She opens the folder on her phone and shows me the selected images from the first visit. The set is coherent: a few wide frames, two details and one photograph that gives the sequence a sense of place. The new request would mean another visit at a different time of day, followed by editing to make the additional frames sit naturally beside the existing set.",
      "**MEERA:** If I try to make these look as though they came from the same visit, I'll either spend too long correcting them or deliver something that doesn't quite match.",
      "She checks the original confirmation. The agreed number of images and delivery date are both clear; another visit was not included.",
      "**CANDY:** Could you do the extra ones later?",
      "**MEERA:** Probably. But not as part of this delivery, and not without checking what else I've promised that week.",
      "She opens her notebook and writes two headings: *agreed* and *new request*. Under the first she lists the selected images and delivery date. Under the second: another visit, different light, additional editing and a separate timeline.",
      "The distinction gives her a practical reply. She can complete the original set as promised. If the client still wants the additional angles, they can agree on a separate estimate and schedule before she books another visit.",
      "**MEERA:** I don't want to say yes and then quietly make the original work worse because I've run out of time.",
      "She considers offering a date, then checks her calendar. Another assignment may take longer than expected, so she decides not to invent an estimate just to make the reply sound helpful.",
      "She types:",
      "*I'll deliver the agreed set on the original date. The additional angles would need another visit and a separate edit, so I can send a separate estimate once we've confirmed the timing.*",
      "She reads it once and sends it.",
      "**MEERA:** That's enough for now. They can decide whether they still need the extra images.",
      "I ask whether she misses having a fixed job.",
      "**MEERA:** Sometimes. Mostly when an invoice is late or three people decide the same week is urgent. But I like choosing what I look at. I like that a job can take me somewhere I wouldn't have gone otherwise.",
      "She says freelance work has taught her to count the parts a client may not see: travel, waiting for the right light, selection, editing and the time it takes to make a set feel consistent. A photograph may be the deliverable, but it is not the whole job.",
      "Her phone remains quiet. The client may accept the separate estimate or decide the original set is enough. Meera closes the notebook and camera bag.",
      "We reach the bend before her phone vibrates. She checks the screen. The reply is brief: *That makes sense. Please keep the original delivery as planned. We can decide later whether the additional angles are still needed.*",
      "She reads it once more, then locks the screen.",
      "**CANDY:** So that's settled?",
      "**MEERA:** The original work is. The extra work isn't. That's a useful difference.",
      "She does not sound triumphant, only relieved that the two requests are no longer being treated as one promise.",
      "Meera opens the original selection once more. She moves through the images slowly, noticing what each frame contributes: the overall view, a detail that could be overlooked, and a final image that completes the sequence without repeating the first.",
      "**MEERA:** The extra request made me look at the original set as if it was missing something. It isn't. It's just not every possible photograph of the place.",
      "I ask whether she worries that saying no to the extra images will make the client choose someone else next time.",
      "**MEERA:** They might. I can't control that. I can make the work clear, deliver what I agreed to, and be honest about what another visit would involve.",
      "She taps the separate folder of personal photographs on her phone, then leaves it closed. Those images are not part of the client's assignment; she can decide what to do with them on their own terms. The two kinds of work do not need to become one deliverable.",
      "Meera closes the client folder and puts the phone away.",
      "**MEERA:** I should get the original set ready. That's the work I actually promised.",
      "We walk a little way along the path before going our separate ways. She leaves the reply where it is and returns her attention to the morning."
    ].filter(Boolean).join('\n\n'),
    choices: [{
      label: 'Continue.',
      response: 'The original delivery remains as agreed. The additional angles are a separate request, and Meera can decide whether to estimate them later.',
      effects: introductionEffects
    }]
  };
}

export function getMeeraPersonalEssayEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  week: number
): CharacterArcEvent | null {
  const has = (flag: string) => flags.includes(flag);
  if (
    week !== 2 ||
    day !== 'WEDNESDAY' ||
    period !== 'EVENING' ||
    locationId !== 'meera-home' ||
    !has('met-meera') ||
    has('c2-61-complete') ||
    has('c2-61-missed') ||
    has('chapter-two-complete')
  ) return null;

  return {
    id: 'c2-61-meera-personal-photo-essay',
    character: 'meera',
    speaker: 'Narration',
    title: 'The town between showers',
    locationId: 'meera-home',
    completeFlag: 'c2-61-complete',
    requiresCharacterPresence: true,
    advancesTime: false,
    text: [
      "The table lamp is on beside a stack of contact sheets. A few prints are held beneath the edge of a notebook so they do not slide when the fan turns. Meera stands over them with a pencil in one hand. Some photographs are in small groups; others are turned face down.",
      "**MEERA:** I thought I had sorted these yesterday. Apparently I only moved the confusion around.",
      "She shifts a print away from the notebook. The photographs show small moments from elsewhere in town: rain-darkened pavement beneath an awning, a bus shelter after a shower, a row of shutters with one still open, the wet edge of a footbridge and sunlight reaching the floor of a shop.",
      "I ask whether she took them for work.",
      "**MEERA:** No. Not this set. Some are from days when I had the camera with me for another reason. I kept noticing things after the rain stopped.",
      "One print shows a narrow strip of water along a road. The sky is already bright, but the pavement is still dark.",
      "**MEERA:** This was taken twenty minutes after the rain. If I'd arrived while it was raining, I'd probably have photographed the water. By the time I got here, people had started moving things back.",
      "Another shows a shopkeeper lifting a folded awning; a third has two plastic chairs turned upside down to dry. There are no faces in the frames. Meera is interested in the small adjustments people make when the weather changes, not in claiming to know what anyone is thinking.",
      "**CANDY:** They look like the town is getting ready to continue.",
      "She looks at the prints again.",
      "**MEERA:** That's a useful way of putting it. I was thinking of them as the quiet part after the rain. But \"quiet\" makes it sound as if nothing is happening.",
      "She writes a note in the margin of her notebook, not on the photographs. The square images have a practical purpose: they record a temporary arrangement from consistent viewpoints. These are different. They are pictures she wanted to make, without a decision or client waiting at the other end.",
      "**MEERA:** If I mix them too early, I'll start treating the whole town like one project. The square has its own question. These photographs might become something else.",
      "She places the bus-shelter image beside the footbridge. The light is similar, but the pictures seem to suggest different kinds of waiting.",
      "**CANDY:** They feel like two different kinds of waiting.",
      "Meera nods and makes a small mark beside each print.",
      "**MEERA:** You didn't say they look alike. You noticed what changes between them.",
      "**CANDY:** I was trying not to sound like I was pretending to understand photography.",
      "**MEERA:** Good instinct. The people who pretend usually start giving me titles for things.",
      "She grins and turns the prints back towards herself. I ask whether she wants me to keep looking or whether I've used up my allowance of opinions.",
      "**MEERA:** You can stay. Just don't start charging by the sentence.",
      "The joke passes easily. She seems to enjoy having someone beside her who can look without immediately trying to solve the photographs. For a while, we compare the two images in silence.",
      "Meera places the road image first, then the bus shelter, the open shutters and finally the chairs drying. She tries the footbridge between the shelter and the shutters, but it makes the sequence feel like a walk from one place to another. She moves it aside, not rejecting it, just waiting for a better neighbour.",
      "**CANDY:** The shutters make it feel like the day has started again.",
      "**MEERA:** Yes. And the chairs make it feel as if someone has finished putting things back. I was treating them as the same moment because both happen after the rain. They aren't.",
      "She looks at the four prints once more. The sequence is not a record of events in chronological order; it gives the eye a movement from the pause after rain to the return of ordinary routines.",
      "A photograph of a tea stall after closing remains in the separate pile. The stools are stacked beneath the counter, and the floor is still wet where customers had stood.",
      "**MEERA:** It's a good picture, but it belongs to a different thought. I don't have to use every photograph just because I like it.",
      "She puts it back in its envelope. The remaining prints are a beginning, not a finished essay. She writes a working note on the first sheet: *After the rain, the day carries on.* Beneath it she adds **not a title**.",
      "**MEERA:** Maybe rain isn't the subject. Maybe it's just what makes the changes easier to notice. I don't want to name it before I know what it is.",
      "**MEERA:** Not necessarily. But if I arrange them as if one thing caused the next, people will read a story I haven't actually seen.",
      "She points to the road image. It was taken after the rain had stopped, but the people who cleared the water and moved the chairs were not the same people in the other photographs. She cannot claim that one action led to another. The pictures can sit together because they share a feeling, not because they document one continuous event.",
      "I look at the gap between the bus shelter and the open shutters. There is enough space for another print, but the empty place makes the sequence feel less crowded.",
      "**CANDY:** Maybe it doesn't need something there. The gap makes the next picture feel like a different moment.",
      "Meera looks at the space, then at me.",
      "**MEERA:** That's annoyingly useful.",
      "She leaves the gap. It is not a missing photograph; it lets the viewer move from waiting to the day beginning again without pretending the two happened at the same time.",
      "Meera picks up the bus-shelter print again and tries it after the open shutters. The order makes the shelter feel like a conclusion, as if the day has already started again and everyone has somewhere to go. She returns it to the middle. It is not a transition between the other photographs; it is a place where the pause can remain visible.",
      "She checks the dates on the backs. They were taken on different days, and she writes that in a small index beside the prints. She does not want the sequence to look like one continuous afternoon.",
      "**MEERA:** Maybe the working title is *Between showers*. It doesn't say the town is back to normal. It leaves room for the parts that happen in between.",
      "She writes it lightly in the notebook, then adds **working title only**. The sequence has a direction, but it is still hers to change.",
      "She says this is the difficult part of working without a brief. A client can tell her what the pictures need to communicate, even when the brief changes halfway through. With this project, she has to find the question herself. She likes that freedom, but it also means she cannot tell whether a sequence is finished just because it contains the right number of images.",
      "**MEERA:** Sometimes I miss being told what the work is for. Then I remember that I wanted to make something without having to answer that first.",
      "She does not sound uncertain about taking the photographs. She is uncertain about what they will become, and she seems willing to leave that question open for a while. The work can remain private until she understands what she wants to say. It does not have to become a portfolio piece, a client sample or a public explanation of the town.",
      "I ask whether she is worried that the photographs will never turn into anything.",
      "**MEERA:** A little. But not every thing I notice has to become a finished project. If I stop looking because I can't promise an ending, I will miss the part that made me start.",
      "Before I leave, she returns to the first print.",
      "**MEERA:** I think I'll go out again when the next shower passes. Not to find the same picture. Just to see what people do differently.",
      "She closes the folder. Her personal project has a direction, but it remains hers to discover. The photographs do not explain the town. They give her a reason to keep looking."
    ].join('\n\n'),
    choices: [{
      label: 'Continue.',
      response: 'Meera keeps the prints in their separate working groups. The personal essay remains hers to develop at her own pace.',
      effects: []
    }]
  };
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
        c2_49Context,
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

export function getMeeraArcEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  stats: RelationshipStats,
  week = 1
): MeeraArcEvent | null {
  const has = (flag: string) => flags.includes(flag);
  const atPath = locationId === 'green-path' && period === 'MORNING' && pathDays.includes(day);
  const atTea = locationId === 'tea' && period === 'EVENING' && teaDays.includes(day);
  if (has('meera-arc-complete')) return null;
  if (!has('met-meera')) {
    if (week < 2 || !atPath) return null;
    return {
      id: 'meera-first-meeting-recovery', character: 'meera', speaker: 'Meera',
      title: 'The person behind the camera', locationId: 'green-path', completeFlag: 'meera-arc-1-complete',
      text: 'Meera is standing beside the green path with her camera lowered, checking a small set of photographs on its screen. She notices me looking and smiles. “I am Meera. I take photographs for work, mostly freelance. You are staying with Srinivasa uncle, right? I have seen you around, but we have not properly met.” She shows me a few frames from the lane: a wet wall, a tea glass on a counter, a bicycle leaning against a shutter. “A client asked for a small photo essay about coastal life. Their first reference board was all sunsets and fishing boats. Nothing wrong with sunsets. But people live here on Tuesdays too.” She turns the camera so I can see the pictures more clearly. “I am trying to make the place feel lived in, not dressed up for a visitor.”',
      choices: [
        { label: 'Ask what makes an ordinary detail worth photographing.', response: '“Usually the thing people stop noticing. A worn step, a cup left to cool, a plant tied up with whatever string was nearby.”', effects: effect({ familiarity: 1, chemistry: 1 }, 'Candy showed interest in Meera’s way of seeing ordinary places during their first proper conversation.', 'met-meera') },
        { label: 'Offer to help her find a few everyday locations.', response: '“That would be useful. I am looking for places people use without thinking about them. You can show me what I have missed.”', effects: effect({ trust: 1, familiarity: 1 }, 'Candy offered practical help with Meera’s local photo essay during their first meeting.', 'met-meera') },
        { label: 'Tell her the photographs feel personal, then let her continue working.', response: '“That is a good answer. I think I needed someone who was not looking at them like a client for a minute.”', effects: effect({ respect: 1 }, 'Candy encouraged Meera without taking over her working time during their first meeting.', 'met-meera') }
      ]
    };
  }

  if (!has('meera-arc-1-complete')) {
    if (!atPath) return null;
    const callbacks = [
      has('asked-meera-about-photography')
        ? 'She remembers showing me the photograph on Wednesday. “You asked what I was trying to catch in that light. I still think that was the right frame.”'
        : '',
      has('meera-client-work-talk')
        ? 'She says the client accepted her suggestion to keep the photographs observational rather than turning the town into a travel advertisement.'
        : '',
      has('saturday-contribution-meera')
        ? 'She has kept one of the before-and-after frames from Saturday. “You were surprisingly steady with the camera. I expected at least one accidental picture of your shoe.”'
        : '',
      has('saturday-contribution-tools')
        ? 'She thanks me again for carrying the equipment. “My shoulder has not forgotten. Neither have I.”'
        : ''
    ].filter(Boolean).join(' ');
    return {
      id: 'meera-arc-path',
      character: 'meera',
      speaker: 'Meera',
      title: 'A photograph that feels like a place',
      locationId: 'green-path',
      completeFlag: 'meera-arc-1-complete',
      text: 'Meera is standing just off the path, looking at a contact sheet on the back of her camera. The photographs show ordinary things: a wet wall, a tea glass on a counter, a bicycle leaning against a shutter, a woman tying up a jasmine plant. “A client asked for a small photo essay about coastal life. Their first reference board was all sunsets and fishing boats.” She makes a face. “Nothing wrong with sunsets. But people live here on Tuesdays too.” ' + (callbacks ? callbacks + ' ' : '') + 'She scrolls to a frame of rainwater collecting in the groove of a stone step. “I want the pictures to feel like someone actually stood here. Not like the town was dressed up for a visitor.” She tilts the camera towards me. “Does this set feel honest, or am I too close to it?”',
      choices: [
        {
          label: has('meera-client-work-talk') ? 'Ask whether the client is letting her keep her own photographic judgement.' : 'Ask what makes an ordinary detail worth photographing.',
          response: '“It is usually the small thing that tells you someone was here. A worn step, a cup left to cool, a plant tied up with whatever string was nearby. You do not need to make it grand.”',
          effects: effect({ familiarity: 1, chemistry: 1 }, 'Candy showed interest in Meera’s way of seeing ordinary places.', 'meera-arc-artistic-interest')
        },
        {
          label: 'Offer to help her find a few more everyday locations.',
          response: '“That would be useful. I am looking for places people use without thinking about them. You can show me your usual route, and I will see what I have missed.”',
          effects: effect({ trust: 1, familiarity: 1 }, 'Candy offered practical help with Meera’s local photo essay.', 'meera-arc-location-help')
        },
        {
          label: 'Tell her the set already feels personal, then let her keep working.',
          response: '“That is a good answer. I think I needed someone who was not looking at it like a client for a minute.”',
          effects: effect({ respect: 1 }, 'Candy encouraged Meera without taking over her working time.', 'meera-arc-gave-space')
        }
      ]
    };
  }

  if (!has('meera-arc-2-complete')) {
    // C2-47 owns the Chapter Two consent decision; do not replay the legacy tea-stall prompt.
    if (has('c2-47-complete') || has('c2-47-missed') || week >= 2 || !atTea) return null;
    const callback = has('meera-arc-location-help')
      ? 'She has added two places from the route I suggested and shows me how the changing light altered the same wall.'
      : has('meera-arc-artistic-interest')
        ? 'She remembers that I asked about the small details and turns the camera towards a photograph of a chipped blue cup.'
        : 'She has printed a few small proofs and spread them beside her tea.';
    return {
      id: 'meera-arc-consent',
      character: 'meera',
      speaker: 'Meera',
      title: 'Who gets to be in the frame?',
      locationId: 'tea',
      completeFlag: 'meera-arc-2-complete',
      text: 'The tea stall is quieter than usual. Meera has arranged three small prints beside her steel tumbler. ' + callback + ' One photograph includes a regular customer in the background; another shows only his hands passing a glass across the counter. “He said he does not mind being photographed, but he has not said where the picture will appear. That is not the same thing.” She taps the second print. “I can make a strong series without turning people into props. But sometimes the person in the frame is the whole point, and then I need to ask properly.” She looks at the prints again. “Which way would you handle this one?”',
      choices: [
        {
          label: 'Use the frame without identifiable faces unless people clearly agree.',
          response: '“That is the safer frame for now. If he wants to be included after I explain where it will appear, we can take another photograph with him in it.”',
          effects: effect({ respect: 1, trust: 1 }, 'Candy supported Meera’s decision to protect people’s privacy in her photographs.', 'meera-arc-privacy-first')
        },
        {
          label: 'Ask the people in the photographs and let them choose how they appear.',
          response: '“Exactly. I can show them the print, explain the use, and let them say no without making it awkward. That is how I want to work.”',
          effects: effect({ trust: 1, familiarity: 1 }, 'Candy supported consent and gave photographed residents a say in the final work.', 'meera-arc-consent-first')
        },
        {
          label: 'Say the candid frame looks more authentic and should be used.',
          response: '“It may look more spontaneous, but that does not give me permission. Authenticity is not an excuse to ignore the person in the picture.”',
          effects: [{ character: 'meera', changes: { trust: -1, respect: -1 }, memory: 'Candy suggested using an identifiable candid photograph without clear publication consent.', flag: 'meera-arc-pressed-candid' }]
        }
      ]
    };
  }

  if (!has('meera-arc-3-complete')) {
    if (!atPath) return null;
    const plan = has('meera-arc-privacy-first')
      ? 'She has replaced the uncertain portrait with a close frame of the hands passing the glass.'
      : has('meera-arc-consent-first')
        ? 'She has spoken to the people in the photographs and marked clearly which prints they agreed to share.'
        : 'She has kept the wider frame aside until she can confirm what the customer is comfortable with.';
    return {
      id: 'meera-arc-client-pressure',
      character: 'meera',
      speaker: 'Meera',
      title: 'The client wants a face',
      locationId: 'green-path',
      completeFlag: 'meera-arc-3-complete',
      text: 'Meera has her laptop open on a low stone wall, the camera bag beside her. ' + plan + ' A message from the client asks whether she can include “more recognisable local faces” in the final selection. She exhales through her nose. “They want the photographs to feel more human, which is fair. But I will not send someone’s face into a campaign because a client thinks it makes the place look authentic.” She closes the message without replying. “I can ask again, take another frame, or choose something else. I just cannot pretend that a casual yes to a photograph is permission for everything.” She glances at me. “Would you tell me if I am being too careful?”',
      choices: [
        {
          label: 'Tell her the consent boundary is part of the work, not an inconvenience.',
          response: '“Thank you. I know it sounds obvious, but it helps to hear someone say it without asking me to justify it again.”',
          effects: effect({ respect: 1, trust: 1 }, 'Candy backed Meera’s right to require clear consent for published photographs.', 'meera-arc-supported-boundary')
        },
        {
          label: 'Offer to help create an alternative set using places, hands and details.',
          response: '“That is a better idea than arguing with the brief. Let us find a few frames that show people live here without putting anyone on display.”',
          effects: effect({ trust: 1, familiarity: 1 }, 'Candy helped Meera find a creative alternative to unapproved portraits.', 'meera-arc-creative-alternative')
        },
        {
          label: 'Tell her to use the candid frame; the client probably will not notice.',
          response: '“I would notice. And the person in the picture would still be the one taking the risk. I need you to understand why I will not do that.”',
          effects: [{ character: 'meera', changes: { trust: -1, respect: -1 }, memory: 'Candy encouraged Meera to ignore her consent standards to satisfy a client.', flag: 'meera-arc-crossed-boundary' }]
        }
      ]
    };
  }

  if (!atTea) return null;
  let ending = 'warm-familiarity';
  let endingText = 'Meera has printed the finished series as a small fold-out photo essay. The pictures are not a catalogue of attractions. They show the town after rain, the places people pause, the work that happens before a shop opens and the quiet details most visitors would miss. She has included the people who wanted to be included, and left the rest of the frame to speak for itself. She slides a copy across the table. “I think this is the first time I have made something about a place without trying to explain it to people who have never been here.” She is pleased, and she has earned the right to be.';
  if (has('meera-arc-crossed-boundary') || has('meera-arc-pressed-candid')) {
    ending = stats.respect >= 3 ? 'repaired-boundary' : 'cordial-distance';
    endingText = ending === 'repaired-boundary'
      ? 'The finished photo essay is on the table. Meera has kept the photographs that respect the people in them and left the uncertain portrait out. She remembers that I pushed her to use it, but also that I listened when she explained why she would not. “I appreciate that you understood eventually,” she says. The conversation is easy again, though she is careful about what she asks me to help with. The work is finished; trust can rebuild at its own pace.'
      : 'The photo essay is finished, and Meera is proud of it. She thanks me for stopping by, but keeps the conversation on the photographs and the final layout. I remember that I asked her to compromise a boundary she had explained clearly. She has not made a scene of it; she has simply decided what she is comfortable sharing with me. The work has a proper ending, even if our familiarity remains limited.';
  } else if (has('meera-arc-creative-alternative') || has('meera-arc-location-help') || has('saturday-contribution-meera')) {
    ending = 'creative-collaborator';
    endingText = 'The finished essay includes a few frames from the route we walked together. Meera shows me the sequence: a wet wall, a tea glass, a bicycle, the lake path and finally the square after the residents have gone home. “You helped me see the route as a sequence instead of a list of places,” she says. She asks whether I would like to join her on another photo walk sometime. It is a genuine creative invitation, not a promise that she will always be available.';
  } else if (has('meera-arc-consent-first') || has('meera-arc-supported-boundary') || has('meera-arc-privacy-first')) {
    ending = 'trusted-friend';
    endingText = 'The finished essay is on the table, and the people who agreed to appear have been given copies. Meera is quietly happy with the result. “You understood what I was trying to protect,” she says. She invites me to a small studio afternoon when she plans to show the prints to a few friends. There is no pressure to attend and no grand gesture—just a sign that she trusts me around the work that matters to her.';
  }

  const choices: CharacterArcChoice[] = has('meera-arc-crossed-boundary') || has('meera-arc-pressed-candid')
    ? [
        {
          label: 'Acknowledge that you pushed her to ignore consent and apologise.',
          response: '“Thank you. I do not need you to agree with every decision I make, but I do need you to respect the people in the photographs.”',
          effects: effect({ respect: 1 }, 'Candy acknowledged Meera’s consent boundary and apologised.', 'meera-arc-apologised')
        },
        {
          label: 'Thank her for explaining her decision and leave the subject there.',
          response: '“That is enough. We can talk about the pictures without turning it into an argument.”',
          effects: effect({ respect: 1 }, 'Candy accepted Meera’s boundary and kept the conversation comfortable.', 'meera-arc-accepted-boundary')
        }
      ]
    : [
        {
          label: 'Offer to join another photo walk when she has time.',
          response: '“I will let you know when I am heading out. Bring comfortable shoes; I have a habit of taking the long way back.”',
          effects: effect({ familiarity: 1, chemistry: 1 }, 'Candy accepted Meera’s invitation to share another photo walk.', 'meera-arc-photo-walk')
        },
        {
          label: 'Tell her the essay feels honest and let her enjoy the finished work.',
          response: '“That is exactly what I hoped someone would say. I am going to leave it alone for a day before I start editing it again.”',
          effects: effect({ respect: 1 }, 'Candy appreciated Meera’s finished photo essay without demanding more of her time.', 'meera-arc-respectful-close')
        }
      ];

  return {
    id: 'meera-arc-ending',
    character: 'meera',
    speaker: 'Meera',
    title: 'A town in its own light',
    locationId: 'tea',
    completeFlag: 'meera-arc-complete',
    ending,
    text: endingText,
    choices
  };
}

const chapterTwoHomeDays: WorldDay[] = ['MONDAY', 'WEDNESDAY', 'FRIDAY'];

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
    has('c2-meera-photo-essay-complete') ||
    (week === 2 && day === 'WEDNESDAY' && has('c2-61-complete'))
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
    advancesTime: false,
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
