import type { WorldDay, WorldPeriod } from '../daily-loop';
import { HOUSEHOLD_PETS } from './registry';
import type { HouseholdPet, PetInteraction, PetInteractionId, PetRoomId, PetRoutine } from './types';

export type PetScenePresence = {
  pet: HouseholdPet;
  routine: PetRoutine;
};

export function resolvePetsInRoom(day: WorldDay, period: WorldPeriod, roomId: PetRoomId): PetScenePresence[] {
  const present: PetScenePresence[] = [];
  for (const pet of HOUSEHOLD_PETS) {
    const routine = pet.routines.find(item =>
      item.period === period &&
      item.roomId === roomId &&
      item.days.includes(day)
    );
    if (routine) present.push({ pet, routine });
  }
  return present;
}

export function resolvePetInteraction(petId: string, interactionId: PetInteractionId): PetInteraction | null {
  const pet = HOUSEHOLD_PETS.find(item => item.id === petId);
  return pet?.interactions.find(interaction => interaction.id === interactionId) ?? null;
}
