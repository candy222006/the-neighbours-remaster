import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/animation/room-transition.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText;
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
const { animateRoomTransition } = await import(moduleUrl);

function makeContainer() {
  const classes = new Set();
  const animations = [];
  return {
    classList: {
      add: value => classes.add(value),
      remove: value => classes.delete(value),
      contains: value => classes.has(value)
    },
    animations,
    animate(frames, options) {
      const animation = { frames, options, onfinish: null, cancelled: false, cancel() { this.cancelled = true; } };
      animations.push(animation);
      return animation;
    }
  };
}

test('doorway transition animates out, changes the room, then animates in', () => {
  const container = makeContainer();
  let destinationRendered = false;
  animateRoomTransition(container, () => { destinationRendered = true; });

  assert.equal(container.animations.length, 1);
  assert.equal(destinationRendered, false);
  assert.equal(container.classList.contains('is-room-transitioning'), true);
  assert.equal(container.animations[0].options.duration, 145);

  container.animations[0].onfinish();
  assert.equal(destinationRendered, true);
  assert.equal(container.animations.length, 2);
  assert.equal(container.animations[1].options.duration, 230);

  container.animations[1].onfinish();
  assert.equal(container.classList.contains('is-room-transitioning'), false);
  assert.equal(container.animations[1].cancelled, true);
});

test('reduced-motion preference changes rooms immediately without animation', () => {
  const originalWindow = globalThis.window;
  globalThis.window = { matchMedia: () => ({ matches: true }) };
  try {
    const container = makeContainer();
    let destinationRendered = false;
    animateRoomTransition(container, () => { destinationRendered = true; });
    assert.equal(destinationRendered, true);
    assert.equal(container.animations.length, 0);
    assert.equal(container.classList.contains('is-room-transitioning'), false);
  } finally {
    globalThis.window = originalWindow;
  }
});

test('a newer doorway transition cancels the previous outgoing animation', () => {
  const container = makeContainer();
  animateRoomTransition(container, () => {});
  const first = container.animations[0];
  animateRoomTransition(container, () => {}, -1);
  assert.equal(first.cancelled, true);
  assert.equal(container.animations.length, 2);
  assert.equal(container.animations[1].frames[1].transform, 'translateX(-18px)');
});
