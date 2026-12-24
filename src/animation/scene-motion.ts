import { animate, stagger } from 'animejs';

type CancellableAnimation = { cancel: () => unknown };

let activeAnimations: CancellableAnimation[] = [];

function clearSceneAnimations(): void {
  for (const animation of activeAnimations) animation.cancel();
  activeAnimations = [];
}

/**
 * Orchestrate one restrained entrance for a new dialogue beat.
 * Ambient loops and portrait blinking remain in their dedicated CSS/module layers.
 */
export function animateSceneEntrance(
  character: HTMLElement | null,
  panel: HTMLElement | null,
  dialogue: HTMLElement,
  choices: HTMLElement
): void {
  clearSceneAnimations();

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if (character) {
    activeAnimations.push(animate(character, {
      opacity: [0, 1],
      duration: 480,
      ease: 'outCubic'
    }));
  }

  if (panel) {
    activeAnimations.push(animate(panel, {
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 360,
      ease: 'outQuad'
    }));
  }

  activeAnimations.push(animate(dialogue, {
    opacity: [0, 1],
    duration: 280,
    delay: 90,
    ease: 'outQuad'
  }));

  const buttons = Array.from(choices.children).filter(
    (element): element is HTMLElement => element instanceof HTMLElement
  );
  if (buttons.length) {
    activeAnimations.push(animate(buttons, {
      opacity: [0, 1],
      translateY: [7, 0],
      delay: stagger(55),
      duration: 260,
      ease: 'outQuad'
    }));
  }
}
