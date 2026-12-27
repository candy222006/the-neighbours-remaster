/**
 * Neighbour-home content foundation.
 *
 * This file describes spaces and meaningful points of interaction, not artwork
 * or presentation. Keep resident schedules and story access decisions in their
 * owning systems; this registry is the stable vocabulary those systems can use.
 */

export type NeighbourHouseId =
  | 'ananya-home'
  | 'meera-home'
  | 'devika-home'
  | 'shetty-home'
  | 'nayak-home';

export type NeighbourHouseholdId =
  | 'rao-ananya'
  | 'iyer-meera'
  | 'menon-devika'
  | 'shetty'
  | 'nayak';

export type PrincipalHouseId = 'grandparents-home' | NeighbourHouseId;

export type NeighbourRoomId = string;

export type NeighbourHomeAction =
  | 'look'
  | 'talk'
  | 'knock'
  | 'sit'
  | 'browse'
  | 'help'
  | 'play'
  | 'leave';

export type NeighbourHomeHotspot = {
  id: string;
  label: string;
  description: string;
  actions: NeighbourHomeAction[];
  /** Action-specific authored feedback; unspecified actions use the shared fallback. */
  actionResponses?: Partial<Record<NeighbourHomeAction, string>>;
  /** Specific household members who must be present for an authored action response. */
  requiredResidentIds?: Partial<Record<NeighbourHomeAction, string[]>>;
  /** Optional narrative flag consumed by story/integration code. */
  storyFlag?: string;
};

export type NeighbourHomeRoom = {
  id: NeighbourRoomId;
  title: string;
  description: string;
  /** Rooms can be present in the house plan without being initially visitable. */
  access: 'guest' | 'invitation' | 'family-only';
  connections?: string[];
  hotspots: NeighbourHomeHotspot[];
};

export type NeighbourHome = {
  id: NeighbourHouseId;
  householdId: NeighbourHouseholdId;
  displayName: string;
  architecturalNote: string;
  rooms: NeighbourHomeRoom[];
  /** A stable first room for room navigation; not an access bypass. */
  arrivalRoomId: NeighbourRoomId;
};

