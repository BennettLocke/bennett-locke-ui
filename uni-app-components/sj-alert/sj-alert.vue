<template>
  <view
    class="sj-alert"
    :class="[variantClass, iconClass, actionClass, customClass]"
    :style="scaleStyle"
    role="alert"
  >
    <view v-if="showIcon" class="sj-alert__icon" :class="iconTypeClass" aria-hidden="true">
      <slot name="icon">
        <text class="sj-alert__icon-text">{{ iconText }}</text>
      </slot>
    </view>

    <view v-if="title || $slots.title" class="sj-alert__title">
      <slot name="title">{{ title }}</slot>
    </view>

    <view v-if="description || $slots.description || $slots.default" class="sj-alert__description">
      <slot name="description">
        <slot>{{ description }}</slot>
      </slot>
    </view>

    <view v-if="hasAction" class="sj-alert__action" @click="$emit('action')">
      <slot name="action">{{ actionText }}</slot>
    </view>
  </view>
</template>

<script>
export default {
  name: "SjAlert",
  emits: ["action"],
  props: {
    variant: {
      type: String,
      default: "default",
    },
    title: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    icon: {
      type: String,
      default: "info",
    },
    showIcon: {
      type: Boolean,
      default: true,
    },
    actionText: {
      type: String,
      default: "",
    },
    scale: {
      type: Number,
      default: 1,
    },
    customClass: {
      type: String,
      default: "",
    },
  },
  computed: {
    variantClass() {
      return this.variant === "default" ? "" : `sj-alert--${this.variant}`;
    },
    iconClass() {
      return this.showIcon ? "sj-alert--with-icon" : "";
    },
    actionClass() {
      return this.hasAction ? "sj-alert--with-action" : "";
    },
    iconTypeClass() {
      return `sj-alert__icon--${this.icon}`;
    },
    iconText() {
      const icons = {
        check: "✓",
        info: "i",
        alert: "!",
        triangle: "!",
      };
      return icons[this.icon] || "i";
    },
    hasAction() {
      return Boolean(this.actionText || this.$slots.action);
    },
    scaleStyle() {
      return {
        "--sj-alert-scale": this.scale,
      };
    },
  },
};
</script>

<style scoped>
.sj-alert {
  box-sizing: border-box;
  position: relative;
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: calc(2px * var(--sj-alert-scale, 1));
  padding: calc(8px * var(--sj-alert-scale, 1)) calc(10px * var(--sj-alert-scale, 1));
  border: 1px solid #e4e4e7;
  border-radius: calc(10px * var(--sj-alert-scale, 1));
  background: #ffffff;
  color: #09090b;
  font-family: "PingFang SC", "PingFang TC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: calc(14px * var(--sj-alert-scale, 1));
  line-height: calc(20px * var(--sj-alert-scale, 1));
  font-weight: 400;
  letter-spacing: 0;
  text-align: left;
}

.sj-alert--with-icon {
  grid-template-columns: calc(16px * var(--sj-alert-scale, 1)) minmax(0, 1fr);
  column-gap: calc(8px * var(--sj-alert-scale, 1));
}

.sj-alert--with-action {
  padding-right: calc(72px * var(--sj-alert-scale, 1));
}

.sj-alert__icon {
  grid-row: span 2;
  width: calc(16px * var(--sj-alert-scale, 1));
  height: calc(16px * var(--sj-alert-scale, 1));
  margin-top: calc(2px * var(--sj-alert-scale, 1));
  border: 1.5px solid currentColor;
  border-radius: 9999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: currentColor;
  font-size: calc(10px * var(--sj-alert-scale, 1));
  line-height: 1;
  font-weight: 600;
}

.sj-alert__icon--triangle {
  border-radius: 3px;
}

.sj-alert__icon-text {
  color: currentColor;
  font-size: inherit;
  line-height: inherit;
  font-weight: inherit;
}

.sj-alert__title {
  min-width: 0;
  color: currentColor;
  font-size: calc(14px * var(--sj-alert-scale, 1));
  line-height: calc(20px * var(--sj-alert-scale, 1));
  font-weight: 500;
}

.sj-alert--with-icon .sj-alert__title,
.sj-alert--with-icon .sj-alert__description {
  grid-column-start: 2;
}

.sj-alert__description {
  min-width: 0;
  color: #71717a;
  font-size: calc(14px * var(--sj-alert-scale, 1));
  line-height: calc(20px * var(--sj-alert-scale, 1));
  font-weight: 400;
}

.sj-alert__action {
  position: absolute;
  top: calc(8px * var(--sj-alert-scale, 1));
  right: calc(8px * var(--sj-alert-scale, 1));
}

.sj-alert__action > .sj-button {
  margin: 0;
}

.sj-alert--destructive {
  color: #e7000b;
}

.sj-alert--destructive .sj-alert__description {
  color: rgba(231, 0, 11, 0.9);
}

.sj-alert--amber {
  border-color: #fde68a;
  background: #fffbeb;
  color: #78350f;
}

.sj-alert--amber .sj-alert__description {
  color: inherit;
}
</style>
