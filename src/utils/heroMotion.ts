export interface PointerRatio {
  /** Normalized horizontal pointer offset in [-1, 1] relative to stage center */
  x: number;
  /** Normalized vertical pointer offset in [-1, 1] relative to stage center */
  y: number;
}

export interface ParallaxOffset {
  x: number;
  y: number;
}

export interface StageBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Clamps a numeric value to the inclusive range [min, max].
 */
export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(max, Math.max(min, value));
}

/**
 * Converts viewport pointer coordinates into a normalized [-1, 1] ratio
 * relative to the center of the hero stage.
 */
export function normalizePointerPosition(
  clientX: number,
  clientY: number,
  bounds: StageBounds
): PointerRatio {
  if (bounds.width <= 0 || bounds.height <= 0) {
    return { x: 0, y: 0 };
  }

  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;

  const rawX = (clientX - centerX) / (bounds.width / 2);
  const rawY = (clientY - centerY) / (bounds.height / 2);

  return {
    x: clamp(rawX, -1, 1),
    y: clamp(rawY, -1, 1),
  };
}

/**
 * Computes light mouse parallax translation in pixels for a floating hero item.
 * Keeps motion gentle and returns zero offsets when reduced motion is active.
 */
export function computeParallaxOffset(
  pointer: PointerRatio,
  strengthPx: number,
  reducedMotion = false
): ParallaxOffset {
  if (reducedMotion || strengthPx === 0) {
    return { x: 0, y: 0 };
  }

  const nx = clamp(pointer.x, -1, 1);
  const ny = clamp(pointer.y, -1, 1);

  return {
    x: Number((nx * strengthPx).toFixed(2)),
    y: Number((ny * strengthPx).toFixed(2)),
  };
}
