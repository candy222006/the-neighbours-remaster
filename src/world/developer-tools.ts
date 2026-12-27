import type { CharacterKey, RelationshipStats } from '../story/types';
import type { EconomyState } from '../story/types';

export type DeveloperRelationshipBook = Record<CharacterKey, RelationshipStats>;
export type DeveloperRelationshipStat = keyof RelationshipStats;

export function grantDeveloperFunds(
  state: EconomyState,
  amount: number
): { ok: true; state: EconomyState } | { ok: false; reason: 'invalid-amount' | 'wallet-limit' } {
  if (!Number.isSafeInteger(amount) || amount < 1 || amount > 1_000_000) {
    return { ok: false, reason: 'invalid-amount' };
  }
  if (!Number.isSafeInteger(state.wallet) || state.wallet < 0 || state.wallet > Number.MAX_SAFE_INTEGER - amount) {
    return { ok: false, reason: 'wallet-limit' };
  }
  const nextSequence = state.transactions.reduce((highest, transaction) => {
    const match = transaction.id.match(/^developer-cheat-income-(\\d+)$/);
    return match ? Math.max(highest, Number(match[1])) : highest;
  }, 0) + 1;
  const wallet = state.wallet + amount;
  const transaction = {
    id: 'developer-cheat-income-' + nextSequence,
    kind: 'income' as const,
    amount,
    description: 'Developer cheat · added funds',
    balanceAfter: wallet
  };
  return {
    ok: true,
    state: { ...state, wallet, transactions: [...state.transactions, transaction].slice(-100) }
  };
}

export function setDeveloperRelationshipStat(
  relationships: DeveloperRelationshipBook,
  character: CharacterKey,
  stat: DeveloperRelationshipStat,
  value: number
): DeveloperRelationshipBook | null {
  if (!relationships[character] || !['familiarity', 'trust', 'chemistry', 'affection', 'respect'].includes(stat)) return null;
  if (!Number.isSafeInteger(value) || value < 0 || value > 10) return null;
  return {
    ...relationships,
    [character]: { ...relationships[character], [stat]: value }
  };
}
