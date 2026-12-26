import {
  applyCutsceneStep,
  resolveCutscene,
  type CutsceneDefinition,
  type CutsceneState,
  type CutsceneStep
} from './cutscene';

export type CutsceneAdapter = {
  render: (state: CutsceneState) => void;
  animate?: (step: Extract<CutsceneStep, { type: 'move' | 'camera' }>) => Promise<void>;
  cancelAnimations?: () => void;
};

export type CutscenePlayback = {
  done: Promise<CutsceneState>;
  skip: () => void;
};

/**
 * Plays authored timeline steps while keeping the final state deterministic.
 * The adapter owns visual rendering; the timeline owns story/world state.
 * Calling skip interrupts waits/animations and commits the exact same final
 * state that natural completion would produce.
 */
export function playCutscene(
  definition: CutsceneDefinition,
  adapter: CutsceneAdapter,
  initial: CutsceneState
): CutscenePlayback {
  let skipRequested = false;
  let resolveSkip!: () => void;
  const skipSignal = new Promise<void>(resolve => { resolveSkip = resolve; });
  let current = initial;

  const wait = async (durationMs: number): Promise<void> => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    await Promise.race([
      new Promise<void>(resolve => { timer = setTimeout(resolve, Math.max(0, durationMs)); }),
      skipSignal
    ]);
    if (timer !== undefined) clearTimeout(timer);
  };

  const done = (async (): Promise<CutsceneState> => {
    adapter.render(current);
    for (const step of definition.steps) {
      if (skipRequested) break;
      if (step.type === 'wait') {
        await wait(step.durationMs);
      } else if ((step.type === 'move' || step.type === 'camera') && adapter.animate) {
        await Promise.race([adapter.animate(step), skipSignal]);
      }
      if (skipRequested) break;
      current = applyCutsceneStep(current, step);
      adapter.render(current);
    }
    const finalState = resolveCutscene(definition, initial);
    current = finalState;
    adapter.render(finalState);
    return finalState;
  })();

  return {
    done,
    skip: () => {
      if (skipRequested) return;
      skipRequested = true;
      adapter.cancelAnimations?.();
      resolveSkip();
    }
  };
}
