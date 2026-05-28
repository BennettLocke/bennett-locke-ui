<template>
  <view v-if="modelValue" class="sj-alert-dialog">
    <view class="sj-alert-dialog-overlay" @click="onCancel"></view>
    <view
      class="sj-alert-dialog-content"
      :class="[sizeClass, mediaClass, customClass]"
      :style="scaleStyle"
      role="alertdialog"
      aria-modal="true"
    >
      <view class="sj-alert-dialog-header">
        <view v-if="showMedia || $slots.media" class="sj-alert-dialog-media" :class="mediaVariantClass">
          <slot name="media">
            <text class="sj-alert-dialog-media__icon">{{ mediaText }}</text>
          </slot>
        </view>
        <view class="sj-alert-dialog-title">
          <slot name="title">{{ title }}</slot>
        </view>
        <view class="sj-alert-dialog-description">
          <slot name="description">{{ description }}</slot>
        </view>
      </view>
      <view class="sj-alert-dialog-footer">
        <button class="sj-button sj-button--outline sj-button--md" @click="onCancel">
          <slot name="cancel">{{ cancelText }}</slot>
        </button>
        <button class="sj-button sj-button--default sj-button--md" :class="actionVariantClass" @click="onAction">
          <slot name="action">{{ actionText }}</slot>
        </button>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "SjAlertDialog",
  emits: ["update:modelValue", "cancel", "action"],
  props: {
    modelValue: {
      type: Boolean,
      default: false,
    },
    size: {
      type: String,
      default: "default",
    },
    title: {
      type: String,
      default: "你确定吗？",
    },
    description: {
      type: String,
      default: "此操作无法撤销。",
    },
    cancelText: {
      type: String,
      default: "取消",
    },
    actionText: {
      type: String,
      default: "继续",
    },
    actionVariant: {
      type: String,
      default: "default",
    },
    showMedia: {
      type: Boolean,
      default: false,
    },
    mediaVariant: {
      type: String,
      default: "default",
    },
    mediaText: {
      type: String,
      default: "!",
    },
    closeOnAction: {
      type: Boolean,
      default: true,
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
    sizeClass() {
      return this.size === "sm" ? "sj-alert-dialog-content--sm" : "";
    },
    mediaClass() {
      return this.showMedia || this.$slots.media ? "sj-alert-dialog-content--has-media" : "";
    },
    mediaVariantClass() {
      return this.mediaVariant === "destructive" ? "sj-alert-dialog-media--destructive" : "";
    },
    actionVariantClass() {
      return this.actionVariant === "destructive" ? "sj-button--destructive" : "";
    },
    scaleStyle() {
      return {
        "--sj-alert-dialog-scale": this.scale,
      };
    },
  },
  methods: {
    onCancel() {
      this.$emit("cancel");
      this.$emit("update:modelValue", false);
    },
    onAction() {
      this.$emit("action");
      if (this.closeOnAction) {
        this.$emit("update:modelValue", false);
      }
    },
  },
};
</script>

<style scoped>
.sj-alert-dialog-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(4px);
}

.sj-alert-dialog-content {
  box-sizing: border-box;
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 51;
  width: 100%;
  max-width: min(calc(100vw - 32px), calc(320px * var(--sj-alert-dialog-scale, 1)));
  display: grid;
  gap: calc(16px * var(--sj-alert-dialog-scale, 1));
  padding: calc(16px * var(--sj-alert-dialog-scale, 1));
  border: 0;
  border-radius: calc(14px * var(--sj-alert-dialog-scale, 1));
  background: #ffffff;
  color: #09090b;
  box-shadow: 0 0 0 1px rgba(24, 24, 27, 0.1);
  font-family: "PingFang SC", "PingFang TC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: calc(16px * var(--sj-alert-dialog-scale, 1));
  line-height: calc(24px * var(--sj-alert-dialog-scale, 1));
  letter-spacing: 0;
  transform: translate(-50%, -50%);
  outline: none;
}

