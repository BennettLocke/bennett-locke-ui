<template>
  <view class="sj-carousel" :class="{ 'sj-carousel--vertical': orientation === 'vertical' }" :style="scaleStyle" :dir="dir">
    <view class="sj-carousel__viewport">
      <view class="sj-carousel__content">
        <view
          v-for="(item, index) in items"
          :key="index"
          class="sj-carousel__item"
          :class="itemClass"
        >
          <view class="sj-carousel__slide-card">{{ item }}</view>
        </view>
      </view>
    </view>
    <view class="sj-carousel__button sj-carousel__button--prev">{{ orientation === "vertical" ? "⌃" : "‹" }}</view>
    <view class="sj-carousel__button sj-carousel__button--next">{{ orientation === "vertical" ? "⌄" : "›" }}</view>
    <view v-if="showStatus" class="sj-carousel__status">第 {{ current }} / {{ items.length }} 张</view>
  </view>
</template>

<script>
export default {
  name: "SjCarousel",
  props: {
    items: { type: Array, default: () => ["1", "2", "3", "4", "5"] },
    itemSize: { type: String, default: "full" },
    orientation: { type: String, default: "horizontal" },
    current: { type: Number, default: 1 },
    showStatus: { type: Boolean, default: false },
    dir: { type: String, default: "" },
    scale: { type: Number, default: 1 },
  },
  computed: {
    itemClass() {
      if (this.itemSize === "third") return "sj-carousel__item--third";
      if (this.itemSize === "half") return "sj-carousel__item--half";
      return "";
    },
    scaleStyle() {
      return { "--sj-carousel-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-carousel {
  position: relative;
  width: calc(304px * var(--sj-carousel-scale, 1));
  max-width: 100%;
  color: #18181b;
}

.sj-carousel__viewport {
  width: 100%;
  overflow: hidden;
}

.sj-carousel__content {
  display: flex;
  margin-left: calc(-16px * var(--sj-carousel-scale, 1));
}

.sj-carousel__item {
  flex: 0 0 100%;
  padding-left: calc(16px * var(--sj-carousel-scale, 1));
}

.sj-carousel__item--third {
  flex-basis: 33.3333%;
}

.sj-carousel__item--half {
  flex-basis: 50%;
}

.sj-carousel__slide-card {
  height: calc(256px * var(--sj-carousel-scale, 1));
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e4e4e7;
  border-radius: calc(12px * var(--sj-carousel-scale, 1));
  background: #ffffff;
  font-size: calc(32px * var(--sj-carousel-scale, 1));
  line-height: calc(32px * var(--sj-carousel-scale, 1));
  font-weight: 600;
}

.sj-carousel__button {
  position: absolute;
  top: 50%;
  width: calc(32px * var(--sj-carousel-scale, 1));
  height: calc(32px * var(--sj-carousel-scale, 1));
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e4e4e7;
  border-radius: 9999px;
  background: #ffffff;
  transform: translateY(-50%);
}

.sj-carousel__button--prev {
  left: calc(-48px * var(--sj-carousel-scale, 1));
}

.sj-carousel__button--next {
  right: calc(-48px * var(--sj-carousel-scale, 1));
}

.sj-carousel__status {
  margin-top: calc(18px * var(--sj-carousel-scale, 1));
  color: #71717a;
  font-size: calc(14px * var(--sj-carousel-scale, 1));
  line-height: calc(20px * var(--sj-carousel-scale, 1));
  text-align: center;
}
</style>
