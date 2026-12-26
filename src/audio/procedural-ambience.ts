export type ProceduralAmbienceScene = 'home-interior' | 'home-veranda' | 'residential-lane';

export function resolveHomeAmbienceScene(roomId: string): ProceduralAmbienceScene {
  return roomId === 'veranda' ? 'home-veranda' : 'home-interior';
}

export function resolveLocationAmbienceScene(locationId: string): ProceduralAmbienceScene | null {
  return locationId === 'lane' ? 'residential-lane' : null;
}

type SceneGraph = {
  gain: GainNode;
  nodes: AudioNode[];
  sources: AudioScheduledSourceNode[];
  timers: number[];
};

/**
 * A small, dependency-free ambience sketch made from Web Audio oscillators and
 * filtered noise. These are intentionally synthetic placeholders, not field
 * recordings. Keep their level low; replace them with auditioned local assets
 * when the sound team has approved recordings.
 */
export class ProceduralAmbiencePlayer {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private currentScene: ProceduralAmbienceScene | null = null;
  private active: SceneGraph | null = null;
  private unlocked = false;
  private suspended = false;
  private volume = 0.65;
  private disposed = false;

  setVolume(value: number): void {
    this.volume = Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
    if (this.master && this.context) {
      this.master.gain.setTargetAtTime(this.volume, this.context.currentTime, 0.08);
      if (this.volume > 0 && !this.active && this.unlocked && !this.suspended) this.transitionTo(this.currentScene);
    }
  }

  setScene(scene: ProceduralAmbienceScene | null): void {
    if (this.disposed || this.currentScene === scene) return;
    this.currentScene = scene;
    if (!this.unlocked || this.suspended) return;
    this.transitionTo(scene);
  }

  /** Call synchronously from a pointer/key gesture; never autoplay on load. */
  unlockFromUserGesture(): void {
    if (this.disposed) return;
    try {
      if (!this.context) {
        const Context = window.AudioContext;
        if (!Context) return;
        this.context = new Context();
        this.master = this.context.createGain();
        this.master.gain.value = this.volume;
        this.master.connect(this.context.destination);
      }
      this.unlocked = true;
      this.suspended = false;
      void this.context.resume().then(() => this.transitionTo(this.currentScene)).catch(() => { /* Audio may be unavailable in this host. */ });
    } catch {
      // Unsupported or unavailable audio must never interrupt gameplay.
    }
  }

  suspend(): void {
    if (!this.context || this.suspended || this.disposed) return;
    this.suspended = true;
    this.clearSceneTimers(this.active);
    void this.context.suspend();
  }

  resumeFromUserGesture(): void {
    this.unlockFromUserGesture();
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.clearSceneTimers(this.active);
    this.stopGraph(this.active);
    this.active = null;
    this.currentScene = null;
    if (this.context) void this.context.close();
    this.context = null;
    this.master = null;
  }

  private transitionTo(scene: ProceduralAmbienceScene | null): void {
    if (!this.context || !this.master || this.suspended || this.disposed) return;
    const previous = this.active;
    this.active = null;
    if (previous) {
      previous.gain.gain.cancelScheduledValues(this.context.currentTime);
      previous.gain.gain.setTargetAtTime(0, this.context.currentTime, 0.22);
      window.setTimeout(() => this.stopGraph(previous), 1100);
    }
    if (!scene || this.volume <= 0) return;
    try {
      const graph = this.createScene(scene);
      graph.gain.gain.value = 0;
      graph.gain.connect(this.master);
      graph.gain.gain.setTargetAtTime(1, this.context.currentTime, 0.35);
      this.active = graph;
    } catch {
      // A failed audio node should degrade to silence, not break the game.
    }
  }