const ananyaHome: NeighbourHome = {
  id: 'ananya-home',
  householdId: 'rao-ananya',
  displayName: "Ananya's home",
  architecturalNote:
    'A spacious, lived-in family home with a welcoming front veranda, connected shared rooms and a quieter upstairs work area. It should feel cared for rather than showroom-perfect; family life leaves small traces everywhere.',
  arrivalRoomId: 'front-veranda',
  rooms: [
    {
      id: 'front-veranda',
      title: 'Front veranda',
      access: 'guest',
      description:
        'A shaded, welcoming threshold between the garden and the house. Shoes gather near the door, a breeze moves through the plants, and the home feels active even before anyone comes to greet you.',
      hotspots: [
        {
          id: 'veranda-seating',
          label: 'The veranda seating',
          description:
            'A comfortable place to wait or talk without immediately stepping into the family’s private space.',
          actions: ['sit', 'look'],
          actionResponses: { sit: "You settle on the shaded veranda bench for a moment. The lane carries on outside while the sounds of family life drift through the open doorway." },
          storyFlag: 'home-memory:ananya-home:veranda-seating'
        },
        {
          id: 'front-door',
          label: 'The front door',
          description:
            'The main entrance. Whether the family is ready for visitors depends on the moment, not simply on the door being present.',
          actions: ['knock', 'leave'],
          actionResponses: { knock: "{resident} answers the door and welcomes you into the shared part of the house." },
          storyFlag: 'home-memory:ananya-home:door-answered'
        },
        {
          id: 'veranda-plants',
          label: 'The potted plants',
          description:
            'A small collection of plants arranged along the edge of the veranda, tended often enough to look healthy without appearing staged.',
          actions: ['look']
        }
      ]
    },
    {
      id: 'living-room',
      title: 'Living room',
      access: 'guest',
      description:
        'The family’s shared space: comfortable, bright and genuinely used. A few carefully chosen design details reveal Ananya’s eye, but family photographs, everyday objects and signs of children keep it personal.',
      hotspots: [
        {
          id: 'family-photographs',
          label: 'Family photographs',
          description:
            'Photographs from ordinary days and important occasions. They offer glimpses of the family without turning the room into an exposition wall.',
          actions: ['look'],
          actionResponses: { look: "The photographs catch ordinary family moments rather than formal poses. You get a quiet sense of how much of the household's life happens together." },
          storyFlag: 'home-memory:ananya-home:family-photographs'
        },
        {
          id: 'living-room-books',
          label: 'The books and magazines',
          description:
            'A mixed stack of reading material, design references and things left behind after a quiet evening.',
          actions: ['browse', 'look']
        },
        {
          id: 'living-room-sofa',
          label: 'The sofa',
          description:
            'The natural place for a longer conversation when the family has time.',
          actions: ['sit', 'talk'],
          actionResponses: { sit: "You take a seat on the sofa. The room feels comfortable in the way a space does when the family uses it every day.",
            talk: "You spend a little time talking with the household. The conversation moves naturally between the week and ordinary things happening at home." },
          storyFlag: 'home-memory:ananya-home:living-room-conversation'
        }
      ]
    },
    {
      id: 'dining-area',
      title: 'Dining area',
      access: 'guest',
      description:
        'A shared family space connected to the kitchen. It carries the rhythm of meals, school-day conversations and people coming and going at different times.',
      hotspots: [
        {
          id: 'dining-table',
          label: 'The dining table',
          description:
            'A table that is used every day, not kept pristine for visitors. Its small details can change as the week moves on.',
          actions: ['look', 'sit']
        },
        {
          id: 'family-noticeboard',
          label: 'The family noticeboard',
          description:
            'A practical collection of reminders and small bits of paper that help keep a busy household organised.',
          actions: ['browse', 'look'],
          actionResponses: { browse: "You look over the family reminders: school timings, small errands and notes that keep a busy household in step." },
          storyFlag: 'home-memory:ananya-home:noticeboard'
        }
      ]
    },
    {
      id: 'kitchen',
      title: 'Kitchen',
      access: 'invitation',
      description:
        'A working family kitchen: organised, warm and connected to the daily flow of the home. It reflects Ananya’s design sense without losing the practical character of a busy household.',
      hotspots: [
        {
          id: 'kitchen-counter',
          label: 'The kitchen counter',
          description:
            'The main work surface, with signs of whatever the household has been preparing recently.',
          actions: ['look', 'help'],
          actionResponses: { help: "You clear a little space on the counter and put a few things within easy reach. It is a small task, but it makes the visit feel less like being hosted and more like being included." },
          storyFlag: 'home-memory:ananya-home:kitchen-help'
        },
        {
          id: 'kitchen-window',
          label: 'The kitchen window',
          description:
            'A view towards the garden and a little fresh air during the busier parts of the day.',
          actions: ['look']
        }
      ]
    },
    {
      id: 'family-room',
      title: 'Family room',
      access: 'invitation',
      description:
        'A more relaxed family space where the children can leave their things out and the household can unwind. It should feel distinct from the carefully composed living room.',
      hotspots: [
        {
          id: 'children-toys',
          label: 'The children’s things',
          description:
            'Toys, books or a half-finished activity that suggest what the children have been doing recently.',
          actions: ['look', 'play'],
          actionResponses: { play: "The children show you the half-finished activity and invite you to add a piece. The rules change halfway through, which seems to be part of the fun." },
          storyFlag: 'home-memory:ananya-home:family-room-play'
        },
        {
          id: 'family-room-shelf',
          label: 'The low shelf',
          description:
            'A shelf of storybooks, drawing materials and small craft projects used by the whole family.',
          actions: ['browse', 'play'],
          actionResponses: { browse: "You look through the storybooks and craft materials on the low shelf. Several projects have clearly been started, enjoyed and carefully put away.",
            play: "You choose a small craft project from the shelf and spend a little time making something together. The room becomes lively without anyone needing to organise it." },
          storyFlag: 'home-memory:ananya-home:family-shelf'
        }
      ]
    },
    {
      id: 'ananya-study',
      title: 'Ananya’s work area',
      access: 'family-only',
      description:
        'A quieter, purposeful work area shaped by her interior-design practice. Samples, plans and reference material belong here, but private client material is not an invitation to snoop.',
      hotspots: [
        {
          id: 'design-materials',
          label: 'Design samples',
          description:
            'A curated set of materials and references that reveal how Ananya thinks about spaces.',
          actions: ['look']
        },
        {
          id: 'work-desk',
          label: 'The work desk',
          description:
            'An active workspace. Its state can reflect whether Ananya has been working recently.',
          actions: ['look']
        }
      ]
    },
    {
      id: 'garden',
      title: 'Back garden',
      access: 'invitation',
      description:
        'A green, private outdoor space behind the house. It offers room for the children to play and for the family to spend time outside.',
      hotspots: [
        {
          id: 'garden-seating',
          label: 'Garden seating',
          description:
            'A shaded spot for a conversation away from the busier rooms.',
          actions: ['sit', 'talk'],
          actionResponses: { sit: "You sit in the garden shade for a few minutes. The sounds of the house drift in from behind you.",
            talk: "The garden gives the conversation a little breathing room. You talk without needing to fill every pause." },
          storyFlag: 'home-memory:ananya-home:garden-seating'
        },
        {
          id: 'garden-play-space',
          label: 'The play space',
          description:
            'A lived-in patch of garden where the children can play. What is left here may change from one visit to another.',
          actions: ['look', 'play'],
          actionResponses: { play: "A quick game begins in the open patch of garden. It changes shape as soon as everyone joins in." },
          storyFlag: 'home-memory:ananya-home:garden-play'
        }
      ]
    }
  ]
};

