import type { LocationId } from '../story/types';
import type { WorldPeriod } from './daily-loop';

export type SocialMemoryRecord = {
  id: string;
  groupId: string;
  dayIndex: number;
  period: WorldPeriod;
  locationId: LocationId;
  participantIds: string[];
  topicId: string;
  visibility: 'participants';
  knownBy: string[];
};

export type SocialMemoryState = {
  version: 1;
  records: SocialMemoryRecord[];
};

const MAX_SOCIAL_MEMORIES = 120;
const PERIOD_ORDER: Record<WorldPeriod, number> = {
  MORNING: 0,
  AFTERNOON: 1,
  EVENING: 2,
  NIGHT: 3
};
const VALID_PERIODS = new Set<WorldPeriod>(['MORNING', 'AFTERNOON', 'EVENING', 'NIGHT']);
const VALID_LOCATIONS = new Set<LocationId>([
  'home', 'lane', 'provision', 'tea', 'ananya', 'meera-home', 'devika-home',
  'shetty-home', 'nayak-home', 'green-path', 'square', 'market', 'lake',
  'bakery', 'pharmacy', 'cafe'
]);

export function emptySocialMemoryState(): SocialMemoryState {
  return { version: 1, records: [] };
}

function validId(value: unknown): value is string {
  return typeof value === 'string' && /^[a-z0-9][a-z0-9:-]{0,159}$/.test(value);
}

function compareWindow(
  left: Pick<SocialMemoryRecord, 'dayIndex' | 'period'>,
  right: Pick<SocialMemoryRecord, 'dayIndex' | 'period'>
): number {
  return left.dayIndex - right.dayIndex || PERIOD_ORDER[left.period] - PERIOD_ORDER[right.period];
}

/**
 * Normalise the independent NPC-to-NPC memory ledger. Only participant-known
 * event memories are accepted in v1; no player relationship or story data is
 * stored here.
 */
export function normalizeSocialMemoryState(value: unknown): SocialMemoryState {
  if (!value || typeof value !== 'object') return emptySocialMemoryState();
  const candidate = value as Record<string, unknown>;
  if (candidate.version !== 1 || !Array.isArray(candidate.records)) return emptySocialMemoryState();

  const records: SocialMemoryRecord[] = [];
  const seen = new Set<string>();
  for (const item of candidate.records) {
    if (!item || typeof item !== 'object') continue;
    const raw = item as Record<string, unknown>;
    if (
      !validId(raw.id) ||
      !validId(raw.groupId) ||
      !validId(raw.topicId) ||
      typeof raw.dayIndex !== 'number' ||
      !Number.isInteger(raw.dayIndex) ||
      raw.dayIndex < 0 ||
      !VALID_PERIODS.has(raw.period as WorldPeriod) ||
      !VALID_LOCATIONS.has(raw.locationId as LocationId) ||
      raw.visibility !== 'participants' ||
      !Array.isArray(raw.participantIds) ||
      !Array.isArray(raw.knownBy) ||
      raw.participantIds.length > 4 ||
      raw.knownBy.length > 4
    ) continue;

    const participantIds = [...new Set(raw.participantIds.filter(validId))].slice(0, 4);
    const knownBy = [...new Set(raw.knownBy.filter(validId))].filter(id => participantIds.includes(id));
    if (participantIds.length < 2 || !participantIds.every(id => knownBy.includes(id))) continue;
    if (seen.has(raw.id)) continue;
    seen.add(raw.id);
    records.push({
      id: raw.id,
      groupId: raw.groupId,
      dayIndex: Math.min(raw.dayIndex, 1000000),
      period: raw.period as WorldPeriod,
      locationId: raw.locationId as LocationId,
      participantIds,
      topicId: raw.topicId,
      visibility: 'participants',
      knownBy
    });
  }

  records.sort((a, b) => compareWindow(a, b) || a.id.localeCompare(b.id));
  return { version: 1, records: records.slice(-MAX_SOCIAL_MEMORIES) };
}

/** Adds a shared conversation memory once, without changing any other state. */
export function rememberSocialConversation(state: SocialMemoryState, record: SocialMemoryRecord): boolean {
  if (state.records.some(existing => existing.id === record.id)) return false;
  const normalized = normalizeSocialMemoryState({
    version: 1,
    records: [...state.records, record]
  });
  if (!normalized.records.some(existing => existing.id === record.id)) return false;
  state.records = normalized.records;
  return true;
}

/**
 * Returns the latest earlier memory that every current participant is allowed
 * to know. A future event or a fact known by only one participant cannot leak.
 */
export function getLatestSharedSocialMemory(
  state: SocialMemoryState,
  groupId: string,
  participantIds: readonly string[],
  dayIndex: number,
  period: WorldPeriod
): SocialMemoryRecord | null {
  const currentWindow = { dayIndex, period };
  const participants = [...new Set(participantIds)];
  if (participants.length < 2) return null;

  const candidates = state.records.filter(record =>
    record.groupId === groupId &&
    record.visibility === 'participants' &&
    participants.every(id => record.participantIds.includes(id) && record.knownBy.includes(id)) &&
    dayIndex - record.dayIndex <= 14 &&
    compareWindow(record, currentWindow) < 0
  );
  candidates.sort((a, b) => compareWindow(a, b) || a.id.localeCompare(b.id));
  return candidates[candidates.length - 1] ?? null;
}
