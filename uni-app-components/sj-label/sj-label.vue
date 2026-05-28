<template>
  <label class="sj-label" :class="[disabled ? 'is-disabled' : '', customClass]" :style="scaleStyle">
    <slot>{{ text }}</slot>
  </label>
</template>

<script>
export default {
  name: "SjLabel",
  props: {
    text: { type: String, default: "" },
    disabled: { type: Boolean, default: false },
    scale: { type: Number, default: 0.8 },
    customClass: { type: String, default: "" },
  },
  computed: {
    scaleStyle() {
      return { "--sj-label-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-label {
  display: flex;
  align-items: center;
  gap: calc(8px * var(--sj-label-scale, 1));
  color: #18181b;
  font-size: calc(14px * var(--sj-label-scale, 1));
  line-height: 1;
  font-weight: 500;
}

.sj-label.is-disabled {
  opacity: 0.5;
}
</style>
