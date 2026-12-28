export type PersonalActivityChoice = {
  label: string;
  response: string;
  flag: string;
};

export type PersonalActivityEvent = {
  id: string;
  title: string;
  category?: 'personal' | 'activity' | 'festival';
  completeFlag?: string;
  text: string;
  choices: PersonalActivityChoice[];
};

const activities: Record<string, PersonalActivityEvent> = {
  'ananya-lane-cleanup': {
    id: 'ananya-lane-cleanup',
    title: 'A Saturday morning with the neighbours',
    category: 'activity',
    completeFlag: 'ananya-lane-cleanup-complete',
    text: 'A few neighbours have gathered along the lane with gloves, bags and a crate of drinking water. Ananya is helping organise the work, while two residents clear the edges near the older gates. It is not a formal event, just a small effort to make the shared path easier for everyone.',
    choices: [
      { label: 'Help clear the path and gather the fallen branches.', response: 'You work along the edge of the lane, moving fallen branches and collecting the leaves that have gathered near the drains. Ananya checks in once, then leaves you to it. By the time the sun climbs higher, the path looks noticeably tidier.', flag: 'ananya-lane-cleanup-path' },
      { label: 'Help organise the supplies and water for everyone.', response: 'You sort the gloves, bags and drinking water so people can take what they need without interrupting the work. A neighbour brings an extra crate from home, and the small group settles into an easy rhythm.', flag: 'ananya-lane-cleanup-supplies' }
    ]
  },
  'weekend-plant-exchange': {
    id: 'weekend-plant-exchange',
    title: 'The weekend plant exchange',
    category: 'activity',
    completeFlag: 'weekend-plant-exchange-complete',
    text: 'The town square has turned into a little open-air plant table. Neighbours have brought cuttings in reused jars, small pots wrapped in newspaper and care notes written on scraps of card. Ananya is helping people compare what they have brought, while Meera photographs a few of the more unusual leaves.',
    choices: [
      {
        label: 'Swap a healthy cutting and share its care notes.',
        response: 'You compare a couple of cuttings, talk through how much light they need and choose one that should settle well at home. The exchange is small, but the handwritten care note makes it feel like a proper introduction.',
        flag: 'plant-exchange-cutting-swap'
      },
      {
        label: 'Help arrange the pots and make a simple care guide.',
        response: 'You help group the plants by the light and water they prefer, then add a few clear labels so people can browse without guessing. Ananya says the table is much easier to use now.',
        flag: 'plant-exchange-organising'
      }
    ]
  },
  'meera-photo-walk': {
    id: 'meera-photo-walk',
    title: 'A morning photo walk with Meera',
    category: 'activity',
    completeFlag: 'meera-photo-walk-complete',
    text: 'The green path is cool after the night air. Meera checks the light near the water channel, then slows down rather than deciding what the photographs should be before you have looked around. She suggests taking the walk at your own pace and comparing what catches each of your eyes.',
    choices: [
      {
        label: 'Look for reflections, changing light and broad shapes.',
        response: 'You follow the reflections along the channel and wait for the breeze to settle before taking a few photographs. Meera notices a composition you had almost walked past, and you both spend a moment comparing the way the water changes it.',
        flag: 'meera-photo-walk-reflections'
      },
      {
        label: 'Focus on small textures and everyday details.',
        response: 'You notice the rough grain of an old bench, water gathered along a leaf and the worn paint on a footbridge rail. Meera likes that you have found details that would disappear in a wider view.',
        flag: 'meera-photo-walk-details'
      }
    ]
  },
  'private-time': {
    id: 'private-time',
    title: 'Private Time',
    category: 'personal',
    text: 'You have a little time to yourself. There is no schedule to keep and nothing you need to prove; this is simply an optional private routine.',
    choices: [
      {
        label: 'Spend a little private time.',
        response: 'You take a little time for yourself, without turning it into an obligation.',
        flag: 'private-time-routine-session'
      }
    ]
  },
  'computer-time': {
    id: 'computer-time',
    title: 'A little time at the computer',
    text: 'The computer takes a moment to wake. The room is quiet apart from the fan and the soft click of the keyboard. There are several things you could do, none of them urgent. For once, nobody is waiting for an answer from you.',
    choices: [
      {
        label: 'Work on a small personal project.',
        response: 'You open the project you have been meaning to return to. One small piece finally comes together. It is not finished, but it feels good to have moved it forward.',
        flag: 'personal-computer-project'
      },
      {
        label: 'Watch a long-form technology or science video.',
        response: 'One video leads to a second, and you end up following an idea much further than you expected. You close the tabs with a few things still on your mind.',
        flag: 'personal-computer-learning'
      },
      {
        label: 'Organise files, bookmarks and the desktop.',
        response: 'It is not exciting work, but the folders make sense again. You find an old file you had forgotten about and put it somewhere you can actually find it.',
        flag: 'personal-computer-organised'
      }
    ]
  },
  'gaming-time': {
    id: 'gaming-time',
    title: 'A game before the day ends',
    text: 'You settle into your chair and start a game. The first few minutes are familiar: the menu music, the loading screen, the small ritual of getting comfortable. You can make this a short break or give the evening a little more room.',
    choices: [
      {
        label: 'Play a couple of matches and stop there.',
        response: 'The matches are close enough to be interesting. You leave the game while you are still enjoying it, rather than waiting until the fun has worn thin.',
        flag: 'personal-gaming-balanced'
      },
      {
        label: 'Try a mode or game you have not played before.',
        response: 'The unfamiliar controls take a little getting used to. You make a few mistakes, learn something, and find yourself curious about trying again another day.',
        flag: 'personal-gaming-explored'
      },
      {
        label: 'Play casually and see where the evening goes.',
        response: 'You stop checking the time for a while. The session becomes a comfortable stretch of play, and eventually you save, shut down and let the room go quiet.',
        flag: 'personal-gaming-long-session'
      }
    ]
  },
  'cook-something': {
    id: 'cook-something',
    title: 'Make something for yourself',
    text: 'The kitchen is quieter now. You wash your hands, check what is already in the fridge and decide not to make a production out of it. Nobody has asked you to cook. You just feel like making something yourself.',
    choices: [
      {
        label: 'Make a simple omelette and toast.',
        response: 'You keep the heat low, fold the omelette before it gets dry and toast the bread while the pan cools. It is simple, warm and entirely your own effort.',
        flag: 'personal-cooking-omelette'
      },
      {
        label: 'Prepare a small batch of upma.',
        response: 'You take your time with the tempering and add the vegetables you can find. The kitchen smells familiar by the time you sit down with a bowl.',
        flag: 'personal-cooking-upma'
      },
      {
        label: 'Improvise with whatever is already available.',
        response: 'The result is not quite a recipe, but it works. You clean the counter as you go and leave the kitchen a little tidier than you found it.',
        flag: 'personal-cooking-improvised'
      }
    ]
  },
  'family-call': {
    id: 'family-call',
    title: 'Call home',
    text: 'You pick up your phone and look at the family contacts. It has been a little while since you spoke properly. The call does not need a reason; sometimes it is enough to hear a familiar voice.',
    choices: [
      {
        label: 'Call Amma — Lakshmi.',
        response: 'She asks whether you have eaten, whether Ajji is making you rest enough, and whether you are going outside. Before you can answer the last question, she reminds you to drink water. You can hear the television in the background.',
        flag: 'personal-call-lakshmi'
      },
      {
        label: 'Call Appa — Raghav.',
        response: 'He asks how the grandparents are doing and whether the town is treating you well. The conversation moves from practical details to a small story about something that happened at home. He says to call again when you have time.',
        flag: 'personal-call-raghav'
      },
      {
        label: 'Call Nandini.',
        response: 'She answers with a question about what you have been doing all day. You tell her a little about the neighbourhood, and she asks for a photograph of the lake. She makes you promise not to send a blurry one.',
        flag: 'personal-call-nandini'
      },
      {
        label: 'Call Arjun.',
        response: 'He is between things but stays on the call. He asks whether the old house still has the same stubborn gate, then tells you to send a picture if you find anything interesting. The conversation ends with an easy promise to talk again.',
        flag: 'personal-call-arjun'
      }
    ]
  },
  'walk-lane': {
    id: 'walk-lane',
    title: 'A walk without an errand',
    text: 'You step out onto the neighbourhood lane without deciding where to go. The walk has no task attached to it, and nobody is expecting you at the other end.',
    choices: [
      {
        label: 'Take the longer loop past the older houses.',
        response: 'You notice small changes you would normally pass: a freshly painted gate, a plant moved into the shade, a bicycle that has been repaired rather than replaced.',
        flag: 'personal-walk-lane-long-loop'
      },
      {
        label: 'Keep your phone in your pocket and look around.',
        response: 'Without a screen in your hand, the lane feels busier than it did from the veranda. A delivery scooter passes, someone calls across a gate, and a dog chooses the warmest patch of road.',
        flag: 'personal-walk-lane-present'
      }
    ]
  },
  'green-walk': {
    id: 'green-walk',
    title: 'A quiet walk beneath the trees',
    text: 'The green path is cooler than the road. Water moves slowly through the narrow channel, and the leaves make a soft, uneven shade across the path.',
    choices: [
      {
        label: 'Follow the water channel a little further.',
        response: 'The channel bends behind a cluster of trees. You follow it until the path opens again, taking the longer way back without checking how far you have gone.',
        flag: 'personal-walk-green-channel'
      },
      {
        label: 'Stop and watch the light move through the leaves.',
        response: 'You stand still long enough to notice the light shifting across the water. Nothing important happens. That is rather the point.',
        flag: 'personal-walk-green-pause'
      }
    ]
  },
  'square-visit': {
    id: 'square-visit',
    title: 'A little time at the town square',
    category: 'activity',
    text: 'The square is open to the day in its own unhurried way. A few people pass between the benches, and the noticeboard has fresh paper pinned over older announcements. You can stay for a little while without needing to join anything.',
    choices: [
      {
        label: 'Read the newer notices on the board.',
        response: 'You read the latest community notices, including a reminder about the next shared-space meeting and a small announcement about a weekend plant exchange. Nothing needs your attention right now, but you have a better sense of what is happening around town.',
        flag: 'personal-square-noticeboard'
      },
      {
        label: 'Sit on a bench and watch the square go by.',
        response: 'You choose a shaded bench and let the square carry on around you. Two neighbours stop to compare shopping bags, a child tries to keep a paper pinwheel turning, and someone pauses to straighten a notice that has come loose.',
        flag: 'personal-square-bench'
      },
      {
        label: 'Walk around the edges and look at the small details.',
        response: 'You take an easy loop around the square. A newly watered planter darkens the paving, the old paint on one bench has begun to peel, and the noticeboard creaks softly when the breeze catches it.',
        flag: 'personal-square-loop'
      }
    ]
  },
  'lake-walk': {
    id: 'lake-walk',
    title: 'A walk beside the lake',
    text: 'The lake is quieter at this hour. A few people follow the path around the bank, while the water carries the changing colour of the sky.',
    choices: [
      {
        label: 'Walk the longer stretch along the bank.',
        response: 'You keep going past the usual turning point. The breeze picks up near the reeds, and by the time you turn back the walk has taken longer than you planned.',
        flag: 'personal-walk-lake-long'
      },
      {
        label: 'Sit for a while and watch the water.',
        response: 'You find a place to sit and watch the small movements on the surface. The day does not suddenly become different, but you return to the path feeling a little less hurried.',
        flag: 'personal-walk-lake-pause'
      }
    ]
  }
};

