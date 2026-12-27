# 肆计包装 UI 设计基线规范（UI_SPEC）

> 单源真相：`tokens/base.json`（L1 底座）+ `tokens/themes/*.json`（L2 三端特化）。严禁绕过 token 私造色值或非标尺寸。

## 1. 北极星后台硬性口径

- **纯白画布**：主工作区画布为 `#ffffff`（`--sj-page` / `--sj-surface`），靠留白与 `1px solid #e4e4e7` 细线建立层级。
- **零多余灰底盒**：禁止用整页灰底再套一层层白色/灰色圆角卡片（“灰底套娃”）；仅侧栏、表头、次级提示槽位允许使用 `#fafafa` / `#f4f4f5`。
- **纯黑克制交互**：主按钮与核心激活态使用 `#18181b`（悬停 `#27272a`），次级按钮使用白底 `1px` 细线描边；语义色仅表达状态，不作装饰。
- **紧凑密度与数字对齐**：默认控件 `32px`、表格行 `38px`，金额/数量/库存/尺寸强制 `font-variant-numeric: tabular-nums`。

| 维度 | 正例（允许） | 反例（禁止） |
| --- | --- | --- |
| 页面层级 | 纯白画布 + `1px` 细线分区 + 充足留白 | 整页深灰底 + 卡片里再嵌灰底小盒 |
| 阴影使用 | 常规区块 0 阴影，仅 Popover/Dialog 用轻阴影 | 给每张卡片、每个按钮叠加弥散重阴影 |
| 色彩克制 | 黑白灰为主，4 语义色仅用于状态反馈 | 滥用高饱和蓝/橙/紫或硬编码野色值 |

## 2. 三端定位差异对照表

| 维度 | 北极星后台 (`admin`) | 小程序 (`miniprogram`) | 肆界工作台 (`studio`) |
| --- | --- | --- | --- |
| 画布底色 | `#ffffff` 纯白画布 | `#fafafa` / `#ffffff` 衬托实物图 | `#1e1e21` 铬框 + `#18181b`~`#3f3f46` 可控中性画布（禁纯白大画布） |
| 主交互色 | `#18181b` 纯黑 | `#18181b` 纯黑 | `#fafafa` 高亮浅字 / `#3b82f6` 选中态 |
| 强调色规则 | 仅 4 类语义状态色 | 朱红 `#c9352b` **仅限价格/促销** | 刀版线语义色（裁切红/压痕蓝/出血紫） |
| 控件密度 | `32px`（xs `24` / sm `28` / lg `36`） | 触控热区 `>= 44px` / `88rpx`（750 基准 1px=2rpx） | `24~28px`（默认 `26px`），参数字号 `11~12px` |
| 产物消费 | `dist/admin.tokens.css` | `dist/miniprogram.tokens.scss` | `dist/studio.tokens.json`（Rust `serde`） |

## 3. 核心组件状态矩阵（9 类高频组件）

| 组件 | 变体 / 结构 | 必须覆盖状态 | 关键约束 |
| --- | --- | --- | --- |
| **Button** | `default` / `outline` / `secondary` / `ghost` / `destructive` | normal / hover / focus-visible / active / disabled / loading | 焦点环 `3px` 灰环；disabled 降透明度 `0.5` 且禁用指针 |
| **Input / Select** | 单行输入、下拉选择、数值框 | normal / hover / focus / invalid / disabled | 1px `#d4d4d8` 边框；invalid 用 danger 边框与提示文 |
| **Table** | 紧凑数据表、行内操作 | header / default / hover / selected / empty | 表头 `#fafafa`；数值列右对齐 + `tabular-nums` |
| **Badge / Tag** | `neutral` / `success` / `warning` / `danger` / `info` | 浅底 + 1px 浅边 + 深色前景色 | 严禁高饱和纯色满底标签扎眼堆叠 |
| **Card / Section** | 细线分区块、摘要块 | default / interactive-hover | 1px 细线边框，禁止无意义多层灰底嵌套 |
| **Dialog / Drawer** | 居中确认框、右侧详情抽屉 | open / close / focus-trap / backdrop | 轻阴影 + 1px 边框；主次操作右对齐且主按钮唯一 |
| **Alert / Toast** | 4 类语义提示条、轻量浮层通知 | info / success / warning / danger | 文案短句直给，Toast 层级 `z-index: 80` |
| **Empty / Loading** | 空态说明 + 操作、骨架屏 | empty / skeleton / inline-spinner | 骨架屏中性灰低对比闪烁，禁止花哨动画 |
| **端侧特色条** | 后台筛选条 / 小程序底栏 / 肆界检查器 | 跟随端侧密度与单位规范 | 小程序热区 `>= 44px`；肆界参数栏 `26px` 等宽数字 |

## 4. 红线与例外审批规则

1. **禁止硬编码野色值**：业务样式严禁出现未登记的 hex/rgb/hsl 颜色（包括 `#ff0000`、`#333` 等），一律引用本仓 `--sj-*` / `$sj-*` / `studio.tokens.json`。
2. **禁止私造非标尺寸与灰底套盒**：控件高度、圆角、间距必须落在阶梯内；不得在纯白页上叠加多余灰底外框。
3. **小程序朱红铁律**：`#c9352b` 只允许用于商品价格、阶梯价与促销角标，禁止染到主按钮、导航激活态或正文。
4. **新增 Token 审批流程**：
   - 先核对是否可复用既有 L1/L2 token；
   - 确需新增时，在 `tokens/` 提交 PR 并说明使用场景与对比度（正文 `>= 4.5:1`，大字/图标 `>= 3:1`）；
   - 运行 `npm run build && npm test`，经总管与设计复核后合入 `main`。

## 5. 构建、消费与单页预览

```bash
npm run build      # 生成 dist/* 确定性产物并同步 preview/index.html 内嵌数据
npm test           # 校验 schema、后台 --sj-* 100% 兼容、SHA256 与规范约束
npm run pack:dry   # 校验 npm 发布文件清单
```

- **单页预览**：直接用浏览器打开 `preview/index.html`（支持 `file://` 双击，零外部依赖、零 CORS 报错），顶部切换「北极星后台 / 小程序 / 肆界工作台」实时验色、验字阶与组件拼装态。
- **版本发布**：业务仓按版本锁依赖或同步 `dist/` 产物，核对 `dist/tokens.manifest.json` 中的 SHA256 确保零漂移。
