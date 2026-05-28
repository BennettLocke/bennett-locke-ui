import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const root = new URL('../', import.meta.url);
const cssUrl = new URL('css-components/settings-page.css', root);
const vueUrl = new URL('uni-app-components/sj-settings-page/sj-settings-page.vue', root);
const previewUrl = new URL('preview/settings-page.html', root);
const indexUrl = new URL('preview/index.html', root);

const css = existsSync(cssUrl) ? readFileSync(cssUrl, 'utf8') : '';
const vue = existsSync(vueUrl) ? readFileSync(vueUrl, 'utf8') : '';
const preview = existsSync(previewUrl) ? readFileSync(previewUrl, 'utf8') : '';
const index = existsSync(indexUrl) ? readFileSync(indexUrl, 'utf8') : '';

describe('settings page component library entry', () => {
  it('ships CSS, uni-app component, preview page, and index entry', () => {
    assert.ok(existsSync(cssUrl));
    assert.ok(existsSync(vueUrl));
    assert.ok(existsSync(previewUrl));
    assert.match(preview, /settings-page\.css/);
    assert.match(preview, /sj-settings-page/);
    assert.match(index, /settings-page\.html/);
  });

  it('keeps settings focused on account and general options without permission status', () => {
    assert.match(vue, /name:\s*["']SjSettingsPage["']/);
    assert.match(vue, /accountItems/);
    assert.match(vue, /generalItems/);
    assert.match(vue, /手机号绑定/);
    assert.match(vue, /账号密码/);
    assert.match(vue, /微信绑定/);
    assert.match(vue, /联系客服/);
    assert.match(vue, /用户协议/);
    assert.match(vue, /隐私政策/);
    assert.match(vue, /清除缓存/);
    assert.doesNotMatch(vue, /权限状态|权限编辑|当前身份|绑定客户/);
    assert.doesNotMatch(preview, /权限状态|权限编辑|当前身份|绑定客户/);
  });

  it('uses the same quiet mobile shell proportions as the other page components', () => {
    const pageBlock = css.match(/\.sj-settings-page\s*\{[^}]*\}/)?.[0] || '';
    const navBlock = css.match(/\.sj-settings-page__nav\s*\{[^}]*\}/)?.[0] || '';
    const bodyBlock = css.match(/\.sj-settings-page__body\s*\{[^}]*\}/)?.[0] || '';
    const sectionBlock = css.match(/\.sj-settings-page__section\s*\{[^}]*\}/)?.[0] || '';
    const itemBlock = css.match(/\.sj-settings-page__item\s*\{[^}]*\}/)?.[0] || '';
    const actionBlock = css.match(/\.sj-settings-page__logout\s*\{[^}]*\}/)?.[0] || '';

    assert.match(pageBlock, /width:\s*390px/);
    assert.match(pageBlock, /min-height:\s*812px/);
    assert.match(pageBlock, /background:\s*var\(--sj-settings-page-background\)/);
    assert.match(navBlock, /height:\s*105px/);
    assert.match(bodyBlock, /gap:\s*18px/);
    assert.match(bodyBlock, /padding:\s*12px/);
    assert.match(sectionBlock, /border:\s*1px solid var\(--sj-settings-page-border\)/);
    assert.match(sectionBlock, /border-radius:\s*14px/);
    assert.match(itemBlock, /min-height:\s*58px/);
    assert.match(itemBlock, /padding:\s*10px 12px/);
    assert.match(actionBlock, /height:\s*42px/);
    assert.doesNotMatch(css, /purple|violet|gradient|#7c3aed|#8b5cf6/i);
  });

  it('emits row actions, back, logout, and login events for miniapp integration', () => {
    assert.match(vue, /emits:\s*\[[\s\S]*["']back["'][\s\S]*["']item-tap["'][\s\S]*["']logout["'][\s\S]*["']login["']/);
    assert.match(vue, /\$emit\(["']back["']\)/);
    assert.match(vue, /\$emit\(["']item-tap["'],\s*item/);
    assert.match(vue, /\$emit\(["']logout["']\)/);
    assert.match(vue, /\$emit\(["']login["']\)/);
  });

  it('includes the release settings copy and an account password form state', () => {
    assert.match(vue, /passwordPanelOpen/);
    assert.match(vue, /sj-settings-page__password-panel/);
    assert.match(vue, /passwordForm/);
    assert.match(vue, /emits:\s*\[[\s\S]*["']password-submit["']/);
    assert.match(vue, /\$emit\(["']password-submit["']/);
    assert.match(vue, /finishPasswordSubmit/);
    assert.match(css, /\.sj-settings-page__password-panel\s*\{/);
    assert.match(css, /\.sj-settings-page__field-input\s*\{/);
    assert.match(preview, /sj-settings-page__password-panel/);
    assert.doesNotMatch(vue, /基础使用设置/);
    assert.doesNotMatch(preview, /基础使用设置/);
  });
});
