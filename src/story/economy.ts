import type { EconomyState, StoreItem } from './types';
import { performInteraction } from '../world/interactions';

export const raviStoreItems: StoreItem[] = [
  { id: 'parle-g', name: 'Parle-G biscuits', price: 10, category: 'snack' },
  { id: 'good-day', name: 'Good Day cookies', price: 20, category: 'snack' },
  { id: 'mixture', name: 'Spicy mixture', price: 15, category: 'snack' },
  { id: 'soap', name: 'Bathing soap', price: 28, category: 'household' },
  { id: 'tea-powder', name: 'Tea powder', price: 65, category: 'household' },
  { id: 'notebook', name: 'Ruled notebook', price: 35, category: 'stationery' }
];

export const STARTING_CASH = 500;
const MAX_TRANSACTIONS = 100;

function nextTransactionId(transactions: EconomyState['transactions'], prefix: 'purchase-' | 'income-'): string {
  let highest = 0;
  for (const transaction of transactions) {
    const match = new RegExp('^' + prefix + '(\\d+)
export function createEconomyState(startingCash = STARTING_CASH): EconomyState {
  return {
    wallet: Math.max(0, Math.floor(Number.isFinite(startingCash) ? startingCash : STARTING_CASH)),
    inventory: {},
    transactions: []
  };
}

export function purchaseStoreItem(
  state: EconomyState,
  itemId: string,
  quantity = 1
): { ok: true; state: EconomyState } | { ok: false; reason: 'unknown-item' | 'invalid-quantity' | 'insufficient-funds' | 'invalid-state'; state: EconomyState } {
  const item = raviStoreItems.find(candidate => candidate.id === itemId);
  if (!item) return { ok: false, reason: 'unknown-item', state };
  if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99) {
    return { ok: false, reason: 'invalid-quantity', state };
  }

  const total = item.price * quantity;
  const interaction = performInteraction(
    {
      id: 'ravi-store-purchase:' + item.id,
      kind: 'buy',
      label: 'Buy ' + item.name,
      moneyCost: total,
      effects: [{ inventory: { itemId: item.id, delta: quantity } }],
      resultText: quantity === 1 ? item.name + ' added to your bag.' : quantity + ' × ' + item.name + ' added to your bag.'
    },
    { flags: [] },
    {
      wallet: state.wallet,
      timeUnits: 0,
      inventory: state.inventory,
      flags: [],
      objectStates: {},
      completedActions: []
    }
  );

  if (!interaction.ok) {
    return {
      ok: false,
      reason: interaction.reason === 'You do not have enough money.' ? 'insufficient-funds' : 'invalid-state',
      state
    };
  }

  const transaction = {
    id: nextTransactionId(state.transactions, 'purchase-'),
    kind: 'purchase' as const,
    amount: -total,
    description: quantity === 1 ? item.name : quantity + ' × ' + item.name,
    itemId: item.id,
    quantity,
    balanceAfter: interaction.state.wallet
  };
  return {
    ok: true,
    state: {
      wallet: interaction.state.wallet,
      inventory: interaction.state.inventory,
      transactions: [...state.transactions, transaction].slice(-MAX_TRANSACTIONS)
    }
  };
}

export function recordIncome(state: EconomyState, amount: number, description: string): EconomyState {
  if (!Number.isSafeInteger(amount) || amount <= 0 || !description.trim()) return state;
  const wallet = state.wallet + amount;
  if (!Number.isSafeInteger(wallet)) return state;
  const transaction = {
    id: nextTransactionId(state.transactions, 'income-'),
    kind: 'income' as const,
    amount,
    description: description.trim().slice(0, 120),
    balanceAfter: wallet
  };
  return { ...state, wallet, transactions: [...state.transactions, transaction].slice(-MAX_TRANSACTIONS) };
}

export function recordExpense(
  state: EconomyState,
  amount: number,
  description: string,
  inventoryAddition?: { itemId: string; quantity?: number }
): { ok: true; state: EconomyState } | { ok: false; reason: 'invalid-amount' | 'insufficient-funds' | 'invalid-inventory' | 'invalid-state'; state: EconomyState } {
  if (!Number.isSafeInteger(amount) || amount <= 0 || !description.trim()) {
    return { ok: false, reason: 'invalid-amount', state };
  }
  const quantity = inventoryAddition?.quantity ?? 1;
  if (inventoryAddition && (!inventoryAddition.itemId.trim() || !Number.isSafeInteger(quantity) || quantity < 1)) {
    return { ok: false, reason: 'invalid-inventory', state };
  }

  const interaction = performInteraction(
    {
      id: 'economy-expense:' + description.trim().slice(0, 80),
      kind: 'buy',
      label: description.trim(),
      moneyCost: amount,
      effects: inventoryAddition
        ? [{ inventory: { itemId: inventoryAddition.itemId, delta: quantity } }]
        : [],
      resultText: description.trim()
    },
    { flags: [] },
    {
      wallet: state.wallet,
      timeUnits: 0,
      inventory: state.inventory,
      flags: [],
      objectStates: {},
      completedActions: []
    }
  );

  if (!interaction.ok) {
    return {
      ok: false,
      reason: interaction.reason === 'You do not have enough money.' ? 'insufficient-funds' : 'invalid-state',
      state
    };
  }

  const transaction = {
    id: nextTransactionId(state.transactions, 'purchase-'),
    kind: 'purchase' as const,
    amount: -amount,
    description: description.trim().slice(0, 120),
    balanceAfter: interaction.state.wallet
  };
  return {
    ok: true,
    state: {
      wallet: interaction.state.wallet,
      inventory: interaction.state.inventory,
      transactions: [...state.transactions, transaction].slice(-MAX_TRANSACTIONS)
    }
  };
}

export function normalizeEconomyState(value: unknown): EconomyState {
  if (!value || typeof value !== 'object') return createEconomyState();
  const candidate = value as Record<string, unknown>;
  const wallet = typeof candidate.wallet === 'number' && Number.isSafeInteger(candidate.wallet)
    ? Math.max(0, candidate.wallet) : STARTING_CASH;
  const rawInventory = candidate.inventory && typeof candidate.inventory === 'object'
    ? candidate.inventory as Record<string, unknown> : {};
  const inventory: Record<string, number> = {};
  for (const item of raviStoreItems) {
    const count = rawInventory[item.id];
    if (typeof count === 'number' && Number.isSafeInteger(count) && count > 0) inventory[item.id] = Math.min(count, 999);
  }
  const rawTransactions = Array.isArray(candidate.transactions) ? candidate.transactions : [];
  const transactions = rawTransactions.slice(-MAX_TRANSACTIONS).flatMap((entry, index) => {
    if (!entry || typeof entry !== 'object') return [];
    const row = entry as Record<string, unknown>;
    if ((row.kind !== 'purchase' && row.kind !== 'income') ||
      typeof row.amount !== 'number' || !Number.isSafeInteger(row.amount) ||
      typeof row.description !== 'string' || typeof row.balanceAfter !== 'number' ||
      !Number.isSafeInteger(row.balanceAfter) || row.balanceAfter < 0) return [];
    return [{
      id: typeof row.id === 'string' ? row.id.slice(0, 80) : 'transaction-' + index,
      kind: row.kind as 'purchase' | 'income',
      amount: row.amount,
      description: row.description.slice(0, 120),
      ...(typeof row.itemId === 'string' && raviStoreItems.some(item => item.id === row.itemId) ? { itemId: row.itemId } : {}),
      ...(typeof row.quantity === 'number' && Number.isSafeInteger(row.quantity) && row.quantity > 0 ? { quantity: Math.min(row.quantity, 99) } : {}),
      balanceAfter: row.balanceAfter
    }];
  });
  return { wallet, inventory, transactions };
}
).exec(transaction.id);
    if (!match) continue;
    const sequence = Number(match[1]);
    if (Number.isSafeInteger(sequence)) highest = Math.max(highest, sequence);
  }
  return prefix + (highest + 1);
}

