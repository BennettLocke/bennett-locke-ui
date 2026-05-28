<template>
  <view class="sj-text" :class="[typeClass, activeClass, disabledClass, customClass]" :style="scaleStyle">
    <slot>{{ text }}</slot>
  </view>
</template>

<script>
export default {
  name: "SjText",
  props: {
    type: {
      type: String,
      default: "body",
    },
    text: {
      type: String,
      default: "",
    },
    active: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    customClass: {
      type: String,
      default: "",
    },
    scale: {
      type: Number,
      default: 1,
    },
  },
  computed: {
    typeClass() {
      return `sj-text--${this.type}`;
    },
    activeClass() {
      return this.active ? "is-active" : "";
    },
    disabledClass() {
      return this.disabled ? "is-disabled" : "";
    },
    scaleStyle() {
      return {
        "--sj-text-scale": this.scale,
      };
    },
  },
};
</script>

<style scoped>
.sj-text {
  box-sizing: border-box;
  margin: 0;
  color: #18181b;
  font-family: "PingFang SC", "PingFang TC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  letter-spacing: 0;
  word-break: break-word;
  overflow-wrap: anywhere;
}

.sj-text--page-title {
  font-size: calc(24px * var(--sj-text-scale, 1));
  line-height: calc(32px * var(--sj-text-scale, 1));
  font-weight: 600;
}

.sj-text--page-description {
  max-width: 512px;
  color: #71717a;
  font-size: calc(12.8px * var(--sj-text-scale, 1));
  line-height: calc(19.2px * var(--sj-text-scale, 1));
  font-weight: 400;
}

.sj-text--content-tab {
  display: inline-flex;
  align-items: center;
  height: 30px;
  padding: 4px 0 2px;
  font-size: calc(16px * var(--sj-text-scale, 1));
  line-height: calc(24px * var(--sj-text-scale, 1));
  font-weight: 500;
}

.sj-text--section-title {
  font-size: calc(20px * var(--sj-text-scale, 1));
  line-height: calc(28px * var(--sj-text-scale, 1));
  font-weight: 500;
}

.sj-text--body {
  font-size: calc(12.8px * var(--sj-text-scale, 1));
  line-height: calc(19.2px * var(--sj-text-scale, 1));
  font-weight: 400;
}

.sj-text--example-title {
  font-size: calc(14px * var(--sj-text-scale, 1));
  line-height: calc(20px * var(--sj-text-scale, 1));
  font-weight: 500;
}

.sj-text--example-description {
  font-size: calc(14px * var(--sj-text-scale, 1));
  line-height: calc(20px * var(--sj-text-scale, 1));
  font-weight: 400;
}

.sj-text--button-xs {
  font-size: calc(9.6px * var(--sj-text-scale, 1));
  line-height: calc(12.8px * var(--sj-text-scale, 1));
  font-weight: 500;
}

.sj-text--button-sm {
  font-size: calc(10.24px * var(--sj-text-scale, 1));
  line-height: calc(15.36px * var(--sj-text-scale, 1));
  font-weight: 500;
}

.sj-text--button-md {
  font-size: calc(11.2px * var(--sj-text-scale, 1));
  line-height: calc(16px * var(--sj-text-scale, 1));
  font-weight: 500;
}

.sj-text--button-lg {
  font-size: calc(11.2px * var(--sj-text-scale, 1));
  line-height: calc(16px * var(--sj-text-scale, 1));
  font-weight: 500;
}

.sj-text--sidebar-label {
  width: 192px;
  height: 32px;
  display: flex;
  align-items: center;
  padding: 0 8px;
  color: #71717a;
  font-size: calc(12px * var(--sj-text-scale, 1));
  line-height: calc(16px * var(--sj-text-scale, 1));
  font-weight: 500;
}

.sj-text--sidebar-item {
  width: fit-content;
  height: 30px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  border-radius: 8px;
  font-size: calc(12.8px * var(--sj-text-scale, 1));
  line-height: calc(18.2857px * var(--sj-text-scale, 1));
  font-weight: 500;
  white-space: nowrap;
}

.sj-text--sidebar-item.is-active {
  background-color: #f4f4f5;
}

.sj-text--sidebar-item.is-disabled {
  color: #d4d4d8;
}

.sj-text--code {
  font-family: "Geist Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  font-size: calc(14px * var(--sj-text-scale, 1));
  line-height: calc(21px * var(--sj-text-scale, 1));
  font-weight: 400;
  white-space: pre;
}

.sj-text--fluid {
  max-width: 100%;
  min-width: 0;
}
</style>
