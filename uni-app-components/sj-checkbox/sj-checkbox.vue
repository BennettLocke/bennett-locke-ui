<template>
  <view
    class="sj-checkbox"
    :class="[checked ? 'is-checked' : '', disabled ? 'is-disabled' : '', invalid ? 'is-invalid' : '']"
    :style="scaleStyle"
    @click="toggle"
  >
    <view class="sj-checkbox__indicator">✓</view>
  </view>
</template>

<script>
export default {
  name: "SjCheckbox",
  emits: ["update:checked", "change"],
  props: {
    checked: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    invalid: { type: Boolean, default: false },
    scale: { type: Number, default: 0.8 },
  },
  computed: {
    scaleStyle() {
      return { "--sj-checkbox-scale": this.scale };
    },
  },
  methods: {
    toggle() {
      if (this.disabled) return;
      const next = !this.checked;
      this.$emit("update:checked", next);
      this.$emit("change", next);
    },
  },
};
</script>

<style scoped>
.sj-checkbox {
  width: calc(16px * var(--sj-checkbox-scale, 1));
  height: calc(16px * var(--sj-checkbox-scale, 1));
  display: inline-grid;
  place-content: center;
  border: 1px solid #d4d4d8;
  border-radius: calc(4px * var(--sj-checkbox-scale, 1));
  background: transparent;
  color: transparent;
}

.sj-checkbox.is-checked {
  border-color: #18181b;
  background: #18181b;
  color: #fafafa;
}

.sj-checkbox.is-disabled {
  opacity: 0.5;
}

.sj-checkbox.is-invalid {
  border-color: #e7000b;
}

.sj-checkbox__indicator {
  display: none;
  color: currentColor;
  font-size: calc(12px * var(--sj-checkbox-scale, 1));
  line-height: 1;
}

.sj-checkbox.is-checked .sj-checkbox__indicator {
  display: block;
}
</style>
