import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { buildTokens } from "../scripts/build-tokens.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const EXISTING_ADMIN_SJ_VARS = [
  "--sj-background",
  "--sj-border",
  "--sj-border-strong",
  "--sj-button-height-lg",
  "--sj-button-height-md",
  "--sj-button-height-sm",
  "--sj-button-height-xs",
  "--sj-button-primary",
  "--sj-button-primary-foreground",
  "--sj-button-primary-hover",
  "--sj-button-radius-md",
  "--sj-button-radius-sm",
  "--sj-calendar-cell",
  "--sj-card-radius",
  "--sj-card-shadow",
  "--sj-danger-border",
  "--sj-danger-foreground",
  "--sj-danger-soft",
  "--sj-font-sans",
  "--sj-foreground",
  "--sj-heading",
  "--sj-input-border",
  "--sj-input-height",
  "--sj-input-radius",
  "--sj-muted",
  "--sj-muted-bg",
  "--sj-page",
  "--sj-popover-shadow",
  "--sj-ring",
  "--sj-sidebar-accent",
  "--sj-sidebar-background",
  "--sj-sidebar-border",
  "--sj-sidebar-foreground",
  "--sj-sidebar-muted",
  "--sj-sidebar-width",
  "--sj-sidebar-width-collapsed",
  "--sj-soft",
  "--sj-success-border",
  "--sj-success-foreground",
  "--sj-success-soft",
  "--sj-surface",
  "--sj-surface-subtle"
];

const NEW_ADMIN_SEMANTIC_VARS = [
  "--sj-warning",
  "--sj-warning-soft",
  "--sj-warning-border",
  "--sj-warning-foreground",
  "--sj-info",
  "--sj-info-soft",
  "--sj-info-border",
  "--sj-info-foreground",
  "--sj-surface-elevated",
  "--sj-text-secondary",
  "--sj-text-faint",
  "--sj-font-mono",
  "--sj-control-height"
];

function readJson(relPath) {
  return JSON.parse(readFileSync(resolve(ROOT, relPath), "utf8"));
}

