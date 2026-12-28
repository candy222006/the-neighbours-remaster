import type { WeatherCondition } from './calendar';

const OUTDOOR_LOCATIONS = new Set(['lane', 'green-path', 'square', 'lake', 'market', 'boathouse']);
const RAINY_CONDITIONS = new Set<WeatherCondition>(['drizzle', 'rain', 'showers']);

const RAIN_DETAILS: Record<string, string> = {
  lane: 'Rain beads along the rain-tree leaves and leaves the lane dark and glossy.',
  'green-path': 'The rainwater channel carries a little more water, and the stone path looks slick.',
  square: 'The benches and noticeboard sit beneath the trees while rain taps the open edges of the square.',
  lake: 'Raindrops stipple the lake, sending small rings across the water.',
  market: 'The awnings catch the rain and keep the stalls underneath sheltered.',
  boathouse: 'The landing boards are damp, and the rowboats remain tied close to shore.'
};

/** Give outdoor locations a weather cue without changing access, schedules or world time. */
export function getOutdoorWeatherDetail(locationId: string, condition: WeatherCondition): string | null {
  if (!OUTDOOR_LOCATIONS.has(locationId) || !RAINY_CONDITIONS.has(condition)) return null;
  return RAIN_DETAILS[locationId] ?? null;
}

/** Reuse the existing scene effects only where the player is exposed to outdoor weather. */
export function getOutdoorWeatherEffect(locationId: string, condition: WeatherCondition): 'effect-none' | 'effect-rain' | 'effect-breeze' {
  if (!OUTDOOR_LOCATIONS.has(locationId)) return 'effect-none';
  if (RAINY_CONDITIONS.has(condition)) return 'effect-rain';
  if (condition === 'clear' || condition === 'partly-cloudy') return 'effect-breeze';
  return 'effect-none';
}

/** Choose the lane's morning/afternoon artwork and give lakeside places the existing green-path fallback. */
export function getOutdoorPlaceBackground(locationId: string, backgrounds: readonly string[], period: string): string {
  if (locationId === 'lane') return period === 'MORNING' ? 'morning-lane' : 'afternoon-lane';
  return backgrounds[0] ?? (locationId === 'lake' || locationId === 'boathouse' ? 'green-path' : 'morning-lane');
}