function hotspot(
  id: string,
  label: string,
  description: string,
  actions: NeighbourHomeAction[],
  actionResponses?: Partial<Record<NeighbourHomeAction, string>>,
  storyFlag?: string,
  requiredResidentIds?: Partial<Record<NeighbourHomeAction, string[]>>
): NeighbourHomeHotspot {
  return {
    id,
    label,
    description,
    actions,
    ...(actionResponses ? { actionResponses } : {}),
    ...(requiredResidentIds ? { requiredResidentIds } : {}),
    ...(storyFlag ? { storyFlag } : {})
  };
}

function room(
  id: string,
  title: string,
  access: NeighbourHomeRoom['access'],
  description: string,
  hotspots: NeighbourHomeHotspot[]
): NeighbourHomeRoom {
  return { id, title, access, description, hotspots };
}

const meeraHome: NeighbourHome = {
  id: 'meera-home',
  householdId: 'iyer-meera',
  displayName: "Meera's home",
  architecturalNote:
    'A relaxed, light-filled home shaped by Meera’s photography. Plants, prints, books and camera equipment sit naturally among ordinary household things. It feels creative without being staged as an art studio.',
  arrivalRoomId: 'living-room',
  rooms: [
    room('living-room', 'Living room', 'guest',
      'The main room is open and informal. A few framed photographs catch the light, plants soften the corners, and the furniture looks chosen for comfort rather than display.',
      [
        hotspot('photo-wall', 'The photographs', 'A changing collection of Meera’s own photographs: street details, people, weather and small things most visitors might walk past.', ['look', 'browse']),
        hotspot('camera-bag', 'The camera bag', 'A well-used camera bag rests beside the low table. Its straps are softened from being carried around town.', ['look']),
        hotspot('living-sofa', 'The sofa', 'A comfortable place to sit while Meera talks through whatever she has been photographing lately.', ['sit', 'talk'], { talk: 'Meera talks through a few photographs she has been working on. The conversation moves between the pictures and the small details of the town that caught her eye.' }, 'home-memory:meera-home:living-sofa', { talk: ['meera'] })
      ]),
    room('workroom', 'Photography workspace', 'invitation',
      'A practical work area with a computer, editing references, memory-card cases and prints in different stages of selection. The room is busy, but everything has a place Meera can find again.',
      [
        hotspot('editing-desk', 'The editing desk', 'A screen, notebook and a few marked prints show the patient work that happens after a photograph is taken.', ['look', 'browse'], { browse: 'You compare a few marked prints. Small differences in light and framing become easier to see when the photographs sit side by side.' }, 'home-memory:meera-home:editing-desk'),
        hotspot('print-rack', 'The print rack', 'Small prints are clipped in loose groups. Some are finished; others are being compared for tone and framing.', ['browse', 'look'])
      ]),
    room('kitchen', 'Kitchen', 'invitation',
      'A compact, lived-in kitchen with a few plants near the window and the easy signs of someone who works irregular hours but still makes time to eat at home.',
      [
        hotspot('kitchen-counter', 'The counter', 'A clear patch of counter sits beside a few everyday ingredients and a mug left to dry.', ['look', 'help']),
        hotspot('fridge-notes', 'The notes on the fridge', 'A couple of reminders and a small photo are held in place by mismatched magnets.', ['look'])
      ]),
    room('balcony', 'Balcony garden', 'invitation',
      'The balcony catches good natural light for much of the day. Pots of green plants sit beside a small chair, and the view offers a quiet angle over the lane.',
      [
        hotspot('balcony-plants', 'The plants', 'The pots are arranged to make use of the light. A few leaves have been turned towards the open side.', ['look', 'help']),
        hotspot('balcony-chair', 'The chair', 'A simple chair faces the brighter side of the balcony. It is one of Meera’s favourite places to wait for the right light.', ['sit'], { sit: 'You take the chair for a moment and watch the light shift across the lane. From here, even familiar corners look a little different.' }, 'home-memory:meera-home:balcony-chair')
      ])
  ]
};

