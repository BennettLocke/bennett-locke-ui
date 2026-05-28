<template>
  <view class="sj-dropdown-menu" :class="{ 'is-open': open }" :style="scaleStyle">
    <slot name="trigger">
      <button @click="toggle">{{ triggerText }}</button>
    </slot>
    <view v-if="open" class="sj-dropdown-menu__content">
      <slot>
        <view class="sj-dropdown-menu__group">
          <view class="sj-dropdown-menu__label">我的账户</view>
          <view v-for="(item, index) in items" :key="index" :class="itemClass(item)" @click="selectItem(item)">
            <text>{{ item.label }}</text>
            <text v-if="item.shortcut" class="sj-dropdown-menu__shortcut">{{ item.shortcut }}</text>
          </view>
        </view>
      </slot>
    </view>
  </view>
</template>

<script>
export default {
  name: "SjDropdownMenu",
  emits: ["select", "update:open"],
  props: {
    open: { type: Boolean, default: false },
    triggerText: { type: String, default: "打开" },
    scale: { type: Number, default: 0.8 },
    items: {
      type: Array,
      default: () => [
        { label: "资料" },
        { label: "账单" },
        { label: "团队" },
        { label: "订阅" },
      ],
    },
  },
  computed: {
    scaleStyle() {
      return { "--sj-dropdown-menu-scale": this.scale };
    },
  },
  methods: {
    toggle() {
      this.$emit("update:open", !this.open);
    },
    selectItem(item) {
      this.$emit("select", item);
      this.$emit("update:open", false);
    },
    itemClass(item) {
      return ["sj-dropdown-menu__item", item.danger ? "is-danger" : ""];
    },
  },
};
</script>

<style scoped>
.sj-dropdown-menu{position:relative;display:inline-flex;color:#18181b}
.sj-dropdown-menu__content{position:absolute;z-index:30;left:50%;top:calc(100% + 8px);min-width:calc(192px*var(--sj-dropdown-menu-scale,1));border:1px solid #e4e4e7;border-radius:10px;padding:4px;background:#fff;box-shadow:0 8px 24px rgba(0,0,0,.12);transform:translateX(-50%)}
.sj-dropdown-menu__group{display:grid}
.sj-dropdown-menu__label{min-height:calc(28px*var(--sj-dropdown-menu-scale,1));display:flex;align-items:center;padding:calc(6px*var(--sj-dropdown-menu-scale,1)) calc(8px*var(--sj-dropdown-menu-scale,1));font-size:calc(12px*var(--sj-dropdown-menu-scale,1));line-height:calc(16px*var(--sj-dropdown-menu-scale,1));font-weight:500}
.sj-dropdown-menu__item{min-height:calc(32px*var(--sj-dropdown-menu-scale,1));display:flex;align-items:center;gap:calc(8px*var(--sj-dropdown-menu-scale,1));border-radius:6px;padding:calc(6px*var(--sj-dropdown-menu-scale,1)) calc(8px*var(--sj-dropdown-menu-scale,1));font-size:calc(14px*var(--sj-dropdown-menu-scale,1));line-height:calc(20px*var(--sj-dropdown-menu-scale,1))}
.sj-dropdown-menu__shortcut{margin-left:auto;color:#71717a;font-size:calc(12px*var(--sj-dropdown-menu-scale,1))}
.is-danger{color:#e7000b}
</style>
