import type { LocationId } from '../story/types';
import { allScheduledPeople, type WorldDay, type WorldPeriod } from './daily-loop';

export type ResidentCoPresenceGroup = {
  id: string;
  locationId: LocationId;
  residentIds: readonly string[];
  residentNames: readonly string[];
};

export type ResidentAutonomyWindow = {
  dayIndex: number;
  day: WorldDay;
  period: WorldPeriod;
  groups: readonly ResidentCoPresenceGroup[];
  ambiguousResidentIds: readonly string[];
};

/**
 * Resolve deterministic off-screen co-presence opportunities for one world
 * window. This is deliberately a presence hook, not a second dialogue system:
 * existing ambient-social content can consume these groups when appropriate.
 *
 * Residents marked busy are not considered available for casual interaction.
 * If malformed schedule data places one resident at multiple locations in the
 * same window, that resident is excluded rather than arbitrarily teleporting.
 */

export type ScheduledResidentAvailability = {
  status: 'available' | 'busy' | 'away' | 'not-scheduled' | 'ambiguous';
  activity?: string;
};

/** Resolve whether one scheduled resident can be approached at a particular destination. */
export function getScheduledResidentAvailability(
  day: WorldDay,
  period: WorldPeriod,
  flags: string[],
  dayIndex: number,
  residentId: string,
  locationId: LocationId
): ScheduledResidentAvailability {
  const entries = allScheduledPeople(day, period, flags, dayIndex).filter(person => person.id === residentId);
  if (entries.length === 0) return { status: 'not-scheduled' };

  const locations = new Set(entries.map(person => person.locationId));
  if (locations.size !== 1) return { status: 'ambiguous' };
  const entry = entries[0];
  if (entry.locationId !== locationId) return { status: 'away', activity: entry.activity };

  const statuses = new Set(entries.map(person => person.status));
  if (statuses.size !== 1) return { status: 'ambiguous', activity: entry.activity };
  return {
    status: entry.status === 'around' ? 'available' : 'busy',
    activity: entry.activity
  };
}

export function resolveResidentCoPresence(
  day: WorldDay,
  period: WorldPeriod,
  flags: string[],
  dayIndex: number
): ResidentAutonomyWindow {
  const scheduled = allScheduledPeople(day, period, flags, dayIndex);
  const around = scheduled.filter(person => person.status === 'around');
  const locationsByResident = new Map<string, Set<LocationId>>();

  for (const person of around) {
    const locations = locationsByResident.get(person.id) ?? new Set<LocationId>();
    locations.add(person.locationId);
    locationsByResident.set(person.id, locations);
  }

  const ambiguousResidentIds = [...locationsByResident.entries()]
    .filter(([, locations]) => locations.size > 1)
    .map(([id]) => id)
    .sort();

  const groupsByLocation = new Map<LocationId, typeof around>();
  for (const person of around) {
    if ((locationsByResident.get(person.id)?.size ?? 0) !== 1) continue;
    const group = groupsByLocation.get(person.locationId) ?? [];
    if (!group.some(existing => existing.id === person.id)) group.push(person);
    groupsByLocation.set(person.locationId, group);
  }

  const groups: ResidentCoPresenceGroup[] = [...groupsByLocation.entries()]
    .filter(([, people]) => people.length >= 2)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([locationId, people]) => {
      const ordered = [...people].sort((left, right) => left.id.localeCompare(right.id));
      const residentIds = ordered.map(person => person.id);
      return {
        id: 'resident-co-presence:' + dayIndex + ':' + period.toLowerCase() + ':' + locationId + ':' + residentIds.join('+'),
        locationId,
        residentIds,
        residentNames: ordered.map(person => person.name)
      };
    });

  return { dayIndex, day, period, groups, ambiguousResidentIds };
}
