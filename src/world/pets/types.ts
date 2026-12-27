import type { WorldDay, WorldPeriod } from '../daily-loop';

export type PetId = 'bhoora' | 'malli';
export type PetRoomId = 'living-room' | 'kitchen' | 'veranda' | 'bedroom' | 'entrance' | 'dining-room' | 'garden';
export type PetInteractionId = 'greet' | 'gentle-pat' | 'offer-hand' | 'sit-nearby';

export type PetInteraction = {
  id: PetInteractionId;
  label: string;
  response: string;
};

export type PetRoutine = {
  days: readonly WorldDay[];
  period: WorldPeriod;
  roomId: PetRoomId;
  activityLabel: string;
  description: string;
  x: number;
  y: number;
};

export type HouseholdPet = {
  id: PetId;
  name: string;
  species: 'dog' | 'cat';
  sex: 'male' | 'female';
  lifeStage: 'adult';
  homeId: 'grandparents-home';
  appearance: string;
  temperament: string;
  householdRole: string;
  routines: readonly PetRoutine[];
  interactions: readonly PetInteraction[];
};
