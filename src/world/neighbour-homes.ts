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
  | 'neighbour-home-04'
  | 'neighbour-home-05'
  | 'neighbour-home-06';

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
  /** Optional narrative flag consumed by story/integration code. */
  storyFlag?: string;
};

export type NeighbourHomeRoom = {
  id: NeighbourRoomId;
  title: string;
  description: string;
  /** Rooms can be present in the house plan without being initially visitable. */
  access: 'guest' | 'invitation' | 'family-only';
  hotspots: NeighbourHomeHotspot[];
};

export type NeighbourHome = {
  id: NeighbourHouseId;
  residentId: string | null;
  displayName: string;
  architecturalNote: string;
  rooms: NeighbourHomeRoom[];
  /** A stable first room for room navigation; not an access bypass. */
  arrivalRoomId: NeighbourRoomId;
};

const ananyaHome: NeighbourHome = {
  id: 'ananya-home',
  residentId: 'ananya',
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
            'A comfortable place to wait or talk without immediately stepping into the family's private space.',
          actions: ['sit', 'look']
        },
        {
          id: 'front-door',
          label: 'The front door',
          description:
            'The main entrance. Whether the family is ready for visitors depends on the moment, not simply on the door being present.',
          actions: ['knock', 'leave']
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
        'The family's shared space: comfortable, bright and genuinely used. A few carefully chosen design details reveal Ananya’s eye, but family photographs, everyday objects and signs of children keep it personal.',
      hotspots: [
        {
          id: 'family-photographs',
          label: 'Family photographs',
          description:
            'Photographs from ordinary days and important occasions. They offer glimpses of the family without turning the room into an exposition wall.',
          actions: ['look']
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
          actions: ['sit']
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
          actions: ['browse', 'look']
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
          actions: ['look', 'help']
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
          label: 'The children's things',
          description:
            'Toys, books or a half-finished activity that suggest what the children have been doing recently.',
          actions: ['look', 'play']
        },
        {
          id: 'family-room-shelf',
          label: 'The low shelf',
          description:
            'A shelf of games, storybooks and objects used by the whole family.',
          actions: ['browse', 'play']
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
          actions: ['sit', 'talk']
        },
        {
          id: 'garden-play-space',
          label: 'The play space',
          description:
            'A lived-in patch of garden where the children can play. What is left here may change from one visit to another.',
          actions: ['look', 'play']
        }
      ]
    }
  ]
};

const reservedHomes: NeighbourHome[] = [
  {
    id: 'meera-home',
    residentId: 'meera',
    displayName: "Meera's home",
    architecturalNote:
      'A relaxed, creative home with plants, photographs, books and a practical workspace. Its room plan should support Meera’s freelance photography and spontaneous way of living.',
    arrivalRoomId: 'entry',
    rooms: [
      {
        id: 'entry',
        title: 'Entry',
        access: 'guest',
        description: 'The welcoming threshold into Meera’s home.',
        hotspots: [{ id: 'entry-details', label: 'The entryway', description: 'A first impression shaped by photographs and everyday objects.', actions: ['look'] }]
      }
    ]
  },
  {
    id: 'devika-home',
    residentId: 'devika',
    displayName: "Devika's home",
    architecturalNote:
      'A refined, organised home with a calm atmosphere and deliberate personal details. It should feel private and composed without becoming cold.',
    arrivalRoomId: 'entry',
    rooms: [
      {
        id: 'entry',
        title: 'Entry',
        access: 'guest',
        description: 'A composed threshold that reflects Devika’s preference for order and privacy.',
        hotspots: [{ id: 'entry-details', label: 'The entryway', description: 'A restrained arrangement of personal details.', actions: ['look'] }]
      }
    ]
  },
  ...(['neighbour-home-04', 'neighbour-home-05', 'neighbour-home-06'] as const).map((id, index): NeighbourHome => ({
    id,
    residentId: null,
    displayName: `Neighbour's home ${index + 4}`,
    architecturalNote: 'Reserved for a distinct resident and household design. Do not populate until character canon defines the occupants.',
    arrivalRoomId: 'entry',
    rooms: [
      {
        id: 'entry',
        title: 'Entry',
        access: 'guest',
        description: 'A placeholder entry point; resident identity and interior details are intentionally undefined.',
        hotspots: []
      }
    ]
  }))
];

export const NEIGHBOUR_HOMES: NeighbourHome[] = [ananyaHome, ...reservedHomes];

export function getNeighbourHome(id: NeighbourHouseId): NeighbourHome {
  return NEIGHBOUR_HOMES.find(home => home.id === id) ?? NEIGHBOUR_HOMES[0];
}

export function getNeighbourRoom(
  homeId: NeighbourHouseId,
  roomId: NeighbourRoomId
): NeighbourHomeRoom | undefined {
  return getNeighbourHome(homeId).rooms.find(room => room.id === roomId);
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

  for (const home of homes) {
    if (homeIds.has(home.id)) errors.push(`Duplicate home id: ${home.id}`);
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
      }
    }

    if (!roomIds.has(home.arrivalRoomId)) {
      errors.push(`${home.id}: arrival room ${home.arrivalRoomId} does not exist`);
    }
  }

  return errors;
}
