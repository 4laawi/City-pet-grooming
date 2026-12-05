import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BANNED_GENERIC_WORDS,
  CARE_STANDARDS_ASSETS,
  CARE_STANDARD_MOMENTS,
  getCareStandardsData,
} from './careStandards';

test('returns exactly 3 concise care standard moments for both locales', () => {
  for (const locale of ['en', 'ro'] as const) {
    const { moments } = getCareStandardsData(locale);
    assert.equal(moments.length, 3);

    for (const moment of moments) {
      assert.ok(moment.text.trim().length > 0);
      assert.ok(
        moment.text.split(/\s+/).length <= 6,
        `Expected short single-line moment label, got: "${moment.text}"`
      );
      assert.ok(moment.floatDurationSec >= 4 && moment.floatDurationSec <= 7);
    }
  }
});

test('avoids banned generic copy words in headlines, subtitle, and moments', () => {
  for (const locale of ['en', 'ro'] as const) {
    const { copy, moments } = getCareStandardsData(locale);
    const combined = [
      copy.titleBefore,
      copy.titleHighlight,
      copy.subtitle,
      copy.cta,
      ...moments.map((m) => m.text),
    ]
      .join(' ')
      .toLowerCase();

    for (const word of BANNED_GENERIC_WORDS) {
      assert.equal(
        combined.includes(word),
        false,
        `Found banned generic word "${word}" in ${locale} copy`
      );
    }
  }
});

test('subtitle stays to a single short sentence', () => {
  for (const locale of ['en', 'ro'] as const) {
    const { copy } = getCareStandardsData(locale);
    const sentenceEndings = copy.subtitle.match(/[.!?]/g) ?? [];
    assert.equal(sentenceEndings.length, 1);
    assert.ok(copy.subtitle.length <= 95);
  }
});

test('preserves local cutout asset paths and unique moment ids', () => {
  assert.ok(CARE_STANDARDS_ASSETS.dogCutout.startsWith('/assets/aistudio/'));
  assert.ok(CARE_STANDARDS_ASSETS.catCutout.startsWith('/assets/aistudio/'));

  const ids = new Set(CARE_STANDARD_MOMENTS.map((m) => m.id));
  assert.equal(ids.size, 3);
});
