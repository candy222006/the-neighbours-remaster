import type { LocationId } from '../story/types';

export type PublicPlaceId = Extract<LocationId, 'provision' | 'tea' | 'bakery' | 'pharmacy' | 'market' | 'cafe' | 'clothing-store' | 'boutique' | 'barber-shop' | 'boathouse' | 'mall'>;

const VISIT_COUNT_PREFIX = 'public-place-visits:';
const LAST_VISIT_PREFIX = 'public-place-last-visit:';
const RETURN_CALLBACK_PREFIX = 'public-place-return-callback:';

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
