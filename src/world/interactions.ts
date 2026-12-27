import type { WorldDay, WorldPeriod } from './daily-loop';

export type InteractionRepeatPolicy = 'repeatable' | 'once';
export type InteractionKind =
  | 'inspect' | 'talk' | 'use' | 'take' | 'buy' | 'sit'
  | 'enter' | 'exit' | 'open' | 'close' | 'browse' | 'order' | 'collect'
  | 'call' | 'message';

export type InteractionRequirement = {
  flag?: string;
  day?: WorldDay;
  period?: WorldPeriod;
  objectState?: { id: string; equals: string };
  inventory?: { itemId: string; quantity: number };
};

export type InteractionEffect = {
  addFlag?: string;
  setObjectState?: { id: string; value: string };
  inventory?: { itemId: string; delta: number };
  walletDelta?: number;
};

export type InteractionAction = {
  id: string;
  kind: InteractionKind;
  label: string;
  repeat?: InteractionRepeatPolicy;
  requirements?: InteractionRequirement[];
  moneyCost?: number;
  timeCost?: number;
  effects?: InteractionEffect[];
  resultText: string;
};

export type InteractionContext = {
  day?: WorldDay;
  period?: WorldPeriod;
  flags: string[];
};

export type InteractionState = {
  wallet: number;
  timeUnits: number;
  inventory: Record<string, number>;
  flags: string[];
  objectStates: Record<string, string>;
  completedActions: string[];
};

export type InteractionResult =
  | { ok: true; state: InteractionState; text: string }
  | { ok: false; state: InteractionState; reason: string };

export function canPerformInteraction(
  action: InteractionAction,
  context: InteractionContext,
  state: InteractionState
): { allowed: true } | { allowed: false; reason: string } {
  if (action.repeat === 'once' && state.completedActions.includes(action.id)) {
    return { allowed: false, reason: 'You have already done that.' };
  }
  if (!Number.isSafeInteger(action.moneyCost ?? 0) || (action.moneyCost ?? 0) < 0) {
    return { allowed: false, reason: 'This action has an invalid price.' };
  }
  if (!Number.isSafeInteger(action.timeCost ?? 0) || (action.timeCost ?? 0) < 0) {
    return { allowed: false, reason: 'This action has an invalid time cost.' };
  }
  if ((action.moneyCost ?? 0) > state.wallet) {
    return { allowed: false, reason: 'You do not have enough money.' };
  }
  if ((action.timeCost ?? 0) > state.timeUnits) {
    return { allowed: false, reason: 'There is not enough time left for that.' };
  }
  const walletAfterEffects = state.wallet - (action.moneyCost ?? 0) + (action.effects ?? []).reduce((total, effect) => total + (effect.walletDelta ?? 0), 0);
  if (!Number.isSafeInteger(walletAfterEffects) || walletAfterEffects < 0) {
    return { allowed: false, reason: 'This action would create an invalid wallet balance.' };
  }
  const inventoryDeltas = new Map<string, number>();
  for (const effect of action.effects ?? []) {
    if (effect.walletDelta !== undefined && !Number.isSafeInteger(effect.walletDelta)) {
      return { allowed: false, reason: 'This action has an invalid money effect.' };
    }
    if (effect.inventory) {
      if (typeof effect.inventory.itemId !== 'string' || !effect.inventory.itemId.trim() ||
        !Number.isSafeInteger(effect.inventory.delta)) {
        return { allowed: false, reason: 'This action has an invalid inventory effect.' };
      }
      inventoryDeltas.set(effect.inventory.itemId, (inventoryDeltas.get(effect.inventory.itemId) ?? 0) + effect.inventory.delta);
    }
  }
  for (const [itemId, delta] of inventoryDeltas) {
    const resultingQuantity = (state.inventory[itemId] ?? 0) + delta;
    if (!Number.isSafeInteger(resultingQuantity) || resultingQuantity < 0) {
      return { allowed: false, reason: 'This action would create an invalid inventory quantity.' };
    }
  }
  for (const requirement of action.requirements ?? []) {
    if (requirement.flag && !context.flags.includes(requirement.flag)) {
      return { allowed: false, reason: 'That is not available yet.' };
    }
    if (requirement.day && context.day !== requirement.day) {
      return { allowed: false, reason: 'That is not available today.' };
    }
    if (requirement.period && context.period !== requirement.period) {
      return { allowed: false, reason: 'That is not available at this time.' };
    }
    if (requirement.objectState && state.objectStates[requirement.objectState.id] !== requirement.objectState.equals) {
      return { allowed: false, reason: 'Something needs to change before you can do that.' };
    }
    if (requirement.inventory && (
      typeof requirement.inventory.itemId !== 'string' || !requirement.inventory.itemId.trim() ||
      !Number.isSafeInteger(requirement.inventory.quantity) || requirement.inventory.quantity < 1
    )) {
      return { allowed: false, reason: 'This action has an invalid item requirement.' };
    }
    if (requirement.inventory && (state.inventory[requirement.inventory.itemId] ?? 0) < requirement.inventory.quantity) {
      return { allowed: false, reason: 'You do not have the required item.' };
    }
  }
  return { allowed: true };
}

/**
 * Applies an interaction atomically: validation happens before any cost or effect.
 * The input state is never mutated, including when an action is rejected.
 */
export function performInteraction(
  action: InteractionAction,
  context: InteractionContext,
  state: InteractionState
): InteractionResult {
  const validation = canPerformInteraction(action, context, state);
  if (!validation.allowed) return { ok: false, state, reason: validation.reason };

  const next: InteractionState = {
    ...state,
    wallet: state.wallet - (action.moneyCost ?? 0),
    timeUnits: state.timeUnits - (action.timeCost ?? 0),
    inventory: { ...state.inventory },
    flags: [...state.flags],
    objectStates: { ...state.objectStates },
    completedActions: [...state.completedActions]
  };

  for (const effect of action.effects ?? []) {
    if (effect.addFlag && !next.flags.includes(effect.addFlag)) next.flags.push(effect.addFlag);
    if (effect.setObjectState) next.objectStates[effect.setObjectState.id] = effect.setObjectState.value;
    if (effect.inventory) {
      const current = next.inventory[effect.inventory.itemId] ?? 0;
      const quantity = current + effect.inventory.delta;
      if (quantity <= 0) delete next.inventory[effect.inventory.itemId];
      else next.inventory[effect.inventory.itemId] = quantity;
    }
    if (effect.walletDelta) next.wallet += effect.walletDelta;
  }

  if (action.repeat === 'once') next.completedActions.push(action.id);
  return { ok: true, state: next, text: action.resultText };
}
