export type HarbourUpgrade = 'seating' | 'espresso' | 'ambience';

export type HarbourReport = {
  day: number;
  visitors: number;
  served: number;
  revenue: number;
  expenses: number;
  profit: number;
  reputationChange: number;
  note: string;
};

export type HarbourForecast = {
  day: number;
  visitors: number;
  stockNeeded: number;
  stockGap: number;
  price: number;
  promotion: boolean;
};

export type HarbourState = {
  day: number;
  cash: number;
  stock: number;
  price: number;
  reputation: number;
  upgrades: HarbourUpgrade[];
  lastReport: HarbourReport | null;
  reports: HarbourReport[];
  marketing: boolean;
};

export const HARBOUR_UPGRADES: { id: HarbourUpgrade; name: string; cost: number; description: string }[] = [
  { id: 'seating', name: 'Extra outdoor seating', cost: 350, description: 'Adds room for more guests each day.' },
  { id: 'espresso', name: 'Espresso machine', cost: 500, description: 'Raises the quality of every cup and attracts coffee fans.' },
  { id: 'ambience', name: 'Coastal ambience', cost: 250, description: 'A little shade, plants and warm lighting improve guest satisfaction.' }
];

export function createHarbourState(): HarbourState {
  return { day: 1, cash: 650, stock: 18, price: 55, reputation: 50, upgrades: [], lastReport: null, reports: [], marketing: false };
}

function normaliseReport(value: unknown): HarbourReport | null {
  if (!value || typeof value !== 'object') return null;
  const row = value as Record<string, unknown>;
  const integer = (candidate: unknown): candidate is number => typeof candidate === 'number' && Number.isSafeInteger(candidate);
  if (!integer(row.day) || !integer(row.visitors) || !integer(row.served) || !integer(row.revenue)
    || !integer(row.expenses) || !integer(row.profit) || !integer(row.reputationChange) || typeof row.note !== 'string') return null;
  return {
    day: Math.max(1, Math.min(9999, row.day)),
    visitors: Math.max(0, Math.min(999, row.visitors)),
    served: Math.max(0, Math.min(999, row.served)),
    revenue: Math.max(-999999, Math.min(999999, row.revenue)),
    expenses: Math.max(0, Math.min(999999, row.expenses)),
    profit: Math.max(-999999, Math.min(999999, row.profit)),
    reputationChange: Math.max(-100, Math.min(100, row.reputationChange)),
    note: row.note.slice(0, 180)
  };
}

export function normaliseHarbourState(value: unknown): HarbourState {
  if (!value || typeof value !== 'object') return createHarbourState();
  const raw = value as Partial<HarbourState>;
  const number = (candidate: unknown, fallback: number, min: number, max: number): number =>
    typeof candidate === 'number' && Number.isFinite(candidate) ? Math.max(min, Math.min(max, Math.round(candidate))) : fallback;
  const validUpgrades: HarbourUpgrade[] = ['seating', 'espresso', 'ambience'];
  const upgrades = Array.isArray(raw.upgrades)
    ? raw.upgrades.filter((item): item is HarbourUpgrade => validUpgrades.includes(item as HarbourUpgrade))
    : [];
  const reports = Array.isArray(raw.reports)
    ? raw.reports.map(normaliseReport).filter((report): report is HarbourReport => report !== null).slice(-7)
    : [];
  const lastReport = normaliseReport(raw.lastReport) ?? reports.at(-1) ?? null;
  const history = reports.length ? reports : lastReport ? [lastReport] : [];
  return {
    day: number(raw.day, 1, 1, 9999),
    cash: number(raw.cash, 650, -99999, 999999),
    stock: number(raw.stock, 18, 0, 200),
    price: Math.max(35, Math.min(100, Math.round(number(raw.price, 55, 35, 100) / 5) * 5)),
    reputation: number(raw.reputation, 50, 0, 100),
    upgrades: [...new Set(upgrades)],
    lastReport,
    reports: history,
    marketing: raw.marketing === true
  };
}

