<template>
  <view class="sj-skeleton" :class="[circle ? 'sj-skeleton--circle' : '', customClass]" :style="skeletonStyle"></view>
</template>

<script>
export default {
  name: "SjSkeleton",
  props: {
    width: { type: String, default: "100%" },
    height: { type: String, default: "16px" },
    circle: { type: Boolean, default: false },
    customClass: { type: String, default: "" },
  },
  computed: {
    skeletonStyle() {
      return {
        width: this.width,
        height: this.height,
      };
    },
  },
};
</script>

<style scoped>
.sj-skeleton {
  border-radius: 6px;
  background: #f4f4f5;
  animation: sj-skeleton-pulse 1.8s ease-in-out infinite;
}

.sj-skeleton--circle {
  border-radius: 9999px;
}

@keyframes sj-skeleton-pulse {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.5;
  }
}
</style>