.sj-alert-dialog-content--sm {
  max-width: min(calc(100vw - 32px), calc(320px * var(--sj-alert-dialog-scale, 1)));
}

.sj-alert-dialog-header {
  display: grid;
  grid-template-rows: auto 1fr;
  gap: calc(6px * var(--sj-alert-dialog-scale, 1));
  place-items: start;
  text-align: left;
}

.sj-alert-dialog-content--sm .sj-alert-dialog-header {
  place-items: center;
  text-align: center;
}

.sj-alert-dialog-title {
  margin: 0;
  color: #09090b;
  font-size: calc(16px * var(--sj-alert-dialog-scale, 1));
  line-height: calc(24px * var(--sj-alert-dialog-scale, 1));
  font-weight: 500;
}

.sj-alert-dialog-description {
  margin: 0;
  color: #71717a;
  font-size: calc(14px * var(--sj-alert-dialog-scale, 1));
  line-height: calc(20px * var(--sj-alert-dialog-scale, 1));
  font-weight: 400;
  text-wrap: balance;
}

.sj-alert-dialog-footer {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  gap: calc(8px * var(--sj-alert-dialog-scale, 1));
  margin: 0 calc(-16px * var(--sj-alert-dialog-scale, 1)) calc(-16px * var(--sj-alert-dialog-scale, 1));
  padding: calc(16px * var(--sj-alert-dialog-scale, 1));
  border-top: 1px solid #e4e4e7;
  border-radius: 0 0 calc(14px * var(--sj-alert-dialog-scale, 1)) calc(14px * var(--sj-alert-dialog-scale, 1));
  background: rgba(244, 244, 245, 0.5);
}

.sj-alert-dialog-content--sm .sj-alert-dialog-footer {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.sj-alert-dialog-content--sm .sj-alert-dialog-footer .sj-button {
  width: 100%;
}

.sj-alert-dialog-media {
  width: calc(64px * var(--sj-alert-dialog-scale, 1));
  height: calc(64px * var(--sj-alert-dialog-scale, 1));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: calc(8px * var(--sj-alert-dialog-scale, 1));
  border-radius: calc(6px * var(--sj-alert-dialog-scale, 1));
  background: #f4f4f5;
  color: #09090b;
  font-size: calc(28px * var(--sj-alert-dialog-scale, 1));
  line-height: 1;
  font-weight: 500;
}

.sj-alert-dialog-media--destructive {
  background: rgba(231, 0, 11, 0.1);
  color: #e7000b;
}

.sj-alert-dialog-content--has-media:not(.sj-alert-dialog-content--sm) .sj-alert-dialog-header {
  grid-template-columns: calc(64px * var(--sj-alert-dialog-scale, 1)) minmax(0, 1fr);
  grid-template-rows: auto 1fr;
  column-gap: calc(24px * var(--sj-alert-dialog-scale, 1));
}

.sj-alert-dialog-content--has-media:not(.sj-alert-dialog-content--sm) .sj-alert-dialog-media {
  grid-row: 1 / span 2;
  margin-bottom: 0;
}

.sj-alert-dialog-content--has-media:not(.sj-alert-dialog-content--sm) .sj-alert-dialog-title,
.sj-alert-dialog-content--has-media:not(.sj-alert-dialog-content--sm) .sj-alert-dialog-description {
  grid-column-start: 2;
}

.sj-button {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28.8px;
  padding: 0 10px;
  border: 1px solid #e4e4e7;
  border-radius: 10px;
  background: #ffffff;
  color: #18181b;
  font-size: 11.2px;
  line-height: 16px;
  font-weight: 500;
}

.sj-button--default {
  border-color: transparent;
  background: #18181b;
  color: #fafafa;
}

.sj-button--destructive {
  border-color: transparent;
  background: rgba(231, 0, 11, 0.1);
  color: #e7000b;
}

@media (min-width: 640px) {
  .sj-alert-dialog-content:not(.sj-alert-dialog-content--sm) {
    max-width: min(calc(100vw - 32px), calc(384px * var(--sj-alert-dialog-scale, 1)));
  }
}
</style>
