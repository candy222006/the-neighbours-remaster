export type BackgroundKey = 'arrival' | 'veranda' | 'living-room';

export type Choice = {
  label: string;
  next: string;
};

export type Beat = {
  speaker: string;
  text: string;
  background: BackgroundKey;
  next?: string;
  choices?: Choice[];
};

export type Story = Record<string, Beat>;
