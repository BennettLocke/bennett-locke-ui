<template>
  <view class="sj-calendar" :class="[framelessClass, sizeClass]" :style="scaleStyle" :dir="dir">
    <view class="sj-calendar__months" :class="{ 'sj-calendar__months--row': monthsLayout === 'row' }">
      <view class="sj-calendar__month" :class="{ 'sj-calendar__month--week-numbers': showWeekNumbers }">
        <view class="sj-calendar__caption">
          <view v-if="captionLayout === 'dropdown'" class="sj-calendar__caption-selects">
            <text class="sj-calendar__caption-select sj-calendar__caption-select--month">{{ monthLabel }}</text>
            <text class="sj-calendar__caption-select sj-calendar__caption-select--year">{{ yearLabel }}</text>
          </view>
          <text v-else>{{ caption }}</text>
        </view>
        <view class="sj-calendar__nav">
          <view class="sj-calendar__nav-button">{{ previousText }}</view>
          <view class="sj-calendar__nav-button">{{ nextText }}</view>
        </view>
        <view class="sj-calendar__grid" :class="{ 'sj-calendar__grid--week-numbers': showWeekNumbers }">
          <text v-if="showWeekNumbers" class="sj-calendar__weekday"></text>
          <text v-for="weekday in weekdays" :key="weekday" class="sj-calendar__weekday">{{ weekday }}</text>
          <template v-for="row in rows" :key="row.key">
            <text v-if="showWeekNumbers" class="sj-calendar__week-number">{{ row.week }}</text>
            <text
              v-for="day in row.days"
              :key="day.key"
              class="sj-calendar__day"
              :class="day.className"
            >
              <text>{{ day.label }}</text>
              <text v-if="day.note" class="sj-calendar__day-note">{{ day.note }}</text>
            </text>
          </template>
        </view>
      </view>
    </view>

    <view v-if="presets.length" class="sj-calendar__presets">
      <slot name="presets">
        <text v-for="preset in presets" :key="preset" class="sj-calendar__preset">{{ preset }}</text>
      </slot>
    </view>

    <view v-if="$slots.time" class="sj-calendar__time">
      <slot name="time"></slot>
    </view>
  </view>
</template>

<script>
const mayRows = [
  {
    key: "r1",
    week: "18",
    days: [
      { label: "26", className: "sj-calendar__day--outside", key: "o26" },
      { label: "27", className: "sj-calendar__day--outside", key: "o27" },
      { label: "28", className: "sj-calendar__day--outside", key: "o28" },
      { label: "29", className: "sj-calendar__day--outside", key: "o29" },
      { label: "30", className: "sj-calendar__day--outside", key: "o30" },
      { label: "1", key: "d1" },
      { label: "2", key: "d2" },
    ],
  },
  { key: "r2", week: "19", days: Array.from({ length: 7 }, (_, i) => ({ label: String(i + 3), key: `d${i + 3}` })) },
  { key: "r3", week: "20", days: Array.from({ length: 7 }, (_, i) => ({ label: String(i + 10), key: `d${i + 10}` })) },
  { key: "r4", week: "21", days: Array.from({ length: 7 }, (_, i) => ({ label: String(i + 17), key: `d${i + 17}` })) },
  { key: "r5", week: "22", days: Array.from({ length: 7 }, (_, i) => ({ label: String(i + 24), key: `d${i + 24}`, className: i === 0 ? "sj-calendar__day--today" : "" })) },
  {
    key: "r6",
    week: "23",
    days: [
      { label: "31", key: "d31" },
      { label: "1", className: "sj-calendar__day--outside", key: "n1" },
      { label: "2", className: "sj-calendar__day--outside", key: "n2" },
      { label: "3", className: "sj-calendar__day--outside", key: "n3" },
      { label: "4", className: "sj-calendar__day--outside", key: "n4" },
      { label: "5", className: "sj-calendar__day--outside", key: "n5" },
      { label: "6", className: "sj-calendar__day--outside", key: "n6" },
    ],
  },
];

