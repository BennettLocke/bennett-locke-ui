<template>
  <input
    class="sj-input"
    :class="[disabled ? 'is-disabled' : '', invalid ? 'is-invalid' : '', customClass]"
    :style="scaleStyle"
    :type="type"
    :placeholder="placeholder"
    :value="modelValue"
    :disabled="disabled"
    @input="$emit('update:modelValue', $event.target.value)"
  >
</template>

<script>
export default {
  name: "SjInput",
  emits: ["update:modelValue"],
  props: {
    modelValue: { type: String, default: "" },
    type: { type: String, default: "text" },
    placeholder: { type: String, default: "" },
    disabled: { type: Boolean, default: false },
    invalid: { type: Boolean, default: false },
    scale: { type: Number, default: 0.8 },
    customClass: { type: String, default: "" },
  },
  computed: {
    scaleStyle() {
      return { "--sj-input-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: calc(36px * var(--sj-input-scale, 1));
  border: 1px solid #d4d4d8;
  border-radius: calc(6px * var(--sj-input-scale, 1));
  background: transparent;
  color: #18181b;
  padding: calc(4px * var(--sj-input-scale, 1)) calc(12px * var(--sj-input-scale, 1));
  font-size: calc(14px * var(--sj-input-scale, 1));
  line-height: calc(20px * var(--sj-input-scale, 1));
  outline: none;
}

.sj-input.is-disabled {
  opacity: 0.5;
}

.sj-input.is-invalid {
  border-color: #e7000b;
}
</style>
