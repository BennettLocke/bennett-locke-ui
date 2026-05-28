import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";

const root = new URL("../", import.meta.url);
const cssUrl = new URL("css-components/login-page.css", root);
const vueUrl = new URL("uni-app-components/sj-login-page/sj-login-page.vue", root);
const previewUrl = new URL("preview/login-page.html", root);
const indexUrl = new URL("preview/index.html", root);

const css = existsSync(cssUrl) ? readFileSync(cssUrl, "utf8") : "";
const vue = existsSync(vueUrl) ? readFileSync(vueUrl, "utf8") : "";
const preview = existsSync(previewUrl) ? readFileSync(previewUrl, "utf8") : "";
const index = existsSync(indexUrl) ? readFileSync(indexUrl, "utf8") : "";

const pageBlock = css.match(/\.sj-login-page\s*\{[^}]*\}/)?.[0] || "";
const primaryBlock = css.match(/\.sj-login-page__primary\s*\{[^}]*\}/)?.[0] || "";
const secondaryBlock = css.match(/\.sj-login-page__secondary\s*\{[^}]*\}/)?.[0] || "";
const panelBlock = css.match(/\.sj-login-page__panel\s*\{[^}]*\}/)?.[0] || "";
const switchBlock = css.match(/\.sj-login-page__switch\s*\{[^}]*\}/)?.[0] || "";
const bodyBlock = css.match(/\.sj-login-page__body\s*\{[^}]*\}/)?.[0] || "";
const heroBlock = css.match(/\.sj-login-page__hero\s*\{[^}]*\}/)?.[0] || "";

