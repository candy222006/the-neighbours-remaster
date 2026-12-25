export type BakeryProduct = {
  id: string;
  name: string;
  category: 'BAKED FRESH' | 'SAVOURY' | 'SWEET' | 'DRINK';
  price: number;
  description: string;
};

export const BAKERY_PRODUCTS: BakeryProduct[] = [
  { id: 'banana-bun', name: 'Banana bun', category: 'BAKED FRESH', price: 20, description: 'Soft, lightly sweet and still warm near the centre.' },
  { id: 'veg-puff', name: 'Vegetable puff', category: 'SAVOURY', price: 25, description: 'Flaky pastry with a gently spiced potato and vegetable filling.' },
  { id: 'coconut-bun', name: 'Coconut bun', category: 'SWEET', price: 22, description: 'A soft bun with a toasted coconut filling.' },
  { id: 'plum-cake', name: 'Plum cake slice', category: 'SWEET', price: 40, description: 'A dense slice with dried fruit and a little spice.' },
  { id: 'filter-coffee', name: 'Filter coffee', category: 'DRINK', price: 25, description: 'Freshly poured, strong and served in a small steel tumbler.' }
];

export function getBakeryProduct(productId: string): BakeryProduct | undefined {
  return BAKERY_PRODUCTS.find(product => product.id === productId);
}
