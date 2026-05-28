<template>
  <view class="sj-card" :class="[sizeClass, imageClass, footerClass]" :style="scaleStyle">
    <image v-if="image" class="sj-card__image" :class="{ 'sj-card__image--muted': imageMuted }" :src="image" :mode="imageMode"></image>
    <view v-if="title || description || $slots.header" class="sj-card__header" :class="{ 'sj-card__header--with-action': $slots.action }">
      <slot name="header">
        <view class="sj-card__title">{{ title }}</view>
        <view v-if="description" class="sj-card__description">{{ description }}</view>
      </slot>
      <view v-if="$slots.action" class="sj-card__action"><slot name="action"></slot></view>
    </view>
    <view class="sj-card__content"><slot></slot></view>
    <view v-if="$slots.footer" class="sj-card__footer" :class="{ 'sj-card__footer--muted': footerMuted }"><slot name="footer"></slot></view>
  </view>
</template>

<script>
export default {
  name: "SjCard",
  props: {
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    scale: { type: Number, default: 1 },
    size: { type: String, default: "default" },
    image: { type: String, default: "" },
    imageMode: { type: String, default: "aspectFill" },
    imageMuted: { type: Boolean, default: false },
    footerMuted: { type: Boolean, default: false },
  },
  computed: {
    sizeClass() {
      return this.size === "sm" ? "sj-card--sm" : "";
    },
    imageClass() {
      return this.image ? "sj-card--with-image" : "";
    },
    footerClass() {
      return this.$slots.footer ? "sj-card--with-footer" : "";
    },
    scaleStyle() {
      return { "--sj-card-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-card {
  display: flex;
  flex-direction: column;
  gap: calc(16px * var(--sj-card-scale, 1));
  overflow: hidden;
  border-radius: calc(14px * var(--sj-card-scale, 1));
  background: #ffffff;
  color: #09090b;
  padding: calc(16px * var(--sj-card-scale, 1)) 0;
  box-shadow: 0 0 0 1px rgba(24, 24, 27, 0.1);
}

.sj-card--sm {
  gap: calc(12px * var(--sj-card-scale, 1));
  padding: calc(12px * var(--sj-card-scale, 1)) 0;
}

.sj-card--with-footer {
  padding-bottom: 0;
}

.sj-card--with-image {
  padding-top: 0;
}

.sj-card__header {
  display: grid;
  gap: calc(4px * var(--sj-card-scale, 1));
  padding: 0 calc(16px * var(--sj-card-scale, 1));
}

.sj-card__header--with-action {
  grid-template-columns: minmax(0, 1fr) auto;
}

.sj-card__title {
  font-size: calc(16px * var(--sj-card-scale, 1));
  line-height: calc(22px * var(--sj-card-scale, 1));
  font-weight: 500;
}

.sj-card__description {
  color: #71717a;
  font-size: calc(14px * var(--sj-card-scale, 1));
  line-height: calc(20px * var(--sj-card-scale, 1));
}

.sj-card__action {
  grid-column: 2;
  grid-row: 1 / span 2;
}

.sj-card__content,
.sj-card__footer {
  padding: 0 calc(16px * var(--sj-card-scale, 1));
}

.sj-card--sm .sj-card__content,
.sj-card--sm .sj-card__footer {
  padding-right: calc(12px * var(--sj-card-scale, 1));
  padding-left: calc(12px * var(--sj-card-scale, 1));
}

.sj-card__footer--muted {
  padding-top: calc(16px * var(--sj-card-scale, 1));
  padding-bottom: calc(16px * var(--sj-card-scale, 1));
  border-top: 1px solid #e4e4e7;
  background: rgba(244, 244, 245, 0.5);
}

.sj-card--sm .sj-card__footer--muted {
  padding-top: calc(12px * var(--sj-card-scale, 1));
  padding-bottom: calc(12px * var(--sj-card-scale, 1));
}

.sj-card__image {
  width: 100%;
  height: calc(179.44px * var(--sj-card-scale, 1));
  display: block;
}

.sj-card__image--muted {
  filter: brightness(0.6) grayscale(100%);
}
</style>
