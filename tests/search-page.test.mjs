import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const root = new URL('../', import.meta.url);
const cssUrl = new URL('css-components/search-page.css', root);
const vueUrl = new URL('uni-app-components/sj-search-page/sj-search-page.vue', root);
const previewUrl = new URL('preview/search-page.html', root);

const css = existsSync(cssUrl) ? readFileSync(cssUrl, 'utf8') : '';
const vue = existsSync(vueUrl) ? readFileSync(vueUrl, 'utf8') : '';
const preview = existsSync(previewUrl) ? readFileSync(previewUrl, 'utf8') : '';
const navBlock = css.match(/\.sj-search-page__nav\s*\{[^}]*\}/)?.[0] || '';
const searchBlock = css.match(/\.sj-search-page__search\s*\{[^}]*\}/)?.[0] || '';
const gridBlock = css.match(/\.sj-search-page__grid\s*\{[^}]*\}/)?.[0] || '';
const sortActiveBlock = css.match(/\.sj-search-page__sort-item\.is-active\s*\{[^}]*\}/)?.[0] || '';
const resultBadgesBlock = css.match(/\.sj-search-page \.sj-category-product-card__badges\s*\{[^}]*\}/)?.[0] || '';
const resultBadgeBlock = css.match(/\.sj-search-page \.sj-category-product-card__badge\s*\{[^}]*\}/)?.[0] || '';
const resultMetaBlock = css.match(/\.sj-search-page \.sj-category-product-card__meta\s*\{[^}]*\}/)?.[0] || '';
const resultPriceBlock = css.match(/\.sj-search-page \.sj-category-product-card__price\s*\{[^}]*\}/)?.[0] || '';

describe('search page component library entry', () => {
  it('ships CSS, uni-app component, and a real preview page', () => {
    assert.ok(existsSync(cssUrl));
    assert.ok(existsSync(vueUrl));
    assert.ok(existsSync(previewUrl));
    assert.match(preview, /search-page\.css/);
    assert.match(preview, /category-product-card\.css/);
    assert.match(preview, /sj-search-page/);
    assert.match(preview, /sj-category-product-card/);
  });

  it('keeps the search bar aligned with the WeChat capsule style', () => {
    assert.match(navBlock, /padding:\s*52px 12px 10px/);
    assert.match(searchBlock, /height:\s*32px/);
    assert.match(searchBlock, /border:\s*1px solid var\(--sj-search-page-capsule-border\)/);
    assert.match(css, /--sj-search-page-capsule-border:\s*#d9d9d9/);
    assert.match(searchBlock, /border-radius:\s*20px/);
    assert.doesNotMatch(searchBlock, /box-shadow/);
    assert.match(css, /sj-search-page__search-icon/);
    assert.match(css, /sj-search-page__back/);
    assert.match(css, /sj-search-page__back-icon/);
    assert.match(vue, /class="sj-search-page__back"[\s\S]*@tap="\$emit\('back'\)"/);
    assert.doesNotMatch(vue, /sj-search-page__cancel/);
    assert.doesNotMatch(css, /sj-search-page__cancel/);
  });

  it('covers default, result, and empty search states', () => {
    assert.match(vue, /v-if="!searched"/);
    assert.match(vue, /v-else-if="products\.length"/);
    assert.match(vue, /v-else class="sj-search-page__empty"/);
    assert.match(vue, /最近搜索/);
    assert.match(vue, /热门搜索/);
    assert.match(vue, /搜索结果/);
    assert.match(vue, /没有找到相关产品/);
    assert.match(vue, /\$emit\("search"/);
    assert.match(vue, /\$emit\("sort-change"/);
    assert.match(vue, /\$emit\("product-tap"/);
  });

  it('uses product-card results with compact grid density', () => {
    assert.match(vue, /import SjCategoryProductCard/);
    assert.match(vue, /<sj-category-product-card/);
    assert.match(vue, /compact/);
    assert.match(vue, /badge-mode="color-option"/);
    assert.match(gridBlock, /grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
    assert.match(gridBlock, /gap:\s*10px/);
    assert.match(gridBlock, /padding:\s*1px 2px 2px/);
    assert.match(css, /\.sj-search-page \.sj-category-product-card__badges/);
    assert.match(resultBadgesBlock, /display:\s*flex/);
    assert.match(resultBadgesBlock, /margin-left:\s*-2px/);
    assert.match(resultBadgeBlock, /height:\s*18px/);
    assert.match(resultBadgeBlock, /font-size:\s*11px/);
    assert.doesNotMatch(resultBadgesBlock, /display:\s*none/);
    assert.match(css, /\.sj-search-page \.sj-category-product-card__detail--colors/);
    assert.match(resultMetaBlock, /display:\s*flex/);
    assert.match(resultMetaBlock, /align-items:\s*flex-end/);
    assert.match(resultMetaBlock, /justify-content:\s*space-between/);
    assert.match(resultPriceBlock, /margin-left:\s*auto/);
    assert.match(vue, /displayProducts\(\)/);
    assert.match(vue, /modelBadgeText:\s*"3D视图"/);
    assert.match(vue, /v-for="item in displayProducts"/);
  });

  it('keeps sort as text navigation instead of pill buttons', () => {
    assert.match(vue, /sortOptions/);
    assert.match(vue, /综合/);
    assert.match(vue, /最新/);
    assert.match(vue, /价格/);
    assert.match(css, /\.sj-search-page__sort-item\.is-active::after/);
    assert.match(sortActiveBlock, /font-weight:\s*800/);
    assert.doesNotMatch(sortActiveBlock, /background:\s*#18181b/);
    assert.doesNotMatch(css, /\.sj-search-page__sort-item\s*\{[^}]*border-radius:\s*999px/);
  });

  it('preview shows examples for review without modifying the miniapp project', () => {
    assert.match(preview, /搜索默认态/);
    assert.match(preview, /搜索结果态/);
    assert.match(preview, /搜索空态/);
    assert.match(preview, /sj-search-page__back/);
    assert.doesNotMatch(preview, /sj-search-page__cancel/);
    assert.match(preview, /最近搜索/);
    assert.match(preview, /热门搜索/);
    assert.match(preview, /半斤礼盒/);
    assert.match(preview, /sj-category-product-card__badge--code/);
    assert.match(preview, /sj-category-product-card__badge--option/);
    assert.match(preview, /5色可选/);
    assert.doesNotMatch(preview, /sj-category-product-card__badge--category/);
    assert.match(preview, /sj-category-product-card__badge--model/);
    assert.match(preview, /SJ1132/);
    assert.match(preview, />3D视图</);
    assert.doesNotMatch(preview, />3D</);
    assert.doesNotMatch(preview, /3D预览/);
    assert.match(preview, /没有找到相关产品/);
  });
});
