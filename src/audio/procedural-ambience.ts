export type ProceduralAmbienceScene = 'home-interior' | 'home-veranda' | 'residential-lane' | 'green-path' | 'lakeside';

export function resolveHomeAmbienceScene(roomId: string): ProceduralAmbienceScene {
  return roomId === 'veranda' ? 'home-veranda' : 'home-interior';
}

export function resolveLocationAmbienceScene(locationId: string): ProceduralAmbienceScene | null {
  if (locationId === 'lane') return 'residential-lane';
  if (locationId === 'green-path') return 'green-path';
  if (locationId === 'lake') return 'lakeside';
  return null;
}

type SceneGraph = {
  gain: GainNode;
  nodes: AudioNode[];
  sources: AudioScheduledSourceNode[];
  timer: number | null;
};

/**
 * A small, dependency-free ambience sketch made from Web Audio oscillators and
 * filtered noise. These are intentionally synthetic placeholders, not field
 * recordings. Outdoor scenes are nature-only: soft leaves/wind and sparse birds.
 * Reserve gentle water textures for authored stream and lakeside locations.
 */
export class ProceduralAmbiencePlayer {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private currentScene: ProceduralAmbienceScene | null = null;
  private active: SceneGraph | null = null;
  private unlocked = false;
  private suspended = false;
  private volume = 0.65;
  private period: 'morning' | 'afternoon' | 'evening' | 'night' = 'morning';
  private disposed = false;

  setVolume(value: number): void {
    this.volume = Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
    if (this.master && this.context) {
      this.master.gain.setTargetAtTime(this.volume, this.context.currentTime, 0.08);
      if (this.volume > 0 && !this.active && this.unlocked && !this.suspended) this.transitionTo(this.currentScene);
    }
  }

  setPeriod(period: string): void {
    const normalized = period.toLowerCase();
    const next = normalized.includes('morning') ? 'morning' : normalized.includes('afternoon') ? 'afternoon' : normalized.includes('evening') ? 'evening' : 'night';
    if (this.period === next) return;
    this.period = next;
    if (this.active && this.currentScene !== 'home-interior') {
      this.clearSceneTimers(this.active);
      this.scheduleBirdChirp(this.active);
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
    const graph: SceneGraph = { gain, nodes, sources, timer: null };
    const noise = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
    const channel = noise.getChannelData(0);
    for (let i = 0; i < channel.length; i++) channel[i] = Math.random() * 2 - 1;

    const addNoise = (kind: 'fan' | 'leaves' | 'water'): void => {
      const source = context.createBufferSource();
      source.buffer = noise;
      source.loop = true;
      const filter = context.createBiquadFilter();
      const layerGain = context.createGain();
      filter.type = kind === 'leaves' ? 'highpass' : 'lowpass';
      filter.frequency.value = kind === 'fan' ? 260 : kind === 'water' ? 720 : 1150;
      filter.Q.value = 0.45;
      layerGain.gain.value = kind === 'fan' ? 0.12 : kind === 'water' ? 0.018 : 0.026;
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
      // Outdoor scenes stay nature-led; water is only used at authored water locations.
      addNoise('leaves');
      const breeze = context.createOscillator();
      const breezeDepth = context.createGain();
      breeze.type = 'sine';
      breeze.frequency.value = 0.075;
      breezeDepth.gain.value = 0.009;
      breeze.connect(breezeDepth);
      breezeDepth.connect(gain.gain);
      breeze.start();
      sources.push(breeze);
      nodes.push(breezeDepth);
      if (scene === 'green-path' || scene === 'lakeside') addNoise('water');
      this.scheduleBirdChirp(graph);
    }
    return graph;
  }

  /** Morning gets gentle, more frequent songbird motifs; later periods are sparse. */
  private scheduleBirdChirp(graph: SceneGraph): void {
    if (this.suspended || this.disposed) return;
    const context = this.context;
    if (!context) return;
    const chirp = (): void => {
      if (this.suspended || this.disposed || this.active !== graph) return;
      const peafowlAccent = this.period !== 'night' && Math.random() < (this.period === 'morning' ? 0.035 : 0.16);
      try {
        const cue = peafowlAccent ? [920, 760, 610] : [2050 + Math.random() * 450, 2450 + Math.random() * 420];
        cue.forEach((pitch, index) => {
          const noteStart = context.currentTime + 0.02 + index * (peafowlAccent ? 0.19 : 0.12);
          const oscillator = context.createOscillator();
          const envelope = context.createGain();
          oscillator.type = 'sine';
          oscillator.frequency.setValueAtTime(pitch, noteStart);
          if (!peafowlAccent) oscillator.frequency.exponentialRampToValueAtTime(pitch * (1.12 + Math.random() * 0.18), noteStart + 0.08);
          envelope.gain.setValueAtTime(0.0001, noteStart);
          envelope.gain.exponentialRampToValueAtTime(peafowlAccent ? 0.006 : 0.009, noteStart + 0.025);
          envelope.gain.exponentialRampToValueAtTime(0.0001, noteStart + (peafowlAccent ? 0.16 : 0.19));
          oscillator.connect(envelope); envelope.connect(graph.gain);
          oscillator.start(noteStart); oscillator.stop(noteStart + (peafowlAccent ? 0.18 : 0.21));
          graph.sources.push(oscillator); graph.nodes.push(envelope);
          oscillator.addEventListener('ended', () => {
            graph.sources = graph.sources.filter(source => source !== oscillator);
            graph.nodes = graph.nodes.filter(node => node !== envelope);
            try { oscillator.disconnect(); } catch { /* Already disconnected. */ }
            try { envelope.disconnect(); } catch { /* Already disconnected. */ }
          }, { once: true });
        });
      } catch { /* Ignore an individual bird accent failure. */ }
      const delay = this.period === 'morning' ? 9000 + Math.random() * 7000
        : this.period === 'afternoon' ? 42000 + Math.random() * 42000
        : this.period === 'evening' ? 55000 + Math.random() * 65000
        : 120000 + Math.random() * 120000;
      graph.timer = window.setTimeout(chirp, delay);
    };
    graph.timer = window.setTimeout(chirp, this.period === 'morning' ? 2500 + Math.random() * 3500 : 12000 + Math.random() * 18000);
  }
  private clearSceneTimers(graph: SceneGraph | null): void {
    if (!graph) return;
    if (graph.timer !== null) window.clearTimeout(graph.timer);
    graph.timer = null;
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
