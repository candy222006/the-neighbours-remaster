/**
 * Short, restrained doorway transition for moving between connected rooms.
 * The room state changes only after the outgoing scene has cleared, so the
 * player never sees the destination content underneath the previous room.
 */
const activeTransitions = new WeakMap<HTMLElement, Animation>();

export function animateRoomTransition(
  container: HTMLElement,
  renderDestination: () => void,
  direction: 1 | -1 = 1
): void {
  activeTransitions.get(container)?.cancel();
  activeTransitions.delete(container);

  const prefersReducedMotion = typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || typeof container.animate !== 'function') {
    container.classList.remove('is-room-transitioning');
    renderDestination();
    return;
  }

  container.classList.add('is-room-transitioning');
  const outgoing = container.animate(
    [
      { opacity: 1, transform: 'translateX(0)' },
      { opacity: 0, transform: 'translateX(' + (direction * 18) + 'px)' }
    ],
    { duration: 145, easing: 'ease-in', fill: 'forwards' }
  );
  activeTransitions.set(container, outgoing);

  outgoing.onfinish = () => {
    if (activeTransitions.get(container) !== outgoing) return;
    renderDestination();
    const incoming = container.animate(
      [
        { opacity: 0, transform: 'translateX(' + (direction * -14) + 'px)' },
        { opacity: 1, transform: 'translateX(0)' }
      ],
      { duration: 230, easing: 'ease-out', fill: 'forwards' }
    );
    activeTransitions.set(container, incoming);
    incoming.onfinish = () => {
      if (activeTransitions.get(container) !== incoming) return;
      container.classList.remove('is-room-transitioning');
      incoming.cancel();
      activeTransitions.delete(container);
    };
  };
}
