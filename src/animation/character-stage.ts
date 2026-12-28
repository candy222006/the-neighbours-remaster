import type { CutsceneCharacter } from './cutscene';
import { applyPortraitMotion, startNaturalBlink, type PortraitCharacterKey } from './portrait-motion';

export type CharacterStageAssets = Record<string, string>;

const blinkStops = new Map<HTMLElement, () => void>();
const portraitKeys = new Set<PortraitCharacterKey>(['ananya', 'meera', 'devika']);

function clampPercent(value: number): number {
  return Math.min(100, Math.max(0, Number.isFinite(value) ? value : 50));
}

function stopBlink(frame: HTMLElement): void {
  blinkStops.get(frame)?.();
  blinkStops.delete(frame);
}

/**
 * Reconcile visible actors by stable character ID. Existing nodes are updated
 * in place so caption renders do not reset movement or facial idle animation.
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
      const motion = document.createElement('div');
      motion.className = 'portrait-motion';
      motion.setAttribute('aria-hidden', 'true');
      const left = document.createElement('span');
      left.className = 'portrait-eyelid portrait-eyelid-left';
      const right = document.createElement('span');
      right.className = 'portrait-eyelid portrait-eyelid-right';
      motion.append(left, right);
      frame.append(image, motion);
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

    if (portraitKeys.has(actor.id as PortraitCharacterKey) && !blinkStops.has(frame)) {
      applyPortraitMotion(frame, actor.id as PortraitCharacterKey);
      blinkStops.set(frame, startNaturalBlink(frame));
    }
  }

  for (const child of Array.from(container.children)) {
    if (!(child instanceof HTMLElement)) continue;
    if (!visibleIds.has(child.dataset.stageCharacter ?? '')) {
      stopBlink(child);
      child.hidden = true;
    }
  }
}

export function getCharacterStageActor(container: HTMLElement, id: string): HTMLElement | null {
  return Array.from(container.children).find(
    child => child instanceof HTMLElement && child.dataset.stageCharacter === id
  ) as HTMLElement | undefined ?? null;
}

export function clearCharacterStage(container: HTMLElement): void {
  for (const child of Array.from(container.children)) {
    if (child instanceof HTMLElement) stopBlink(child);
  }
  container.replaceChildren();
}