export default {
  name: "SjCalendar",
  props: {
    caption: { type: String, default: "2026年5月" },
    weekdays: {
      type: Array,
      default: () => ["日", "一", "二", "三", "四", "五", "六"],
    },
    rows: {
      type: Array,
      default: () => mayRows,
    },
    frameless: { type: Boolean, default: false },
    size: { type: String, default: "default" },
    captionLayout: { type: String, default: "label" },
    monthLabel: { type: String, default: "5月" },
    yearLabel: { type: String, default: "2026" },
    presets: { type: Array, default: () => [] },
    showWeekNumbers: { type: Boolean, default: false },
    monthsLayout: { type: String, default: "column" },
    previousText: { type: String, default: "<" },
    nextText: { type: String, default: ">" },
    dir: { type: String, default: "" },
    scale: { type: Number, default: 1 },
  },
  computed: {
    framelessClass() {
      return this.frameless ? "sj-calendar--frameless" : "";
    },
    sizeClass() {
      return this.size === "large" ? "sj-calendar--large" : "";
    },
    scaleStyle() {
      return { "--sj-calendar-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-calendar {
  width: fit-content;
  padding: calc(8px * var(--sj-calendar-scale, 1));
  border: 1px solid #e4e4e7;
  border-radius: calc(10px * var(--sj-calendar-scale, 1));
  background: #ffffff;
  color: #18181b;
  font-size: calc(14px * var(--sj-calendar-scale, 1));
  line-height: calc(20px * var(--sj-calendar-scale, 1));
  --sj-calendar-cell-size: 28px;
  --sj-calendar-cell-radius: 10px;
}

.sj-calendar--frameless {
  border-color: transparent;
  background: transparent;
}

.sj-calendar--large {
  --sj-calendar-cell-size: 40px;
}

.sj-calendar__months {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: calc(16px * var(--sj-calendar-scale, 1));
}

.sj-calendar__months--row {
  flex-direction: column;
  flex-wrap: wrap;
}

.sj-calendar__month {
  position: relative;
  width: calc(var(--sj-calendar-cell-size) * 7 * var(--sj-calendar-scale, 1));
  display: grid;
  gap: calc(16px * var(--sj-calendar-scale, 1));
}

.sj-calendar__month--week-numbers {
  width: calc(var(--sj-calendar-cell-size) * 8 * var(--sj-calendar-scale, 1));
}

.sj-calendar__caption {
  height: calc(var(--sj-calendar-cell-size) * var(--sj-calendar-scale, 1));
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 calc(var(--sj-calendar-cell-size) * var(--sj-calendar-scale, 1));
  font-size: calc(14px * var(--sj-calendar-scale, 1));
  line-height: calc(20px * var(--sj-calendar-scale, 1));
  font-weight: 500;
}

.sj-calendar__caption-selects {
  display: inline-flex;
  align-items: center;
  gap: calc(4px * var(--sj-calendar-scale, 1));
}

.sj-calendar__caption-select {
  font-size: calc(14px * var(--sj-calendar-scale, 1));
  line-height: calc(20px * var(--sj-calendar-scale, 1));
  font-weight: 500;
}

.sj-calendar__nav {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
}

.sj-calendar__nav-button {
  width: calc(var(--sj-calendar-cell-size) * var(--sj-calendar-scale, 1));
  height: calc(var(--sj-calendar-cell-size) * var(--sj-calendar-scale, 1));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: calc(var(--sj-calendar-cell-radius) * var(--sj-calendar-scale, 1));
}

.sj-calendar__grid {
  display: grid;
  grid-template-columns: repeat(7, calc(var(--sj-calendar-cell-size) * var(--sj-calendar-scale, 1)));
  row-gap: calc(8px * var(--sj-calendar-scale, 1));
}

.sj-calendar__grid--week-numbers {
  grid-template-columns: repeat(8, calc(var(--sj-calendar-cell-size) * var(--sj-calendar-scale, 1)));
}

.sj-calendar__weekday,
.sj-calendar__week-number {
  width: calc(var(--sj-calendar-cell-size) * var(--sj-calendar-scale, 1));
  height: calc(19.2px * var(--sj-calendar-scale, 1));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #71717a;
  font-size: calc(12.8px * var(--sj-calendar-scale, 1));
  line-height: calc(19.2px * var(--sj-calendar-scale, 1));
}

.sj-calendar__day {
  width: calc(var(--sj-calendar-cell-size) * var(--sj-calendar-scale, 1));
  height: calc(var(--sj-calendar-cell-size) * var(--sj-calendar-scale, 1));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: calc(4px * var(--sj-calendar-scale, 1));
  border-radius: calc(var(--sj-calendar-cell-radius) * var(--sj-calendar-scale, 1));
  color: #18181b;
  font-size: calc(14px * var(--sj-calendar-scale, 1));
  line-height: calc(14px * var(--sj-calendar-scale, 1));
}

.sj-calendar__day--outside,
.sj-calendar__day--disabled {
  color: #71717a;
}

.sj-calendar__day--disabled {
  opacity: 0.5;
  text-decoration: line-through;
}

.sj-calendar__day--today {
  background: #f4f4f5;
}

.sj-calendar__day--selected,
.sj-calendar__day--range-start,
.sj-calendar__day--range-end {
  background: #18181b;
  color: #fafafa;
}

.sj-calendar__day--range-middle {
  border-radius: 0;
  background: #f4f4f5;
  color: #18181b;
}

.sj-calendar__day-note {
  font-size: calc(10px * var(--sj-calendar-scale, 1));
  line-height: calc(10px * var(--sj-calendar-scale, 1));
  opacity: 0.7;
}

.sj-calendar__presets,
.sj-calendar__time {
  display: grid;
  gap: calc(8px * var(--sj-calendar-scale, 1));
  padding: calc(12px * var(--sj-calendar-scale, 1));
  border-top: 1px solid #e4e4e7;
}

@media (min-width: 768px) {
  .sj-calendar__months--row {
    flex-direction: row;
  }
}
</style>
