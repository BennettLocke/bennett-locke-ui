<template>
  <view class="sj-context-menu" :class="{ 'is-open': open }" :style="scaleStyle">
    <view class="sj-context-menu__trigger" @click="toggle" @longpress="openMenu">
      <slot name="trigger">{{ triggerText }}</slot>
    </view>
    <view v-if="open" class="sj-context-menu__content">
      <slot>
        <view
          v-for="(item, index) in items"
          :key="index"
          :class="itemClass(item)"
          @click="selectItem(item)"
        >
          <text v-if="item.icon" class="sj-context-menu__icon">{{ item.icon }}</text>
          <text>{{ item.label }}</text>
          <text v-if="item.shortcut" class="sj-context-menu__shortcut">{{ item.shortcut }}</text>
        </view>
      </slot>
    </view>
  </view>
</template>

<script>
export default {
  name: "SjContextMenu",
  emits: ["select", "update:open"],
  props: {
    open: { type: Boolean, default: false },
    triggerText: { type: String, default: "长按或点击这里" },
    scale: { type: Number, default: 0.8 },
    items: {
      type: Array,
      default: () => [
        { label: "后退" },
        { label: "前进", disabled: true },
        { label: "重新加载" },
      ],
    },
  },
  computed: {
    scaleStyle() {
      return { "--sj-context-menu-scale": this.scale };
    },
  },
  methods: {
    toggle() {
      this.$emit("update:open", !this.open);
    },
    openMenu() {
      this.$emit("update:open", true);
    },
    selectItem(item) {
      if (item.disabled || item.type === "label" || item.type === "separator") return;
      this.$emit("select", item);
      this.$emit("update:open", false);
    },
    itemClass(item) {
      if (item.type === "label") return "sj-context-menu__label";
      if (item.type === "separator") return "sj-context-menu__separator";
      return [
        item.type === "checkbox" ? "sj-context-menu__checkbox-item" : "",
        item.type === "radio" ? "sj-context-menu__radio-item" : "",
        !item.type ? "sj-context-menu__item" : "",
        item.checked ? "is-checked" : "",
        item.disabled ? "is-disabled" : "",
        item.danger ? "is-danger" : "",
      ];
    },
  },
};
</script>

<style scoped>
.sj-context-menu {
  position: relative;
  display: inline-flex;
  justify-content: center;
  color: #18181b;
}

.sj-context-menu__trigger {
  width: calc(320px * var(--sj-context-menu-scale, 1));
  height: calc(80px * var(--sj-context-menu-scale, 1));
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e4e4e7;
  border-radius: calc(8px * var(--sj-context-menu-scale, 1));
  background: #ffffff;
  font-size: calc(14px * var(--sj-context-menu-scale, 1));
  line-height: calc(20px * var(--sj-context-menu-scale, 1));
}

.sj-context-menu__content {
  position: absolute;
  z-index: 30;
  left: 50%;
  top: calc(100% + 8px);
  min-width: calc(192px * var(--sj-context-menu-scale, 1));
  border: 1px solid #e4e4e7;
  border-radius: 10px;
  padding: 4px;
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  transform: translateX(-50%);
}

.sj-context-menu__item,
.sj-context-menu__checkbox-item,
.sj-context-menu__radio-item {
  min-height: calc(32px * var(--sj-context-menu-scale, 1));
  display: flex;
  align-items: center;
  gap: calc(8px * var(--sj-context-menu-scale, 1));
  border-radius: 6px;
  padding: calc(6px * var(--sj-context-menu-scale, 1)) calc(8px * var(--sj-context-menu-scale, 1));
  color: #18181b;
  font-size: calc(14px * var(--sj-context-menu-scale, 1));
  line-height: calc(20px * var(--sj-context-menu-scale, 1));
  white-space: nowrap;
}

.sj-context-menu__checkbox-item,
.sj-context-menu__radio-item {
  padding-left: calc(28px * var(--sj-context-menu-scale, 1));
}

.sj-context-menu__label {
  min-height: calc(28px * var(--sj-context-menu-scale, 1));
  display: flex;
  align-items: center;
  padding: calc(6px * var(--sj-context-menu-scale, 1)) calc(8px * var(--sj-context-menu-scale, 1));
  color: #18181b;
  font-size: calc(12px * var(--sj-context-menu-scale, 1));
  line-height: calc(16px * var(--sj-context-menu-scale, 1));
  font-weight: 500;
}

.sj-context-menu__separator {
  height: 1px;
  margin: calc(4px * var(--sj-context-menu-scale, 1)) calc(-4px * var(--sj-context-menu-scale, 1));
  background: #e4e4e7;
}

.sj-context-menu__shortcut {
  margin-left: auto;
  color: #71717a;
  font-size: calc(12px * var(--sj-context-menu-scale, 1));
}

.sj-context-menu__icon {
  width: calc(16px * var(--sj-context-menu-scale, 1));
  text-align: center;
}

.is-disabled {
  opacity: 0.5;
}

.is-danger {
  color: #e7000b;
}
</style>