export function createEconomyState(startingCash = STARTING_CASH): EconomyState {
  return {
    wallet: Math.max(0, Math.floor(Number.isFinite(startingCash) ? startingCash : STARTING_CASH)),
    inventory: {},
    transactions: []
  };
}

export function purchaseStoreItem(
  state: EconomyState,
  itemId: string,
  quantity = 1
): { ok: true; state: EconomyState } | { ok: false; reason: 'unknown-item' | 'invalid-quantity' | 'insufficient-funds' | 'invalid-state'; state: EconomyState } {
  const item = raviStoreItems.find(candidate => candidate.id === itemId);
  if (!item) return { ok: false, reason: 'unknown-item', state };
  if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99) {
    return { ok: false, reason: 'invalid-quantity', state };
  }

  const total = item.price * quantity;
  const interaction = performInteraction(
    {
      id: 'ravi-store-purchase:' + item.id,
      kind: 'buy',
      label: 'Buy ' + item.name,
      moneyCost: total,
      effects: [{ inventory: { itemId: item.id, delta: quantity } }],
      resultText: quantity === 1 ? item.name + ' added to your bag.' : quantity + ' × ' + item.name + ' added to your bag.'
    },
    { flags: [] },
    {
      wallet: state.wallet,
      timeUnits: 0,
      inventory: state.inventory,
      flags: [],
      objectStates: {},
      completedActions: []
    }
  );

  if (!interaction.ok) {
    return {
      ok: false,
      reason: interaction.reason === 'You do not have enough money.' ? 'insufficient-funds' : 'invalid-state',
      state
    };
  }

  const transaction = {
    id: nextTransactionId(state.transactions, 'purchase-'),
    kind: 'purchase' as const,
    amount: -total,
    description: quantity === 1 ? item.name : quantity + ' × ' + item.name,
    itemId: item.id,
    quantity,
    balanceAfter: interaction.state.wallet
  };
  return {
    ok: true,
    state: {
      wallet: interaction.state.wallet,
      inventory: interaction.state.inventory,
      transactions: [...state.transactions, transaction].slice(-MAX_TRANSACTIONS)
    }
  };
}

