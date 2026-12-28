import type { WorldPeriod } from './daily-loop';

const HOME_HOTSPOT_PERIOD_DETAILS: Record<string, Record<WorldPeriod, string>> = {
  kettle: {
    MORNING: 'The metal is still warm, and the cups are ready for the first part of the day.',
    AFTERNOON: 'The kettle has cooled since morning; the cups sit neatly beside the sink.',
    EVENING: 'The kettle is ready for another cup as the light outside softens.',
    NIGHT: 'The kettle has been put aside for the night, with the cups drying beside the sink.'
  },
  'window-seat': {
    MORNING: 'Morning light is beginning to reach the lane through the rain tree branches.',
    AFTERNOON: 'The rain tree casts a broader patch of shade across the view.',
    EVENING: 'The light over the lane has softened, and the branches are turning into silhouettes.',
    NIGHT: 'Beyond the glass, the lane is mostly dark and the house feels quieter.'
  },
  'garden-bench': {
    MORNING: 'The shade is still close to the wall, leaving the bench in gentle morning light.',
    AFTERNOON: 'The tree shade has stretched across the bench, making this the cooler corner of the garden.',
    EVENING: 'The garden has cooled a little, and the last light rests along the edge of the bench.',
    NIGHT: 'The bench sits quietly beneath the dark outline of the branches.'
  }
};

/** Return a non-mechanical environmental detail for a home hotspot at the current day period. */
export function getHomeHotspotTimeDetail(hotspotId: string, period: WorldPeriod): string | null {
  return HOME_HOTSPOT_PERIOD_DETAILS[hotspotId]?.[period] ?? null;
}