const devikaHome: NeighbourHome = {
  id: 'devika-home',
  householdId: 'menon-devika',
  displayName: "Devika's home",
  architecturalNote:
    'A composed, carefully maintained home with books, restrained colours and a balcony garden. The rooms feel private and considered rather than formal or cold.',
  arrivalRoomId: 'living-room',
  rooms: [
    room('living-room', 'Living room and library', 'guest',
      'The room is quiet and orderly. Books occupy a full wall, while a few personal objects and a comfortable chair keep the space from feeling like a waiting room.',
      [
        hotspot('library-shelves', 'The bookshelves', 'Legal references sit alongside novels, essays and books that have clearly been read more than once.', ['look', 'browse']),
        hotspot('reading-chair', 'The reading chair', 'A neatly placed throw rests over the arm. The chair is angled towards the light rather than the television.', ['sit', 'talk'], { sit: 'You settle into the chair for a few minutes. The room is quiet without feeling empty.', talk: 'You and Devika talk in an unhurried way, with the books nearby giving the conversation an easy place to wander.' }, 'home-memory:devika-home:reading-chair', { talk: ['devika'] }),
        hotspot('framed-print', 'The framed print', 'A restrained print hangs above a low cabinet. Its placement feels deliberate, not decorative for its own sake.', ['look'])
      ]),
    room('dining-area', 'Dining area', 'invitation',
      'A small dining space connects the kitchen to the living room. It is arranged for everyday use and kept clear enough to work without fuss.',
      [
        hotspot('dining-table', 'The dining table', 'The table is set for one or two people, with a folder and a coaster placed neatly to one side.', ['look', 'sit']),
        hotspot('tea-tray', 'The tea tray', 'A simple tray and cups are ready for a quiet break between calls.', ['look', 'help'], { help: 'You help set out the cups and straighten the tray. It is a small courtesy, not a task that needs turning into an event.' }, 'home-memory:devika-home:tea-tray')
      ]),
    room('kitchen', 'Kitchen', 'invitation',
      'A compact, orderly kitchen opens off the dining area. The counters are clear, a kettle sits near the window and a small bowl of fruit is kept within easy reach.',
      [
        hotspot('kitchen-kettle', 'The kettle', 'The kettle is clean and ready for use. Two cups have been left beside it, as if someone expects to make tea after finishing a call.', ['look', 'help'], { help: 'You rinse the cups and set them beside the kettle. The small kitchen feels a little less like a workday stop and a little more like home.' }, 'home-memory:devika-home:kitchen-kettle'),
        hotspot('kitchen-window', 'The kitchen window', 'The window looks towards the balcony greenery. The leaves move slightly whenever the breeze finds its way through.', ['look']),
        hotspot('fruit-bowl', 'The fruit bowl', 'A modest bowl of fruit sits near the edge of the counter, arranged for convenience rather than display.', ['look'])
      ]),
    room('study', 'Study', 'family-only',
      'A private workroom with a desk, closed storage and shelves of professional material. Personal papers remain private; the room should communicate her work without inviting the player to inspect confidential documents.',
      [
        hotspot('study-books', 'The reference shelves', 'A few general reference books and notebooks are visible, while client files remain put away.', ['look']),
        hotspot('study-window', 'The study window', 'The window looks towards the trees. The room is quiet enough to work without shutting the world out completely.', ['look'])
      ]),
    room('balcony-garden', 'Balcony garden', 'invitation',
      'A carefully tended balcony garden gives the home a softer edge. The plants are arranged with a clear sense of order, but not so precisely that the space feels untouchable.',
      [
        hotspot('balcony-planters', 'The planters', 'The leaves are healthy and neatly tended. A small watering can is kept within easy reach.', ['look', 'help']),
        hotspot('balcony-seat', 'The balcony chair', 'A quiet seat faces the greenery beyond the neighbouring roofs.', ['sit'])
      ])
  ]
};

