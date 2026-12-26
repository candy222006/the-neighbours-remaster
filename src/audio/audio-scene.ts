import type { LocationId } from '../story/types';
import type { HomeRoom } from '../world/home-rooms';
import type { WeatherCondition } from '../world/calendar';
import type { WorldPeriod } from '../world/daily-loop';

export type AudioSceneZone = 'interior' | 'veranda' | 'exterior' | 'public';

export type AudioSceneContext = {
  locationId: LocationId;
  zone: AudioSceneZone;
  period: WorldPeriod;
  weather: WeatherCondition;
  roomId?: HomeRoom['id'];
  /** Explicitly authored cue only; normal scenes leave music absent. */
  musicCue?: string | null;
};

export type AudioScenePlan = {
  /** Stable semantic layer keys; map these to approved local assets in the manifest. */
  ambienceLayers: string[];
  /** Music is opt-in and remains absent unless a scene explicitly authors a cue. */
  musicCue: string | null;
};

const RAIN_WEATHER: readonly WeatherCondition[] = ['drizzle', 'rain', 'showers'];

function baseLayer(context: AudioSceneContext): string {
  if (context.locationId === 'home' && context.roomId) return 'home.' + context.roomId;
  return 'location.' + context.locationId + '.' + context.zone;
}

function weatherLayer(context: AudioSceneContext): string | null {
  if (!RAIN_WEATHER.includes(context.weather)) return null;
  if (context.zone === 'interior') return 'weather.rain.filtered-interior';
  if (context.zone === 'veranda') return 'weather.rain.veranda';
  if (context.locationId === 'market') return 'weather.rain.market-awning';
  if (context.locationId === 'lake') return 'weather.rain.lakeside';
  if (context.locationId === 'green-path') return 'weather.rain.tree-canopy';
  return 'weather.rain.open-air';
}

function periodLayer(context: AudioSceneContext): string | null {
  if (context.zone === 'interior') return null;
  if (context.period === 'MORNING') return 'time.morning.sparse-birds';
  if (context.period === 'NIGHT') return 'time.night.sparse-insects';
  return null;
}

/**
 * Resolves the authored world context into semantic sound layers.
 * It deliberately does not choose music or assume an asset exists.
 */
export function resolveAudioScene(context: AudioSceneContext): AudioScenePlan {
  const ambienceLayers = [baseLayer(context)];
  const weather = weatherLayer(context);
  const period = periodLayer(context);
  if (weather) ambienceLayers.push(weather);
  if (period) ambienceLayers.push(period);
  return { ambienceLayers, musicCue: context.musicCue ?? null };
}
