# Bennett Locke UI / 北极星组件库

面向小程序和网页预览的中文组件库。当前仓库同时维护三套内容：

- `css-components/`：CSS / HTML 版本组件本体
- `uni-app-components/`：uni-app 版本组件本体
- `preview/`：组件预览与验收页面

预览页只用于检查真实组件效果，不能用临时页面样式伪造组件外观。后续修改组件时，必须先改组件本体，再更新对应预览页。

## 当前状态

- 组件与页面：38 个
- 分类：7 组
- 预览入口：`preview/index.html`
- CSS 组件：38 个
- uni-app 组件：38 个
- 组件预览页：38 个
- 测试文件：`tests/*.test.mjs`

## 目录结构

```text
.
├── css-components/          # CSS / HTML 组件本体
├── uni-app-components/      # uni-app 组件本体
├── preview/                 # 预览首页和每个组件的独立预览页
├── tests/                   # Node 测试
├── README.md
└── 组件库重做工作规范.md
```

## 本地预览

在仓库根目录启动静态服务：

```powershell
python -m http.server 5188 --bind 127.0.0.1
```

然后打开：

```text
http://127.0.0.1:5188/preview/index.html
```

每个组件都有独立页面，例如：

```text
http://127.0.0.1:5188/preview/button.html
http://127.0.0.1:5188/preview/alert.html
http://127.0.0.1:5188/preview/calendar.html
```

## 运行测试

```powershell
node --test tests/*.test.mjs
```

当前测试用于检查关键组件文件是否齐全、预览入口是否存在、业务页面结构是否稳定，以及 CSS / uni-app / 预览之间的基础对应关系。

## 组件分类

### 规范

- 文字

### 基础表单

- 按钮
- 按钮组
- 输入框
- 标签
- 复选框
- 分隔线
- 骨架屏

### 反馈

- 警报
- 警报对话
- 徽章

### 展示与数据

- 头像
- 宽高比
- 面包屑
- 卡片
- 轮播
- 日历
- 图表
- 数据表格

### 浮层与选择

- 可折叠
- 组合框
- 命令面板
- 上下文菜单
- 日期选择器
- 对话框
- 抽屉
- 下拉菜单

### 业务组件

- 商品图库
- 商品参数
- 分类商品卡
- 订单卡片
- 底部操作栏
- 底部导航

### 页面模板

- 登录页
- 我的页面
- 搜索页
- 订单页
- 设置页

## 组件开发规则

每个组件必须同时维护：

```text
css-components/{name}.css
uni-app-components/sj-{name}/sj-{name}.vue
preview/{name}.html
```

开发顺序：

1. 先确认官网示例数量、顺序、状态和尺寸。
2. 先修改 CSS 组件本体。
3. 再修改 uni-app 组件本体。
4. 最后修改对应的独立预览页。
5. 跑测试和浏览器预览检查。
6. 确认没有覆盖、删除或缩水其他已完成组件。

## 预览页规则

- `preview/index.html` 只做入口和导航，不堆组件详情。
- 一个组件一个预览页。
- 预览页必须引用对应的 `css-components/*.css`。
- 预览页展示的是组件本体效果，不允许只在页面里写假样式。
- 侧边导航和首页组件入口由 `preview/preview-framework.js` 统一维护。

## 命名规则

CSS 类名统一使用 `sj-` 前缀：

```text
sj-button
sj-alert
sj-card
```

uni-app 组件目录和组件文件也使用 `sj-` 前缀：

```text
uni-app-components/sj-button/sj-button.vue
uni-app-components/sj-alert/sj-alert.vue
uni-app-components/sj-card/sj-card.vue
```

## 设计基准

组件视觉以 shadcn/ui 的 Radix UI 示例为基准，中文化时只替换文案，不改变示例数量、顺序、布局、状态、尺寸和交互结构。

字体基准在 `css-components/text.css` 中维护。其他组件应复用文字规范中的字号、行高、字重、颜色和缩放比例。

## 更新流程

```powershell
git status
node --test tests/*.test.mjs
git add -A
git commit -m "Update component library"
git push
```

提交前必须确认：

- CSS / uni-app / 预览三套文件数量一致
- 当前组件预览页能打开
- 首页能进入该组件
- 已完成组件没有被误删或覆盖
- 测试通过
