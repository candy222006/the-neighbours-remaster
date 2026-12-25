export type PharmacyProduct = {
  id: string;
  name: string;
  category: 'FIRST AID' | 'PERSONAL CARE' | 'EVERYDAY ESSENTIAL';
  price: number;
  description: string;
};

export const PHARMACY_PRODUCTS: PharmacyProduct[] = [
  { id: 'bandage-strips', name: 'Adhesive bandage strips', category: 'FIRST AID', price: 35, description: 'A small box of assorted everyday bandage strips for the home cupboard.' },
  { id: 'antiseptic-wipes', name: 'Antiseptic wipes', category: 'FIRST AID', price: 45, description: 'Individually wrapped wipes. Check the packaging directions before use.' },
  { id: 'hand-sanitizer', name: 'Hand sanitizer', category: 'PERSONAL CARE', price: 55, description: 'A pocket-sized bottle for when soap and water are not nearby.' },
  { id: 'sunscreen', name: 'Everyday sunscreen', category: 'PERSONAL CARE', price: 180, description: 'A general-use sunscreen. Choose according to the product label and your own needs.' },
  { id: 'digital-thermometer', name: 'Digital thermometer', category: 'EVERYDAY ESSENTIAL', price: 125, description: 'A basic household thermometer with instructions included in the box.' }
];

export function getPharmacyProduct(productId: string): PharmacyProduct | undefined {
  return PHARMACY_PRODUCTS.find(product => product.id === productId);
}
