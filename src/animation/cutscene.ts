export type CutsceneCharacter = {
  id: string;
  visible: boolean;
  expression: string;
  pose: string;
  x: number;
  y: number;
};

export type CutsceneCamera = { x: number; y: number; zoom: number };

export type CutsceneState = {
  background: string;
  camera: CutsceneCamera;
  ambient: string;
  characters: Record<string, CutsceneCharacter>;
  captions: string[];
  flags: string[];
  elapsedMs: number;
};

export type CutsceneStep =
  | { type: 'background'; key: string }
  | { type: 'ambient'; effect: string }
  | { type: 'character'; id: string; visible: boolean; expression?: string; pose?: string; x?: number; y?: number }
  | { type: 'move'; id: string; x: number; y: number; durationMs: number }
  | { type: 'camera'; x: number; y: number; zoom: number; durationMs: number }
  | { type: 'caption'; text: string }
  | { type: 'flag'; value: string }
  | { type: 'wait'; durationMs: number };

export type CutsceneDefinition = {
  id: string;
  steps: CutsceneStep[];
};

export const EMPTY_CUTSCENE_STATE: CutsceneState = {
  background: '',
  camera: { x: 0, y: 0, zoom: 1 },
  ambient: 'none',
  characters: {},
  captions: [],
  flags: [],
  elapsedMs: 0
};

export function applyCutsceneStep(state: CutsceneState, step: CutsceneStep): CutsceneState {
  switch (step.type) {
    case 'background':
      return { ...state, background: step.key };
    case 'ambient':
      return { ...state, ambient: step.effect };
    case 'character': {
      const current = state.characters[step.id] ?? {
        id: step.id, visible: false, expression: 'neutral', pose: 'standing', x: 50, y: 50
      };
      return {
        ...state,
        characters: {
          ...state.characters,
          [step.id]: {
            ...current,
            visible: step.visible,
            expression: step.expression ?? current.expression,
            pose: step.pose ?? current.pose,
            x: step.x ?? current.x,
            y: step.y ?? current.y
          }
        }
      };
    }
    case 'move': {
      const current = state.characters[step.id];
      if (!current) return state;
      return {
        ...state,
        characters: {
          ...state.characters,
          [step.id]: { ...current, x: step.x, y: step.y }
        },
        elapsedMs: state.elapsedMs + step.durationMs
      };
    }
    case 'camera':
      return { ...state, camera: { x: step.x, y: step.y, zoom: step.zoom }, elapsedMs: state.elapsedMs + step.durationMs };
    case 'caption':
      return { ...state, captions: [...state.captions, step.text] };
    case 'flag':
      return { ...state, flags: state.flags.includes(step.value) ? state.flags : [...state.flags, step.value] };
    case 'wait':
      return { ...state, elapsedMs: state.elapsedMs + step.durationMs };
  }
}

/**
 * Resolves the authored end state without wall-clock timing. The same reducer
 * powers natural completion and Skip, so both paths produce identical state.
 */
export function resolveCutscene(
  definition: CutsceneDefinition,
  initial: CutsceneState = EMPTY_CUTSCENE_STATE
): CutsceneState {
  return definition.steps.reduce(applyCutsceneStep, initial);
}