describe("login page component library entry", () => {
  it("ships CSS, uni-app component, preview page, and index entry", () => {
    assert.ok(existsSync(cssUrl));
    assert.ok(existsSync(vueUrl));
    assert.ok(existsSync(previewUrl));
    assert.match(preview, /login-page\.css/);
    assert.match(preview, /sj-login-page/);
    assert.match(index, /login-page\.html/);
  });

  it("uses Si Ji Packaging copy instead of Polaris naming", () => {
    assert.match(vue, /肆计包装/);
    assert.match(preview, /肆计包装/);
    assert.doesNotMatch(vue, /北极星/);
    assert.doesNotMatch(preview, /北极星/);
  });

  it("switches between phone login and account password login interfaces", () => {
    assert.match(vue, /name:\s*"SjLoginPage"/);
    assert.match(vue, /emits:\s*\[[^\]]*"mode-change"/);
    assert.match(vue, /loginModes/);
    assert.match(vue, /activeMode/);
    assert.match(vue, /currentMode/);
    assert.match(vue, /selectMode/);
    assert.match(vue, /sj-login-page__switch/);
    assert.match(vue, /sj-login-page__switch-button/);
    assert.match(vue, /currentMode === "phone"/);
    assert.match(vue, /currentMode === "account"/);
  });

  it("keeps phone, password, register, and guest events", () => {
    assert.match(vue, /open-type="getPhoneNumber"/);
    assert.match(vue, /@getphonenumber="handlePhoneLogin"/);
    assert.match(vue, /sj-login-page__panel-note/);
    assert.match(vue, /登录后可同步订单查询权限/);
    assert.match(vue, /sj-login-page__agreement/);
    assert.match(vue, /登录即表示已阅读并同意/);
    assert.match(vue, /《用户协议》/);
    assert.match(vue, /《隐私政策》/);
    assert.match(vue, /\$emit\("agreement"/);
    assert.match(vue, /\$emit\("privacy"/);
    assert.match(vue, /\$emit\("phone-login"/);
    assert.match(vue, /\$emit\("password-login"/);
    assert.match(vue, /\$emit\("register"/);
    assert.match(vue, /\$emit\("guest"/);
    assert.match(vue, /username/);
    assert.match(vue, /password/);
    assert.doesNotMatch(vue, /confirmPassword/);
    assert.doesNotMatch(vue, /chooseAvatar/);
    assert.doesNotMatch(vue, /nickname/);
  });

  it("places register and guest together as shared bottom actions", () => {
    assert.match(vue, /sj-login-page__footer-actions[\s\S]*submitRegister[\s\S]*continueAsGuest/);
    assert.match(preview, /sj-login-page__footer-actions/);
    assert.match(preview, /sj-login-page__footer-button/);
  });

  it("keeps register and guest actions inside each login panel", () => {
    assert.match(
      vue,
      /v-if='currentMode === "phone"'[\s\S]*class="sj-login-page__panel"[\s\S]*sj-login-page__footer-actions[\s\S]*submitRegister[\s\S]*continueAsGuest[\s\S]*<view v-else-if='currentMode === "account"'/
    );
    assert.match(
      vue,
      /v-else-if='currentMode === "account"'[\s\S]*class="sj-login-page__panel"[\s\S]*sj-login-page__footer-actions[\s\S]*submitRegister[\s\S]*continueAsGuest[\s\S]*<\/scroll-view>/
    );
    assert.match(
      preview,
      /<div class="sj-login-page__panel">[\s\S]*手机号登录[\s\S]*sj-login-page__footer-actions[\s\S]*注册账号[\s\S]*暂不登录[\s\S]*<\/div>\s*<\/div>\s*<\/section>/
    );
  });

  it("keeps padded uni-app login controls inside the phone width", () => {
    assert.match(
      vue,
      /\.sj-login-page,\s*\.sj-login-page__nav,\s*\.sj-login-page__body,\s*\.sj-login-page__hero,\s*\.sj-login-page__switch,\s*\.sj-login-page__switch-button,\s*\.sj-login-page__panel,\s*\.sj-login-page__input,\s*\.sj-login-page__primary,\s*\.sj-login-page__secondary\s*\{[\s\S]*box-sizing:\s*border-box/
    );
  });

  it("balances the mobile login content vertically instead of packing it against the top", () => {
    assert.match(bodyBlock, /gap:\s*18px/);
    assert.match(bodyBlock, /padding:\s*36px 18px 28px/);
    assert.match(heroBlock, /gap:\s*11px/);
    assert.match(panelBlock, /margin-top:\s*12px/);
    assert.match(panelBlock, /gap:\s*19px/);
    assert.match(panelBlock, /padding:\s*20px 18px/);
    assert.match(vue, /gap:\s*36rpx/);
    assert.match(vue, /margin-top:\s*24rpx/);
    assert.match(vue, /sj-login-page__panel-note/);
    assert.match(css, /\.sj-login-page__panel-note\s*\{[\s\S]*font-size:\s*11\.5px[\s\S]*text-align:\s*center/);
    assert.match(css, /\.sj-login-page__agreement\s*\{[\s\S]*font-size:\s*11px[\s\S]*justify-content:\s*center/);
    assert.match(css, /\.sj-login-page__agreement-link\s*\{[\s\S]*color:\s*var\(--sj-login-page-foreground\)/);
    assert.match(vue, /padding:\s*72rpx 36rpx 56rpx/);
  });

  it("removes explanatory warning, profile, status, and bound-phone surfaces", () => {
    assert.doesNotMatch(vue, /sj-login-page__notice/);
    assert.doesNotMatch(vue, /sj-login-page__profile/);
    assert.doesNotMatch(vue, /sj-login-page__status/);
    assert.doesNotMatch(vue, /phoneNumber/);
    assert.doesNotMatch(preview, /sj-login-page__notice/);
    assert.doesNotMatch(preview, /sj-login-page__profile/);
    assert.doesNotMatch(preview, /sj-login-page__status/);
    assert.doesNotMatch(preview, /138\*{4}5130/);
    assert.doesNotMatch(css, /sj-login-page__notice/);
    assert.doesNotMatch(css, /sj-login-page__profile/);
    assert.doesNotMatch(css, /sj-login-page__status/);
  });

  it("uses the same quiet shadcn-like mobile visual language as existing pages", () => {
    assert.match(pageBlock, /width:\s*390px/);
    assert.match(pageBlock, /min-height:\s*812px/);
    assert.match(pageBlock, /background:\s*var\(--sj-login-page-background\)/);
    assert.match(panelBlock, /border:\s*1px solid var\(--sj-login-page-border\)/);
    assert.match(panelBlock, /border-radius:\s*18px/);
    assert.match(panelBlock, /box-shadow:\s*0 0 0 1px rgba\(24,\s*24,\s*27,\s*0\.04\)/);
    assert.match(switchBlock, /grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
    assert.match(primaryBlock, /height:\s*48px/);
    assert.match(primaryBlock, /border-radius:\s*999px/);
    assert.match(primaryBlock, /background:\s*var\(--sj-login-page-foreground\)/);
    assert.match(secondaryBlock, /border:\s*1px solid var\(--sj-login-page-border\)/);
    assert.match(secondaryBlock, /background:\s*var\(--sj-login-page-surface\)/);
    assert.doesNotMatch(css, /purple|violet|gradient|#7c3aed|#8b5cf6/i);
  });
});
