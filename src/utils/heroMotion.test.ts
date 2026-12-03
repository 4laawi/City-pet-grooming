import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  computeParallaxOffset,
  normalizePointerPosition,
} from './heroMotion';

test('clamp constrains values to bounds and guards NaN', () => {
  assert.equal(clamp(1.8, -1, 1), 1);
  assert.equal(clamp(-2.5, -1, 1), -1);
  assert.equal(clamp(0.4, -1, 1), 0.4);
  assert.equal(clamp(Number.NaN, -1, 1), 0);
});

test('normalizePointerPosition maps stage corners and center cleanly', () => {
  const bounds = { left: 100, top: 200, width: 600, height: 400 };

  assert.deepEqual(normalizePointerPosition(400, 400, bounds), { x: 0, y: 0 });
  assert.deepEqual(normalizePointerPosition(700, 600, bounds), { x: 1, y: 1 });
  assert.deepEqual(normalizePointerPosition(100, 200, bounds), {
    x: -1,
    y: -1,
  });
  // Clamps points outside stage bounds
  assert.deepEqual(normalizePointerPosition(1200, -50, bounds), {
    x: 1,
    y: -1,
  });
  // Degenerate bounds return neutral center
  assert.deepEqual(
    normalizePointerPosition(400, 400, { left: 0, top: 0, width: 0, height: 0 }),
    { x: 0, y: 0 }
  );
});

test('computeParallaxOffset scales gently by strength and respects reduced motion', () => {
  assert.deepEqual(computeParallaxOffset({ x: 0.5, y: -0.5 }, 12), {
    x: 6,
    y: -6,
  });
  assert.deepEqual(computeParallaxOffset({ x: -1, y: 1 }, -8), {
    x: 8,
    y: -8,
  });
  assert.deepEqual(computeParallaxOffset({ x: 1, y: 1 }, 14, true), {
    x: 0,
    y: 0,
  });
});
