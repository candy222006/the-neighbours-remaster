import type { LocationId, RelationshipStats } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import { getAnanyaWeekTwo } from './ananya/week-02';
import { getAnanyaWeekThree } from './ananya/week-03';
import { getAnanyaWeekFour } from './ananya/week-04';
import { getAnanyaWeekFive } from './ananya/week-05';
import type { ArcContext, AnanyaEvent } from './ananya/shared';

export type AnanyaArcEvent = AnanyaEvent;

/** Maps shipped five-stage saves onto the modular weekly chapter without replaying completed scenes. */
export function migrateAnanyaChapterFlags(flags: string[], stats: RelationshipStats): string[] {
  const next = [...new Set(flags)];
  const aliases: [string, string][] = [
    ['ananya-arc-1-complete', 'ananya-ch1-w2-garden-complete'],
    ['ananya-arc-2-complete', 'ananya-ch1-w2-square-complete'],
    ['ananya-arc-3-complete', 'ananya-ch1-w3-market-complete'],
    ['ananya-arc-4-complete', 'ananya-ch1-w3-rain-complete'],
    ['ananya-arc-5-complete', 'ananya-ch1-w4-garden-complete'],
    ['ananya-arc-6-complete', 'ananya-ch1-w4-tea-complete'],
    ['ananya-arc-7-complete', 'ananya-ch1-w5-garden-complete']
  ];
  for (const [oldFlag, newFlag] of aliases) if (next.includes(oldFlag) && !next.includes(newFlag)) next.push(newFlag);
  if (next.includes('ananya-arc-crossed-boundary') && !next.includes('ananya-ch1-boundary')) next.push('ananya-ch1-boundary');
  if ((next.includes('ananya-arc-apologised') || next.includes('ananya-arc-accepted-boundary')) && !next.includes('ananya-ch1-boundary-respected')) next.push('ananya-ch1-boundary-respected');

  if (next.includes('ananya-arc-complete')) {
    if (!next.includes('ananya-ch1-complete')) next.push('ananya-ch1-complete');
    if (!next.some(flag => flag.startsWith('ananya-ch1-outcome-'))) {
      const outcome = next.includes('ananya-arc-crossed-boundary')
        ? (next.includes('ananya-arc-apologised') || next.includes('ananya-arc-accepted-boundary')) && stats.respect >= 3 ? 'repaired-boundary' : 'careful-distance'
        : stats.trust <= 1 || stats.respect <= 1 ? 'cordial'
          : stats.trust >= 3 && stats.respect >= 3 && stats.familiarity >= 3 ? 'warm-neighbour' : 'cordial';
      next.push('ananya-ch1-outcome-' + outcome);
    }
  }
  return next;
}

export function getAnanyaArcEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  stats: RelationshipStats,
  week = 1
): AnanyaArcEvent | null {
  const context: ArcContext = { day, period, locationId, flags, stats, week };
  return getAnanyaWeekTwo(context)
    ?? getAnanyaWeekThree(context)
    ?? getAnanyaWeekFour(context)
    ?? getAnanyaWeekFive(context);
}

export function getAnanyaChapterOneOutcome(flags: string[]): string | null {
  return flags.find(flag => flag.startsWith('ananya-ch1-outcome-'))?.slice('ananya-ch1-outcome-'.length) ?? null;
}
