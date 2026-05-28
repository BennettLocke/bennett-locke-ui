<template>
  <button
    class="sj-button"
    :class="[variantClass, sizeClass, iconClass, roundedClass, loadingClass, disabledClass, customClass]"
    :style="scaleStyle"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <view v-if="loading" class="sj-button__spinner"></view>
    <slot name="icon"></slot>
    <slot>{{ text }}</slot>
  </button>
</template>

<script>
export default {
  name: "SjButton",
  emits: ["click"],
  props: {
    variant: { type: String, default: "default" },
    size: { type: String, default: "md" },
    text: { type: String, default: "" },
    iconOnly: { type: Boolean, default: false },
    rounded: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    scale: { type: Number, default: 1 },
    customClass: { type: String, default: "" },
  },
  computed: {
    variantClass() {
      return `sj-button--${this.variant}`;
    },
    sizeClass() {
      if (this.size === "default") return "sj-button--md";
      if (this.size === "icon") return "sj-button--icon";
      return `sj-button--${this.size}`;
    },
    iconClass() {
      return this.iconOnly || this.size.indexOf("icon") === 0 ? "sj-button--icon" : "";
    },
    roundedClass() {
      return this.rounded ? "sj-button--rounded" : "";
    },
    loadingClass() {
      return this.loading ? "is-loading" : "";
    },
    disabledClass() {
      return this.disabled ? "is-disabled" : "";
    },
    scaleStyle() {
      return { "--sj-button-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-button {
  box-sizing: border-box;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: calc(6px * var(--sj-button-scale, 1));
  height: calc(28.8px * var(--sj-button-scale, 1));
  padding: 0 calc(10px * var(--sj-button-scale, 1));
  border: 1px solid transparent;
  border-radius: calc(10px * var(--sj-button-scale, 1));
  background: #18181b;
  color: #fafafa;
  font-family: "PingFang SC", "PingFang TC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: calc(11.2px * var(--sj-button-scale, 1));
  line-height: calc(16px * var(--sj-button-scale, 1));
  font-weight: 500;
  letter-spacing: 0;
  white-space: nowrap;
  outline: none;
}

.sj-button::after {
  border: 0;
}

.sj-button:active {
  transform: translateY(1px);
}

.sj-button[disabled],
.sj-button.is-disabled,
.sj-button.is-loading {
  opacity: 0.5;
}

.sj-button--default {
  border-color: transparent;
  background: #18181b;
  color: #fafafa;
}

.sj-button--outline {
  border-color: #e4e4e7;
  background: #ffffff;
  color: #18181b;
}

.sj-button--secondary {
  border-color: transparent;
  background: #f4f4f5;
  color: #18181b;
}

.sj-button--ghost,
.sj-button--link {
  border-color: transparent;
  background: transparent;
  color: #18181b;
}

.sj-button--destructive {
  border-color: transparent;
  background: rgba(231, 0, 11, 0.1);
  color: #e7000b;
}

.sj-button--xs {
  gap: calc(4px * var(--sj-button-scale, 1));
  height: calc(21.6px * var(--sj-button-scale, 1));
  padding: 0 calc(8px * var(--sj-button-scale, 1));
  border-radius: calc(8px * var(--sj-button-scale, 1));
  font-size: calc(9.6px * var(--sj-button-scale, 1));
  line-height: calc(12.8px * var(--sj-button-scale, 1));
}

.sj-button--sm {
  gap: calc(4px * var(--sj-button-scale, 1));
  height: calc(25.2px * var(--sj-button-scale, 1));
  padding: 0 calc(10px * var(--sj-button-scale, 1));
  border-radius: calc(8px * var(--sj-button-scale, 1));
  font-size: calc(10.24px * var(--sj-button-scale, 1));
  line-height: calc(15.36px * var(--sj-button-scale, 1));
}

.sj-button--md,
.sj-button--default-size {
  height: calc(28.8px * var(--sj-button-scale, 1));
  padding: 0 calc(10px * var(--sj-button-scale, 1));
  border-radius: calc(10px * var(--sj-button-scale, 1));
  font-size: calc(11.2px * var(--sj-button-scale, 1));
  line-height: calc(16px * var(--sj-button-scale, 1));
}

.sj-button--lg {
  height: calc(32.4px * var(--sj-button-scale, 1));
  padding: 0 calc(10px * var(--sj-button-scale, 1));
  border-radius: calc(10px * var(--sj-button-scale, 1));
  font-size: calc(11.2px * var(--sj-button-scale, 1));
  line-height: calc(16px * var(--sj-button-scale, 1));
}

.sj-button--icon,
.sj-button--icon-md {
  width: calc(28.8px * var(--sj-button-scale, 1));
  height: calc(28.8px * var(--sj-button-scale, 1));
  padding: 0;
}

.sj-button--icon-xs,
.sj-button--icon.sj-button--xs {
  width: calc(21.6px * var(--sj-button-scale, 1));
  height: calc(21.6px * var(--sj-button-scale, 1));
  padding: 0;
  border-radius: calc(8px * var(--sj-button-scale, 1));
}

.sj-button--icon-sm,
.sj-button--icon.sj-button--sm {
  width: calc(25.2px * var(--sj-button-scale, 1));
  height: calc(25.2px * var(--sj-button-scale, 1));
  padding: 0;
  border-radius: calc(8px * var(--sj-button-scale, 1));
}

.sj-button--icon-lg,
.sj-button--icon.sj-button--lg {
  width: calc(32.4px * var(--sj-button-scale, 1));
  height: calc(32.4px * var(--sj-button-scale, 1));
  padding: 0;
}

.sj-button--rounded {
  border-radius: 9999px;
}

.sj-button__spinner {
  width: calc(14px * var(--sj-button-scale, 1));
  height: calc(14px * var(--sj-button-scale, 1));
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 9999px;
  animation: sj-button-spin 0.8s linear infinite;
}

@keyframes sj-button-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
