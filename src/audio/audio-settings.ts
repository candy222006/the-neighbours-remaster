export type AudioCategory = 'music' | 'ambience' | 'effects';

export type AudioSettings = {
  master: number;
  music: number;
  ambience: number;
  effects: number;
  muted: boolean;
  uiSoundsEnabled: boolean;
};

export const DEFAULT_AUDIO_SETTINGS: Readonly<AudioSettings> = Object.freeze({
  master: 0.8,
  music: 0.55,
  ambience: 0.65,
  effects: 0.75,
  muted: false,
  uiSoundsEnabled: true
});

function normalizeLevel(value: unknown, fallback: number): number {
  const numeric = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(numeric) ? Math.min(1, Math.max(0, numeric)) : fallback;
}

/** Reads current and legacy settings safely; absent audio fields keep defaults. */
export function normalizeAudioSettings(value: unknown): AudioSettings {
  if (!value || typeof value !== 'object') return { ...DEFAULT_AUDIO_SETTINGS };
  const candidate = value as Partial<Record<keyof AudioSettings, unknown>>;
  return {
    master: normalizeLevel(candidate.master, DEFAULT_AUDIO_SETTINGS.master),
    music: normalizeLevel(candidate.music, DEFAULT_AUDIO_SETTINGS.music),
    ambience: normalizeLevel(candidate.ambience, DEFAULT_AUDIO_SETTINGS.ambience),
    effects: normalizeLevel(candidate.effects, DEFAULT_AUDIO_SETTINGS.effects),
    muted: typeof candidate.muted === 'boolean' ? candidate.muted : DEFAULT_AUDIO_SETTINGS.muted,
    uiSoundsEnabled: typeof candidate.uiSoundsEnabled === 'boolean' ? candidate.uiSoundsEnabled : DEFAULT_AUDIO_SETTINGS.uiSoundsEnabled
  };
}

export function getEffectiveVolume(settings: AudioSettings, category: AudioCategory, baseVolume = 1): number {
  if (settings.muted) return 0;
  const safeBase = normalizeLevel(baseVolume, 1);
  return safeBase * settings.master * settings[category];
}
