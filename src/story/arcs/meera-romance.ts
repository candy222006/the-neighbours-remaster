import type { RelationshipStats } from '../types';
import type { WorldDay, WorldPeriod } from '../../world/daily-loop';
import type { CharacterArcEvent } from './types';

const availableDays: WorldDay[] = ['MONDAY', 'WEDNESDAY', 'FRIDAY'];

function has(flags: string[], flag: string): boolean {
  return flags.includes(flag);
}

/**
 * Opens Meera's optional adult romance route only after her independent
 * photography arc is complete, she has invited Candy on another photo walk,
 * and the player has built a reciprocal relationship. Both characters are
 * adults; the route begins with an explicit, low-pressure conversation.
 */
export function getMeeraRomanceEvent(
  day: WorldDay,
  period: WorldPeriod,
  locationId: string,
  flags: string[],
  stats: RelationshipStats,
  week = 1
): CharacterArcEvent | null {
  const boundaryWasCrossed = has(flags, 'meera-arc-crossed-boundary') || has(flags, 'meera-arc-pressed-candid');
  const boundaryWasRepaired = has(flags, 'meera-arc-apologised') || has(flags, 'meera-arc-accepted-boundary');
  if (
    week < 4 ||
    !has(flags, 'meera-arc-complete') ||
    !has(flags, 'meera-arc-photo-walk') ||
    (boundaryWasCrossed && !boundaryWasRepaired) ||
    has(flags, 'meera-romance-first-step-complete') ||
    locationId !== 'meera-home' ||
    period !== 'EVENING' ||
    !availableDays.includes(day) ||
    stats.familiarity < 2 ||
    stats.trust < 1 ||
    stats.chemistry < 2
  ) return null;

  return {
    id: 'meera-romance-first-step',
    character: 'meera',
    speaker: 'Meera',
    title: 'An honest question',
    locationId: 'meera-home',
    completeFlag: 'meera-romance-first-step-complete',
    text: 'The last of the prints are stacked neatly on the side table. Meera has changed out of her work clothes, and the camera is packed away for once. We have been talking longer than either of us planned. She catches my eye, smiles, then lets the silence sit instead of filling it. “Can I ask you something without making it strange?” She turns the empty tea glass between her hands. “I have started looking forward to these evenings. Not only the photographs or the walks. You.” Her expression stays open, but she does not move closer or assume I will answer a certain way. “I would rather ask than guess what this is becoming.”',
    choices: [
      {
        label: 'Tell her you feel something beyond friendship, and ask whether she does too.',
        response: 'Meera is quiet for a moment. “I think I do. I have been trying not to turn a few good conversations into a story neither of us has actually chosen.” She sets the glass down. “I am interested in finding out, slowly. No assumptions, no promises made because tonight feels nice. We can stop or change our minds whenever either of us wants.” The smile that follows is smaller, but more certain. “That sounds honest enough to begin with.”',
        effects: [{
          character: 'meera',
          changes: { chemistry: 1, affection: 1, trust: 1 },
          memory: 'Candy and Meera acknowledged mutual romantic interest and agreed to approach it slowly, without assumptions or pressure.',
          flag: 'meera-romance-mutual-interest'
        }]
      },
      {
        label: 'Tell her you care about her, but would rather keep the relationship as friendship.',
        response: 'Meera nods, and the ease returns to her shoulders. “Thank you for saying it clearly. I like what we have, and I would rather keep it honest than push it into something that does not fit.” She reaches for the print stack again. “The next photo walk can still happen, if you want. We do not have to make every good thing complicated.”',
        effects: [{
          character: 'meera',
          changes: { trust: 1, respect: 1 },
          memory: 'Candy chose to keep his relationship with Meera as friendship, and she accepted the boundary without resentment.',
          flag: 'meera-romance-friends'
        }]
      }
    ]
  };
}
