import type { CharacterKey, ChoiceEffect, LocationId } from '../types';

export type CharacterArcChoice = {
  label: string;
  response: string;
  effects: ChoiceEffect[];
};

export type CharacterArcEvent = {
  id: string;
  character: CharacterKey | 'basavaraj-tea-regular' | 'candy';
  speaker: string;
  title: string;
  locationId: LocationId;
  completeFlag: string;
  text: string;
  ending?: string;
  requiresCharacterPresence?: boolean;
  advancesTime?: boolean;
  choices: CharacterArcChoice[];
};
