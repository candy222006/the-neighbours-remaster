import type { EconomyState } from '../story/types';
import { performInteraction } from './interactions';

export type CookingIngredient = { itemId: string; name: string; quantity: number };
export type CookingRecipe = {
  id: string;
  choiceFlag: string;
  name: string;
  ingredients: readonly CookingIngredient[];
};

export const COOKING_RECIPES: readonly CookingRecipe[] = [
  {
    id: 'omelette-toast',
    choiceFlag: 'personal-cooking-omelette',
    name: 'Omelette and toast',
    ingredients: [{ itemId: 'eggs', name: 'eggs', quantity: 1 }, { itemId: 'bread', name: 'bread', quantity: 1 }]
  },
  {
    id: 'vegetable-upma',
    choiceFlag: 'personal-cooking-upma',
    name: 'Vegetable upma',
    ingredients: [{ itemId: 'rava', name: 'semolina', quantity: 1 }, { itemId: 'market-curry-leaves', name: 'curry leaves', quantity: 1 }, { itemId: 'market-green-chillies', name: 'green chillies', quantity: 1 }]
  },
  {
    id: 'improvised-vegetable-plate',
    choiceFlag: 'personal-cooking-improvised',
    name: 'Improvised vegetable plate',
    ingredients: [{ itemId: 'market-spinach', name: 'spinach', quantity: 1 }, { itemId: 'market-tomatoes', name: 'tomatoes', quantity: 1 }]
  }
];

export function getAvailableCookingChoiceFlags(inventory: Readonly<Record<string, number>>): string[] {
  return COOKING_RECIPES
    .filter(recipe => recipe.ingredients.every(item => Number.isSafeInteger(inventory[item.itemId]) && (inventory[item.itemId] ?? 0) >= item.quantity))
    .map(recipe => recipe.choiceFlag);
}

export function prepareCookingChoice(
  economy: EconomyState,
  choiceFlag: string
):
  | { ok: true; economy: EconomyState; recipe: CookingRecipe }
  | { ok: false; reason: 'unknown-choice' | 'insufficient-ingredients' | 'invalid-state'; economy: EconomyState } {
  const recipe = COOKING_RECIPES.find(item => item.choiceFlag === choiceFlag);
  if (!recipe) return { ok: false, reason: 'unknown-choice', economy };
  const interaction = performInteraction({
    id: 'cook-meal:' + recipe.id,
    kind: 'use',
    label: 'Prepare ' + recipe.name,
    requirements: recipe.ingredients.map(item => ({ inventory: { itemId: item.itemId, quantity: item.quantity } })),
    effects: recipe.ingredients.map(item => ({ inventory: { itemId: item.itemId, delta: -item.quantity } })),
    resultText: recipe.name + ' prepared.'
  }, { flags: [] }, {
    wallet: economy.wallet,
    timeUnits: 0,
    inventory: economy.inventory,
    flags: [],
    objectStates: {},
    completedActions: []
  });
  if (!interaction.ok) {
    return {
      ok: false,
      reason: interaction.reason === 'You do not have the required item.' || interaction.reason === 'This action would create an invalid inventory quantity.'
        ? 'insufficient-ingredients'
        : 'invalid-state',
      economy
    };
  }
  return { ok: true, economy: { ...economy, inventory: interaction.state.inventory }, recipe };
}
