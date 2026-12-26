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

export const ANANYA_FIRST_MEETING_CUTSCENE: CutsceneDefinition = {
  id: 'ananya-first-meeting',
  steps: [
    { type: 'background', key: 'ananya-garden' },
    { type: 'ambient', effect: 'breeze' },
    { type: 'camera', x: 0, y: 0, zoom: 1.025, durationMs: 480 },
    { type: 'character', id: 'ananya', visible: true, expression: 'curious', pose: 'carrying', x: 82, y: 23 },
    { type: 'caption', text: 'A woman shifts a parcel of potting mix against her hip.' },
    { type: 'wait', durationMs: 450 },
    { type: 'move', id: 'ananya', x: 67, y: 23, durationMs: 720 },
    { type: 'camera', x: -2.5, y: 0.5, zoom: 1.105, durationMs: 620 },
    { type: 'caption', text: 'She notices you and turns with a quick, familiar smile.' },
    { type: 'character', id: 'ananya', visible: true, expression: 'warm', pose: 'standing' },
    { type: 'wait', durationMs: 700 },
    { type: 'camera', x: 0, y: 0, zoom: 1, durationMs: 420 },
    { type: 'flag', value: 'ananya-first-meeting-cutscene-seen' }
  ]
};
