import type { CutsceneDefinition } from './cutscene';

export const ARRIVAL_CUTSCENE: CutsceneDefinition = {
  id: 'arrival-cinematic',
  steps: [
    { type: 'background', key: 'arrival' },
    { type: 'ambient', effect: 'breeze' },
    { type: 'caption', text: 'The road grows quieter beneath the rain trees.' },
    { type: 'wait', durationMs: 950 },
    { type: 'caption', text: 'A pressure cooker whistles somewhere behind a compound wall.' },
    { type: 'wait', durationMs: 950 },
    { type: 'caption', text: 'Beyond the old gate, the veranda is waiting.' },
    { type: 'wait', durationMs: 750 },
    { type: 'flag', value: 'arrival-cutscene-seen' }
  ]
};
