import type { HouseholdPet } from './types';

const allDays = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'] as const;

/**
 * The Rao grandparents' two household pets.
 * Their identities and routines are authored canon, not generated NPCs.
 */
export const HOUSEHOLD_PETS: readonly HouseholdPet[] = [
  {
    id: 'bhoora',
    name: 'Bhoora',
    species: 'dog',
    sex: 'male',
    lifeStage: 'adult',
    homeId: 'grandparents-home',
    appearance: 'A medium-sized Indian indie dog with a warm sandy-brown coat, a pale chest, a darker muzzle and one ear that folds slightly at the tip.',
    temperament: 'Affectionate, steady and quietly alert. He enjoys familiar company but is not written as a constant barker or an endlessly excitable mascot.',
    householdRole: 'The household dog. He is especially fond of keeping Ajja company and often drifts after Ajji when she is tending the veranda plants.',
    routines: [
      { days: allDays, period: 'MORNING', roomId: 'living-room', activityLabel: 'Keeping Ajja company', description: 'Bhoora is settled near Ajja’s usual chair, following the occasional turn of the newspaper with a sleepy ear.', x: 28, y: 78 },
      { days: allDays, period: 'AFTERNOON', roomId: 'veranda', activityLabel: 'Napping in the shade', description: 'He has found the coolest patch of shade on the veranda. One eye opens when he hears a familiar footstep.', x: 24, y: 84 },
      { days: allDays, period: 'EVENING', roomId: 'veranda', activityLabel: 'Following Ajji around', description: 'Bhoora lies near the plant pots while Ajji waters them, shifting just enough to stay out of the way.', x: 25, y: 84 },
      { days: allDays, period: 'NIGHT', roomId: 'living-room', activityLabel: 'Settling down for the night', description: 'His old mat is tucked beside the living-room doorway. He lifts his head when you enter, then relaxes again.', x: 27, y: 79 }
    ],
    interactions: [
      { id: 'greet', label: 'Say hello', response: 'Bhoora’s ears lift at your voice. His tail gives two unhurried thumps against the floor.' },
      { id: 'gentle-pat', label: 'Give him a gentle scratch', response: 'He leans comfortably into your hand, then settles again as if this was exactly what he expected.' }
    ]
  },
  {
    id: 'malli',
    name: 'Malli',
    species: 'cat',
    sex: 'female',
    lifeStage: 'adult',
    homeId: 'grandparents-home',
    appearance: 'A small, short-haired Indian domestic cat with a soft charcoal tabby coat, a pale chin, white socks and amber eyes.',
    temperament: 'Independent, observant and quietly curious. She chooses when to approach, likes warm ledges and does not demand attention every time someone enters a room.',
    householdRole: 'The household cat. She has claimed several sunny corners of the house and tends to keep Ajji in sight without following her everywhere.',
    routines: [
      { days: allDays, period: 'MORNING', roomId: 'kitchen', activityLabel: 'Watching the kitchen wake up', description: 'Malli watches the breakfast routine from the broad kitchen window ledge, tail curled neatly around her paws.', x: 82, y: 26 },
      { days: allDays, period: 'AFTERNOON', roomId: 'living-room', activityLabel: 'Finding a patch of sunlight', description: 'She is curled in a patch of light near the window. The tip of her tail moves when the curtain shifts.', x: 78, y: 78 },
      { days: allDays, period: 'EVENING', roomId: 'veranda', activityLabel: 'Inspecting the plant pots', description: 'Malli sits just beyond the line of pots, watching a leaf move in the breeze with complete concentration.', x: 78, y: 84 },
      { days: allDays, period: 'NIGHT', roomId: 'living-room', activityLabel: 'Claiming the armchair', description: 'She has made herself comfortable on the armchair and looks mildly surprised that anyone else might want it.', x: 78, y: 78 }
    ],
    interactions: [
      { id: 'offer-hand', label: 'Let her sniff your hand', response: 'Malli leans forward to investigate, pauses to make up her mind, then brushes her cheek lightly against your fingers.' },
      { id: 'sit-nearby', label: 'Sit quietly nearby', response: 'She watches you for a moment, decides you are acceptable company and goes back to resting without moving away.' }
    ]
  }
];

export function getHouseholdPet(petId: string): HouseholdPet | null {
  return HOUSEHOLD_PETS.find(pet => pet.id === petId) ?? null;
}
