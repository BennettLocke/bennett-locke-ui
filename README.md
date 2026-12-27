# Bennett Locke UI

肆计包装三端（北极星后台 / 小程序 / 肆界工作台）的极简单源真相设计基线仓。

- 仓库：[BennettLocke/bennett-locke-ui](https://github.com/BennettLocke/bennett-locke-ui)
- 包名：`@bennett-locke/polaris-ui`
- 旧版归档：`archive-v0.1` tag

## 目录结构

```text
tokens/
  base.json                  L1 公共底座（中性灰阶、语义色、字阶、圆角、间距、动效、层级）
  themes/admin.json          L2 北极星后台特化（纯白画布、1px 细线、32px 紧凑密度）
  themes/miniprogram.json    L2 小程序特化（白底衬实物、#c9352b 仅价格促销、>=44px/88rpx 热区）
  themes/studio.json         L2 肆界工作台特化（中深灰中性铬框、24~28px 高密度检查器）
scripts/build-tokens.mjs     零依赖构建脚本（同步生成 dist/* 与 preview/index.html 内嵌数据）
dist/                        确定性构建产物（admin.tokens.css / miniprogram.tokens.scss / studio.tokens.json / tokens.manifest.json）
preview/index.html           单文件零外部依赖静态预览页（支持 file:// 直开）
tests/                       Node 原生自动化校验（node:test）
UI_SPEC.md                   一页纸设计规范（<=150 行）
```

## 常用命令

```bash
npm run build      # 从 tokens/*.json 生成 dist/* 并同步 preview/index.html
npm test           # 运行完整基线、兼容性与产物 SHA256 校验
npm run pack:dry   # 校验 npm 打包清单
```

## 预览与消费

- **静态预览**：直接双击或用浏览器打开 `preview/index.html`（零外部网络请求，零 CORS 报错），顶部可实时切换三端主题。
- **北极星后台**：引入 `dist/admin.tokens.css`（100% 向后兼容既有 `--sj-*` 变量）。
- **小程序**：引入 `dist/miniprogram.tokens.scss`（提供 `$sj-*` SCSS 变量与 `page { --sj-* }`，清晰区分 `px` / `rpx`）。
- **肆界工作台（Rust）**：直接反序列化 `dist/studio.tokens.json`。

详细红线与组件状态口径见 [UI_SPEC.md](./UI_SPEC.md)。
