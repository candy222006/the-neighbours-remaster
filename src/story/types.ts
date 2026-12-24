export type BackgroundKey = 'arrival' | 'veranda' | 'living-room' | 'morning-lane' | 'shop' | 'tea-stall' | 'ananya-garden';

export type AmbientEffect = 'none' | 'breeze' | 'rain' | 'steam';

export type Choice = {
  label: string;
  next: string;
};

export type Beat = {
  speaker: string;
  text: string;
  background: BackgroundKey;
  effect?: AmbientEffect;
  next?: string;
  choices?: Choice[];
};

export type Story = Record<string, Beat>;
