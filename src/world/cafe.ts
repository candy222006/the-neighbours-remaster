export type CafeProduct = {
  id: string;
  name: string;
  category: 'COFFEE & TEA' | 'COLD DRINKS' | 'LIGHT FOOD';
  price: number;
  description: string;
};

export const CAFE_PRODUCTS: CafeProduct[] = [
  { id: 'cafe-filter-coffee', name: 'Filter coffee', category: 'COFFEE & TEA', price: 30, description: 'Strong coffee poured into a small ceramic cup.' },
  { id: 'cafe-ginger-tea', name: 'Ginger tea', category: 'COFFEE & TEA', price: 25, description: 'A warm cup with fresh ginger and a little milk.' },
  { id: 'cafe-lime-soda', name: 'Fresh lime soda', category: 'COLD DRINKS', price: 35, description: 'A tall glass with lime, ice and a little fizz.' },
  { id: 'cafe-veg-sandwich', name: 'Grilled vegetable sandwich', category: 'LIGHT FOOD', price: 70, description: 'Toasted bread with vegetables and a little chutney.' },
  { id: 'cafe-cake', name: 'Cake slice', category: 'LIGHT FOOD', price: 45, description: 'A soft slice from the day’s small cake selection.' }
];

export const CAFE_SEATS = [
  { id: 'window', name: 'Window table', description: 'A quiet table facing the street. You can watch the lane without feeling part of its noise.' },
  { id: 'corner', name: 'Corner table', description: 'A small table near the bookshelf, slightly away from the counter and the afternoon rush.' },
  { id: 'outside', name: 'Outside bench', description: 'A shaded bench just beyond the front awning. The breeze carries the smell of wet pavement.' }
];

export function getCafeProduct(productId: string): CafeProduct | undefined {
  return CAFE_PRODUCTS.find(product => product.id === productId);
}
