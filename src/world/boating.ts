import type { EconomyState } from '../story/types';
import { recordExpense } from '../story/economy';

export const BOAT_TRIPS = [
  { id: 'shoreline-loop', activityId: 'boat-shoreline-loop', name: 'Quiet shoreline loop', price: 80, resultText: 'You row along the sheltered shoreline. The reeds sway gently, and the hills sit quietly beyond the trees.' },
  { id: 'reed-bed-drift', activityId: 'boat-reed-bed-drift', name: 'Reed-bed birdwatching drift', price: 100, resultText: 'You let the boat drift near the reeds, keeping a little distance from the birds as they move along the water’s edge.' },
  { id: 'lake-circuit', activityId: 'boat-lake-circuit', name: 'Longer lake circuit', price: 140, resultText: 'You row a longer loop across the calm lake, then turn back towards the small wooden landing.' }
] as const;

export function purchaseBoatTrip(economy: EconomyState, tripId: string):
  | { ok: true; economy: EconomyState; trip: typeof BOAT_TRIPS[number] }
  | { ok: false; reason: 'unknown-trip' | 'insufficient-funds' | 'invalid-state'; economy: EconomyState } {
  const trip = BOAT_TRIPS.find(item => item.id === tripId);
  if (!trip) return { ok: false, reason: 'unknown-trip', economy };
  const expense = recordExpense(economy, trip.price, trip.name + ' at Lakeside Boathouse');
  if (!expense.ok) return { ok: false, reason: expense.reason === 'insufficient-funds' ? 'insufficient-funds' : 'invalid-state', economy };
  return { ok: true, economy: expense.state, trip };
}
