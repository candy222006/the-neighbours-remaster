import type { LocationId } from '../story/types';
import { peopleAt, type WorldDay, type WorldPeriod } from './daily-loop';

export type AmbientSocialConversation = {
  id: string;
  dayIndex: number;
  period: WorldPeriod;
  locationId: LocationId;
  participantIds: readonly string[];
  visibility: 'public';
  text: string;
};

const MARKET_PAIR = ['ramesh-market-vendor', 'leela-market-vendor'] as const;

const MARKET_MORNING_EXCHANGES = [
  'Ramesh: “The rain held off just long enough for the delivery.”\nLeela: “And the greens arrived before the sun got too strong. Good timing, aytu.”\nRamesh: “For once, everything reached the right stall.”',
  'Leela: “These curry leaves smell stronger today.”\nRamesh: “Fresh from the morning crates. The rain must have helped.”\nLeela: “Then I’ll keep the basket near the front.”',
  'Ramesh: “You have sorted the greens already?”\nLeela: “If I wait for customers, they’ll choose while I’m still tying the bundles.”\nRamesh: “Fair. My tomatoes could use the same discipline.”',
  'Leela: “The market feels busy before the heat arrives.”\nRamesh: “People know to come early. By afternoon, everyone wants to be somewhere cooler.”\nLeela: “Including us, if these baskets behave.”'
] as const;

/**
 * Resolve the Phase 1 ambient market exchange from the existing authored schedule.
 * This is intentionally presentation-only: it never mutates flags, relationships,
 * memories, the journal, economy, or save data.
 */
export function resolveAmbientSocialConversation(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  dayIndex: number
): AmbientSocialConversation | null {
  if (locationId !== 'market' || period !== 'MORNING') return null;

  const present = new Set(
    peopleAt(day, period, locationId, flags, dayIndex)
      .filter(person => person.status === 'around')
      .map(person => person.id)
  );
  if (!MARKET_PAIR.every(id => present.has(id))) return null;

  const index = ((dayIndex % MARKET_MORNING_EXCHANGES.length) + MARKET_MORNING_EXCHANGES.length)
    % MARKET_MORNING_EXCHANGES.length;

  return {
    id: 'ambient-social:v1:day-' + dayIndex + ':morning:market:ramesh-leela',
    dayIndex,
    period,
    locationId,
    participantIds: MARKET_PAIR,
    visibility: 'public',
    text: MARKET_MORNING_EXCHANGES[index]
  };
}