const shettyHome: NeighbourHome = {
  id: 'shetty-home',
  householdId: 'shetty',
  displayName: 'The Shetty family home',
  architecturalNote:
    'A practical, welcoming family home with a cared-for veranda, shared living spaces and a garden that shows signs of both gardening and children at play. It is organised without feeling overly strict.',
  arrivalRoomId: 'front-veranda',
  rooms: [
    room('front-veranda', 'Front veranda', 'guest',
      'The veranda is shaded and open to the lane. A few plants soften the entrance, while shoes near the door make it clear this is a busy family home.',
      [
        hotspot('veranda-plants', 'Deepa’s plants', 'The pots are healthy and varied, with a few new shoots that look recently tended.', ['look', 'help']),
        hotspot('shoe-rack', 'The shoe rack', 'Several pairs are lined up with varying degrees of care. One small pair has been left at an angle.', ['look']),
        hotspot('front-door', 'The front door', 'The main entrance. A visit depends on whether the family is free, not simply on whether someone answers.', ['knock', 'leave'], { knock: '{resident} answers the door and welcomes you into the shared part of the house.' }, 'home-memory:shetty-home:door-answered')
      ]),
    room('living-room', 'Living room', 'guest',
      'A comfortable shared room with family photographs, a practical sofa and a low shelf that Kabir seems to regard as an extension of his play area.',
      [
        hotspot('family-photographs', 'Family photographs', 'The photographs show ordinary family occasions and a few trips. They make the household feel close without turning the room into a display.', ['look']),
        hotspot('game-shelf', 'Kabir’s building shelf', 'Wooden blocks and a few unfinished model pieces share the shelf with picture books and everyday objects.', ['browse', 'play'], { play: 'Kabir shows you the little structure he has been building. You help steady the base while he adds another piece, then he proudly explains what he wants to build next.' }, 'home-memory:shetty-home:game-shelf', { play: ['kabir-shetty'] }),
        hotspot('living-sofa', 'The sofa', 'A natural place to sit and talk when Kiran and Deepa have a moment between responsibilities.', ['sit', 'talk'], { talk: 'You spend a little time talking with Kiran and Deepa. The conversation stays practical and warm, with family routines filling in the details.' }, 'home-memory:shetty-home:living-sofa', { talk: ['kiran-shetty', 'deepa-shetty'] })
      ]),
    room('kitchen', 'Kitchen and dining area', 'invitation',
      'The kitchen opens into the dining area. It is organised for a household with different schedules, school mornings and meals that rarely happen at exactly the same time.',
      [
        hotspot('dining-table', 'The dining table', 'A sturdy table carries the small evidence of a family day: a school notice, a water bottle and a folded newspaper.', ['look', 'sit']),
        hotspot('kitchen-counter', 'The kitchen counter', 'The counter is ready for the next small task. Deepa keeps the useful things close at hand.', ['look', 'help'])
      ]),
    room('family-room', 'Family activity room', 'invitation',
      'A flexible room where Isha can work on visual projects and Kabir can spread out toys or building pieces. Their activities overlap without making the room feel like it belongs to only one person.',
      [
        hotspot('isha-design-board', 'Isha’s design board', 'A few visual references, colour studies and photographs are pinned together. It looks like an evolving project, not a finished presentation.', ['look', 'browse']),
        hotspot('kabir-builds', 'Kabir’s building pieces', 'A small construction has been left mid-project. It is clearly important to its creator and may be rebuilt differently next time.', ['look', 'play'], { play: 'Kabir explains what the construction is supposed to become. You help hold a piece steady while he decides where the next part belongs.' }, 'home-memory:shetty-home:kabir-builds', { play: ['kabir-shetty'] }),
        hotspot('shared-books', 'The shared books', 'A mixture of picture books, school reading and magazines sits within easy reach.', ['browse', 'look'])
      ]),
    room('back-garden', 'Back garden', 'invitation',
      'The garden is used by the whole family. There is room for a little play, a few plants to tend and a shaded spot where adults can talk while keeping an eye on the children.',
      [
        hotspot('garden-play-space', 'The play space', 'A ball and a few outdoor toys have been left near the open patch of ground.', ['look', 'play']),
        hotspot('garden-seat', 'The shaded seat', 'A simple seat rests near the plants, far enough from the play area for a conversation.', ['sit']),
        hotspot('garden-plants', 'The garden plants', 'Deepa’s gardening is visible in the healthy leaves and the neat edges around the pots.', ['look', 'help'])
      ])
  ]
};

