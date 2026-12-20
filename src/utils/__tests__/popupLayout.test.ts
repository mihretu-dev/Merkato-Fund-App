import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getPopupLayout } from '../popupLayout';

test('popup fits phones, tablets and landscape with safe areas', () => {
  for (const [width, height, top, bottom] of [[320, 568, 24, 20], [390, 844, 47, 34], [768, 1024, 24, 20], [844, 390, 24, 20]]) {
    const layout = getPopupLayout(width, height, top, bottom);
    assert.ok(layout.width <= width - 24 && layout.width <= 520);
    assert.ok(layout.maxHeight <= height - top - bottom - 24);
    assert.ok(layout.scale >= 0.8 && layout.scale <= 1.15);
    assert.ok((layout.width - layout.padding * 2 - layout.gap) / 2 > 0);
  }
});
