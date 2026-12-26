import {
  DEFAULT_AUDIO_SETTINGS,
  getEffectiveVolume,
  normalizeAudioSettings,
  type AudioCategory,
  type AudioSettings
} from './audio-settings';

export type AudioAsset = {
  id: string;
  src: string;
  category: AudioCategory;
  loop?: boolean;
  volume?: number;
};

export type AudioHandle = {
  play: () => Promise<void>;
  pause: () => void;
  setVolume: (volume: number) => void;
  dispose: () => void;
  onEnded: (callback: () => void) => void;
};

export type AudioBackend = {
  create: (asset: AudioAsset) => AudioHandle;
};

type ActiveAudio = {
  handle: AudioHandle;
  asset: AudioAsset;
  volume: number;
  targetVolume: number;
  frame: number | null;
  persistent: boolean;
};

/** Browser implementation. Audio is created only when the manager is unlocked. */
export const browserAudioBackend: AudioBackend = {
  create(asset) {
    const element = new Audio(asset.src);
    element.preload = 'none';
    element.loop = asset.loop ?? false;
    return {
      play: () => element.play(),
      pause: () => element.pause(),
      setVolume: volume => { element.volume = Math.min(1, Math.max(0, volume)); },
      onEnded: callback => element.addEventListener('ended', callback, { once: true }),
      dispose: () => {
        element.pause();
        element.removeAttribute('src');
        element.load();
      }
    };
  }
};

export type AudioManagerOptions = {
  assets: readonly AudioAsset[];
  backend?: AudioBackend;
  settings?: Partial<AudioSettings>;
  fadeDurationMs?: number;
  now?: () => number;
  requestFrame?: (callback: FrameRequestCallback) => number;
  cancelFrame?: (handle: number) => void;
  onError?: (assetId: string, error: unknown) => void;
};

/**
 * Owns all game audio. Call unlockFromUserGesture from a real click/tap before
 * playback; scene context can be selected earlier and will start after unlock.
 */
export class AudioManager {
  private readonly assets = new Map<string, AudioAsset>();
  private readonly backend: AudioBackend;
  private readonly fadeDurationMs: number;
  private readonly maxConcurrentEffects = 8;
  private readonly now: () => number;
  private readonly requestFrame: (callback: FrameRequestCallback) => number;
  private readonly cancelFrame: (handle: number) => void;
  private readonly onError?: (assetId: string, error: unknown) => void;
  private readonly active = new Map<string, ActiveAudio>();
  private readonly activeEffects = new Set<ActiveAudio>();
  private readonly effectCooldowns = new Map<string, number>();
  private settings: AudioSettings;
  private desiredMusic: string | null = null;
  private desiredAmbience: string[] = [];
  private unlocked = false;
  private suspended = false;
  private disposed = false;

  constructor(options: AudioManagerOptions) {
    for (const asset of options.assets) {
      if (this.assets.has(asset.id)) throw new Error('Duplicate audio asset id: ' + asset.id);
      this.assets.set(asset.id, asset);
    }
    this.backend = options.backend ?? browserAudioBackend;
    this.fadeDurationMs = Math.max(0, options.fadeDurationMs ?? 450);
    this.now = options.now ?? (() => performance.now());
    this.requestFrame = options.requestFrame ?? (callback => requestAnimationFrame(callback));
    this.cancelFrame = options.cancelFrame ?? (handle => cancelAnimationFrame(handle));
    this.onError = options.onError;
    this.settings = normalizeAudioSettings({ ...DEFAULT_AUDIO_SETTINGS, ...options.settings });
  }

  getSettings(): AudioSettings {
    return { ...this.settings };
  }

  setSettings(settings: Partial<AudioSettings>): void {
    this.settings = normalizeAudioSettings({ ...this.settings, ...settings });
    for (const entry of this.active.values()) {
      entry.targetVolume = this.targetVolume(entry.asset);
      if (this.unlocked && !this.suspended) this.fade(entry);
    }
    this.syncDesiredAudio();
  }

  /** Must be called synchronously in response to a user gesture. */
  unlockFromUserGesture(): void {
    if (this.disposed) return;
    const wasSuspended = this.suspended;
    this.unlocked = true;
    this.suspended = false;
    if (wasSuspended) {
      for (const entry of this.active.values()) {
        void entry.handle.play().catch(error => this.onError?.(entry.asset.id, error));
      }
      for (const entry of this.activeEffects) {
        void entry.handle.play().catch(error => this.onError?.(entry.asset.id, error));
      }
    }
    this.syncDesiredAudio();
  }

  setMusic(assetId: string | null): void {
    if (assetId !== null) this.requireAsset(assetId, 'music');
    this.desiredMusic = assetId;
    this.syncDesiredAudio();
  }

  setAmbience(assetIds: readonly string[]): void {
    const unique = [...new Set(assetIds)];
    for (const id of unique) this.requireAsset(id, 'ambience');
    this.desiredAmbience = unique;
    this.syncDesiredAudio();
  }

