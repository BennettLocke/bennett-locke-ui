<template>
  <view class="sj-command" :class="{ 'sj-command--scroll': scrollable }" :style="scaleStyle">
    <view class="sj-command__input-wrap">
      <text class="sj-command__search-icon">⌕</text>
      <input
        class="sj-command__input"
        :placeholder="placeholder"
        :value="modelValue"
        @input="$emit('update:modelValue', $event.detail.value)"
      />
    </view>

    <scroll-view class="sj-command__list" scroll-y>
      <slot>
        <view
          v-for="(group, groupIndex) in groups"
          :key="group.heading"
          class="sj-command__group"
        >
          <view class="sj-command__heading">{{ group.heading }}</view>
          <view
            v-for="item in group.items"
            :key="item.label"
            class="sj-command__item"
            :class="{ 'is-selected': item.selected, 'is-disabled': item.disabled }"
            @click="$emit('select', item)"
          >
            <text v-if="item.icon" class="sj-command__item-icon">{{ item.icon }}</text>
            <text class="sj-command__item-label">{{ item.label }}</text>
            <text v-if="item.shortcut" class="sj-command__shortcut">{{ item.shortcut }}</text>
          </view>
          <view v-if="groupIndex < groups.length - 1" class="sj-command__separator"></view>
        </view>
      </slot>
    </scroll-view>
  </view>
</template>

<script>
export default {
  name: "SjCommand",
  emits: ["update:modelValue", "select"],
  props: {
    modelValue: { type: String, default: "" },
    placeholder: { type: String, default: "输入命令或搜索..." },
    scale: { type: Number, default: 0.8 },
    scrollable: { type: Boolean, default: false },
    groups: {
      type: Array,
      default: () => [
        {
          heading: "建议",
          items: [
            { label: "日历", icon: "◷", selected: true },
            { label: "搜索表情", icon: "☺" },
            { label: "计算器", icon: "▦" },
          ],
        },
        {
          heading: "设置",
          items: [
            { label: "个人资料", icon: "○", shortcut: "⌘P" },
            { label: "账单", icon: "□", shortcut: "⌘B" },
            { label: "设置", icon: "⚙", shortcut: "⌘S" },
          ],
        },
      ],
    },
  },
  computed: {
    scaleStyle() {
      return { "--sj-command-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-command {
  width: calc(384px * var(--sj-command-scale, 1));
  max-width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #e4e4e7;
  border-radius: calc(14px * var(--sj-command-scale, 1));
  padding: calc(4px * var(--sj-command-scale, 1));
  background: #ffffff;
  color: #18181b;
}

.sj-command__input-wrap {
  height: calc(32px * var(--sj-command-scale, 1));
  display: flex;
  align-items: center;
  gap: calc(6px * var(--sj-command-scale, 1));
  border: 1px solid rgba(228, 228, 231, 0.7);
  border-radius: calc(10px * var(--sj-command-scale, 1));
  padding: 0 calc(8px * var(--sj-command-scale, 1));
  background: rgba(244, 244, 245, 0.72);
}

.sj-command__search-icon {
  width: calc(16px * var(--sj-command-scale, 1));
  color: #a1a1aa;
  font-size: calc(16px * var(--sj-command-scale, 1));
  line-height: calc(16px * var(--sj-command-scale, 1));
}

.sj-command__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  padding: 0;
  background: transparent;
  color: #18181b;
  font-size: calc(14px * var(--sj-command-scale, 1));
  line-height: calc(20px * var(--sj-command-scale, 1));
}

.sj-command__list {
  max-height: calc(300px * var(--sj-command-scale, 1));
  padding: calc(4px * var(--sj-command-scale, 1)) 0;
}

.sj-command--scroll .sj-command__list {
  max-height: calc(236px * var(--sj-command-scale, 1));
}

.sj-command__heading {
  padding: calc(6px * var(--sj-command-scale, 1)) calc(8px * var(--sj-command-scale, 1));
  color: #71717a;
  font-size: calc(12px * var(--sj-command-scale, 1));
  line-height: calc(16px * var(--sj-command-scale, 1));
  font-weight: 500;
}

.sj-command__item {
  min-height: calc(32px * var(--sj-command-scale, 1));
  display: flex;
  align-items: center;
  gap: calc(8px * var(--sj-command-scale, 1));
  border-radius: calc(6px * var(--sj-command-scale, 1));
  padding: calc(6px * var(--sj-command-scale, 1)) calc(8px * var(--sj-command-scale, 1));
  color: #18181b;
  font-size: calc(14px * var(--sj-command-scale, 1));
  line-height: calc(20px * var(--sj-command-scale, 1));
  white-space: nowrap;
}

.sj-command__item.is-selected {
  background: #f4f4f5;
}

.sj-command__item.is-disabled {
  opacity: 0.5;
}

.sj-command__item-icon {
  width: calc(16px * var(--sj-command-scale, 1));
  text-align: center;
}

.sj-command__item-label {
  flex: 1;
}

.sj-command__shortcut {
  margin-left: auto;
  color: #71717a;
  font-size: calc(12px * var(--sj-command-scale, 1));
  line-height: calc(16px * var(--sj-command-scale, 1));
}

.sj-command__separator {
  height: 1px;
  margin: calc(4px * var(--sj-command-scale, 1)) calc(-4px * var(--sj-command-scale, 1));
  background: #e4e4e7;
}
</style>