export function recordIncome(state: EconomyState, amount: number, description: string): EconomyState {
  if (!Number.isSafeInteger(amount) || amount <= 0 || !description.trim()) return state;
  const wallet = state.wallet + amount;
  if (!Number.isSafeInteger(wallet)) return state;
  const transaction = {
    id: nextTransactionId(state.transactions, 'income-'),
    kind: 'income' as const,
    amount,
    description: description.trim().slice(0, 120),
    balanceAfter: wallet
  };
  return { ...state, wallet, transactions: [...state.transactions, transaction].slice(-MAX_TRANSACTIONS) };
}

export function recordExpense(
  state: EconomyState,
  amount: number,
  description: string,
  inventoryAddition?: { itemId: string; quantity?: number }
): { ok: true; state: EconomyState } | { ok: false; reason: 'invalid-amount' | 'insufficient-funds' | 'invalid-inventory' | 'invalid-state'; state: EconomyState } {
  if (!Number.isSafeInteger(amount) || amount <= 0 || !description.trim()) {
    return { ok: false, reason: 'invalid-amount', state };
  }
  const quantity = inventoryAddition?.quantity ?? 1;
  if (inventoryAddition && (!inventoryAddition.itemId.trim() || !Number.isSafeInteger(quantity) || quantity < 1)) {
    return { ok: false, reason: 'invalid-inventory', state };
  }

  const interaction = performInteraction(
    {
      id: 'economy-expense:' + description.trim().slice(0, 80),
      kind: 'buy',
      label: description.trim(),
      moneyCost: amount,
      effects: inventoryAddition
        ? [{ inventory: { itemId: inventoryAddition.itemId, delta: quantity } }]
        : [],
      resultText: description.trim()
    },
    { flags: [] },
    {
      wallet: state.wallet,
      timeUnits: 0,
      inventory: state.inventory,
      flags: [],
      objectStates: {},
      completedActions: []
    }
  );

  if (!interaction.ok) {
    return {
      ok: false,
      reason: interaction.reason === 'You do not have enough money.' ? 'insufficient-funds' : 'invalid-state',
      state
    };
  }

  const transaction = {
    id: nextTransactionId(state.transactions, 'purchase-'),
    kind: 'purchase' as const,
    amount: -amount,
    description: description.trim().slice(0, 120),
    balanceAfter: interaction.state.wallet
  };
  return {
    ok: true,
    state: {
      wallet: interaction.state.wallet,
      inventory: interaction.state.inventory,
      transactions: [...state.transactions, transaction].slice(-MAX_TRANSACTIONS)
    }
  };
}

export function normalizeEconomyState(value: unknown): EconomyState {
  if (!value || typeof value !== 'object') return createEconomyState();
  const candidate = value as Record<string, unknown>;
  const wallet = typeof candidate.wallet === 'number' && Number.isSafeInteger(candidate.wallet)
    ? Math.max(0, candidate.wallet) : STARTING_CASH;
  const rawInventory = candidate.inventory && typeof candidate.inventory === 'object'
    ? candidate.inventory as Record<string, unknown> : {};
  const inventory: Record<string, number> = {};
  for (const item of raviStoreItems) {
    const count = rawInventory[item.id];
    if (typeof count === 'number' && Number.isSafeInteger(count) && count > 0) inventory[item.id] = Math.min(count, 999);
  }
  const rawTransactions = Array.isArray(candidate.transactions) ? candidate.transactions : [];
  const transactions = rawTransactions.slice(-MAX_TRANSACTIONS).flatMap((entry, index) => {
    if (!entry || typeof entry !== 'object') return [];
    const row = entry as Record<string, unknown>;
    if ((row.kind !== 'purchase' && row.kind !== 'income') ||
      typeof row.amount !== 'number' || !Number.isSafeInteger(row.amount) ||
      typeof row.description !== 'string' || typeof row.balanceAfter !== 'number' ||
      !Number.isSafeInteger(row.balanceAfter) || row.balanceAfter < 0) return [];
    return [{
      id: typeof row.id === 'string' ? row.id.slice(0, 80) : 'transaction-' + index,
      kind: row.kind as 'purchase' | 'income',
      amount: row.amount,
      description: row.description.slice(0, 120),
      ...(typeof row.itemId === 'string' && raviStoreItems.some(item => item.id === row.itemId) ? { itemId: row.itemId } : {}),
      ...(typeof row.quantity === 'number' && Number.isSafeInteger(row.quantity) && row.quantity > 0 ? { quantity: Math.min(row.quantity, 99) } : {}),
      balanceAfter: row.balanceAfter
    }];
  });
  return { wallet, inventory, transactions };
}