  playEffect(assetId: string, options: { cooldownMs?: number } = {}): void {
    const asset = this.requireAsset(assetId, 'effects');
    if (!this.unlocked || this.suspended || this.disposed || this.targetVolume(asset) === 0) return;
    if (this.activeEffects.size >= this.maxConcurrentEffects) return;
    const now = this.now();
    const cooldown = Math.max(0, options.cooldownMs ?? 80);
    if (now - (this.effectCooldowns.get(assetId) ?? -Infinity) < cooldown) return;
    this.effectCooldowns.set(assetId, now);
    const entry = this.createEntry(asset, false);
    if (!entry) return;
    entry.targetVolume = this.targetVolume(asset);
    entry.volume = entry.targetVolume;
    entry.handle.setVolume(entry.volume);
    entry.handle.onEnded(() => this.releaseEntry(assetId, entry));
    void entry.handle.play().catch(error => {
      this.onError?.(assetId, error);
      this.releaseEntry(assetId, entry);
    });
  }

  suspend(): void {
    if (this.disposed || this.suspended) return;
    this.suspended = true;
    for (const entry of this.active.values()) entry.handle.pause();
    for (const entry of this.activeEffects) this.disposeEntry(entry);
    this.activeEffects.clear();
  }

  /** Call after a foreground/resume gesture; it never autoplays on its own. */
  resumeFromUserGesture(): void {
    this.unlockFromUserGesture();
  }

  stopAll(): void {
    this.desiredMusic = null;
    this.desiredAmbience = [];
    for (const entry of this.active.values()) this.disposeEntry(entry);
    for (const entry of this.activeEffects) this.disposeEntry(entry);
    this.active.clear();
    this.activeEffects.clear();
  }

  dispose(): void {
    if (this.disposed) return;
    this.stopAll();
    this.disposed = true;
  }

  private requireAsset(id: string, category: AudioCategory): AudioAsset {
    const asset = this.assets.get(id);
    if (!asset) throw new Error('Unknown audio asset: ' + id);
    if (asset.category !== category) throw new Error('Audio asset ' + id + ' is not in category ' + category);
    return asset;
  }

  private targetVolume(asset: AudioAsset): number {
    return getEffectiveVolume(this.settings, asset.category, asset.volume ?? 1);
  }

  private syncDesiredAudio(): void {
    if (!this.unlocked || this.suspended || this.disposed) return;
    const desired = new Set(this.desiredAmbience);
    if (this.desiredMusic) desired.add(this.desiredMusic);

    for (const [id, entry] of this.active) {
      if (entry.asset.category !== 'effects' && !desired.has(id)) {
        entry.targetVolume = 0;
        this.fade(entry);
      }
    }

    for (const id of desired) {
      const asset = this.assets.get(id);
      if (!asset) continue;
      let entry = this.active.get(id);
      if (!entry) entry = this.createEntry(asset, true) ?? undefined;
      if (!entry) continue;
      entry.targetVolume = this.targetVolume(asset);
      this.fade(entry);
    }
  }

  private createEntry(asset: AudioAsset, persistent: boolean): ActiveAudio | null {
    if (this.active.has(asset.id)) return this.active.get(asset.id) ?? null;
    const handle = this.backend.create(asset);
    const entry: ActiveAudio = { handle, asset, volume: 0, targetVolume: 0, frame: null, persistent };
    if (persistent) this.active.set(asset.id, entry);
    else this.activeEffects.add(entry);
    return entry;
  }

  private fade(entry: ActiveAudio): void {
    if (entry.frame !== null) this.cancelFrame(entry.frame);
    const startVolume = entry.volume;
    const target = entry.targetVolume;
    const startTime = this.now();
    const duration = this.fadeDurationMs;

    const finish = (): void => {
      entry.volume = target;
      entry.handle.setVolume(target);
      entry.frame = null;
      if (target === 0) this.releaseEntry(entry.asset.id, entry);
    };

    if (duration === 0 || startVolume === target) {
      if (target > 0 && !this.isPlaying(entry)) {
        void entry.handle.play().catch(error => this.onError?.(entry.asset.id, error));
      }
      finish();
      return;
    }

    const tick: FrameRequestCallback = timestamp => {
      const elapsed = Math.max(0, timestamp - startTime);
      const progress = Math.min(1, elapsed / duration);
      entry.volume = startVolume + (target - startVolume) * progress;
      entry.handle.setVolume(entry.volume);
      if (progress >= 1) {
        finish();
      } else {
        entry.frame = this.requestFrame(tick);
      }
    };

    if (startVolume === 0 && target > 0) {
      void entry.handle.play().catch(error => {
        this.onError?.(entry.asset.id, error);
        this.releaseEntry(entry.asset.id, entry);
      });
    }
    entry.frame = this.requestFrame(tick);
  }

  private isPlaying(entry: ActiveAudio): boolean {
    return entry.volume > 0;
  }

  private releaseEntry(id: string, entry: ActiveAudio): void {
    if (entry.persistent) {
      if (this.active.get(id) !== entry) return;
      this.active.delete(id);
    } else {
      if (!this.activeEffects.has(entry)) return;
      this.activeEffects.delete(entry);
    }
    this.disposeEntry(entry);
  }

  private disposeEntry(entry: ActiveAudio): void {
    if (entry.frame !== null) this.cancelFrame(entry.frame);
    entry.handle.pause();
    entry.handle.dispose();
    entry.frame = null;
  }
}
