import type { CharacterKey, LocationId } from './types';

export type ScenePresence = {
  character: CharacterKey;
  name: string;
  role: string;
  activity: string;
  location: string;
  locationId?: LocationId;
  status: 'with-you' | 'around' | 'busy';
};

type RoutineWindow = {
  character: CharacterKey;
  name: string;
  role: string;
  day: string;
  period: string;
  activity: string;
  location: string;
  locationId?: LocationId;
  availability: 'around' | 'busy';
  requiresFlag?: string;
  beatIds?: string[];
};

/**
 * Authored routine windows, not a simulated GPS tracker. Availability only
 * appears when the story has established the character or the current scene
 * introduces them. Exact scene appearances override the unlock requirement.
 */
const routines: RoutineWindow[] = [
  {
    character: 'ananya',
    name: 'Ananya Rao',
    role: 'Interior designer',
    day: 'TUESDAY',
    period: 'LATE MORNING',
    activity: 'Taking a breather in the garden between client calls',
    location: 'Ananya’s garden',
    locationId: 'ananya',
    availability: 'around',
    requiresFlag: 'met-ananya',
    beatIds: ['tuesday-ananya-open']
  },
  {
    character: 'ananya',
    name: 'Ananya Rao',
    role: 'Interior designer',
    day: 'TUESDAY',
    period: 'AFTERNOON',
    activity: 'On school pickup duty; unlikely to be free for a visit',
    location: 'School run',
    availability: 'busy',
    requiresFlag: 'met-ananya'
  },
  {
    character: 'meera',
    name: 'Meera Iyer',
    role: 'Freelance photographer',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    activity: 'Looking for local details and a good patch of natural light',
    location: 'Green path',
    locationId: 'green-path',
    availability: 'around',
    requiresFlag: 'met-meera',
    beatIds: ['wednesday-meera-hello', 'wednesday-meera-intro', 'wednesday-meera-photo']
  },
  {
    character: 'devika',
    name: 'Devika Menon',
    role: 'Legal consultant',
    day: 'THURSDAY',
    period: 'LATE MORNING',
    activity: 'Finishing an errand before returning to a document she needs to complete',
    location: 'Market street',
    locationId: 'market',
    availability: 'busy',
    requiresFlag: 'returned-devika-folder',
    beatIds: ['thursday-devika-return', 'thursday-devika-hello', 'thursday-devika-intro', 'thursday-devika-chat', 'thursday-devika-help']
  },
  {
    character: 'ananya',
    name: 'Ananya Rao',
    role: 'Interior designer',
    day: 'WEDNESDAY',
    period: 'LATE MORNING',
    activity: 'Reviewing tile samples and a client floor plan on her veranda',
    location: 'Ananya’s garden',
    locationId: 'ananya',
    availability: 'around',
    beatIds: ['wednesday-week-two-ananya-work', 'wednesday-week-two-ananya-opinion', 'wednesday-week-two-ananya-process', 'wednesday-week-two-ananya-close']
  },
  {
    character: 'meera',
    name: 'Meera Iyer',
    role: 'Freelance photographer',
    day: 'TUESDAY',
    period: 'AFTERNOON',
    activity: 'Preparing a client photography sequence along the green path',
    location: 'Green path',
    locationId: 'green-path',
    availability: 'around',
    beatIds: ['tuesday-week-two-green-path', 'tuesday-week-two-meera', 'tuesday-week-two-meera-talk', 'tuesday-week-two-meera-space']
  },
  {
    character: 'ananya',
    name: 'Ananya Rao',
    role: 'Interior designer',
    day: 'MONDAY',
    period: 'LATE MORNING',
    activity: 'Checking the path edge and measuring where rainwater has collected',
    location: 'Town square',
    locationId: 'square',
    availability: 'around',
    beatIds: ['monday-week-two-square', 'monday-week-two-measure']
  },
  {
    character: 'meera',
    name: 'Meera Iyer',
    role: 'Freelance photographer',
    day: 'MONDAY',
    period: 'LATE MORNING',
    activity: 'Comparing photographs to see how the rainwater has changed the path',
    location: 'Town square',
    locationId: 'square',
    availability: 'around',
    beatIds: ['monday-week-two-square', 'monday-week-two-document']
  },
  {
    character: 'devika',
    name: 'Devika Menon',
    role: 'Legal consultant',
    day: 'MONDAY',
    period: 'LATE MORNING',
    activity: 'Working out which nearby residents should be consulted before any repair',
    location: 'Town square',
    locationId: 'square',
    availability: 'around',
    beatIds: ['monday-week-two-square', 'monday-week-two-organise']
  },
  ...(['ananya', 'meera', 'devika'] as const).map((character): RoutineWindow => ({
    character,
    name: character === 'ananya' ? 'Ananya Rao' : character === 'meera' ? 'Meera Iyer' : 'Devika Menon',
    role: character === 'ananya' ? 'Interior designer' : character === 'meera' ? 'Freelance photographer' : 'Legal consultant',
    day: 'SATURDAY',
    period: 'LATE MORNING',
    activity: character === 'ananya'
      ? 'Coordinating the planting work and the watering rota'
      : character === 'meera'
        ? 'Documenting the community work while checking that everyone is comfortable being photographed'
        : 'Reviewing the volunteer list and helping settle the watering rota',
    location: 'Town square',
    locationId: 'square',
    availability: 'around',
    beatIds: ['saturday-team-ananya', 'saturday-team-meera', 'saturday-team-devika', 'saturday-team-choice', 'saturday-team-rota', 'saturday-team-listen', 'saturday-team-tools']
  }))
];

export function getTownPresence(
  day: string,
  period: string,
  beatId: string,
  speaker: string,
  flags: string[]
): ScenePresence[] {
  const currentSpeaker = speaker.trim().toLowerCase();
  return routines
    .filter(routine => routine.day === day && routine.period === period)
    .filter(routine => {
      const isInScene = routine.beatIds?.includes(beatId) ?? false;
      return isInScene || (routine.requiresFlag ? flags.includes(routine.requiresFlag) : !routine.beatIds);
    })
    .map(routine => {
      const isInScene = routine.beatIds?.includes(beatId) ?? false;
      const status: ScenePresence['status'] = currentSpeaker.includes(routine.character) && isInScene
        ? 'with-you'
        : routine.availability;
      return {
        character: routine.character,
        name: routine.name,
        role: routine.role,
        activity: routine.activity,
        location: routine.location,
        locationId: routine.locationId,
        status
      };
    });
}
