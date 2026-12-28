import type { LocationId } from '../story/types';
import { allScheduledPeople, type WorldDay, type WorldPeriod } from './daily-loop';
import { getTownLocation, isKnownTownLocation } from './places';

export type ResidentActivityRecord = {
  id: string;
  residentId: string;
  residentName: string;
  role: string;
  dayIndex: number;
  period: WorldPeriod;
  locationId: LocationId;
  activity: string;
  status: 'around' | 'busy';
};

export type ResidentActivityState = {
  version: 1;
  records: ResidentActivityRecord[];
};

const MAX_RESIDENT_ACTIVITY_RECORDS = 600;
const PERIOD_ORDER: Record<WorldPeriod, number> = {
  MORNING: 0,
  AFTERNOON: 1,
  EVENING: 2,
  NIGHT: 3
};
const VALID_PERIODS = new Set<WorldPeriod>(['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT']);

function validId(value: unknown): value is string {
  return typeof value === 'string' && /^[a-z0-9][a-z0-9:-]{0,159}$/.test(value);
}

export function emptyResidentActivityState(): ResidentActivityState {
  return { version: 1, records: [] };
}

/** Normalise the bounded off-screen activity ledger when restoring a save. */
export function normalizeResidentActivityState(value: unknown): ResidentActivityState {
  if (!value || typeof value !== 'object') return emptyResidentActivityState();
  const candidate = value as Record<string, unknown>;
  if (candidate.version !== 1 || !Array.isArray(candidate.records)) return emptyResidentActivityState();
  const records: ResidentActivityRecord[] = [];
  const seen = new Set<string>();
  for (const item of candidate.records) {
    if (!item || typeof item !== 'object') continue;
    const raw = item as Record<string, unknown>;
    if (
      !validId(raw.id) ||
      !validId(raw.residentId) ||
      typeof raw.residentName !== 'string' ||
      typeof raw.role !== 'string' ||
      typeof raw.dayIndex !== 'number' ||
      !Number.isInteger(raw.dayIndex) ||
      raw.dayIndex < 0 ||
      !VALID_PERIODS.has(raw.period as WorldPeriod) ||
      typeof raw.locationId !== 'string' ||
      !isKnownTownLocation(raw.locationId as LocationId) ||
      typeof raw.activity !== 'string' ||
      (raw.status !== 'around' && raw.status !== 'busy') ||
      seen.has(raw.id)
    ) continue;
    seen.add(raw.id);
    records.push({
      id: raw.id,
      residentId: raw.residentId,
      residentName: raw.residentName.slice(0, 100),
      role: raw.role.slice(0, 100),
      dayIndex: Math.min(raw.dayIndex, 1000000),
      period: raw.period as WorldPeriod,
      locationId: raw.locationId as LocationId,
      activity: raw.activity.slice(0, 240),
      status: raw.status
    });
  }
  records.sort((left, right) =>
    left.dayIndex - right.dayIndex ||
    PERIOD_ORDER[left.period] - PERIOD_ORDER[right.period] ||
    left.residentId.localeCompare(right.residentId)
  );
  return { version: 1, records: records.slice(-MAX_RESIDENT_ACTIVITY_RECORDS) };
}

function compareWindow(
  left: Pick<ResidentActivityRecord, 'dayIndex' | 'period'>,
  right: Pick<ResidentActivityRecord, 'dayIndex' | 'period'>
): number {
  return left.dayIndex - right.dayIndex || PERIOD_ORDER[left.period] - PERIOD_ORDER[right.period];
}

/**
 * Materialise one complete schedule window, independent of Candy's location.
 * Conflicting duplicate entries for a resident are excluded rather than
 * inventing a location or choosing one of two incompatible activities.
 */
export type ResidentActivitySource = {
  id: string;
  name: string;
  role: string;
  locationId: LocationId;
  activity: string;
  status: 'around' | 'busy' | 'away';
};

/** Record one already-resolved schedule window, excluding conflicting resident entries. */
export function recordResidentActivityEntries(
  state: ResidentActivityState,
  scheduled: readonly ResidentActivitySource[],
  period: WorldPeriod,
  dayIndex: number
): ResidentActivityState {
  const normalized = normalizeResidentActivityState(state);
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0) return normalized;
  const byResident = new Map<string, ResidentActivitySource[]>();
  for (const person of scheduled) {
    const entries = byResident.get(person.id) ?? [];
    entries.push(person);
    byResident.set(person.id, entries);
  }
  let records = [...normalized.records];
  for (const [residentId, entries] of byResident) {
    const id = 'resident-activity:' + dayIndex + ':' + period.toLowerCase() + ':' + residentId;
    const existingIndex = records.findIndex(record => record.id === id);
    const signatures = new Set(entries.map(person => [
      person.locationId, person.status, person.activity, person.name, person.role
    ].join('|')));
    const person = entries[0];
    if (!person || signatures.size !== 1 || person.status === 'away') {
      if (existingIndex >= 0) records = records.filter(record => record.id !== id);
      continue;
    }
    if (person.status !== 'around' && person.status !== 'busy') continue;
    const record: ResidentActivityRecord = {
      id,
      residentId,
      residentName: person.name,
      role: person.role,
      dayIndex,
      period,
      locationId: person.locationId,
      activity: person.activity,
      status: person.status
    };
    if (existingIndex >= 0) records[existingIndex] = record;
    else records.push(record);
  }
  records.sort((left, right) =>
    left.dayIndex - right.dayIndex ||
    PERIOD_ORDER[left.period] - PERIOD_ORDER[right.period] ||
    left.residentId.localeCompare(right.residentId)
  );
  return { version: 1, records: records.slice(-MAX_RESIDENT_ACTIVITY_RECORDS) };
}

/** Materialise a complete schedule window independently of Candy's current location. */
export function recordResidentActivityWindow(
  state: ResidentActivityState,
  day: WorldDay,
  period: WorldPeriod,
  flags: string[],
  dayIndex: number
): ResidentActivityState {
  return recordResidentActivityEntries(
    state,
    allScheduledPeople(day, period, flags, dayIndex),
    period,
    dayIndex
  );
}

/** Return the latest earlier scheduled activity when the resident is encountered. */
export function getLatestResidentActivity(
  state: ResidentActivityState,
  residentId: string,
  dayIndex: number,
  period: WorldPeriod
): ResidentActivityRecord | null {
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0 || !validId(residentId)) return null;
  const current = { dayIndex, period };
  const candidates = normalizeResidentActivityState(state).records.filter(record =>
    record.residentId === residentId &&
    dayIndex - record.dayIndex >= 0 &&
    dayIndex - record.dayIndex <= 1 &&
    compareWindow(record, current) < 0
  );
  return candidates[candidates.length - 1] ?? null;
}

/** Return earlier public-space activity only; private household routines stay private. */
export function getLatestPublicResidentActivity(
  state: ResidentActivityState,
  residentId: string,
  dayIndex: number,
  period: WorldPeriod
): ResidentActivityRecord | null {
  const record = getLatestResidentActivity(state, residentId, dayIndex, period);
  if (!record) return null;
  const place = getTownLocation(record.locationId);
  if (!place || place.type === 'HOME' || place.type === "NEIGHBOUR'S HOME") return null;
  return record;
}
