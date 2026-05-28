<template>
  <view class="sj-chart-card" :style="scaleStyle">
    <view v-if="title || description" class="sj-chart-card__header">
      <text v-if="title" class="sj-chart-card__title">{{ title }}</text>
      <text v-if="description" class="sj-chart-card__description">{{ description }}</text>
    </view>
    <view class="sj-chart">
      <view v-if="grid" class="sj-chart__grid"></view>
      <view v-for="(item, index) in data" :key="index" class="sj-chart__group">
        <view class="sj-chart__bar" :style="{ height: item.desktop + '%' }"></view>
        <view class="sj-chart__bar sj-chart__bar--mobile" :style="{ height: item.mobile + '%' }"></view>
      </view>
      <view v-if="axis" class="sj-chart__axis">
        <text v-for="(item, index) in data" :key="index">{{ item.label }}</text>
      </view>
    </view>
    <view v-if="legend" class="sj-chart__legend">
      <text>桌面端</text>
      <text>移动端</text>
    </view>
  </view>
</template>

<script>
export default {
  name: "SjChart",
  props: {
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    grid: { type: Boolean, default: true },
    axis: { type: Boolean, default: true },
    legend: { type: Boolean, default: true },
    scale: { type: Number, default: 1 },
    data: {
      type: Array,
      default: () => [
        { label: "1月", desktop: 58, mobile: 35 },
        { label: "2月", desktop: 82, mobile: 65 },
        { label: "3月", desktop: 68, mobile: 40 },
        { label: "4月", desktop: 24, mobile: 62 },
        { label: "5月", desktop: 61, mobile: 42 },
        { label: "6月", desktop: 64, mobile: 45 },
      ],
    },
  },
  computed: {
    scaleStyle() {
      return { "--sj-chart-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-chart-card {
  width: calc(420px * var(--sj-chart-scale, 1));
  border: 1px solid #e4e4e7;
  border-radius: calc(12px * var(--sj-chart-scale, 1));
  background: #ffffff;
  color: #18181b;
}

.sj-chart-card__header {
  display: flex;
  flex-direction: column;
  gap: calc(4px * var(--sj-chart-scale, 1));
  padding: calc(18px * var(--sj-chart-scale, 1)) calc(20px * var(--sj-chart-scale, 1)) calc(10px * var(--sj-chart-scale, 1));
}

.sj-chart-card__title {
  font-size: calc(16px * var(--sj-chart-scale, 1));
  line-height: calc(24px * var(--sj-chart-scale, 1));
  font-weight: 600;
}

.sj-chart-card__description {
  color: #71717a;
  font-size: calc(13px * var(--sj-chart-scale, 1));
  line-height: calc(20px * var(--sj-chart-scale, 1));
}

.sj-chart {
  position: relative;
  height: calc(220px * var(--sj-chart-scale, 1));
  display: flex;
  align-items: flex-end;
  gap: calc(12px * var(--sj-chart-scale, 1));
  padding: calc(24px * var(--sj-chart-scale, 1)) calc(20px * var(--sj-chart-scale, 1)) calc(32px * var(--sj-chart-scale, 1));
}

.sj-chart__group {
  flex: 1;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: calc(4px * var(--sj-chart-scale, 1));
}

.sj-chart__bar {
  width: calc(18px * var(--sj-chart-scale, 1));
  min-height: calc(10px * var(--sj-chart-scale, 1));
  border-radius: calc(4px * var(--sj-chart-scale, 1)) calc(4px * var(--sj-chart-scale, 1)) 0 0;
  background: #2563eb;
}

.sj-chart__bar--mobile {
  background: #60a5fa;
}

.sj-chart__axis {
  position: absolute;
  left: calc(20px * var(--sj-chart-scale, 1));
  right: calc(20px * var(--sj-chart-scale, 1));
  bottom: calc(8px * var(--sj-chart-scale, 1));
  display: flex;
  justify-content: space-between;
  color: #71717a;
  font-size: calc(12px * var(--sj-chart-scale, 1));
  line-height: calc(16px * var(--sj-chart-scale, 1));
}

.sj-chart__legend {
  display: flex;
  justify-content: center;
  gap: calc(16px * var(--sj-chart-scale, 1));
  padding-bottom: calc(16px * var(--sj-chart-scale, 1));
  color: #71717a;
  font-size: calc(12px * var(--sj-chart-scale, 1));
}
</style>
