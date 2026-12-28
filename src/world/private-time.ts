export const PRIVATE_TIME_STATE_PREFIX = 'private-time-state:v1:';

export type PrivateTimeState = {
  totalSessions: number;
  sessionPeriods: number[];
};

export type PrivateTimeSummary = {
  totalSessions: number;
  sessionsLast7Days: number;
  sessionsLast30Days: number;
  lastSessionPeriod: number | null;
  level: number;
  readinessPercent: number;
  readinessLabel: 'Just completed' | 'Recovering' | 'Nearly ready' | 'Ready';
};

const EMPTY_STATE: PrivateTimeState = { totalSessions: 0, sessionPeriods: [] };
const MAX_RETAINED_SESSIONS = 120;
const LEVEL_THRESHOLDS = [1, 5, 12, 24, 40];

/** Read the one bounded, save-slot-local routine record. Invalid records safely become an empty state. */
export function getPrivateTimeState(flags: readonly string[]): PrivateTimeState {
  const encoded = [...flags].reverse().find(flag => flag.startsWith(PRIVATE_TIME_STATE_PREFIX));
  if (!encoded) return { ...EMPTY_STATE, sessionPeriods: [] };
  try {
    const parsed: unknown = JSON.parse(decodeURIComponent(encoded.slice(PRIVATE_TIME_STATE_PREFIX.length)));
    if (!parsed || typeof parsed !== 'object') return { ...EMPTY_STATE, sessionPeriods: [] };
    const candidate = parsed as Record<string, unknown>;
    const periods = Array.isArray(candidate.sessionPeriods)
      ? [...new Set(candidate.sessionPeriods.filter((value): value is number =>
          typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
        ))].sort((a, b) => a - b).slice(-MAX_RETAINED_SESSIONS)
      : [];
    const totalSessions = Number.isSafeInteger(candidate.totalSessions) && (candidate.totalSessions as number) >= periods.length
      ? Math.min(candidate.totalSessions as number, Number.MAX_SAFE_INTEGER)
      : periods.length;
    return { totalSessions, sessionPeriods: periods };
  } catch {
    return { ...EMPTY_STATE, sessionPeriods: [] };
  }
}

/** Record one completed optional session at the end of its in-game period. Repeated calls for that period are idempotent. */
export function recordPrivateTimeSession(flags: string[], completedAtPeriod: number): PrivateTimeState {
  if (!Number.isSafeInteger(completedAtPeriod) || completedAtPeriod < 0) return getPrivateTimeState(flags);
  const current = getPrivateTimeState(flags);
  if (current.sessionPeriods.includes(completedAtPeriod)) return current;
  const next: PrivateTimeState = {
    totalSessions: Math.min(Number.MAX_SAFE_INTEGER, current.totalSessions + 1),
    sessionPeriods: [...current.sessionPeriods, completedAtPeriod].sort((a, b) => a - b).slice(-MAX_RETAINED_SESSIONS)
  };
  const encoded = PRIVATE_TIME_STATE_PREFIX + encodeURIComponent(JSON.stringify(next));
  for (let index = flags.length - 1; index >= 0; index -= 1) {
    if (flags[index].startsWith(PRIVATE_TIME_STATE_PREFIX)) flags.splice(index, 1);
  }
  flags.push(encoded);
  return next;
}

/** Derive rolling frequency, a non-medical in-game readiness estimate, and gradual routine familiarity. */
export function getPrivateTimeSummary(flags: readonly string[], currentPeriod: number): PrivateTimeSummary {
  const state = getPrivateTimeState(flags);
  const now = Number.isSafeInteger(currentPeriod) && currentPeriod >= 0 ? currentPeriod : 0;
  const validPeriods = state.sessionPeriods.filter(period => period <= now);
  const lastSessionPeriod = validPeriods.length ? validPeriods[validPeriods.length - 1] : null;
  const elapsedPeriods = lastSessionPeriod === null ? 8 : Math.max(0, now - lastSessionPeriod);
  const readinessPercent = Math.min(100, Math.round(elapsedPeriods / 8 * 100));
  const readinessLabel: PrivateTimeSummary['readinessLabel'] = readinessPercent === 0
    ? 'Just completed'
    : readinessPercent < 50
      ? 'Recovering'
      : readinessPercent < 100
        ? 'Nearly ready'
        : 'Ready';
  const level = LEVEL_THRESHOLDS.reduce((current, threshold, index) =>
    state.totalSessions >= threshold ? index + 1 : current, 0
  );
  return {
    totalSessions: state.totalSessions,
    sessionsLast7Days: validPeriods.filter(period => now - period < 28).length,
    sessionsLast30Days: validPeriods.filter(period => now - period < 120).length,
    lastSessionPeriod,
    level,
    readinessPercent,
    readinessLabel
  };
}

/** Preserve the private routine record beyond the generic save-flag cap. */
export function retainPrivateTimeState(flags: string[], retainedFlags: string[]): string[] {
  return [...new Set([
    ...retainedFlags,
    ...flags.filter(flag => flag.startsWith(PRIVATE_TIME_STATE_PREFIX))
  ])];
}
