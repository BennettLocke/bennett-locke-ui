import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const root = new URL('../', import.meta.url);
const cssUrl = new URL('css-components/my-page.css', root);
const vueUrl = new URL('uni-app-components/sj-my-page/sj-my-page.vue', root);
const previewUrl = new URL('preview/my-page.html', root);
const indexUrl = new URL('preview/index.html', root);

const css = existsSync(cssUrl) ? readFileSync(cssUrl, 'utf8') : '';
const vue = existsSync(vueUrl) ? readFileSync(vueUrl, 'utf8') : '';
const preview = existsSync(previewUrl) ? readFileSync(previewUrl, 'utf8') : '';
const index = existsSync(indexUrl) ? readFileSync(indexUrl, 'utf8') : '';

const pageBlock = css.match(/\.sj-my-page\s*\{[^}]*\}/)?.[0] || '';
const navBlock = css.match(/\.sj-my-page__nav\s*\{[^}]*\}/)?.[0] || '';
const bodyBlock = css.match(/\.sj-my-page__body\s*\{[^}]*\}/)?.[0] || '';
const profileBlock = css.match(/\.sj-my-page__profile-card\s*\{[^}]*\}/)?.[0] || '';
const avatarBlock = css.match(/\.sj-my-page__avatar\s*\{[^}]*\}/)?.[0] || '';
const nameBlock = css.match(/\.sj-my-page__name\s*\{[^}]*\}/)?.[0] || '';
const menuItemBlock = css.match(/\.sj-my-page__menu-item\s*\{[^}]*\}/)?.[0] || '';
const actionControlBlock = css.match(/\.sj-my-page__primary,\s*\.sj-my-page__secondary\s*\{[^}]*\}/)?.[0] || '';
const primaryBlock = css.match(/\.sj-my-page__primary\s*\{[^}]*\}/)?.[0] || '';
const previewPhoneBlock = preview.match(/\.my-demo-phone\s*\{[^}]*\}/)?.[0] || '';
const previewPageOverrideBlock = preview.match(/\.my-demo-phone \.sj-my-page\s*\{[^}]*\}/)?.[0] || '';
const previewBottomNavBlock = preview.match(/\.my-demo-phone \.sj-bottom-nav\s*\{[^}]*\}/)?.[0] || '';
const previewBodyOverrideBlock = preview.match(/\.my-demo-phone \.sj-my-page__body\s*\{[^}]*\}/)?.[0] || '';

