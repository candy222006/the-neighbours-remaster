import type { LocationId, RelationshipStats } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import { getAnanyaWeekTwo } from './ananya/week-02';
import { getAnanyaWeekThree } from './ananya/week-03';
import { getAnanyaWeekFour } from './ananya/week-04';
import { getAnanyaWeekFive } from './ananya/week-05';
import { makeChoice, makeEvent, sceneReady, type ArcContext, type AnanyaEvent } from './ananya/shared';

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
  if (!flags.includes('met-ananya') && !flags.includes('ananya-ch1-complete') && sceneReady(context, 2, 'TUESDAY', 'MORNING', 'ananya')) {
    return makeEvent(
      'ananya-first-meeting-recovery',
      'A proper introduction',
      'ananya',
      'ananya-ch1-w2-garden-complete',
      'Ananya is outside with a sketchbook balanced on the low garden wall. Two colour samples are tucked beneath it so they do not blow away. She looks up as I approach. “You must be Srinivasa uncle’s grandson. I’m Ananya. We have crossed paths, but I do not think we have actually spoken.” She tells me she works in interior design, mostly helping families make rooms fit the way they really live. The garden is her own small experiment: a place where she can try things without a client asking for a presentation. A phone buzzes beside the sketchbook. She glances at it and smiles. “My daughter has decided her science model needs a working waterfall. I have negotiated it down to a paper one.” She closes the sketchbook halfway. “Anyway, welcome properly. What have you made of the neighbourhood so far?”',
      [
        makeChoice('Ask what she enjoys most about designing a home around real routines.', '“Finding the part that matters to the people living there. The beautiful solution is useless if nobody can reach the cupboard or open the window.”', { familiarity: 1, respect: 1 }, 'Candy asked Ananya about the practical thinking behind her interior-design work.', 'met-ananya'),
        makeChoice('Ask about the plants and the little garden she keeps for herself.', '“This is where I get to make decisions without a client meeting. Though the plants have their own opinions, apparently.”', { familiarity: 1 }, 'Candy and Ananya shared a first proper conversation about her garden.', 'met-ananya'),
        makeChoice('Wish her luck with the paper waterfall and let her get back to her morning.', '“Thank you. If it collapses, I will say it was an experimental design choice.” She smiles and returns to the colour samples.', { respect: 1 }, 'Candy gave Ananya room to return to her work after their first proper introduction.', 'met-ananya')
      ]
    );
  }
  return getAnanyaWeekTwo(context)
    ?? getAnanyaWeekThree(context)
    ?? getAnanyaWeekFour(context)
    ?? getAnanyaWeekFive(context);
}

export function getAnanyaChapterOneOutcome(flags: string[]): string | null {
  return flags.find(flag => flag.startsWith('ananya-ch1-outcome-'))?.slice('ananya-ch1-outcome-'.length) ?? null;
}
