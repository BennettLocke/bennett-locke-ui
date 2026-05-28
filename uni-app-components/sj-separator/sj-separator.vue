<template>
  <view class="sj-separator" :class="orientationClass"></view>
</template>

<script>
export default {
  name: "SjSeparator",
  props: {
    orientation: {
      type: String,
      default: "horizontal",
    },
  },
  computed: {
    orientationClass() {
      return `sj-separator--${this.orientation}`;
    },
  },
};
</script>

<style scoped>
.sj-separator {
  flex-shrink: 0;
  background: #e4e4e7;
}

.sj-separator--horizontal {
  width: 100%;
  height: 1px;
}

.sj-separator--vertical {
  width: 1px;
  height: 100%;
}
</style>
