<template>
  <view class="sj-aspect-ratio" :class="ratioClass" :style="ratioStyle">
    <slot></slot>
  </view>
</template>

<script>
export default {
  name: "SjAspectRatio",
  props: {
    ratio: {
      type: Number,
      default: 16 / 9,
    },
    radius: {
      type: String,
      default: "10px",
    },
    preset: {
      type: String,
      default: "",
    },
    scale: {
      type: Number,
      default: 1,
    },
  },
  computed: {
    ratioClass() {
      return this.preset ? `sj-aspect-ratio--${this.preset}` : "";
    },
    ratioStyle() {
      return {
        "--sj-aspect-ratio": this.ratio,
        "--sj-aspect-ratio-radius": this.radius,
        "--sj-aspect-ratio-scale": this.scale,
      };
    },
  },
};
</script>

<style scoped>
.sj-aspect-ratio {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: var(--sj-aspect-ratio-radius, 10px);
  background: #f4f4f5;
}

.sj-aspect-ratio::before {
  content: "";
  display: block;
  padding-bottom: calc(100% / var(--sj-aspect-ratio, 1.7777778));
}

.sj-aspect-ratio ::v-deep > * {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.sj-aspect-ratio--square {
  --sj-aspect-ratio: 1;
}

.sj-aspect-ratio--portrait {
  --sj-aspect-ratio: 0.5625;
}
</style>
