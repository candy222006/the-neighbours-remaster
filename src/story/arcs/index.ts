import type { CharacterKey, LocationId, RelationshipStats } from '../types';
import { peopleAt, WORLD_DAYS, type WorldDay, type WorldPeriod } from '../../world/daily-loop';
import { getAnanyaArcEvent } from './ananya';
import { getMeeraFreelanceScopeEvent, getMeeraMainlineConsentEvent, getMeeraMainlineConsentMissedEvent, getMeeraArcEvent, getMeeraPersonalEssayEvent, getMeeraChapterTwoEvent } from './meera';
import { getMeeraRomanceEvent, getMeeraIntimateEvent } from './meera-romance';
import { getDevikaArcEvent, getDevikaMainlineEvent, getDevikaPersonalWorkBoundaryEvent, getDevikaChapterTwoEvent, getDevikaExceptionEvent } from './devika';
import { getYouthCharacterArcEvent, getIshaMainlineDesignEvent, getIshaChapterTwoEvent, getTaraChapterTwoEvent, getKabirChapterTwoEvent, getRohanMainlineInviteEvent, getRohanChapterTwoEvent, getKabirMainlineEvent } from './youth';
import { getGrandparentCharacterArcEvent, getAjjiChapterTwoEvent } from './grandparents';
import { getSharedSpaceArcEvent, getC241OptionalEvent } from './shared-space';
import { getShettyHouseholdArcEvent } from './shetty-household';
import { getChapterTwoCallbackEvent } from './chapter-two-callbacks';
import { getChapterTwoEarlyMainlineEvent, getChapterTwoTaraMainlineEvent } from './chapter-two-early-mainline';
import { getChapterTwoKavithaNotebookEvent, getChapterTwoTaraFollowThroughEvent, getChapterTwoKiranReportReplyEvent, getChapterTwoMeeraFolderFollowThroughEvent } from '../chapter-two-late-mainline';
import type { CharacterArcEvent } from './types';

export type CharacterRelationships = Record<CharacterKey, RelationshipStats>;

export function getCharacterArcEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: LocationId,
  flags: string[],
  relationships: CharacterRelationships,
  week = 1
): CharacterArcEvent | null {
  const earlyMainlineEvent = getChapterTwoEarlyMainlineEvent(day, period, locationId, flags, week, relationships);
  if (earlyMainlineEvent) return earlyMainlineEvent;
  const grandparentEvent = getGrandparentCharacterArcEvent(day, period, locationId, flags, week);
  if (grandparentEvent) return grandparentEvent;

  const dayIndex = (week - 1) * WORLD_DAYS.length + WORLD_DAYS.indexOf(day);
  const presentCharacters = peopleAt(day, period, locationId, flags, dayIndex)
    .filter(person => person.status === 'around')
    .map(person => person.id);

  return getAnanyaArcEvent(day, period, locationId, flags, relationships.ananya, week)
    ?? getMeeraMainlineConsentEvent(day, period, locationId, flags, week)
    ?? getMeeraFreelanceScopeEvent(day, period, locationId, flags, week)
    ?? getMeeraArcEvent(day, period, locationId, flags, relationships.meera, week)
    ?? getMeeraPersonalEssayEvent(day, period, locationId, flags, week)
    ?? getChapterTwoMeeraFolderFollowThroughEvent(day, period, locationId, flags, week)
    ?? getMeeraChapterTwoEvent(day, period, locationId, flags, week)
    ?? getMeeraRomanceEvent(day, period, locationId, flags, week)
    ?? getMeeraIntimateEvent(day, period, locationId, flags, week)
    ?? getDevikaArcEvent(day, period, locationId, flags, relationships.devika, week)
    ?? earlyMainlineEvent
    ?? getDevikaMainlineEvent(day, period, locationId, flags, week)
    ?? getDevikaPersonalWorkBoundaryEvent(day, period, locationId, flags, week)
    ?? getDevikaChapterTwoEvent(day, period, locationId, flags, week)
    ?? getDevikaExceptionEvent(day, period, locationId, flags, week)
    ?? getKabirMainlineEvent(day, period, locationId, flags, week)
    ?? getRohanMainlineInviteEvent(day, period, locationId, flags, week)
    ?? getRohanChapterTwoEvent(day, period, locationId, flags, week)
    ?? getIshaMainlineDesignEvent(day, period, locationId, flags, week)
    ?? getYouthCharacterArcEvent(day, period, locationId, flags, week)
    ?? getChapterTwoTaraFollowThroughEvent(day, period, locationId, flags, week)
    ?? getIshaChapterTwoEvent(day, period, locationId, flags, week)
    ?? getTaraChapterTwoEvent(day, period, locationId, flags, week)
    ?? getKabirChapterTwoEvent(day, period, locationId, flags, week)
    ?? getAjjiChapterTwoEvent(day, period, locationId, flags, week)
    ?? getSharedSpaceArcEvent(day, period, locationId, flags, week, presentCharacters)
    ?? getC241OptionalEvent(day, period, locationId, flags, week, presentCharacters)
    ?? getShettyHouseholdArcEvent(day, period, locationId, flags, week)
    ?? getChapterTwoKiranReportReplyEvent(day, period, locationId, flags, week)
    ?? getChapterTwoCallbackEvent(day, period, locationId, flags, week)
    ?? getChapterTwoTaraMainlineEvent(day, period, locationId, flags, week)
    ?? getChapterTwoKavithaNotebookEvent(day, period, locationId, flags, relationships['kavitha-nayak'], week)
    ?? getMeeraMainlineConsentMissedEvent(day, period, locationId, flags, week);
}
