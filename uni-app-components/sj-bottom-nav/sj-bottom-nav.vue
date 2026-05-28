<template>
  <view
    class="sj-bottom-nav"
    :class="[fixedClass, safeClass, flatClass, customClass]"
    :style="navStyle"
  >
    <view class="sj-bottom-nav__shell">
      <button
        v-for="item in normalizedItems"
        :key="item.value"
        class="sj-bottom-nav__item"
        :class="{ 'is-active': item.value === active }"
        @tap="handleTap(item)"
      >
        <view class="sj-bottom-nav__icon-wrap">
          <image
            v-if="item.activeIcon || item.icon"
            class="sj-bottom-nav__icon"
            :src="item.value === active ? item.activeIcon : item.icon"
            mode="aspectFit"
          />
        </view>
        <text class="sj-bottom-nav__label">{{ item.label }}</text>
        <text v-if="item.badge" class="sj-bottom-nav__badge">{{ item.badge }}</text>
      </button>
    </view>
  </view>
</template>

<script>
const DEFAULT_ITEMS = [
  {
    value: "home",
    label: "首页",
    url: "/pages/index/index",
    iconPath: "https://img.513sjbz.com/static/upload/images/app_center_nav/2026/03/30/1774869699282797.png",
    selectedIconPath: "https://img.513sjbz.com/static/upload/images/app_center_nav/2026/03/30/1774869699200935.png",
  },
  {
    value: "category",
    label: "分类",
    url: "/pages/goods-category/goods-category",
    iconPath: "https://img.513sjbz.com/static/upload/images/app_center_nav/2026/03/30/1774869699309568.png",
    selectedIconPath: "https://img.513sjbz.com/static/upload/images/app_center_nav/2026/03/30/1774869698249700.png",
  },
  {
    value: "order",
    label: "订单",
    url: "/pages/order/order",
    iconPath: "https://img.513sjbz.com/static/upload/images/app_center_nav/2026/03/30/1774869699858406.png",
    selectedIconPath: "https://img.513sjbz.com/static/upload/images/app_center_nav/2026/03/30/1774869699328333.png",
  },
  {
    value: "user",
    label: "我的",
    url: "/pages/user/user",
    iconPath: "https://img.513sjbz.com/static/upload/images/app_center_nav/2026/03/30/1774869699161830.png",
    selectedIconPath: "https://img.513sjbz.com/static/upload/images/app_center_nav/2026/03/30/1774869699255558.png",
  },
];

function firstImageUrl(value) {
  if (Array.isArray(value) && value.length > 0) {
    return firstImageUrl(value[0]);
  }
  if (value && typeof value === "object") {
    return value.url || value.src || value.image || "";
  }
  return typeof value === "string" ? value : "";
}

function normalizeItem(item = {}, index = 0) {
  const fallback = DEFAULT_ITEMS[index] || {};
  const value = item.value || item.name || fallback.value || String(index);
  const label = item.label || item.text || item.name || fallback.label || "";
  const icon = item.icon || item.iconPath || item.icon_url || firstImageUrl(item.img) || fallback.iconPath || "";
  const activeIcon = item.activeIcon || item.selectedIconPath || item.selectedIcon || item.selected_icon || item.selected_icon_url || firstImageUrl(item.img_checked) || fallback.selectedIconPath || icon || "";
  return {
    ...item,
    value,
    label,
    icon,
    activeIcon,
    url: item.url || item.pagePath || fallback.url || "",
    openType: item.openType || fallback.openType || "switchTab",
    badge: item.badge || "",
  };
}

