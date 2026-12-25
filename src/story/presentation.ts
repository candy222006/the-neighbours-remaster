import type { CharacterPresentation } from './types';

/**
 * Art-direction cues for individual dialogue beats.
 * Keep this separate from dialogue so final portrait assets can be swapped in
 * without rewriting story content. Unlisted beats use neutral/standing defaults.
 */
export const characterPresentations: Record<string, CharacterPresentation> = {
  grandmother: { expression: 'warm', pose: 'leaning' },
  grandfather: { expression: 'amused', pose: 'seated' },
  room: { expression: 'warm', pose: 'leaning' },
  'coffee-first': { expression: 'amused', pose: 'working' },
  'veranda-evening': { expression: 'thoughtful', pose: 'seated' },
  dinner: { expression: 'warm', pose: 'working' },
  'dinner-full': { expression: 'amused', pose: 'seated' },
  'dinner-more': { expression: 'amused', pose: 'working' },
  'tuesday-ananya': { expression: 'warm', pose: 'working' },
  'tuesday-ananya-bye': { expression: 'warm', pose: 'working' },
  'wednesday-meera-hello': { expression: 'thoughtful', pose: 'holding-camera' },
  'wednesday-meera-wait': { expression: 'warm', pose: 'holding-camera' },
  'wednesday-meera-intro': { expression: 'warm', pose: 'holding-camera' },
  'wednesday-meera-photo': { expression: 'focused', pose: 'holding-camera' },
  'wednesday-meera-brief': { expression: 'amused', pose: 'holding-camera' },
  'wednesday-meera-close': { expression: 'thoughtful', pose: 'holding-camera' },
  'thursday-devika-hello': { expression: 'amused', pose: 'working' },
  'thursday-devika-return': { expression: 'warm', pose: 'working' },
  'thursday-devika-intro': { expression: 'neutral', pose: 'standing' },
  'thursday-devika-chat': { expression: 'focused', pose: 'standing' },
  'thursday-devika-help': { expression: 'warm', pose: 'leaning' },
  'saturday-task-choice': { expression: 'warm', pose: 'working' },
  'saturday-ananya': { expression: 'amused', pose: 'working' },
  'saturday-meera': { expression: 'focused', pose: 'holding-camera' },
  'saturday-devika': { expression: 'focused', pose: 'working' },
  'saturday-chat': { expression: 'amused', pose: 'leaning' },
  'sunday-evening': { expression: 'thoughtful', pose: 'seated' },
  'sunday-close-people': { expression: 'warm', pose: 'leaning' },
  'sunday-close-quiet': { expression: 'thoughtful', pose: 'seated' },
  'sunday-close-town': { expression: 'amused', pose: 'seated' },
  'monday-week-two-measure': { expression: 'focused', pose: 'working' },
  'monday-week-two-organise': { expression: 'focused', pose: 'working' },
  'monday-week-two-document': { expression: 'focused', pose: 'holding-camera' },
  'tuesday-week-two-ananya': { expression: 'warm', pose: 'working' },
  'tuesday-week-two-devika': { expression: 'focused', pose: 'working' },
  'tuesday-week-two-meera-callback': { expression: 'thoughtful', pose: 'holding-camera' },
  'tuesday-week-two-meera': { expression: 'focused', pose: 'holding-camera' },
  'tuesday-week-two-meera-talk': { expression: 'warm', pose: 'holding-camera' },
  'tuesday-week-two-meera-space': { expression: 'amused', pose: 'holding-camera' },
  'wednesday-week-two-ananya-work': { expression: 'focused', pose: 'working' },
  'wednesday-week-two-ananya-opinion': { expression: 'amused', pose: 'working' },
  'wednesday-week-two-ananya-process': { expression: 'warm', pose: 'working' },
  'wednesday-week-two-ananya-close': { expression: 'warm', pose: 'standing' }
};
