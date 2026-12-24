export type BackgroundKey = 'arrival' | 'veranda' | 'living-room' | 'morning-lane' | 'shop' | 'tea-stall' | 'ananya-garden' | 'green-path' | 'town-square' | 'meera-studio' | 'market-street';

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
  day?: string;
  period?: string;
  next?: string;
  choices?: Choice[];
};

export type Story = Record<string, Beat>;
