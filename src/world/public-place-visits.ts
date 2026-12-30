import type { LocationId } from '../story/types';

export type PublicPlaceId = Extract<LocationId, 'provision' | 'tea' | 'bakery' | 'pharmacy' | 'market' | 'cafe' | 'clothing-store' | 'boutique' | 'barber-shop' | 'boathouse' | 'mall'>;

const VISIT_COUNT_PREFIX = 'public-place-visits:';
const LAST_VISIT_PREFIX = 'public-place-last-visit:';
const RETURN_CALLBACK_PREFIX = 'public-place-return-callback:';

const PUBLIC_PLACE_IDS: readonly PublicPlaceId[] = [
  'provision', 'tea', 'bakery', 'pharmacy', 'market', 'cafe',
  'clothing-store', 'boutique', 'barber-shop', 'boathouse', 'mall'
];
const PUBLIC_PLACE_ID_SET = new Set<string>(PUBLIC_PLACE_IDS);
const MAX_PUBLIC_PLACE_VISIT_COUNT = 1_000_000;
const MAX_PUBLIC_PLACE_RETURN_CALLBACKS = 100;
const INTERACTION_KEY_PATTERN = /^[a-z0-9][a-z0-9_-]{0,99}$/i;
const DECIMAL_INTEGER_PATTERN = /^\\d+$/;

/** Read the compact save-backed visit count for a public business. */
export function getPublicPlaceVisitCount(placeId: PublicPlaceId, flags: string[]): number {
  const prefix = VISIT_COUNT_PREFIX + placeId + ':';
  const value = flags.find(flag => flag.startsWith(prefix))?.slice(prefix.length);
  const count = value === undefined ? 0 : Number(value);
  return Number.isSafeInteger(count) && count >= 0 ? count : 0;
}

/**
 * Record one visit per business per in-game day/period. Map re-entry and the
 * matching daily activity share this key, so reopening a panel cannot inflate
 * the count. Only the latest count and visit key are retained in save flags.
 */
export function recordPublicPlaceVisit(
  placeId: PublicPlaceId,
  dayIndex: number,
  periodIndex: number,
  flags: string[]
): { flags: string[]; visitCount: number; recorded: boolean } {
  const currentCount = getPublicPlaceVisitCount(placeId, flags);
  if (!Number.isSafeInteger(dayIndex) || dayIndex < 0 || !Number.isSafeInteger(periodIndex) || periodIndex < 0 || periodIndex > 3) {
    return { flags, visitCount: currentCount, recorded: false };
  }

  const lastPrefix = LAST_VISIT_PREFIX + placeId + ':';
  const visitKey = dayIndex + ':' + periodIndex;
  if (flags.includes(lastPrefix + visitKey)) {
    return { flags, visitCount: currentCount, recorded: false };
  }

  const visitCount = currentCount + 1;
  const countPrefix = VISIT_COUNT_PREFIX + placeId + ':';
  const nextFlags = flags.filter(flag => !flag.startsWith(countPrefix) && !flag.startsWith(lastPrefix));
  nextFlags.push(countPrefix + visitCount, lastPrefix + visitKey);
  return { flags: nextFlags, visitCount, recorded: true };
}

/**
 * Preserve compact public-place history beyond the generic save-flag cap.
 * Counts are long-lived; only the latest valid visit key per place and latest
 * callback marker per interaction are retained. The result stays strictly bounded.
 */
