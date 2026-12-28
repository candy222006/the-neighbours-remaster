import type { CutsceneCharacter } from './cutscene';

export type CharacterStageAssets = Record<string, string>;

function clampPercent(value: number): number {
  return Math.min(100, Math.max(0, Number.isFinite(value) ? value : 50));
}

/**
 * Reconcile the visible actors in an authored cutscene with a reusable stage.
 * Existing nodes are updated in place so movement transitions are not reset
 * when a caption or another timeline step is rendered.
 */
export function renderCharacterStage(
  container: HTMLElement,
  characters: Record<string, CutsceneCharacter>,
  assets: CharacterStageAssets
): void {
  const visibleIds = new Set<string>();

  for (const actor of Object.values(characters)) {
    const asset = assets[actor.id];
    if (!actor.visible || !asset) continue;

    visibleIds.add(actor.id);
    let frame = Array.from(container.children).find(
      child => child instanceof HTMLElement && child.dataset.stageCharacter === actor.id
    ) as HTMLElement | undefined;

    if (!frame) {
      frame = document.createElement('figure');
      frame.className = 'cutscene-stage-character';
      frame.dataset.stageCharacter = actor.id;
      const image = document.createElement('img');
      image.draggable = false;
      image.loading = 'eager';
      frame.append(image);
      container.append(frame);
    }

    const image = frame.querySelector('img');
    if (image) {
      if (image.getAttribute('src') !== asset) image.src = asset;
      image.alt = actor.id.replace(/-/g, ' ') + ' in ' + actor.pose + ' pose';
    }

    frame.hidden = false;
    frame.dataset.expression = actor.expression;
    frame.dataset.pose = actor.pose;
    frame.style.left = clampPercent(actor.x) + '%';
    frame.style.bottom = clampPercent(actor.y) + '%';
  }

  for (const child of Array.from(container.children)) {
    if (!(child instanceof HTMLElement)) continue;
    if (!visibleIds.has(child.dataset.stageCharacter ?? '')) child.hidden = true;
  }
}

export function getCharacterStageActor(container: HTMLElement, id: string): HTMLElement | null {
  return Array.from(container.children).find(
    child => child instanceof HTMLElement && child.dataset.stageCharacter === id
  ) as HTMLElement | undefined ?? null;
}

export function clearCharacterStage(container: HTMLElement): void {
  container.replaceChildren();
}
