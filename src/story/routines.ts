import type { CharacterKey } from './types';

export type ScenePresence = {
  character: CharacterKey;
  name: string;
  role: string;
  activity: string;
  location: string;
  status: 'with-you' | 'nearby';
};

/**
 * Authored appearances, not a simulated GPS tracker. Each entry is tied to
 * scenes that explicitly place the character there; their activity changes
 * when the chapter gives them a different reason to be in the same place.
 */
const sceneRoutines: Array<{
  character: CharacterKey;
  name: string;
  role: string;
  activity: string;
  location: string;
  beats: string[];
}> = [
  {
    character: 'ananya',
    name: 'Ananya Rao',
    role: 'Interior designer',
    activity: 'Taking a breather in the garden between client calls',
    location: 'Ananya’s garden',
    beats: ['tuesday-ananya-open']
  },
  {
    character: 'meera',
    name: 'Meera Iyer',
    role: 'Freelance photographer',
    activity: 'Looking for local details and a good patch of natural light',
    location: 'Green path',
    beats: ['wednesday-meera-hello', 'wednesday-meera-intro', 'wednesday-meera-photo']
  },
  {
    character: 'devika',
    name: 'Devika Menon',
    role: 'Legal consultant',
    activity: 'Returning a folder before heading back to work',
    location: 'Market street',
    beats: ['thursday-devika-return', 'thursday-devika-hello', 'thursday-devika-intro', 'thursday-devika-chat', 'thursday-devika-help']
  },
  {
    character: 'ananya',
    name: 'Ananya Rao',
    role: 'Interior designer',
    activity: 'Coordinating the planting work and the watering rota',
    location: 'Town square',
    beats: ['saturday-team-ananya', 'saturday-team-meera', 'saturday-team-devika', 'saturday-team-choice', 'saturday-team-rota', 'saturday-team-listen', 'saturday-team-tools']
  },
  {
    character: 'meera',
    name: 'Meera Iyer',
    role: 'Freelance photographer',
    activity: 'Documenting the community work while checking that everyone is comfortable being photographed',
    location: 'Town square',
    beats: ['saturday-team-ananya', 'saturday-team-meera', 'saturday-team-devika', 'saturday-team-choice', 'saturday-team-rota', 'saturday-team-listen', 'saturday-team-tools']
  },
  {
    character: 'devika',
    name: 'Devika Menon',
    role: 'Legal consultant',
    activity: 'Reviewing the volunteer list and helping settle the watering rota',
    location: 'Town square',
    beats: ['saturday-team-ananya', 'saturday-team-meera', 'saturday-team-devika', 'saturday-team-choice', 'saturday-team-rota', 'saturday-team-listen', 'saturday-team-tools']
  }
];

export function getScenePresence(beatId: string, speaker: string): ScenePresence[] {
  const currentSpeaker = speaker.trim().toLowerCase();
  return sceneRoutines
    .filter(routine => routine.beats.includes(beatId))
    .map(routine => {
      const status: ScenePresence['status'] = currentSpeaker.includes(routine.character) ? 'with-you' : 'nearby';
      return {
      character: routine.character,
      name: routine.name,
      role: routine.role,
      activity: routine.activity,
      location: routine.location,
      status
    };
    });
}