const nayakHome: NeighbourHome = {
  id: 'nayak-home',
  householdId: 'nayak',
  displayName: 'The Nayak family home',
  architecturalNote:
    'A sociable, comfortable home with a practical family layout, a lived-in shared room and a green outdoor corner. It feels welcoming without being noisy or constantly busy.',
  arrivalRoomId: 'front-veranda',
  rooms: [
    room('front-veranda', 'Front veranda', 'guest',
      'The veranda opens towards the lane and has enough space for a short conversation before anyone steps inside. Plants and a small bird feeder bring a little movement to the entrance.',
      [
        hotspot('veranda-planters', 'The planters', 'A few hardy plants are arranged where they catch the morning light.', ['look', 'help']),
        hotspot('bird-feeder', 'The bird feeder', 'A small feeder hangs near the edge of the veranda. It is kept clean and filled when someone remembers.', ['look']),
        hotspot('front-door', 'The front door', 'A straightforward entrance to a family home. The household may be occupied even when someone is at home.', ['knock', 'leave'], { knock: '{resident} answers the door and welcomes you into the shared part of the house.' }, 'home-memory:nayak-home:door-answered')
      ]),
    room('living-room', 'Living room', 'guest',
      'A relaxed shared space where family members can read, listen to music or talk without needing to make an occasion of it.',
      [
        hotspot('music-shelf', 'The music shelf', 'A small collection of speakers, albums and everyday devices reflects different tastes in the household.', ['look', 'browse'], { browse: 'You look over the speakers, albums and small devices. The collection suggests that music is something the household shares in different ways.' }, 'home-memory:nayak-home:music-shelf'),
        hotspot('board-games', 'The family craft shelf', 'Sketchbooks, coloured pencils and a few small model-making materials are kept together for relaxed afternoons at home.', ['browse', 'play'], { play: 'You and the family choose a small paper model to make together. The conversation wanders as you fold and shape the pieces, leaving the finished little craft on the shelf.' }, 'home-memory:nayak-home:board-games'),
        hotspot('living-sofa', 'The sofa', 'A comfortable seat with a clear view of the garden side of the house.', ['sit', 'talk'], { talk: 'You spend a little time talking with the household. The conversation drifts between ordinary plans and the small things everyone has been doing lately.' }, 'home-memory:nayak-home:living-sofa')
      ]),
    room('study', 'Study and work corner', 'invitation',
      'A shared work area used for school preparation, business paperwork and the occasional quiet stretch of reading. It is practical rather than formal.',
      [
        hotspot('study-desk', 'The work desk', 'A clear desk surface sits beside a small stack of papers waiting to be sorted.', ['look', 'help']),
        hotspot('science-books', 'The books', 'Biology and nature books sit beside general reading and a few notebooks.', ['look', 'browse'])
      ]),
    room('kitchen', 'Kitchen and dining area', 'invitation',
      'A warm, functional kitchen connected to the dining space. The room is set up for shared meals and the different routines of a working family.',
      [
        hotspot('dining-table', 'The dining table', 'A sturdy table is ready for an ordinary family meal, with enough space for everyone to sit together.', ['look', 'sit']),
        hotspot('kitchen-counter', 'The kitchen counter', 'The counter is organised for everyday cooking and household tasks.', ['look', 'help'])
      ]),
    room('back-garden', 'Back garden', 'invitation',
      'A green outdoor corner with enough room to sit, water the plants or spend a little time away from the day’s noise.',
      [
        hotspot('garden-plants', 'The garden plants', 'The plants are arranged for easy care, with a few pots showing new growth.', ['look', 'help']),
        hotspot('garden-seat', 'The garden seat', 'A shaded place to sit and talk without needing to plan anything elaborate.', ['sit', 'talk'], { sit: 'You take the shaded seat for a while. The garden gives the house a quieter edge, away from the busier shared rooms.', talk: 'You talk for a few minutes with the garden around you. Nothing needs to be organised; it is simply an easy place to catch up.' }, 'home-memory:nayak-home:garden-seat')
      ])
  ]
};

const authoredNeighbourHomes: NeighbourHome[] = [meeraHome, devikaHome, shettyHome, nayakHome];

