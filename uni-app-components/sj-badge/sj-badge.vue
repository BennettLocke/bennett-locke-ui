<template>
  <navigator v-if="url" class="sj-badge" :class="[variantClass, iconClass, numberClass, customClass]" :style="scaleStyle" :url="url" :open-type="openType" hover-class="none">
    <view v-if="loading" class="sj-badge__spinner" aria-hidden="true"></view>
    <slot name="icon"></slot>
    <slot>{{ text }}</slot>
    <slot name="icon-end"></slot>
  </navigator>
  <view v-else class="sj-badge" :class="[variantClass, iconClass, numberClass, customClass]" :style="scaleStyle">
    <view v-if="loading" class="sj-badge__spinner" aria-hidden="true"></view>
    <slot name="icon"></slot>
    <slot>{{ text }}</slot>
    <slot name="icon-end"></slot>
  </view>
</template>

<script>
export default {
  name: "SjBadge",
  props: {
    variant: {
      type: String,
      default: "default",
    },
    text: {
      type: String,
      default: "",
    },
    iconPosition: {
      type: String,
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
    number: {
      type: Boolean,
      default: false,
    },
    scale: {
      type: Number,
      default: 1,
    },
    customClass: {
      type: String,
      default: "",
    },
    url: {
      type: String,
      default: "",
    },
    openType: {
      type: String,
      default: "navigate",
    },
  },
  computed: {
    variantClass() {
      return `sj-badge--${this.variant}`;
    },
    iconClass() {
      if (this.loading || this.iconPosition === "start") return "sj-badge--icon-start";
      if (this.iconPosition === "end") return "sj-badge--icon-end";
      return "";
    },
    numberClass() {
      return this.number ? "sj-badge--number" : "";
    },
    scaleStyle() {
      return {
        "--sj-badge-scale": this.scale,
      };
    },
  },
};
</script>

<style scoped>
.sj-badge {
  box-sizing: border-box;
  width: fit-content;
  min-width: 0;
  height: calc(20px * var(--sj-badge-scale, 1));
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: calc(4px * var(--sj-badge-scale, 1));
  overflow: hidden;
  padding: calc(2px * var(--sj-badge-scale, 1)) calc(8px * var(--sj-badge-scale, 1));
  border: 1px solid transparent;
  border-radius: calc(26px * var(--sj-badge-scale, 1));
  background: #18181b;
  color: #fafafa;
  font-family: "PingFang SC", "PingFang TC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: calc(12px * var(--sj-badge-scale, 1));
  line-height: calc(16px * var(--sj-badge-scale, 1));
  font-weight: 500;
  letter-spacing: 0;
  white-space: nowrap;
  text-decoration: none;
}

.sj-badge--default {
  border-color: transparent;
  background: #18181b;
  color: #fafafa;
}

.sj-badge--secondary {
  border-color: transparent;
  background: #f4f4f5;
  color: #18181b;
}

.sj-badge--destructive {
  border-color: transparent;
  background: rgba(231, 0, 11, 0.1);
  color: #e7000b;
}

.sj-badge--outline {
  border-color: #e4e4e7;
  background: transparent;
  color: #09090b;
}

.sj-badge--ghost,
.sj-badge--link {
  border-color: transparent;
  background: transparent;
  color: #18181b;
}

.sj-badge--icon-start {
  padding-left: calc(6px * var(--sj-badge-scale, 1));
}

.sj-badge--icon-end {
  padding-right: calc(6px * var(--sj-badge-scale, 1));
}

.sj-badge__spinner {
  width: calc(12px * var(--sj-badge-scale, 1));
  height: calc(12px * var(--sj-badge-scale, 1));
  flex: 0 0 auto;
  border: 1.5px solid currentColor;
  border-top-color: transparent;
  border-radius: 9999px;
  animation: sj-badge-spin 0.8s linear infinite;
}

.sj-badge__icon {
  width: calc(12px * var(--sj-badge-scale, 1));
  height: calc(12px * var(--sj-badge-scale, 1));
  flex: 0 0 auto;
  color: currentColor;
}

.sj-badge--number {
  min-width: calc(20px * var(--sj-badge-scale, 1));
  padding-right: calc(4px * var(--sj-badge-scale, 1));
  padding-left: calc(4px * var(--sj-badge-scale, 1));
  font-family: "Geist Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
}

.sj-badge--blue {
  background: #eff6ff;
  color: #1d4ed8;
}

.sj-badge--green {
  background: #f0fdf4;
  color: #15803d;
}

.sj-badge--sky {
  background: #f0f9ff;
  color: #0369a1;
}

.sj-badge--purple {
  background: #faf5ff;
  color: #7e22ce;
}

.sj-badge--red {
  background: #fef2f2;
  color: #b91c1c;
}

.sj-badge--solid-blue {
  background: #2563eb;
  color: #eff6ff;
}

.sj-badge--solid-green {
  background: #16a34a;
  color: #f0fdf4;
}

.sj-badge--solid-sky {
  background: #0284c7;
  color: #f0f9ff;
}

.sj-badge--solid-purple {
  background: #9333ea;
  color: #faf5ff;
}

@keyframes sj-badge-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
