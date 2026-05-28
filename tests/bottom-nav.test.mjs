import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const root = new URL('../', import.meta.url);
const cssUrl = new URL('css-components/bottom-nav.css', root);
const vueUrl = new URL('uni-app-components/sj-bottom-nav/sj-bottom-nav.vue', root);
const previewUrl = new URL('preview/bottom-nav.html', root);
const frameworkUrl = new URL('preview/preview-framework.js', root);

const css = existsSync(cssUrl) ? readFileSync(cssUrl, 'utf8') : '';
const vue = existsSync(vueUrl) ? readFileSync(vueUrl, 'utf8') : '';
const preview = existsSync(previewUrl) ? readFileSync(previewUrl, 'utf8') : '';
const framework = existsSync(frameworkUrl) ? readFileSync(frameworkUrl, 'utf8') : '';

const rootBlock = css.match(/\.sj-bottom-nav\s*\{[^}]*\}/)?.[0] || '';
const shellBlock = css.match(/\.sj-bottom-nav__shell\s*\{[^}]*\}/)?.[0] || '';
const itemBlock = css.match(/\.sj-bottom-nav__item\s*\{[^}]*\}/)?.[0] || '';
const iconBlock = css.match(/\.sj-bottom-nav__icon\s*\{[^}]*\}/)?.[0] || '';
const labelBlock = css.match(/\.sj-bottom-nav__label\s*\{[^}]*\}/)?.[0] || '';

describe('bottom nav component library entry', () => {
  it('ships CSS, uni-app component, and preview page', () => {
    assert.ok(existsSync(cssUrl));
    assert.ok(existsSync(vueUrl));
    assert.ok(existsSync(previewUrl));
    assert.match(preview, /bottom-nav\.css/);
    assert.match(preview, /sj-bottom-nav/);
    assert.match(framework, /bottom-nav/);
  });

  it('matches the old miniapp tab icon model with a rounded floating shell', () => {
    assert.match(rootBlock, /position:\s*fixed/);
    assert.match(rootBlock, /bottom:\s*0/);
    assert.match(rootBlock, /pointer-events:\s*none/);
    assert.match(shellBlock, /border-radius:\s*24px/);
    assert.match(shellBlock, /box-shadow:\s*0 -8px 24px rgba\(24,\s*24,\s*27,\s*0\.08\)/);
    assert.match(shellBlock, /border:\s*1px solid var\(--sj-bottom-nav-border\)/);
    assert.match(shellBlock, /padding-bottom:\s*calc\(8px \+ env\(safe-area-inset-bottom\)\)/);
    assert.match(itemBlock, /pointer-events:\s*auto/);
    assert.match(iconBlock, /width:\s*22px/);
    assert.match(iconBlock, /height:\s*22px/);
    assert.match(labelBlock, /font-size:\s*11px/);
    assert.match(labelBlock, /font-weight:\s*500/);
    assert.doesNotMatch(css, /--sj-bottom-nav-active-surface/);
    assert.doesNotMatch(css, /sj-bottom-nav__item\.is-active \.sj-bottom-nav__icon-wrap/);
    assert.doesNotMatch(vue, /sj-bottom-nav__item\.is-active \.sj-bottom-nav__icon-wrap/);
  });

  it('provides default items and emits navigation events in uni-app', () => {
    assert.match(vue, /name:\s*"SjBottomNav"/);
    assert.match(vue, /emits:\s*\["change",\s*"navigate"\]/);
    assert.match(vue, /items:\s*\{/);
    assert.match(vue, /active:\s*\{/);
    assert.match(vue, /fixed:\s*\{/);
    assert.match(vue, /safeArea:\s*\{/);
    assert.match(vue, /normalizedItems/);
    assert.match(vue, /activeIcon/);
    assert.match(vue, /iconPath/);
    assert.match(vue, /selectedIconPath/);
    assert.match(vue, /\$emit\("change",\s*item\.value\)/);
    assert.match(vue, /\$emit\("navigate",\s*item\)/);
    assert.match(vue, /uni\.switchTab/);
    assert.match(vue, /app_center_nav\/2026\/03\/30\/1774869699282797\.png/);
    assert.match(vue, /app_center_nav\/2026\/03\/30\/1774869699200935\.png/);
    assert.match(vue, /img_checked/);
    assert.match(vue, /selected_icon/);
    assert.match(vue, /首页/);
    assert.match(vue, /分类/);
    assert.match(vue, /订单/);
    assert.match(vue, /我的/);
  });

  it('previews the real app_center_nav icon URLs from the old ShopXO config', () => {
    assert.match(preview, /app_center_nav\/2026\/03\/30\/1774869699282797\.png/);
    assert.match(preview, /app_center_nav\/2026\/03\/30\/1774869699200935\.png/);
    assert.match(preview, /app_center_nav\/2026\/03\/30\/1774869699309568\.png/);
    assert.match(preview, /app_center_nav\/2026\/03\/30\/1774869698249700\.png/);
    assert.match(preview, /app_center_nav\/2026\/03\/30\/1774869699858406\.png/);
    assert.match(preview, /app_center_nav\/2026\/03\/30\/1774869699328333\.png/);
    assert.match(preview, /app_center_nav\/2026\/03\/30\/1774869699161830\.png/);
    assert.match(preview, /app_center_nav\/2026\/03\/30\/1774869699255558\.png/);
    assert.match(preview, /首页/);
    assert.match(preview, /分类/);
    assert.match(preview, /订单/);
    assert.match(preview, /我的/);
    assert.match(preview, /圆角浮层/);
    assert.match(preview, /图片按钮/);
    assert.match(preview, /数据库/);
    assert.ok(existsSync(new URL('preview/assets/app-center-nav/1774869699282797.png', root)));
    assert.ok(existsSync(new URL('preview/assets/app-center-nav/1774869699255558.png', root)));
  });
});