export const NEIGHBOUR_HOMES: NeighbourHome[] = [ananyaHome, ...authoredNeighbourHomes];
export const NEIGHBOUR_HOME_CONNECTIONS: Record<NeighbourHouseId, Record<string, string[]>> = {
  'ananya-home': { 'front-veranda': ['living-room'], 'living-room': ['front-veranda', 'dining-area', 'family-room', 'ananya-study'], 'dining-area': ['living-room', 'kitchen'], kitchen: ['dining-area'], 'family-room': ['living-room', 'garden'], 'ananya-study': ['living-room'], garden: ['family-room'] },
  'meera-home': { 'living-room': ['workroom', 'kitchen', 'balcony'], workroom: ['living-room'], kitchen: ['living-room'], balcony: ['living-room'] },
  'devika-home': { 'living-room': ['dining-area', 'study', 'balcony-garden'], 'dining-area': ['living-room', 'kitchen'], kitchen: ['dining-area'], study: ['living-room'], 'balcony-garden': ['living-room'] },
  'shetty-home': { 'front-veranda': ['living-room'], 'living-room': ['front-veranda', 'kitchen', 'family-room'], kitchen: ['living-room'], 'family-room': ['living-room', 'back-garden'], 'back-garden': ['family-room'] },
  'nayak-home': { 'front-veranda': ['living-room'], 'living-room': ['front-veranda', 'study', 'kitchen'], study: ['living-room'], kitchen: ['living-room', 'back-garden'], 'back-garden': ['kitchen'] }
};
for (const home of NEIGHBOUR_HOMES) for (const room of home.rooms) room.connections = NEIGHBOUR_HOME_CONNECTIONS[home.id][room.id] ?? [];


export type PrincipalHouse = {
  id: PrincipalHouseId;
  householdId: string;
  displayName: string;
  residentIds: string[];
  interior:
    | { source: 'home-rooms' }
    | { source: 'neighbour-homes'; homeId: NeighbourHouseId };
};

/**
 * Canonical directory of the six principal neighbourhood houses.
 * The grandparents' interior remains authored in home-rooms.ts; the five
 * neighbour interiors are authored in this module.
 */
export const PRINCIPAL_HOUSES: PrincipalHouse[] = [
  {
    id: 'grandparents-home',
    householdId: 'rao-grandparents',
    displayName: 'Srinivasa Rao and Saraswathi Rao’s home',
    residentIds: ['ajja', 'ajji'],
    interior: { source: 'home-rooms' }
  },
  {
    id: 'ananya-home',
    householdId: 'rao-ananya',
    displayName: 'Ananya Rao’s home',
    residentIds: ['ananya'],
    interior: { source: 'neighbour-homes', homeId: 'ananya-home' }
  },
  {
    id: 'devika-home',
    householdId: 'menon-devika',
    displayName: 'Devika Menon’s home',
    residentIds: ['devika'],
    interior: { source: 'neighbour-homes', homeId: 'devika-home' }
  },
  {
    id: 'meera-home',
    householdId: 'iyer-meera',
    displayName: 'Meera Iyer’s home',
    residentIds: ['meera'],
    interior: { source: 'neighbour-homes', homeId: 'meera-home' }
  },
  {
    id: 'shetty-home',
    householdId: 'shetty',
    displayName: 'The Shetty family home',
    residentIds: ['kiran-shetty', 'deepa-shetty', 'isha-shetty', 'kabir-shetty'],
    interior: { source: 'neighbour-homes', homeId: 'shetty-home' }
  },
  {
    id: 'nayak-home',
    householdId: 'nayak',
    displayName: 'The Nayak family home',
    residentIds: ['sandeep-nayak', 'kavitha-nayak', 'rohan-nayak', 'tara-nayak'],
    interior: { source: 'neighbour-homes', homeId: 'nayak-home' }
  }
];

export function getPrincipalHouse(id: PrincipalHouseId): PrincipalHouse | undefined {
  return PRINCIPAL_HOUSES.find(house => house.id === id);
}

export function validatePrincipalHouses(houses: PrincipalHouse[] = PRINCIPAL_HOUSES): string[] {
  const errors: string[] = [];
  const houseIds = new Set<string>();
  const residentIds = new Set<string>();

  if (houses.length !== 6) errors.push(`Expected exactly six principal houses; found ${houses.length}`);

  for (const house of houses) {
    if (houseIds.has(house.id)) errors.push(`Duplicate principal house id: ${house.id}`);
    houseIds.add(house.id);
    if (house.residentIds.length === 0) errors.push(`${house.id}: no residents are registered`);

    for (const residentId of house.residentIds) {
      if (residentIds.has(residentId)) errors.push(`Resident belongs to more than one principal house: ${residentId}`);
      residentIds.add(residentId);
    }

    if (house.interior.source === 'neighbour-homes') {
      if (house.interior.homeId !== house.id) errors.push(`${house.id}: interior points to a different neighbour home`);
      if (!getNeighbourHome(house.interior.homeId)) errors.push(`${house.id}: neighbour-home interior is missing`);
    } else if (house.id !== 'grandparents-home') {
      errors.push(`${house.id}: only the grandparents' home can use the home-rooms registry`);
    }
  }

  return errors;
}