export default {
  name: "SjBottomNav",
  emits: ["change", "navigate"],
  props: {
    items: {
      type: Array,
      default: () => DEFAULT_ITEMS,
    },
    active: { type: String, default: "home" },
    fixed: { type: Boolean, default: true },
    safeArea: { type: Boolean, default: true },
    flat: { type: Boolean, default: false },
    maxWidth: { type: String, default: "430px" },
    scale: { type: Number, default: 1 },
    autoNavigate: { type: Boolean, default: true },
    customClass: { type: String, default: "" },
  },
  computed: {
    normalizedItems() {
      return (this.items && this.items.length ? this.items : DEFAULT_ITEMS)
        .map(normalizeItem)
        .filter((item) => item.label);
    },
    fixedClass() {
      return this.fixed ? "" : "sj-bottom-nav--static";
    },
    safeClass() {
      return this.safeArea ? "sj-bottom-nav--safe" : "";
    },
    flatClass() {
      return this.flat ? "sj-bottom-nav--flat" : "";
    },
    navStyle() {
      return {
        "--sj-bottom-nav-max-width": this.maxWidth,
        "--sj-bottom-nav-scale": this.scale,
      };
    },
  },
  methods: {
    handleTap(item) {
      this.$emit("change", item.value);
      this.$emit("navigate", item);

      if (!this.autoNavigate || !item.url || typeof uni === "undefined") return;
      if (item.openType === "navigateTo" && uni.navigateTo) {
        uni.navigateTo({ url: item.url });
        return;
      }
      if (uni.switchTab) {
        uni.switchTab({ url: item.url });
      }
    },
  },
};
</script>

<style scoped>
.sj-bottom-nav {
  box-sizing: border-box;
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 30;
  width: 100%;
  min-width: 0;
  padding: 0 calc(14px * var(--sj-bottom-nav-scale, 1)) calc(10px * var(--sj-bottom-nav-scale, 1));
  color: #18181b;
  font-family: "PingFang SC", "PingFang TC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  letter-spacing: 0;
  pointer-events: none;
}

.sj-bottom-nav--static {
  position: relative;
  right: auto;
  bottom: auto;
  left: auto;
  z-index: auto;
  padding: 0;
}

.sj-bottom-nav__shell {
  box-sizing: border-box;
  width: min(100%, var(--sj-bottom-nav-max-width, 430px));
  min-width: 0;
  min-height: calc(66px * var(--sj-bottom-nav-scale, 1));
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: stretch;
  gap: calc(2px * var(--sj-bottom-nav-scale, 1));
  margin: 0 auto;
  padding: calc(8px * var(--sj-bottom-nav-scale, 1));
  padding-bottom: calc(8px + env(safe-area-inset-bottom));
  border: 1px solid #e4e4e7;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 -8px 24px rgba(24, 24, 27, 0.08);
  pointer-events: auto;
}

.sj-bottom-nav--flat .sj-bottom-nav__shell {
  border-radius: 0;
  border-right: 0;
  border-bottom: 0;
  border-left: 0;
  box-shadow: none;
}

.sj-bottom-nav__item {
  box-sizing: border-box;
  position: relative;
  min-width: 0;
  min-height: calc(48px * var(--sj-bottom-nav-scale, 1));
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: calc(4px * var(--sj-bottom-nav-scale, 1));
  padding: calc(3px * var(--sj-bottom-nav-scale, 1)) calc(4px * var(--sj-bottom-nav-scale, 1));
  border: 0;
  border-radius: 16px;
  background: transparent;
  color: #71717a;
  font-family: inherit;
  line-height: 1;
  pointer-events: auto;
}

.sj-bottom-nav__item::after {
  border: 0;
}

.sj-bottom-nav__item.is-active {
  color: #18181b;
}

.sj-bottom-nav__icon-wrap {
  width: calc(32px * var(--sj-bottom-nav-scale, 1));
  height: calc(26px * var(--sj-bottom-nav-scale, 1));
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
}

.sj-bottom-nav__icon {
  width: 22px;
  height: 22px;
  display: block;
}

.sj-bottom-nav__label {
  max-width: 100%;
  overflow: hidden;
  color: currentColor;
  font-size: 11px;
  line-height: calc(14px * var(--sj-bottom-nav-scale, 1));
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.sj-bottom-nav__badge {
  position: absolute;
  top: calc(4px * var(--sj-bottom-nav-scale, 1));
  right: calc(20px * var(--sj-bottom-nav-scale, 1));
  min-width: calc(16px * var(--sj-bottom-nav-scale, 1));
  height: calc(16px * var(--sj-bottom-nav-scale, 1));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 calc(4px * var(--sj-bottom-nav-scale, 1));
  border: 1px solid #ffffff;
  border-radius: 999px;
  background: #18181b;
  color: #ffffff;
  font-size: calc(10px * var(--sj-bottom-nav-scale, 1));
  line-height: calc(14px * var(--sj-bottom-nav-scale, 1));
  font-weight: 600;
}
</style>
