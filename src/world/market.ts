export type MarketStall = {
  id: string;
  name: string;
  vendor: string;
  role: string;
  greeting: string;
  freshToday: string;
};

export type MarketProduct = {
  id: string;
  stallId: string;
  name: string;
  price: number;
  description: string;
};

export const MARKET_STALLS: MarketStall[] = [
  {
    id: 'produce',
    name: 'Fresh produce',
    vendor: 'Ramesh',
    role: 'Fruit and vegetable seller',
    greeting: 'Ramesh straightens a crate and gives you a quick nod. “Take your time. Everything came in early today.”',
    freshToday: 'The small bananas are particularly good today. The tomatoes came from a nearby farm this morning.'
  },
  {
    id: 'spices',
    name: 'Greens and spices',
    vendor: 'Leela',
    role: 'Greens and household produce',
    greeting: 'Leela is sorting a bundle of curry leaves. “Careful near the basket; the leaves are still damp.”',
    freshToday: 'The curry leaves are fresh, and the coconuts are from the morning delivery. The green chillies are a little sharper than usual.'
  }
];

export const MARKET_PRODUCTS: MarketProduct[] = [
  { id: 'market-bananas', stallId: 'produce', name: 'Small bananas', price: 30, description: 'A small bunch of ripe local bananas.' },
  { id: 'market-tomatoes', stallId: 'produce', name: 'Tomatoes', price: 35, description: 'A half-kilo paper bag of firm red tomatoes.' },
  { id: 'market-spinach', stallId: 'produce', name: 'Spinach bunch', price: 20, description: 'A fresh bunch wrapped in a damp leaf.' },
  { id: 'market-curry-leaves', stallId: 'spices', name: 'Curry leaves', price: 10, description: 'A fragrant bundle, tied with a thin strip of fibre.' },
  { id: 'market-green-chillies', stallId: 'spices', name: 'Green chillies', price: 15, description: 'A small paper packet of green chillies.' },
  { id: 'market-coconut', stallId: 'spices', name: 'Coconut', price: 25, description: 'One fresh coconut from the morning delivery.' }
];

export function getMarketStall(stallId: string): MarketStall | undefined {
  return MARKET_STALLS.find(stall => stall.id === stallId);
}

export function getMarketProduct(productId: string): MarketProduct | undefined {
  return MARKET_PRODUCTS.find(product => product.id === productId);
}
