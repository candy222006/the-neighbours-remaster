import type { EconomyState } from '../story/types';
import { recordExpense } from '../story/economy';

export const BARBER_SERVICES = [
  { id: 'haircut', name: 'Haircut', category: 'THE CLASSIC', description: 'A neat, comfortable trim with time to agree on how much length to keep.', price: 120, timeCost: 1, resultText: 'You settle into the chair for a tidy haircut. The barber brushes away the loose strands and gives you a moment to check the result.' },
  { id: 'beard-trim', name: 'Beard trim', category: 'A QUICK REFRESH', description: 'A clean-up around the edges and a little attention to the shape.', price: 80, timeCost: 1, resultText: 'The barber tidies the edges and shape of your beard. A quick look in the mirror, and you are ready to head out.' },
  { id: 'hair-wash', name: 'Hair wash', category: 'TAKE A BREATHER', description: 'A simple wash and rinse before you get back to the day.', price: 60, timeCost: 1, resultText: 'A cool rinse and a careful towel dry leave you feeling refreshed.' }
] as const;

export function purchaseBarberService(economy: EconomyState, serviceId: string):
  | { ok: true; economy: EconomyState; service: typeof BARBER_SERVICES[number] }
  | { ok: false; reason: 'unknown-service' | 'insufficient-funds' | 'invalid-state'; economy: EconomyState } {
  const service = BARBER_SERVICES.find(item => item.id === serviceId);
  if (!service) return { ok: false, reason: 'unknown-service', economy };
  const expense = recordExpense(economy, service.price, service.name + ' at The Corner Barber');
  if (!expense.ok) return { ok: false, reason: expense.reason === 'insufficient-funds' ? 'insufficient-funds' : 'invalid-state', economy };
  return { ok: true, economy: expense.state, service };
}