export function restockHarbour(state: HarbourState, quantity: 10 | 20): HarbourState {
  const cost = quantity === 10 ? 80 : 150;
  if (state.cash < cost || state.stock + quantity > 200) return state;
  return { ...state, cash: state.cash - cost, stock: state.stock + quantity };
}

export function buyHarbourUpgrade(state: HarbourState, id: HarbourUpgrade): HarbourState {
  const item = HARBOUR_UPGRADES.find(upgrade => upgrade.id === id);
  if (!item || state.upgrades.includes(id) || state.cash < item.cost) return state;
  return {
    ...state,
    cash: state.cash - item.cost,
    upgrades: [...state.upgrades, id],
    reputation: Math.min(100, state.reputation + (id === 'ambience' ? 7 : id === 'espresso' ? 4 : 2))
  };
}

export function setHarbourPrice(state: HarbourState, price: number): HarbourState {
  if (!Number.isFinite(price)) return state;
  return { ...state, price: Math.max(35, Math.min(100, Math.round(price / 5) * 5)) };
}

export function getHarbourForecast(state: HarbourState): HarbourForecast {
  const seed = (state.day * 9301 + 49297 + state.reputation * 17 + state.cash % 997) >>> 0;
  let value = seed || 1;
  const random = (): number => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
  const base = 7 + Math.floor(random() * 6);
  const seating = state.upgrades.includes('seating') ? 4 : 0;
  const machine = state.upgrades.includes('espresso') ? 2 : 0;
  const marketing = state.marketing ? 3 : 0;
  const pricePenalty = Math.max(0, Math.floor((state.price - 55) / 12));
  const visitors = Math.max(2, base + Math.floor(state.reputation / 25) + seating + machine + marketing - pricePenalty);
  return {
    day: state.day,
    visitors,
    stockNeeded: visitors,
    stockGap: Math.max(0, visitors - state.stock),
    price: state.price,
    promotion: state.marketing
  };
}

export function openHarbourDay(state: HarbourState): HarbourState {
  const forecast = getHarbourForecast(state);
  const visitors = forecast.visitors;
  const served = Math.min(visitors, state.stock);
  const revenue = served * state.price;
  const ingredientCost = served * (state.upgrades.includes('espresso') ? 19 : 15);
  const fixedCost = 65 + (state.upgrades.includes('seating') ? 12 : 0);
  const marketingCost = state.marketing ? 90 : 0;
  const expenses = ingredientCost + fixedCost + marketingCost;
  const profit = revenue - expenses;
  const serviceRate = visitors ? served / visitors : 1;
  const qualityBonus = state.upgrades.includes('espresso') ? 0.08 : 0;
  const ambienceBonus = state.upgrades.includes('ambience') ? 0.08 : 0;
  const pricePenaltyRate = Math.max(0, (state.price - 65) / 100);
  const reputationChange = Math.round((serviceRate - 0.78) * 10 + qualityBonus * 10 + ambienceBonus * 10 - pricePenaltyRate * 4);
  const reputation = Math.max(0, Math.min(100, state.reputation + reputationChange));
  const note = served < visitors
    ? 'A few guests left when the counter ran out of stock.'
    : profit >= 250
      ? 'A lively, profitable day by the sea.'
      : profit >= 0
        ? 'A steady day. Small improvements could bring more guests.'
        : 'A quiet day with costs higher than sales.';
  const report: HarbourReport = {
    day: state.day, visitors, served, revenue, expenses, profit, reputationChange, note
  };
  return {
    ...state,
    day: Math.min(9999, state.day + 1),
    cash: Math.max(-99999, Math.min(999999, state.cash + profit)),
    stock: state.stock - served,
    reputation,
    lastReport: report,
    reports: [...state.reports, report].slice(-7),
    marketing: false
  };
}
