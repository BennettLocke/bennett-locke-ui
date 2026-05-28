(function () {
  const groups = [
    {
      label: "规范",
      items: [
        ["text", "文字", "字体、字号、颜色、缩放和响应规则。"],
      ],
    },
    {
      label: "基础表单",
      items: [
        ["button", "按钮", "按钮变体、尺寸、图标、加载、按钮组和 RTL。"],
        ["button-group", "按钮组", "方向、尺寸、嵌套、拆分、输入、菜单和弹出层。"],
        ["input", "输入框", "输入、禁用、无效状态和表单组合。"],
        ["label", "标签", "表单标签、禁用状态和控件对齐。"],
        ["checkbox", "复选框", "基础、说明、禁用、分组、表格、无效和 RTL。"],
        ["separator", "分隔线", "水平和垂直分隔线。"],
        ["skeleton", "骨架", "加载占位、圆形头像和内容骨架。"],
      ],
    },
    {
      label: "反馈",
      items: [
        ["alert", "警报", "提示信息、危险状态、操作区域、自定义颜色和 RTL。"],
        ["alert-dialog", "警报对话", "基础、小尺寸、媒体、危险操作和 RTL。"],
        ["badge", "徽章", "变体、图标、加载、链接、自定义颜色和 RTL。"],
      ],
    },
    {
      label: "展示与数据",
      items: [
        ["avatar", "头像", "基础头像、徽标、头像组、尺寸和下拉菜单。"],
        ["aspect-ratio", "宽高比", "16:9、正方形、竖图和 RTL。"],
        ["breadcrumb", "面包屑", "基础、分隔符、下拉、折叠、链接组件和 RTL。"],
        ["card", "卡片", "登录卡片、紧凑尺寸、图片卡片和 RTL。"],
        ["carousel", "轮播", "尺寸、间距、方向、API、插件和 RTL。"],
        ["calendar", "日历", "日期、范围、月份年份、预设、时间和周数。"],
        ["chart", "图表", "柱状图、网格、坐标轴、Tooltip 和图例。"],
        ["data-table", "数据表格", "筛选、列控制、行操作、分页、排序、可见性和行选择。"],
      ],
    },
    {
      label: "浮层与选择",
      items: [
        ["collapsible", "可折叠", "订单详情、基础、设置面板、文件树和 RTL。"],
        ["combobox", "组合框", "基础、多选、清除、分组、自定义、状态和 RTL。"],
        ["command", "命令面板", "内联命令菜单、对话框触发、快捷键、分组、多项目和 RTL。"],
        ["context-menu", "上下文菜单", "右键触发、子菜单、快捷键、分组、复选项、单选组和危险项。"],
        ["date-picker", "日期选择器", "基础日期、范围、出生日期、输入框、时间和自然语言选择。"],
        ["dialog", "对话框", "自定义关闭、无关闭按钮、固定底部和可滚动内容。"],
        ["drawer", "抽屉", "可滚动内容、方向和响应式对话框。"],
        ["dropdown-menu", "下拉菜单", "基础、子菜单、快捷键、图标、复选项、单选组、危险项和头像菜单。"],
      ],
    },
    {
      label: "业务组件",
      items: [
        ["product-gallery", "商品图库", "商品主图、颜色图、缩略图和加载状态。"],
        ["product-param-list", "商品参数", "商品详情页参数列表。"],
        ["category-product-card", "分类商品卡片", "分类页商品卡片、规格、颜色和价格信息。"],
        ["order-card", "订单卡片", "生产订单卡片、设计稿、进度、字段和操作按钮。"],
        ["bottom-action-bar", "底部操作栏", "小程序商品详情页底部固定操作区。"],
        ["bottom-nav", "底部导航", "小程序底部主导航，复用老版图片按钮和圆角浮层。"],
      ],
    },
    {
      label: "页面模板",
      items: [
        ["login-page", "登录页", "手机号登录、账号密码登录、注册账号和游客浏览。"],
        ["my-page", "我的页", "默认头像、账号状态、订单入口、客服入口和底部导航。"],
        ["search-page", "搜索页", "商品搜索、热门关键词、历史记录和结果卡片。"],
        ["order-page", "订单页", "生产部订单列表、查询态、订单卡片和进度筛选。"],
        ["settings-page", "设置页", "账号设置、通用设置、缓存清理、协议和退出登录。"],
      ],
    },
  ];

  const allItems = groups.flatMap((group) =>
    group.items.map(([name, title, description]) => ({ group: group.label, name, title, description }))
  );

  function currentName() {
    const file = location.pathname.split("/").pop() || "index.html";
    return file.replace(/\.html$/, "");
  }

  function navHtml(active) {
    const homeClass = active === "index" ? "sj-text-sidebar-item is-active" : "sj-text-sidebar-item";
    const home = `<a class="${homeClass}" href="./index.html">首页</a>`;
    const grouped = groups
      .map((group) => {
        const label = `<p class="sj-text-sidebar-label">${group.label}</p>`;
        const items = group.items
          .map(([name, title]) => {
            const cls = name === active ? "sj-text-sidebar-item is-active" : "sj-text-sidebar-item";
            return `<a class="${cls}" href="./${name}.html">${title}</a>`;
          })
          .join("");
        return label + items;
      })
      .join("");
    return home + grouped;
  }

  function componentCardHtml(item) {
    return `<a class="component-link" href="./${item.name}.html">
      <span class="component-link__top"><span class="sj-text-section-title">${item.title}</span><span class="component-link__group">${item.group}</span></span>
      <span class="sj-text-example-description">${item.description}</span>
      <span class="component-link__meta"><span>CSS</span><span>uni-app</span><span>预览</span></span>
    </a>`;
  }

  function sectionsHtml() {
    return groups
      .map((group) => {
        const cards = group.items
          .map(([name, title, description]) => componentCardHtml({ group: group.label, name, title, description }))
          .join("");
        return `<section class="component-section" aria-labelledby="section-${group.label}">
          <div class="component-section__header">
            <h2 id="section-${group.label}" class="sj-text-section-title">${group.label}</h2>
            <span class="component-section__count">${group.items.length} 个</span>
          </div>
          <div class="component-grid">${cards}</div>
        </section>`;
      })
      .join("");
  }

  function mountStats() {
    const total = allItems.length;
    const groupCount = groups.length;
    document.querySelectorAll("[data-component-total]").forEach((node) => {
      node.textContent = String(total);
    });
    document.querySelectorAll("[data-component-groups]").forEach((node) => {
      node.textContent = String(groupCount);
    });
  }

  function mount() {
    const active = currentName();
    document.querySelectorAll(".sidebar-group").forEach((nav) => {
      nav.innerHTML = navHtml(active);
    });

    const sections = document.querySelector(".component-sections");
    if (sections && active === "index") {
      sections.innerHTML = sectionsHtml();
    }

    const legacyGrid = document.querySelector(".component-grid[data-auto-components]");
    if (legacyGrid && active === "index") {
      legacyGrid.innerHTML = allItems.map(componentCardHtml).join("");
    }

    mountStats();
  }

  window.NorthStarPreview = { groups, items: allItems };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
