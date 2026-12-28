export type PortraitCharacterKey = 'ananya' | 'meera' | 'devika';

export type PortraitMotionProfile = {
  eyeLeft: number;
  eyeRight: number;
  eyeTop: number;
  eyeWidth: number;
  eyeHeight: number;
  mouthLeft: number;
  mouthTop: number;
  mouthWidth: number;
  mouthHeight: number;
  skinTone: string;
};

export const portraitMotionProfiles: Record<PortraitCharacterKey, PortraitMotionProfile> = {
  // Anchors are calibrated against the approved master portraits, not a shared generic face.
  ananya: {
    eyeLeft: 40, eyeRight: 59, eyeTop: 19.5, eyeWidth: 11.5, eyeHeight: 3.2,
    mouthLeft: 50.5, mouthTop: 34.2, mouthWidth: 11.5, mouthHeight: 2.6,
    skinTone: '#c68e75'
  },
  meera: {
    eyeLeft: 42.5, eyeRight: 58.5, eyeTop: 20.2, eyeWidth: 11, eyeHeight: 3.1,
    mouthLeft: 51, mouthTop: 33.1, mouthWidth: 11, mouthHeight: 2.5,
    skinTone: '#b97f65'
  },
  devika: {
    eyeLeft: 46.5, eyeRight: 61.5, eyeTop: 23.1, eyeWidth: 10.5, eyeHeight: 3,
    mouthLeft: 54, mouthTop: 34.8, mouthWidth: 10.5, mouthHeight: 2.5,
    skinTone: '#c18b73'
  }
};

export function applyPortraitMotion(frame: HTMLElement, character: PortraitCharacterKey): void {
  const profile = portraitMotionProfiles[character];
  frame.dataset.character = character;
  frame.style.setProperty('--eye-left', profile.eyeLeft + '%');
  frame.style.setProperty('--eye-right', profile.eyeRight + '%');
  frame.style.setProperty('--eye-top', profile.eyeTop + '%');
  frame.style.setProperty('--eye-width', profile.eyeWidth + '%');
  frame.style.setProperty('--eye-height', profile.eyeHeight + '%');
  frame.style.setProperty('--mouth-left', profile.mouthLeft + '%');
  frame.style.setProperty('--mouth-top', profile.mouthTop + '%');
  frame.style.setProperty('--mouth-width', profile.mouthWidth + '%');
  frame.style.setProperty('--mouth-height', profile.mouthHeight + '%');
  frame.style.setProperty('--skin-tone', profile.skinTone);
}

/**
 * Schedule irregular blinks instead of a perfectly repeating CSS loop.
 * The timer pauses when the page is hidden and respects reduced-motion settings.
 */
export function startNaturalBlink(frame: HTMLElement): () => void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => undefined;

  let active = true;
  let nextBlink = 0;
  let closeBlink = 0;

  const clearTimers = (): void => {
    window.clearTimeout(nextBlink);
    window.clearTimeout(closeBlink);
  };

  const schedule = (): void => {
    if (!active || document.hidden) return;
    nextBlink = window.setTimeout(() => {
      if (!active || document.hidden) return;
      frame.classList.add('is-blinking');
      closeBlink = window.setTimeout(() => {
        frame.classList.remove('is-blinking');
        schedule();
      }, 115);
    }, 3600 + Math.random() * 3400);
  };

  const onVisibilityChange = (): void => {
    clearTimers();
    frame.classList.remove('is-blinking');
    if (!document.hidden) schedule();
  };

  document.addEventListener('visibilitychange', onVisibilityChange);
  schedule();

  return () => {
    active = false;
    clearTimers();
    frame.classList.remove('is-blinking');
    document.removeEventListener('visibilitychange', onVisibilityChange);
  };
}
