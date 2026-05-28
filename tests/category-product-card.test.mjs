import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const root = new URL('../', import.meta.url);
const cssUrl = new URL('css-components/category-product-card.css', root);
const vueUrl = new URL('uni-app-components/sj-category-product-card/sj-category-product-card.vue', root);
const previewUrl = new URL('preview/category-product-card.html', root);

const css = existsSync(cssUrl) ? readFileSync(cssUrl, 'utf8') : '';
const vue = existsSync(vueUrl) ? readFileSync(vueUrl, 'utf8') : '';
const preview = existsSync(previewUrl) ? readFileSync(previewUrl, 'utf8') : '';
const titleBlock = css.match(/\.sj-category-product-card__title\s*\{[^}]*\}/)?.[0] || '';
const priceBlock = css.match(/\.sj-category-product-card__price\s*\{[^}]*\}/)?.[0] || '';

describe('category product card component library entry', () => {
  it('ships CSS, uni-app component, and a real preview page in the component library', () => {
    assert.ok(existsSync(cssUrl));
    assert.ok(existsSync(vueUrl));
    assert.ok(existsSync(previewUrl));
    assert.match(preview, /category-product-card\.css/);
    assert.match(preview, /sj-category-product-card/);
  });

  it('matches the component-library visual language', () => {
    assert.match(css, /--sj-category-product-card-radius:\s*14px/);
    assert.match(css, /box-shadow:\s*0 0 0 1px rgba\(24,\s*24,\s*27,\s*0\.1\)/);
    assert.match(css, /font-family:\s*var\(--sj-font-sans\)/);
    assert.match(css, /\.sj-category-product-card__badge--code/);
    assert.match(css, /\.sj-category-product-card__badge--category/);
    assert.match(css, /\.sj-category-product-card__badge--option/);
    assert.match(css, /\.sj-category-product-card__price/);
  });

  it('includes bottom-right color swatches with light-color outlines', () => {
    assert.match(css, /right:\s*12px/);
    assert.match(css, /bottom:\s*12px/);
    assert.match(css, /\.sj-category-product-card__swatches/);
    assert.match(css, /\.sj-category-product-card__swatch--light/);
    assert.match(vue, /visibleSwatches/);
    assert.match(vue, /sj-category-product-card__swatch--light/);
  });

  it('orders metadata as color first, pack/spec second, and keeps category contextual', () => {
    assert.match(css, /\.sj-category-product-card__detail--colors/);
    assert.match(css, /\.sj-category-product-card__detail--pack/);
    assert.match(vue, /colorText\(\)/);
    assert.match(vue, /packText\(\)/);
    assert.match(vue, /v-if="packText"/);
    assert.match(vue, /formatPackText/);
    assert.doesNotMatch(vue, /this\.product\.specText \|\| this\.product\.simple_desc/);
    assert.doesNotMatch(vue, /规格确认/);
    assert.match(vue, /modelBadgeText/);
    assert.match(vue, /visibleCategoryLabels/);
    assert.match(vue, /badgeMode/);
    assert.match(vue, /colorOptionBadgeText/);
    assert.match(vue, /currentCategoryName/);
    assert.match(vue, /\.slice\(0,\s*2\)/);
  });

  it('keeps short titles compact and uses black detail-style prices', () => {
    assert.doesNotMatch(titleBlock, /min-height/);
    assert.match(priceBlock, /color:\s*var\(--sj-category-product-card-foreground\)/);
    assert.match(priceBlock, /font-size:\s*calc\(20px \* var\(--sj-category-product-card-scale\)\)/);
    assert.match(priceBlock, /font-weight:\s*800/);
  });

  it('keeps examples on the preview page rather than in the miniapp project', () => {
    assert.match(preview, /二三两礼盒/);
    assert.match(preview, /浅色颜色条/);
    assert.match(preview, /泡袋单色/);
    assert.match(preview, /无图占位/);
    assert.match(preview, /3D视图/);
    assert.doesNotMatch(preview, /3D预览/);
    assert.doesNotMatch(preview, /件规：按规格确认/);
    assert.doesNotMatch(preview, /件规：规格确认/);
    assert.match(preview, /件规：16套\/件/);
    assert.match(preview, /件规：20套\/件/);
    assert.match(preview, /件规：60套\/件/);
    assert.match(preview, /三两礼盒/);
    assert.match(preview, /二两礼盒/);
  });
});
