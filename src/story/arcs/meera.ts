import type { ChoiceEffect, LocationId, RelationshipStats } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import type { CharacterArcChoice, CharacterArcEvent } from './types';

export type MeeraArcEvent = CharacterArcEvent;

const pathDays: WorldDay[] = ['MONDAY', 'WEDNESDAY', 'FRIDAY', 'SUNDAY'];
const teaDays: WorldDay[] = ['TUESDAY', 'THURSDAY', 'SATURDAY'];

function effect(changes: Partial<RelationshipStats>, memory: string, flag: string): ChoiceEffect[] {
  return [{ character: 'meera', changes, memory, flag }];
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
    if (!atTea) return null;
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
