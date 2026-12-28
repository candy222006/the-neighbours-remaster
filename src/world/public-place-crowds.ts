import type { LocationId } from '../story/types';
import type { VisiblePerson } from './daily-loop';

export type PublicPlaceCrowdLevel = 'QUIET' | 'STEADY' | 'BUSY';
export type PublicPlaceCrowdSummary = {
  level: PublicPlaceCrowdLevel;
  count: number;
  label: string;
};

const PUBLIC_BUSINESSES = new Set<LocationId>([
  'provision', 'tea', 'bakery', 'pharmacy', 'market', 'cafe',
  'clothing-store', 'boutique', 'barber-shop', 'boathouse'
]);

/**
 * Derive a lightweight presence signal from the existing schedule resolver.
 * This counts only scheduled people at the destination; it does not invent
 * background customers or persist a second crowd simulation.
 */
export function getPublicPlaceCrowdSummary(
  locationId: string,
  people: readonly Pick<VisiblePerson, 'locationId' | 'status'>[]
): PublicPlaceCrowdSummary | null {
  if (!PUBLIC_BUSINESSES.has(locationId as LocationId)) return null;
  const count = people.filter(person =>
    person.locationId === locationId && (person.status === 'around' || person.status === 'busy')
  ).length;
  const level: PublicPlaceCrowdLevel = count >= 4 ? 'BUSY' : count >= 2 ? 'STEADY' : 'QUIET';
  return { level, count, label: level + ' · ' + count + ' SCHEDULED' };
}