export function getNeighbourHome(id: NeighbourHouseId): NeighbourHome | undefined {
  return NEIGHBOUR_HOMES.find(home => home.id === id);
}

export function getNeighbourRoom(
  homeId: NeighbourHouseId,
  roomId: NeighbourRoomId
): NeighbourHomeRoom | undefined {
  return getNeighbourHome(homeId)?.rooms.find(room => room.id === roomId);
}

/**
 * Access is evaluated separately from room existence. An invitation may grant
 * access to invitation rooms, while family-only spaces remain private.
 */
export function canEnterNeighbourRoom(
  room: NeighbourHomeRoom,
  access: { invited: boolean; familyAccess: boolean } = { invited: false, familyAccess: false }
): boolean {
  if (room.access === 'guest') return true;
  if (room.access === 'invitation') return access.invited || access.familyAccess;
  return access.familyAccess;
}

/** Content integrity check used by tests and future authoring tools. */
export function validateNeighbourHomes(homes: NeighbourHome[] = NEIGHBOUR_HOMES): string[] {
  const errors: string[] = [];
  const homeIds = new Set<string>();
  const storyFlags = new Set<string>();

  for (const home of homes) {
    if (homeIds.has(home.id)) errors.push(`Duplicate home id: ${home.id}`);
    if (!home.householdId) errors.push(`${home.id}: household id is missing`);
    if (home.rooms.length === 0) errors.push(`${home.id}: no rooms are authored`);
    homeIds.add(home.id);

    const roomIds = new Set<string>();
    const hotspotIds = new Set<string>();

    for (const room of home.rooms) {
      if (roomIds.has(room.id)) errors.push(`${home.id}: duplicate room id ${room.id}`);
      roomIds.add(room.id);

      for (const hotspot of room.hotspots) {
        const qualifiedId = `${room.id}/${hotspot.id}`;
        if (hotspotIds.has(qualifiedId)) errors.push(`${home.id}: duplicate hotspot ${qualifiedId}`);
        hotspotIds.add(qualifiedId);
        if (hotspot.actions.length === 0) errors.push(`${home.id}: hotspot ${qualifiedId} has no action`);
        for (const [action, response] of Object.entries(hotspot.actionResponses ?? {})) {
          if (!hotspot.actions.includes(action as NeighbourHomeAction)) {
            errors.push(`${home.id}: hotspot ${qualifiedId} has a response for unavailable action ${action}`);
          }
          if (typeof response !== 'string' || response.trim().length < 20) {
            errors.push(`${home.id}: hotspot ${qualifiedId} has an empty or too-short ${action} response`);
          }
          if (response.includes('{resident}') && action !== 'knock') {
            errors.push(`${home.id}: hotspot ${qualifiedId} uses the resident placeholder outside a knock response`);
          }
        }
        if (hotspot.storyFlag) {
          if (storyFlags.has(hotspot.storyFlag)) errors.push(`${home.id}: duplicate hotspot story flag ${hotspot.storyFlag}`);
          storyFlags.add(hotspot.storyFlag);
        }
      }
    }

    if (!roomIds.has(home.arrivalRoomId)) {
      errors.push(`${home.id}: arrival room ${home.arrivalRoomId} does not exist`);
    }

    const roomsById = new Map(home.rooms.map(room => [room.id, room]));
    for (const room of home.rooms) {
      for (const targetId of room.connections ?? []) {
        const target = roomsById.get(targetId);
        if (!target) errors.push(home.id + ': ' + room.id + ' connects to missing room ' + targetId);
        else if (!(target.connections ?? []).includes(room.id)) errors.push(home.id + ': room connection ' + room.id + ' <-> ' + targetId + ' is not reciprocal');
      }
    }
    const reached = new Set<string>([home.arrivalRoomId]);
    const queue = [home.arrivalRoomId];
    while (queue.length) {
      const currentId = queue.shift()!;
      for (const targetId of roomsById.get(currentId)?.connections ?? []) {
        if (roomsById.has(targetId) && !reached.has(targetId)) { reached.add(targetId); queue.push(targetId); }
      }
    }
    for (const room of home.rooms) if (!reached.has(room.id)) errors.push(home.id + ': room ' + room.id + ' is disconnected from the arrival room');
  }

  return errors;
}
