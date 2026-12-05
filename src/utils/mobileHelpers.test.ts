import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getActiveCarouselIndex,
  resolveSwipeDirection,
  shouldEnableParallax,
  shouldShowMobileStickyBar,
  stepSlideIndex,
} from './mobileHelpers';

test('shouldEnableParallax disables parallax on touch devices and reduced motion', () => {
  assert.equal(shouldEnableParallax('mouse', false, false), true);
  assert.equal(shouldEnableParallax('touch', false, false), false);
  assert.equal(shouldEnableParallax('pen', false, false), false);
  assert.equal(shouldEnableParallax('mouse', true, false), false);
  assert.equal(shouldEnableParallax('mouse', false, true), false);
});

test('resolveSwipeDirection distinguishes horizontal swipes from vertical scrolls', () => {
  assert.equal(resolveSwipeDirection(-72, 12), 'next');
  assert.equal(resolveSwipeDirection(68, -10), 'prev');
  assert.equal(resolveSwipeDirection(-25, 4), null);
  assert.equal(resolveSwipeDirection(-60, 75), null);
});

test('stepSlideIndex wraps cleanly in lightboxes and clamps when wrap is false', () => {
  assert.equal(stepSlideIndex(0, -1, 5, true), 4);
  assert.equal(stepSlideIndex(4, 1, 5, true), 0);
  assert.equal(stepSlideIndex(0, -1, 5, false), 0);
  assert.equal(stepSlideIndex(4, 1, 5, false), 4);
  assert.equal(stepSlideIndex(0, 1, 0, true), 0);
});

test('getActiveCarouselIndex maps scrollLeft to nearest slide index within bounds', () => {
  assert.equal(getActiveCarouselIndex(0, 320, 3), 0);
  assert.equal(getActiveCarouselIndex(310, 320, 3), 1);
  assert.equal(getActiveCarouselIndex(640, 320, 3), 2);
  assert.equal(getActiveCarouselIndex(999, 320, 3), 2);
  assert.equal(getActiveCarouselIndex(-20, 320, 3), 0);
});

test('shouldShowMobileStickyBar only shows after hero and when no modal overlay is active', () => {
  assert.equal(
    shouldShowMobileStickyBar({
      heroPassed: false,
      menuOpen: false,
      lightboxOpen: false,
    }),
    false
  );
  assert.equal(
    shouldShowMobileStickyBar({
      heroPassed: true,
      menuOpen: false,
      lightboxOpen: false,
    }),
    true
  );
  assert.equal(
    shouldShowMobileStickyBar({
      heroPassed: true,
      menuOpen: true,
      lightboxOpen: false,
    }),
    false
  );
  assert.equal(
    shouldShowMobileStickyBar({
      heroPassed: true,
      menuOpen: false,
      lightboxOpen: true,
    }),
    false
  );
});
