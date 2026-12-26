export type UiSound = 'click' | 'toggle' | 'panel';

/**
 * Tiny offline interface sounds synthesized with Web Audio.
 * Create/resume the context only after a real user gesture; no autoplay.
 */
export class UiSoundPlayer {
  private context: AudioContext | null = null;

  unlock(): void {
    if (typeof window === 'undefined' || !('AudioContext' in window)) return;
    this.context ??= new AudioContext();
    if (this.context.state === 'suspended') void this.context.resume().catch(() => undefined);
  }

  play(sound: UiSound, volume = 0.65): void {
    const context = this.context;
    if (!context || volume <= 0) return;
    if (context.state !== 'running') {
      void context.resume().then(() => {
        if (this.context === context && context.state === 'running') this.render(sound, volume);
      }).catch(() => undefined);
      return;
    }
    this.render(sound, volume);
  }

  private render(sound: UiSound, volume: number): void {
    const context = this.context;
    if (!context || context.state !== 'running') return;
    const now = context.currentTime;
    const level = Math.min(1, Math.max(0, volume)) * 0.18;

    if (sound === 'click') {
      this.tone(620, 390, 0.075, level, 'triangle', now);
      return;
    }
    if (sound === 'toggle') {
      this.tone(520, 690, 0.11, level * 0.72, 'sine', now);
      this.tone(760, 920, 0.085, level * 0.5, 'sine', now + 0.045);
      return;
    }

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(190, now);
    oscillator.frequency.exponentialRampToValueAtTime(720, now + 0.16);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(850, now);
    filter.frequency.exponentialRampToValueAtTime(2400, now + 0.16);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, level * 0.8), now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
    oscillator.connect(filter).connect(gain).connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.2);
  }

  dispose(): void {
    if (this.context) void this.context.close().catch(() => undefined);
    this.context = null;
  }

  private tone(
    startFrequency: number,
    endFrequency: number,
    duration: number,
    volume: number,
    type: OscillatorType,
    startAt: number
  ): void {
    const context = this.context;
    if (!context) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(startFrequency, startAt);
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, startAt + duration);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), startAt + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + duration + 0.01);
  }
}