describe('my page component library entry', () => {
  it('ships CSS, uni-app component, preview page, and index entry', () => {
    assert.ok(existsSync(cssUrl));
    assert.ok(existsSync(vueUrl));
    assert.ok(existsSync(previewUrl));
    assert.match(preview, /my-page\.css/);
    assert.match(preview, /bottom-nav\.css/);
    assert.match(preview, /sj-my-page/);
    assert.match(index, /my-page\.html/);
  });

  it('uses the existing bottom navigation component instead of rebuilding the tabbar', () => {
    assert.match(vue, /import SjBottomNav/);
    assert.match(vue, /components:\s*\{\s*SjBottomNav\s*\}/);
    assert.match(vue, /<sj-bottom-nav/);
    assert.match(vue, /active="user"/);
    assert.match(vue, /:fixed="false"/);
    assert.match(vue, /@navigate="\$emit\('navigate'/);
    assert.match(preview, /sj-bottom-nav/);
    assert.match(preview, /sj-bottom-nav--safe/);
    assert.match(preview, /我的/);
  });

  it('provides a quiet account-center layout that matches existing mobile pages', () => {
    assert.match(pageBlock, /width:\s*390px/);
    assert.match(pageBlock, /min-height:\s*812px/);
    assert.match(pageBlock, /background:\s*var\(--sj-my-page-background\)/);
    assert.match(navBlock, /height:\s*105px/);
    assert.match(navBlock, /border-bottom:\s*1px solid var\(--sj-my-page-border\)/);
    assert.match(bodyBlock, /gap:\s*10px/);
    assert.match(bodyBlock, /padding:\s*12px/);
    assert.match(profileBlock, /border:\s*1px solid var\(--sj-my-page-border\)/);
    assert.match(profileBlock, /gap:\s*12px/);
    assert.match(profileBlock, /padding:\s*12px/);
    assert.match(profileBlock, /border-radius:\s*14px/);
    assert.match(profileBlock, /box-shadow:\s*0 0 0 1px rgba\(24,\s*24,\s*27,\s*0\.04\)/);
    assert.match(avatarBlock, /width:\s*52px/);
    assert.match(avatarBlock, /height:\s*52px/);
    assert.match(avatarBlock, /border-radius:\s*16px/);
    assert.match(nameBlock, /font-size:\s*17px/);
    assert.match(menuItemBlock, /min-height:\s*52px/);
    assert.match(menuItemBlock, /padding:\s*10px 12px/);
    assert.match(actionControlBlock, /height:\s*42px/);
    assert.match(primaryBlock, /background:\s*var\(--sj-my-page-foreground\)/);
    assert.doesNotMatch(css, /purple|violet|gradient|#7c3aed|#8b5cf6/i);
  });

  it('renders stable default avatars and role-aware account text', () => {
    assert.match(vue, /name:\s*"SjMyPage"/);
    assert.match(vue, /avatarSeed\(\)/);
    assert.match(vue, /avatarToneClass\(\)/);
    assert.match(vue, /avatarLabel\(\)/);
    assert.match(vue, /displayName\(\)/);
    assert.match(vue, /roleText\(\)/);
    assert.match(vue, /statusText\(\)/);
    assert.match(vue, /default:\s*"SJ"/);
    assert.match(vue, /customer:\s*"客户"/);
    assert.match(vue, /employee:\s*"员工"/);
    assert.match(vue, /admin:\s*"管理员"/);
    assert.match(css, /\.sj-my-page__avatar--tone-0/);
    assert.match(css, /\.sj-my-page__avatar--tone-1/);
    assert.match(css, /\.sj-my-page__avatar--tone-2/);
    assert.match(css, /\.sj-my-page__avatar--tone-3/);
  });

  it('keeps useful account actions without inventing unused mall features', () => {
    assert.match(vue, /defaultMenuItems/);
    assert.match(vue, /订单/);
    assert.match(vue, /联系客服/);
    assert.match(vue, /账号资料/);
    assert.match(vue, /设置/);
    assert.match(vue, /\$emit\("login"/);
    assert.match(vue, /\$emit\("logout"/);
    assert.match(vue, /\$emit\("profile-tap"/);
    assert.match(vue, /\$emit\("menu-tap"/);
    assert.match(vue, /\$emit\("navigate"/);
    assert.doesNotMatch(vue, /购物车/);
    assert.doesNotMatch(vue, /优惠券/);
    assert.doesNotMatch(vue, /积分/);
    assert.doesNotMatch(vue, /收藏/);
  });

  it('preview shows guest, customer, and internal staff states for visual review', () => {
    const phoneCount = (preview.match(/class="my-demo-phone"/g) || []).length;
    assert.equal(phoneCount, 1);
    assert.match(previewPhoneBlock, /width:\s*360px/);
    assert.match(previewPhoneBlock, /height:\s*760px/);
    assert.match(previewPhoneBlock, /position:\s*relative/);
    assert.match(previewPhoneBlock, /border-radius:\s*32px/);
    assert.match(previewPageOverrideBlock, /height:\s*760px/);
    assert.match(previewPageOverrideBlock, /min-height:\s*760px/);
    assert.match(previewBottomNavBlock, /position:\s*absolute/);
    assert.match(previewBodyOverrideBlock, /padding-bottom:\s*104px/);
    assert.match(preview, /my-demo-stage/);
    assert.match(preview, /my-state-card/);
    assert.match(preview, /游客状态/);
    assert.match(preview, /客户状态/);
    assert.match(preview, /员工状态/);
    assert.match(preview, /肆计包装/);
    assert.match(preview, /齐唯茶业/);
    assert.match(preview, /生产部账号/);
    assert.match(preview, /随机默认头像/);
    assert.match(preview, /登录账号/);
    assert.match(preview, /退出登录/);
    assert.doesNotMatch(preview, /grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*390px\)\)/);
  });
});
