# Bennett Locke UI

[中文说明](#中文说明) | [English](#english)

## 中文说明

Bennett Locke UI 是 Polaris AI Agent 的组件库仓库，维护后台、uni-app 小程序和静态预览之间共用的视觉与交互基础。

仓库地址：

- [BennettLocke/bennett-locke-ui](https://github.com/BennettLocke/bennett-locke-ui)
- npm 包名：`@bennett-locke/polaris-ui`
- 当前版本：`0.1.0`

### 内容

```text
css-components/          CSS / HTML 组件本体
uni-app-components/      uni-app 组件本体
preview/                 静态预览入口和组件验收页面
tests/                   Node 测试
```

### 组件类型

- 基础组件：按钮、输入框、标签、复选框、分隔线、骨架屏。
- 反馈组件：警报、警报对话框、徽章。
- 数据展示：头像、卡片、轮播、日历、图表、数据表格。
- 浮层与选择：对话框、抽屉、下拉菜单、上下文菜单、日期选择器、命令面板。
- 业务组件：商品图库、商品参数、分类商品卡、订单卡片、订单页、底部操作栏、底部导航。
- 页面模板：登录页、我的页、搜索页、订单页、设置页。

### 本地预览

```bash
python -m http.server 5188 --bind 127.0.0.1
```

然后打开：

```text
http://127.0.0.1:5188/preview/index.html
```

### 测试

```bash
npm test
```

### 打包检查

```bash
npm run pack:dry
```

当前包会包含：

- `css-components/`
- `uni-app-components/`
- `preview/`
- `README.md`
- `CHANGELOG.md`

### 发布

这个仓库可以作为 npm 包发布，但当前只完成可打包基础。正式发布到 npm 前，需要配置 npm 账号和 automation token。

更新版本时：

```bash
npm version patch --no-git-tag-version
npm test
npm run pack:dry
git add package.json CHANGELOG.md
git commit -m "Release component library version"
git tag -a v0.1.0 -m "v0.1.0"
git push origin main
git push origin v0.1.0
```

## English

Bennett Locke UI is the component-library repository for Polaris AI Agent. It keeps shared visual and interaction foundations aligned across the admin console, uni-app mini program, and static preview pages.

- Repository: [BennettLocke/bennett-locke-ui](https://github.com/BennettLocke/bennett-locke-ui)
- npm package: `@bennett-locke/polaris-ui`
- Current version: `0.1.0`

### Contents

```text
css-components/          CSS / HTML component implementations
uni-app-components/      uni-app component implementations
preview/                 Static preview and acceptance pages
tests/                   Node tests
```

### Commands

```bash
npm test
npm run pack:dry
python -m http.server 5188 --bind 127.0.0.1
```

Preview entry:

```text
http://127.0.0.1:5188/preview/index.html
```

### Package Notes

The package is ready for `npm pack`. Publishing to npm should be enabled only after an npm account and automation token are configured.
