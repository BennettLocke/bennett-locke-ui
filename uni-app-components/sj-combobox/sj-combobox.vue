<template>
  <view class="sj-combobox" :class="{ 'is-disabled': disabled, 'is-invalid': invalid }" :style="scaleStyle">
    <view class="sj-combobox__trigger">
      <text>{{ value || placeholder }}</text>
      <text>⌄</text>
    </view>
    <view v-if="open" class="sj-combobox__content">
      <view class="sj-combobox__search">{{ searchPlaceholder }}</view>
      <view class="sj-combobox__list">
        <view
          v-for="item in items"
          :key="item"
          class="sj-combobox__item"
          :class="{ 'is-active': item === value }"
          @click="$emit('update:value', item)"
        >
          <text>{{ item }}</text>
          <text v-if="item === value">✓</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "SjCombobox",
  emits: ["update:value"],
  props: {
    value: { type: String, default: "" },
    placeholder: { type: String, default: "选择框架" },
    searchPlaceholder: { type: String, default: "搜索框架..." },
    open: { type: Boolean, default: true },
    disabled: { type: Boolean, default: false },
    invalid: { type: Boolean, default: false },
    scale: { type: Number, default: 0.8 },
    items: {
      type: Array,
      default: () => ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"],
    },
  },
  computed: {
    scaleStyle() {
      return { "--sj-combobox-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-combobox {
  width: calc(240px * var(--sj-combobox-scale, 1));
  display: flex;
  flex-direction: column;
  gap: calc(8px * var(--sj-combobox-scale, 1));
  color: #18181b;
}

.sj-combobox__trigger {
  height: calc(36px * var(--sj-combobox-scale, 1));
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid #d4d4d8;
  border-radius: calc(6px * var(--sj-combobox-scale, 1));
  padding: 0 calc(12px * var(--sj-combobox-scale, 1));
  font-size: calc(14px * var(--sj-combobox-scale, 1));
  line-height: calc(20px * var(--sj-combobox-scale, 1));
}

.sj-combobox__content {
  overflow: hidden;
  border: 1px solid #e4e4e7;
  border-radius: calc(8px * var(--sj-combobox-scale, 1));
  background: #ffffff;
}

.sj-combobox__search {
  height: calc(40px * var(--sj-combobox-scale, 1));
  display: flex;
  align-items: center;
  border-bottom: 1px solid #e4e4e7;
  padding: 0 calc(10px * var(--sj-combobox-scale, 1));
  color: #71717a;
  font-size: calc(14px * var(--sj-combobox-scale, 1));
}

.sj-combobox__list {
  display: flex;
  flex-direction: column;
  gap: calc(2px * var(--sj-combobox-scale, 1));
  padding: calc(4px * var(--sj-combobox-scale, 1));
}

.sj-combobox__item {
  min-height: calc(32px * var(--sj-combobox-scale, 1));
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: calc(6px * var(--sj-combobox-scale, 1));
  padding: calc(6px * var(--sj-combobox-scale, 1)) calc(8px * var(--sj-combobox-scale, 1));
  font-size: calc(14px * var(--sj-combobox-scale, 1));
}

.sj-combobox__item.is-active {
  background: #f4f4f5;
}

.sj-combobox.is-disabled {
  opacity: 0.5;
}

.sj-combobox.is-invalid .sj-combobox__trigger {
  border-color: #e7000b;
}
</style>
