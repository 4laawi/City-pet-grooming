export type SwipeDirection = 'next' | 'prev' | null;

/**
 * Mouse parallax should only respond to mouse pointers when reduced motion is off
 * and the device supports fine hover input. Touch and pen devices skip parallax.
 */
export function shouldEnableParallax(
  pointerType: string,
  reducedMotion: boolean,
  isCoarsePointer: boolean
): boolean {
  if (reducedMotion || isCoarsePointer) return false;
  return pointerType === 'mouse';
}

/**
 * Resolves a horizontal touch gesture into a swipe direction only when horizontal
 * travel exceeds the threshold and dominates vertical scroll intent.
 */
export function resolveSwipeDirection(
  deltaX: number,
  deltaY: number,
  thresholdPx = 44
): SwipeDirection {
  const absX = Math.abs(deltaX);
  const absY = Math.abs(deltaY);

  if (absX < thresholdPx || absX <= absY * 1.15) {
    return null;
  }

  return deltaX < 0 ? 'next' : 'prev';
}

/**
 * Wraps or clamps a slide index safely for carousels and lightboxes.
 */
export function stepSlideIndex(
  current: number,
  delta: number,
  total: number,
  wrap = true
): number {
  if (total <= 0) return 0;
  if (wrap) {
    return ((current + delta) % total + total) % total;
  }
  return Math.min(total - 1, Math.max(0, current + delta));
}

/**
 * Computes active dot index for a horizontal scroll-snap carousel.
 */
export function getActiveCarouselIndex(
  scrollLeft: number,
  itemStridePx: number,
  totalItems: number
): number {
  if (totalItems <= 1 || itemStridePx <= 0) return 0;
  const raw = Math.round(scrollLeft / itemStridePx);
  return Math.min(totalItems - 1, Math.max(0, raw));
}

/**
 * Sticky mobile bottom bar appears once the user scrolls past the Hero section,
 * and stays hidden while overlays (menu or lightbox) are open.
 */
export function shouldShowMobileStickyBar(params: {
  heroPassed: boolean;
  menuOpen: boolean;
  lightboxOpen: boolean;
}): boolean {
  return params.heroPassed && !params.menuOpen && !params.lightboxOpen;
}