  private createScene(scene: ProceduralAmbienceScene): SceneGraph {
    const context = this.context!;
    const gain = context.createGain();
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    const timers: number[] = [];
    const graph = { gain, nodes, sources, timers };
    const noise = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
    const channel = noise.getChannelData(0);
    for (let i = 0; i < channel.length; i++) channel[i] = Math.random() * 2 - 1;

    const addNoise = (kind: 'fan' | 'lane' | 'leaves'): void => {
      const source = context.createBufferSource();
      source.buffer = noise;
      source.loop = true;
      const filter = context.createBiquadFilter();
      const layerGain = context.createGain();
      filter.type = kind === 'leaves' ? 'highpass' : 'lowpass';
      filter.frequency.value = kind === 'fan' ? 260 : kind === 'leaves' ? 950 : 520;
      filter.Q.value = 0.45;
      layerGain.gain.value = kind === 'fan' ? 0.12 : kind === 'leaves' ? 0.035 : 0.065;
      source.connect(filter);
      filter.connect(layerGain);
      layerGain.connect(gain);
      source.start();
      sources.push(source);
      nodes.push(filter, layerGain);
    };

    if (scene === 'home-interior') {
      addNoise('fan');
      const hum = context.createOscillator();
      const humGain = context.createGain();
      hum.type = 'sine';
      hum.frequency.value = 50;
      humGain.gain.value = 0.009;
      hum.connect(humGain);
      humGain.connect(gain);
      hum.start();
      sources.push(hum);
      nodes.push(humGain);
      const pulse = context.createOscillator();
      const pulseGain = context.createGain();
      pulse.frequency.value = 0.22;
      pulseGain.gain.value = 0.018;
      pulse.connect(pulseGain);
      pulseGain.connect(gain.gain);
      pulse.start();
      sources.push(pulse);
      nodes.push(pulseGain);
    } else {
      addNoise('lane');
      addNoise('leaves');
      this.scheduleBirdChirp(graph, scene === 'home-veranda' ? 5000 : 8500);
    }
    return graph;
  }

  private scheduleBirdChirp(graph: SceneGraph, intervalMs: number): void {
    if (this.suspended || this.disposed || this.active !== graph) return;
    const context = this.context;
    if (!context) return;
    const chirp = (): void => {
      if (this.suspended || this.disposed || this.active !== graph) return;
      try {
        const start = context.currentTime + 0.02;
        const oscillator = context.createOscillator();
        const envelope = context.createGain();
        oscillator.type = 'sine';
        const pitch = 2050 + Math.random() * 450;
        oscillator.frequency.setValueAtTime(pitch, start);
        oscillator.frequency.exponentialRampToValueAtTime(pitch * 1.34, start + 0.09);
        oscillator.frequency.exponentialRampToValueAtTime(pitch * 0.92, start + 0.2);
        envelope.gain.setValueAtTime(0.0001, start);
        envelope.gain.exponentialRampToValueAtTime(0.012, start + 0.025);
        envelope.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
        oscillator.connect(envelope);
        envelope.connect(graph.gain);
        oscillator.start(start);
        oscillator.stop(start + 0.24);
        graph.sources.push(oscillator);
        graph.nodes.push(envelope);
      } catch {
        // Ignore an individual chirp failure.
      }
      const delay = intervalMs + Math.random() * intervalMs * 0.75;
      graph.timers.push(window.setTimeout(chirp, delay));
    };
    graph.timers.push(window.setTimeout(chirp, 1800 + Math.random() * 1800));
  }

  private clearSceneTimers(graph: SceneGraph | null): void {
    if (!graph) return;
    for (const timer of graph.timers) window.clearTimeout(timer);
    graph.timers.length = 0;
  }

  private stopGraph(graph: SceneGraph | null): void {
    if (!graph) return;
    this.clearSceneTimers(graph);
    for (const source of graph.sources) {
      try { source.stop(); } catch { /* Already stopped. */ }
      try { source.disconnect(); } catch { /* Already disconnected. */ }
    }
    for (const node of graph.nodes) {
      try { node.disconnect(); } catch { /* Already disconnected. */ }
    }
    try { graph.gain.disconnect(); } catch { /* Already disconnected. */ }
  }
}
