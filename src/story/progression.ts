import type { CharacterKey, Choice, ChoiceEffect, RelationshipStats } from './types';

export type RelationshipBook = Record<CharacterKey, RelationshipStats>;
export type MemoryBook = Record<CharacterKey, string[]>;

export type ProgressionState = {
  relationships: RelationshipBook;
  memories: MemoryBook;
  flags: string[];
};

/**
 * Relationship scores shape reactions and outcomes; they must never hide a
 * dialogue option. Story flags remain valid gates for contextual callbacks
 * that only make sense after the referenced event actually happened.
 */
export function getAvailableChoices(choices: Choice[] = [], state: ProgressionState): Choice[] {
  return choices.filter(choice =>
    (!choice.requiresFlag || state.flags.includes(choice.requiresFlag)) &&
    (!choice.requiresNotFlag || !state.flags.includes(choice.requiresNotFlag))
  );
}

export function applyChoiceEffects(state: ProgressionState, effects: ChoiceEffect[] = []): void {
  for (const effect of effects) {
    const stats = effect.character ? state.relationships[effect.character] : undefined;
    if (effect.changes && stats) {
      for (const [key, amount] of Object.entries(effect.changes) as [keyof RelationshipStats, number][]) {
        stats[key] = Math.max(0, Math.min(10, stats[key] + amount));
      }
    }
    if (effect.memory && effect.character && !state.memories[effect.character].includes(effect.memory)) {
      state.memories[effect.character].push(effect.memory);
    }
    if (effect.flag && !state.flags.includes(effect.flag)) state.flags.push(effect.flag);
  }
}
