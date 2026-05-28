<template>
  <view class="sj-collapsible" :style="scaleStyle">
    <view class="sj-collapsible__header">
      <view class="sj-collapsible__title">{{ title }}</view>
      <view class="sj-collapsible__trigger" @click="toggle">
        <view class="sj-collapsible__chevrons" aria-hidden="true">
          <view class="sj-collapsible__chevron sj-collapsible__chevron--up"></view>
          <view class="sj-collapsible__chevron sj-collapsible__chevron--down"></view>
        </view>
      </view>
    </view>

    <view v-if="statusLabel || statusValue" class="sj-collapsible__row">
      <text>{{ statusLabel }}</text>
      <text class="sj-collapsible__row-value">{{ statusValue }}</text>
    </view>

    <slot name="default-item"></slot>

    <view v-if="openState" class="sj-collapsible__content">
      <slot></slot>
    </view>
  </view>
</template>

<script>
export default {
  name: "SjCollapsible",
  emits: ["update:open"],
  props: {
    open: { type: Boolean, default: false },
    title: { type: String, default: "" },
    statusLabel: { type: String, default: "" },
    statusValue: { type: String, default: "" },
    scale: { type: Number, default: 0.8 },
  },
  data() {
    return { internalOpen: this.open };
  },
  computed: {
    openState() {
      return this.internalOpen;
    },
    scaleStyle() {
      return { "--sj-collapsible-scale": this.scale };
    },
  },
  watch: {
    open(value) {
      this.internalOpen = value;
    },
  },
  methods: {
    toggle() {
      this.internalOpen = !this.internalOpen;
      this.$emit("update:open", this.internalOpen);
    },
  },
};
</script>

<style scoped>
.sj-collapsible {
  width: calc(350px * var(--sj-collapsible-scale, 1));
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: calc(8px * var(--sj-collapsible-scale, 1));
  color: #18181b;
}

.sj-collapsible__header {
  min-height: calc(32px * var(--sj-collapsible-scale, 1));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: calc(16px * var(--sj-collapsible-scale, 1));
  padding: 0 calc(16px * var(--sj-collapsible-scale, 1));
}

.sj-collapsible__title {
  font-size: calc(14px * var(--sj-collapsible-scale, 1));
  line-height: calc(20px * var(--sj-collapsible-scale, 1));
  font-weight: 600;
}

.sj-collapsible__trigger {
  width: calc(32px * var(--sj-collapsible-scale, 1));
  height: calc(32px * var(--sj-collapsible-scale, 1));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: calc(10px * var(--sj-collapsible-scale, 1));
}

.sj-collapsible__chevrons {
  width: calc(16px * var(--sj-collapsible-scale, 1));
  height: calc(16px * var(--sj-collapsible-scale, 1));
  position: relative;
}

.sj-collapsible__chevron {
  position: absolute;
  left: 50%;
  width: calc(8px * var(--sj-collapsible-scale, 1));
  height: calc(8px * var(--sj-collapsible-scale, 1));
  border-color: #18181b;
  border-style: solid;
  border-width: calc(1.6px * var(--sj-collapsible-scale, 1)) calc(1.6px * var(--sj-collapsible-scale, 1)) 0 0;
}

.sj-collapsible__chevron--up {
  top: calc(1px * var(--sj-collapsible-scale, 1));
  transform: translateX(-50%) rotate(-45deg);
}

.sj-collapsible__chevron--down {
  bottom: calc(1px * var(--sj-collapsible-scale, 1));
  transform: translateX(-50%) rotate(135deg);
}

.sj-collapsible__row {
  min-height: calc(38px * var(--sj-collapsible-scale, 1));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: calc(16px * var(--sj-collapsible-scale, 1));
  border: 1px solid #e4e4e7;
  border-radius: calc(8px * var(--sj-collapsible-scale, 1));
  padding: calc(8px * var(--sj-collapsible-scale, 1)) calc(16px * var(--sj-collapsible-scale, 1));
  color: #71717a;
  font-size: calc(14px * var(--sj-collapsible-scale, 1));
  line-height: calc(20px * var(--sj-collapsible-scale, 1));
}

.sj-collapsible__row-value {
  color: #18181b;
  font-weight: 500;
}

.sj-collapsible__content {
  display: flex;
  flex-direction: column;
  gap: calc(8px * var(--sj-collapsible-scale, 1));
}
</style>