export function retainPublicPlaceVisitFlags(
  flags: readonly string[],
  retainedFlags: readonly string[],
  currentDayIndex: number
): string[] {
  const counts = new Map<PublicPlaceId, number>();
  const lastVisits = new Map<PublicPlaceId, { dayIndex: number; periodIndex: number }>();
  const callbacks = new Map<string, number>();

  for (const flag of flags) {
    if (flag.startsWith(VISIT_COUNT_PREFIX)) {
      const payload = flag.slice(VISIT_COUNT_PREFIX.length);
      const separator = payload.lastIndexOf(':');
      if (separator < 0) continue;
      const placeId = payload.slice(0, separator) as PublicPlaceId;
      const countText = payload.slice(separator + 1);
      if (!DECIMAL_INTEGER_PATTERN.test(countText)) continue;
      const count = Number(countText);
      if (!PUBLIC_PLACE_ID_SET.has(placeId) || !Number.isSafeInteger(count) ||
        count < 0 || count > MAX_PUBLIC_PLACE_VISIT_COUNT) continue;
      counts.set(placeId, Math.max(counts.get(placeId) ?? 0, count));
      continue;
    }

    if (flag.startsWith(LAST_VISIT_PREFIX)) {
      const parts = flag.slice(LAST_VISIT_PREFIX.length).split(':');
      if (parts.length !== 3) continue;
      const placeId = parts[0] as PublicPlaceId;
      if (!DECIMAL_INTEGER_PATTERN.test(parts[1]) || !DECIMAL_INTEGER_PATTERN.test(parts[2])) continue;
      const dayIndex = Number(parts[1]);
      const periodIndex = Number(parts[2]);
      if (!PUBLIC_PLACE_ID_SET.has(placeId) || !Number.isSafeInteger(dayIndex) ||
        dayIndex < 0 || !Number.isSafeInteger(currentDayIndex) || currentDayIndex < 0 ||
        dayIndex > currentDayIndex || !Number.isSafeInteger(periodIndex) ||
        periodIndex < 0 || periodIndex > 3) continue;
      const previous = lastVisits.get(placeId);
      if (!previous || dayIndex > previous.dayIndex ||
        (dayIndex === previous.dayIndex && periodIndex > previous.periodIndex)) {
        lastVisits.set(placeId, { dayIndex, periodIndex });
      }
      continue;
    }

    if (flag.startsWith(RETURN_CALLBACK_PREFIX)) {
      const payload = flag.slice(RETURN_CALLBACK_PREFIX.length);
      const separator = payload.lastIndexOf(':');
      if (separator < 0) continue;
      const interactionKey = payload.slice(0, separator);
      const visitCountText = payload.slice(separator + 1);
      if (!DECIMAL_INTEGER_PATTERN.test(visitCountText)) continue;
      const visitCount = Number(visitCountText);
      if (!INTERACTION_KEY_PATTERN.test(interactionKey) || !Number.isSafeInteger(visitCount) ||
        visitCount < 2 || visitCount > MAX_PUBLIC_PLACE_VISIT_COUNT) continue;
      callbacks.set(interactionKey, Math.max(callbacks.get(interactionKey) ?? 0, visitCount));
    }
  }

  const retained = retainedFlags.filter(flag =>
    !flag.startsWith(VISIT_COUNT_PREFIX) &&
    !flag.startsWith(LAST_VISIT_PREFIX) &&
    !flag.startsWith(RETURN_CALLBACK_PREFIX)
  );
  for (const placeId of PUBLIC_PLACE_IDS) {
    const count = counts.get(placeId);
    if (count !== undefined) retained.push(VISIT_COUNT_PREFIX + placeId + ':' + count);
    const lastVisit = lastVisits.get(placeId);
    if (lastVisit) retained.push(LAST_VISIT_PREFIX + placeId + ':' + lastVisit.dayIndex + ':' + lastVisit.periodIndex);
  }
  const callbackEntries = [...callbacks.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, MAX_PUBLIC_PLACE_RETURN_CALLBACKS);
  for (const [interactionKey, visitCount] of callbackEntries) {
    retained.push(RETURN_CALLBACK_PREFIX + interactionKey + ':' + visitCount);
  }
  return [...new Set(retained)];
}

/** Return callbacks are one-shot within a visit and do not hide first-visit dialogue. */
export function hasPublicPlaceReturnCallback(placeKey: string, visitCount: number, flags: string[]): boolean {
  if (!placeKey.trim() || !Number.isSafeInteger(visitCount) || visitCount < 2) return false;
  return flags.includes(RETURN_CALLBACK_PREFIX + placeKey + ':' + visitCount);
}

/** Keep only the latest visit's callback marker for this interaction key. */
export function markPublicPlaceReturnCallback(placeKey: string, visitCount: number, flags: string[]): string[] {
  if (!placeKey.trim() || !Number.isSafeInteger(visitCount) || visitCount < 2) return flags;
  const prefix = RETURN_CALLBACK_PREFIX + placeKey + ':';
  if (flags.includes(prefix + visitCount)) return flags;
  return [...flags.filter(flag => !flag.startsWith(prefix)), prefix + visitCount];
}
