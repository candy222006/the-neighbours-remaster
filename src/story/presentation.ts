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
  'tuesday-ananya': { expression: 'warm', pose: 'working' },
  'tuesday-ananya-bye': { expression: 'warm', pose: 'working' },
  'wednesday-meera-hello': { expression: 'thoughtful', pose: 'holding-camera' },
  'wednesday-meera-wait': { expression: 'warm', pose: 'holding-camera' },
  'wednesday-meera-intro': { expression: 'warm', pose: 'holding-camera' },
  'wednesday-meera-brief': { expression: 'amused', pose: 'holding-camera' },
  'thursday-devika-hello': { expression: 'amused', pose: 'working' },
  'thursday-devika-return': { expression: 'warm', pose: 'working' },
  'thursday-devika-intro': { expression: 'neutral', pose: 'standing' },
  'thursday-devika-chat': { expression: 'focused', pose: 'standing' },
  'thursday-devika-help': { expression: 'warm', pose: 'leaning' },
  'saturday-task-choice': { expression: 'warm', pose: 'working' },
  'sunday-evening': { expression: 'thoughtful', pose: 'seated' },
  'sunday-close-quiet': { expression: 'thoughtful', pose: 'seated' },
  'sunday-close-town': { expression: 'amused', pose: 'seated' }
};
