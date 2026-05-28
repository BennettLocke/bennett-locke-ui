<template>
  <view class="sj-date-picker" :class="{ 'is-open': open }" :style="scaleStyle">
    <text v-if="label" class="sj-date-picker__label">{{ label }}</text>
    <view class="sj-date-picker__trigger" :class="{ 'is-filled': value }" @click="toggle">
      <text>日</text>
      <text>{{ value || placeholder }}</text>
    </view>
    <view v-if="open" class="sj-date-picker__popover">
      <view class="sj-date-picker__calendar">
        <view class="sj-date-picker__caption">
          <button class="sj-date-picker__nav">‹</button>
          <text>{{ monthLabel }}</text>
          <button class="sj-date-picker__nav">›</button>
        </view>
        <view class="sj-date-picker__week">
          <text v-for="day in weekDays" :key="day" class="sj-date-picker__weekday">{{ day }}</text>
        </view>
        <view class="sj-date-picker__days">
          <text v-for="day in days" :key="day.text" class="sj-date-picker__day" :class="day.className">{{ day.text }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "SjDatePicker",
  emits: ["update:open"],
  props: {
    open: { type: Boolean, default: false },
    value: { type: String, default: "" },
    placeholder: { type: String, default: "选择日期" },
    label: { type: String, default: "" },
    monthLabel: { type: String, default: "2026年5月" },
    scale: { type: Number, default: 0.8 },
  },
  data() {
    return {
      weekDays: ["日", "一", "二", "三", "四", "五", "六"],
      days: [
        { text: "26", className: "is-muted" }, { text: "27", className: "is-muted" }, { text: "28", className: "is-muted" }, { text: "29", className: "is-muted" }, { text: "30", className: "is-muted" }, { text: "1" }, { text: "2" },
        { text: "3" }, { text: "4" }, { text: "5" }, { text: "6" }, { text: "7" }, { text: "8" }, { text: "9" },
        { text: "10" }, { text: "11" }, { text: "12", className: "is-selected" }, { text: "13" }, { text: "14" }, { text: "15" }, { text: "16" },
      ],
    };
  },
  computed: {
    scaleStyle() {
      return { "--sj-date-picker-scale": this.scale };
    },
  },
  methods: {
    toggle() {
      this.$emit("update:open", !this.open);
    },
  },
};
</script>

<style scoped>
.sj-date-picker{position:relative;display:inline-grid;gap:calc(8px*var(--sj-date-picker-scale,1));font-size:calc(14px*var(--sj-date-picker-scale,1));line-height:calc(20px*var(--sj-date-picker-scale,1));color:#18181b}
.sj-date-picker__label{font-weight:500}
.sj-date-picker__trigger{width:calc(280px*var(--sj-date-picker-scale,1));height:calc(36px*var(--sj-date-picker-scale,1));display:flex;align-items:center;gap:calc(8px*var(--sj-date-picker-scale,1));border:1px solid #e4e4e7;border-radius:calc(6px*var(--sj-date-picker-scale,1));padding:0 calc(12px*var(--sj-date-picker-scale,1));color:#71717a;background:#fff}
.sj-date-picker__trigger.is-filled{color:#18181b}
.sj-date-picker__popover{border:1px solid #e4e4e7;border-radius:10px;background:#fff;padding:calc(8px*var(--sj-date-picker-scale,1));box-shadow:0 8px 24px rgba(0,0,0,.12)}
.sj-date-picker__caption{height:calc(32px*var(--sj-date-picker-scale,1));display:flex;align-items:center;justify-content:space-between;font-weight:500}
.sj-date-picker__nav{width:calc(28px*var(--sj-date-picker-scale,1));height:calc(28px*var(--sj-date-picker-scale,1));border:0;background:transparent}
.sj-date-picker__week,.sj-date-picker__days{display:grid;grid-template-columns:repeat(7,calc(32px*var(--sj-date-picker-scale,1)));gap:calc(4px*var(--sj-date-picker-scale,1))}
.sj-date-picker__week{margin-top:calc(12px*var(--sj-date-picker-scale,1));color:#71717a;font-weight:500}
.sj-date-picker__day,.sj-date-picker__weekday{width:calc(32px*var(--sj-date-picker-scale,1));height:calc(32px*var(--sj-date-picker-scale,1));display:flex;align-items:center;justify-content:center;border-radius:calc(8px*var(--sj-date-picker-scale,1))}
.sj-date-picker__day.is-muted{color:#71717a}
.sj-date-picker__day.is-selected{background:#18181b;color:#fafafa}
</style>
