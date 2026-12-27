export type PocketPairsCard = {
  id: number;
  symbol: string;
  matched: boolean;
  revealed: boolean;
};

export type PocketPairsState = {
  cards: PocketPairsCard[];
  firstIndex: number | null;
  secondIndex: number | null;
  moves: number;
  locked: boolean;
  completed: boolean;
};

const SYMBOLS = ['🌿', '☕', '📷', '📚', '🐚', '🪁'];

export function createPocketPairsState(seed = 1): PocketPairsState {
  let value = Math.abs(Math.floor(seed)) || 1;
  const next = () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
  const symbols = [...SYMBOLS, ...SYMBOLS];
  for (let i = symbols.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [symbols[i], symbols[j]] = [symbols[j], symbols[i]];
  }
  return {
    cards: symbols.map((symbol, id) => ({ id, symbol, matched: false, revealed: false })),
    firstIndex: null,
    secondIndex: null,
    moves: 0,
    locked: false,
    completed: false
  };
}

export function flipPocketPairsCard(state: PocketPairsState, index: number): PocketPairsState {
  if (state.locked || state.completed || !Number.isInteger(index) || index < 0 || index >= state.cards.length) return state;
  const card = state.cards[index];
  if (card.matched || card.revealed) return state;

  const cards = state.cards.map((entry, cardIndex) => cardIndex === index ? { ...entry, revealed: true } : entry);
  if (state.firstIndex === null) return { ...state, cards, firstIndex: index };

  const first = state.cards[state.firstIndex];
  const matched = first.symbol === card.symbol;
  if (matched) {
    for (const cardIndex of [state.firstIndex, index]) cards[cardIndex] = { ...cards[cardIndex], matched: true };
    const completed = cards.every(entry => entry.matched);
    return { ...state, cards, firstIndex: null, secondIndex: null, moves: state.moves + 1, completed };
  }
  return { ...state, cards, secondIndex: index, moves: state.moves + 1, locked: true };
}

export function resolvePocketPairsMismatch(state: PocketPairsState): PocketPairsState {
  if (!state.locked || state.firstIndex === null || state.secondIndex === null) return state;
  const cards = state.cards.map((card, index) =>
    index === state.firstIndex || index === state.secondIndex ? { ...card, revealed: false } : card
  );
  return { ...state, cards, firstIndex: null, secondIndex: null, locked: false };
}
