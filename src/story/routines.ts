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
 * Authored appearances, not a simulated GPS tracker. A person appears here only
 * in story beats where the chapter explicitly places them in the scene.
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
    activity: 'Checking the garden between work calls',
    location: 'Ananya’s garden',
    beats: ['tuesday-ananya-open', 'saturday-team-ananya', 'saturday-team-meera', 'saturday-team-devika', 'saturday-team-choice', 'saturday-team-rota', 'saturday-team-listen', 'saturday-team-tools']
  },
  {
    character: 'meera',
    name: 'Meera Iyer',
    role: 'Freelance photographer',
    activity: 'Out with her camera, looking for a good patch of light',
    location: 'Town square and green path',
    beats: ['wednesday-meera-hello', 'wednesday-meera-intro', 'wednesday-meera-photo', 'saturday-team-ananya', 'saturday-team-meera', 'saturday-team-devika', 'saturday-team-choice', 'saturday-team-rota', 'saturday-team-listen', 'saturday-team-tools']
  },
  {
    character: 'devika',
    name: 'Devika Menon',
    role: 'Legal consultant',
    activity: 'Finishing an errand before returning to work',
    location: 'Market street',
    beats: ['thursday-devika-return', 'thursday-devika-hello', 'thursday-devika-intro', 'thursday-devika-chat', 'thursday-devika-help', 'saturday-team-ananya', 'saturday-team-meera', 'saturday-team-devika', 'saturday-team-choice', 'saturday-team-rota', 'saturday-team-listen', 'saturday-team-tools']
  }
];

export function getScenePresence(beatId: string, speaker: string): ScenePresence[] {
  const currentSpeaker = speaker.trim().toLowerCase();
  return sceneRoutines
    .filter(routine => routine.beats.includes(beatId))
    .map(routine => ({
      character: routine.character,
      name: routine.name,
      role: routine.role,
      activity: routine.activity,
      location: routine.location,
      status: currentSpeaker.includes(routine.character) ? 'with-you' : 'nearby'
    }));
}