export function getPersonalActivityEvent(activityId: string): PersonalActivityEvent | null {
  return activities[activityId] ?? null;
}


/** Apply a personal activity's selected and completion flags exactly once. */
export function applyPersonalActivityCompletionFlags(
  flags: string[],
  event: Pick<PersonalActivityEvent, 'completeFlag'>,
  choice: Pick<PersonalActivityChoice, 'flag'>
): void {
  if (!flags.includes(choice.flag)) flags.push(choice.flag);
  if (event.completeFlag && !flags.includes(event.completeFlag)) flags.push(event.completeFlag);
}


/** Keep known personal-activity choice and completion outcomes beyond the generic save cap. */
export function retainPersonalActivityFlags(flags: string[], retainedFlags: string[]): string[] {
  const outcomeFlags = new Set([...['personal-green-path-waterline', 'personal-green-path-canopy', 'personal-green-path-footbridge', 'personal-lakeside-reeds', 'personal-lakeside-reflections', 'personal-lakeside-pause', 'personal-lane-doorstep-gardens', 'personal-lane-rain-tree-shade', 'personal-lane-everyday-rhythm'], ...Object.values(activities).flatMap(event => [
    ...event.choices.map(choice => choice.flag),
    ...(event.completeFlag ? [event.completeFlag] : [])
  ])]);
  return [...new Set([
    ...retainedFlags,
    ...flags.filter(flag => outcomeFlags.has(flag))
  ])];
}
