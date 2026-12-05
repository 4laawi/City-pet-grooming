import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWebpSrcSet,
  getResponsiveImageSpec,
  IMAGE_MANIFEST,
} from './imageManifest';

test('IMAGE_MANIFEST includes valid positive dimensions and WebP variants for all salon images', () => {
  const entries = Object.entries(IMAGE_MANIFEST);
  assert.ok(entries.length >= 11);

  for (const [src, spec] of entries) {
    assert.ok(src.startsWith('/assets/aistudio/'));
    assert.ok(spec.width > 0 && spec.height > 0);
    assert.ok(spec.webp400.endsWith('-400w.webp'));
    assert.ok(spec.webp800.endsWith('-800w.webp'));

    const srcSet = buildWebpSrcSet(spec);
    assert.ok(srcSet.includes('400w'));
    assert.ok(srcSet.includes('800w'));
  }
});

test('getResponsiveImageSpec resolves known assets and returns null for unknown paths', () => {
  const heroDog = getResponsiveImageSpec(
    '/assets/aistudio/Brown_White_and_Orange_Clean_Pet_Care_Instagram_Post_8e4465ae.png'
  );
  assert.ok(heroDog);
  assert.equal(heroDog.width, 784);
  assert.equal(heroDog.height, 1224);

  assert.equal(getResponsiveImageSpec('/assets/unknown.png'), null);
});