function sha256(text) {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function hexLuminance(hex) {
  const clean = hex.replace("#", "");
  const rgb = [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

test("tokens/base.json and themes/*.json are valid and all references resolve", () => {
  const base = readJson("tokens/base.json");
  assert.equal(base.meta.layer, "L1");
  assert.equal(base.color.neutral["0"], "#ffffff");
  assert.equal(base.color.neutral["900"], "#18181b");
  assert.ok(base.color.semantic.success);
  assert.ok(base.color.semantic.warning);
  assert.ok(base.color.semantic.danger);
  assert.ok(base.color.semantic.info);
  assert.equal(base.font.numericVariant, "tabular-nums");

  for (const themeFile of [
    "tokens/themes/admin.json",
    "tokens/themes/miniprogram.json",
    "tokens/themes/studio.json"
  ]) {
    const theme = readJson(themeFile);
    assert.equal(theme.meta.layer, "L2");
    assert.equal(theme.meta.extends, "../base.json");
  }

  const first = buildTokens();
  const second = buildTokens();
  assert.deepEqual(first.manifest, second.manifest, "buildTokens must be deterministic");
});

test("dist/admin.tokens.css covers 100% of existing --sj-* vars and new semantic vars", () => {
  const css = readFileSync(resolve(ROOT, "dist/admin.tokens.css"), "utf8");
  assert.match(css, /:root\s*\{/);
  assert.match(css, /--sj-page:\s*#ffffff;/);
  assert.match(css, /--sj-surface:\s*#ffffff;/);
  assert.match(css, /--sj-button-primary:\s*#18181b;/);
  assert.doesNotMatch(css, /\{[a-zA-Z0-9._-]+\}/, "must not leave unresolved token references");

  for (const varName of [...EXISTING_ADMIN_SJ_VARS, ...NEW_ADMIN_SEMANTIC_VARS]) {
    assert.ok(css.includes(`${varName}:`), `missing ${varName} in dist/admin.tokens.css`);
  }
});

test("dist/miniprogram.tokens.scss enforces #c9352b price-only rule and >=44px/88rpx touch targets", () => {
  const scss = readFileSync(resolve(ROOT, "dist/miniprogram.tokens.scss"), "utf8");
  assert.match(scss, /\$sj-primary:\s*#18181b;/);
  assert.match(scss, /page\s*\{[\s\S]*--sj-primary:\s*#18181b;/);
  assert.match(scss, /\$sj-touch-target-px:\s*44px;/);
  assert.match(scss, /\$sj-touch-target-rpx:\s*88rpx;/);
  assert.match(scss, /--sj-touch-target-px:\s*44px;/);
  assert.match(scss, /--sj-touch-target-rpx:\s*88rpx;/);

  const mpTheme = readJson("tokens/themes/miniprogram.json");
  assert.ok(mpTheme.tokens.metricsPx.touchTarget >= 44);
  assert.equal(mpTheme.tokens.metricsRpx.touchTarget, mpTheme.tokens.metricsPx.touchTarget * 2);

  for (const [key, val] of Object.entries(mpTheme.tokens.color)) {
    if (String(val).toLowerCase() === "#c9352b") {
      assert.match(key, /^(price|promo)/, `#c9352b must only be used for price/promo, found on ${key}`);
    }
  }
});

test("dist/studio.tokens.json uses medium-dark neutral workbench bg and 24-28px compact controls", () => {
  const studio = readJson("dist/studio.tokens.json");
  assert.equal(studio.theme_id, "studio");
  assert.notEqual(studio.colors.workbench_bg.toLowerCase(), "#ffffff");
  assert.notEqual(studio.colors.canvas_bg.toLowerCase(), "#ffffff");
  assert.ok(hexLuminance(studio.colors.workbench_bg) < 0.1, "workbench_bg must be dark neutral gray");
  assert.ok(hexLuminance(studio.colors.canvas_bg) < 0.1, "canvas_bg must be dark neutral gray");
  assert.ok(studio.metrics.control_height_px >= 24 && studio.metrics.control_height_px <= 28);
  assert.ok(studio.metrics.control_height_min_px >= 24);
  assert.ok(studio.metrics.control_height_max_px <= 28);
  assert.equal(studio.typography.numeric_variant, "tabular-nums");
});

test("dist/tokens.manifest.json SHA256 hashes strictly match generated artifacts", () => {
  const manifest = readJson("dist/tokens.manifest.json");
  for (const [name, entry] of Object.entries(manifest.artifacts)) {
    const content = readFileSync(resolve(ROOT, entry.path), "utf8");
    assert.equal(entry.sha256, sha256(content), `SHA256 mismatch for ${name}`);
    assert.equal(entry.bytes, Buffer.byteLength(content, "utf8"), `byte size mismatch for ${name}`);
  }
});

test("UI_SPEC.md is present and <= 150 lines", () => {
  const specPath = resolve(ROOT, "UI_SPEC.md");
  assert.ok(existsSync(specPath));
  const lines = readFileSync(specPath, "utf8").trimEnd().split("\n");
  assert.ok(lines.length <= 150, `UI_SPEC.md has ${lines.length} lines, expected <= 150`);
});

test("preview/index.html is standalone, has zero external network links, and matches current tokens", () => {
  const htmlPath = resolve(ROOT, "preview/index.html");
  assert.ok(existsSync(htmlPath));
  const html = readFileSync(htmlPath, "utf8");
  assert.doesNotMatch(html, /https?:\/\//i, "preview/index.html must not reference external http(s) URLs");

  const match = html.match(
    /\/\* __SJ_TOKENS_START__ \*\/\s*window\.__SJ_DESIGN_TOKENS__ = ([\s\S]*?);\s*\/\* __SJ_TOKENS_END__ \*\//
  );
  assert.ok(match, "preview/index.html must contain injected __SJ_DESIGN_TOKENS__ payload");
  const embedded = JSON.parse(match[1]);
  assert.ok(embedded.themes.admin);
  assert.ok(embedded.themes.miniprogram);
  assert.ok(embedded.themes.studio);

  const adminTheme = readJson("tokens/themes/admin.json");
  assert.equal(
    Object.keys(embedded.themes.admin.cssVars).length,
    Object.keys(adminTheme.cssVars).length
  );
});
