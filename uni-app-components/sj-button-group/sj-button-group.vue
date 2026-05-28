<template>
  <view class="sj-button-group" :class="[groupClass, orientationClass, roundedClass]" :style="scaleStyle">
    <slot></slot>
  </view>
</template>

<script>
export default {
  name: "SjButtonGroup",
  props: {
    scale: { type: Number, default: 1 },
    nested: { type: Boolean, default: false },
    orientation: { type: String, default: "horizontal" },
    rounded: { type: Boolean, default: false },
  },
  computed: {
    groupClass() {
      return this.nested ? "sj-button-group--nested" : "";
    },
    orientationClass() {
      return this.orientation === "vertical" ? "sj-button-group--vertical" : "";
    },
    roundedClass() {
      return this.rounded ? "sj-button-group--rounded" : "";
    },
    scaleStyle() {
      return { "--sj-button-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-button-group {
  display: inline-flex;
  align-items: center;
  gap: 0;
}

.sj-button-group--nested {
  gap: calc(8px * var(--sj-button-scale, 1));
}

.sj-button-group--vertical {
  flex-direction: column;
}

.sj-button-group ::v-deep .sj-button {
  border-radius: 0;
}

.sj-button-group ::v-deep .sj-button + .sj-button {
  margin-left: -1px;
}

.sj-button-group ::v-deep .sj-button:first-child {
  border-top-left-radius: calc(10px * var(--sj-button-scale, 1));
  border-bottom-left-radius: calc(10px * var(--sj-button-scale, 1));
}

.sj-button-group ::v-deep .sj-button:last-child {
  border-top-right-radius: calc(10px * var(--sj-button-scale, 1));
  border-bottom-right-radius: calc(10px * var(--sj-button-scale, 1));
}

.sj-button-group--vertical ::v-deep .sj-button + .sj-button {
  margin-top: -1px;
  margin-left: 0;
}

.sj-button-group--vertical ::v-deep .sj-button:first-child {
  border-radius: calc(10px * var(--sj-button-scale, 1)) calc(10px * var(--sj-button-scale, 1)) 0 0;
}

.sj-button-group--vertical ::v-deep .sj-button:last-child {
  border-radius: 0 0 calc(10px * var(--sj-button-scale, 1)) calc(10px * var(--sj-button-scale, 1));
}

.sj-button-group--rounded ::v-deep .sj-button:first-child {
  border-top-left-radius: 9999px;
  border-bottom-left-radius: 9999px;
}

.sj-button-group--rounded ::v-deep .sj-button:last-child {
  border-top-right-radius: 9999px;
  border-bottom-right-radius: 9999px;
}
</style>
