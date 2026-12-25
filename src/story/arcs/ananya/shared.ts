import type { ChoiceEffect, LocationId, RelationshipStats } from '../../types';
import type { CharacterArcChoice, CharacterArcEvent } from '../types';
import type { WorldDay, WorldPeriod } from '../../../world/daily-loop';

export type AnanyaChoice = CharacterArcChoice;
export type AnanyaEvent = CharacterArcEvent;

export function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

export function makeChoice(
  label: string,
  response: string,
  changes: Partial<RelationshipStats>,
  memory: string,
  flag: string
): AnanyaChoice {
  const effect: ChoiceEffect = { character: 'ananya', changes, memory, flag };
  return { label, response, effects: [effect] };
}

export function makeEvent(
  id: string,
  title: string,
  locationId: LocationId,
  completeFlag: string,
  text: string,
  choices: AnanyaChoice[],
  ending?: string
): AnanyaEvent {
  return { id, character: 'ananya', speaker: 'Ananya', title, locationId, completeFlag, text, choices, ...(ending ? { ending } : {}) };
}

export type ArcContext = {
  day: WorldDay;
  period: WorldPeriod;
  locationId: LocationId;
  flags: string[];
  stats: RelationshipStats;
  week: number;
};

export function sceneReady(context: ArcContext, week: number, day: WorldDay, period: WorldPeriod, place: LocationId): boolean {
  return context.week >= week && context.day === day && context.period === period && context.locationId === place;
}
