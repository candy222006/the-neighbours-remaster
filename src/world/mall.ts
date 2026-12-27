import type { EconomyState } from '../story/types';
import { recordExpense } from '../story/economy';

export const MALL_EXPERIENCES = [
  { id: 'matinee', activityId: 'mall-matinee', name: 'Matinee screening', price: 150, resultText: 'You settle into the small cinema, let the room darken and enjoy a film away from the midday heat.' },
  { id: 'arcade-session', activityId: 'mall-arcade-session', name: 'Arcade session', price: 80, resultText: 'A few rounds at the arcade pass quickly. You leave the machines with a lighter mood and a little more spring in your step.' },
  { id: 'photo-booth', activityId: 'mall-photo-booth', name: 'Photo booth strip', price: 60, resultText: 'The booth counts down, flashes softly and prints a little photo strip to keep as a memory of the day.' },
  { id: 'craft-workshop', activityId: 'mall-craft-workshop', name: 'Craft workshop', price: 120, resultText: 'You spend an easy hour making a small keepsake at the workshop table. It is not perfect, but that is part of its charm.' },
  { id: 'mini-bowling', activityId: 'mall-mini-bowling', name: 'Mini bowling game', price: 100, resultText: 'A few frames at the compact bowling lane turn into a cheerful little competition against your own previous score.' }
] as const;

export function purchaseMallExperience(economy: EconomyState, experienceId: string):
  | { ok: true; economy: EconomyState; experience: typeof MALL_EXPERIENCES[number] }
  | { ok: false; reason: 'unknown-experience' | 'insufficient-funds' | 'invalid-state'; economy: EconomyState } {
  const experience = MALL_EXPERIENCES.find(item => item.id === experienceId);
  if (!experience) return { ok: false, reason: 'unknown-experience', economy };
  const expense = recordExpense(economy, experience.price, experience.name + ' at Greenway Mall');
  if (!expense.ok) return { ok: false, reason: expense.reason === 'insufficient-funds' ? 'insufficient-funds' : 'invalid-state', economy };
  return { ok: true, economy: expense.state, experience };
}
