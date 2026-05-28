<template>
  <view class="sj-avatar" :class="[sizeClass, squareClass, customClass]" :style="avatarStyle">
    <image v-if="src" class="sj-avatar__image" :class="{ 'sj-avatar__image--grayscale': grayscale }" :src="src" :mode="mode"></image>
    <view v-else class="sj-avatar__fallback">
      <slot>{{ fallback }}</slot>
    </view>
    <view class="sj-avatar__border"></view>
    <view v-if="badge" class="sj-avatar__badge" :class="{ 'sj-avatar__badge--online': badge === 'online' }">
      <slot name="badge"></slot>
    </view>
  </view>
</template>

<script>
export default {
  name: "SjAvatar",
  props: {
    src: { type: String, default: "" },
    fallback: { type: String, default: "" },
    size: { type: String, default: "default" },
    square: { type: Boolean, default: false },
    badge: { type: Boolean, default: false },
    badgeColor: { type: String, default: "#18181b" },
    grayscale: { type: Boolean, default: false },
    mode: { type: String, default: "aspectFill" },
    scale: { type: Number, default: 1 },
    customClass: { type: String, default: "" },
  },
  computed: {
    sizeClass() {
      return this.size === "default" ? "" : `sj-avatar--${this.size}`;
    },
    squareClass() {
      return this.square ? "sj-avatar--square" : "";
    },
    avatarStyle() {
      return {
        "--sj-avatar-scale": this.scale,
        "--sj-avatar-badge-color": this.badgeColor,
      };
    },
  },
};
</script>

<style scoped>
.sj-avatar {
  position: relative;
  width: calc(32px * var(--sj-avatar-scale, 1));
  height: calc(32px * var(--sj-avatar-scale, 1));
  display: flex;
  overflow: visible;
  border-radius: 9999px;
  background: #f4f4f5;
}

.sj-avatar--sm {
  width: calc(24px * var(--sj-avatar-scale, 1));
  height: calc(24px * var(--sj-avatar-scale, 1));
}

.sj-avatar--xs {
  width: calc(20px * var(--sj-avatar-scale, 1));
  height: calc(20px * var(--sj-avatar-scale, 1));
}

.sj-avatar--lg {
  width: calc(40px * var(--sj-avatar-scale, 1));
  height: calc(40px * var(--sj-avatar-scale, 1));
}

.sj-avatar--square {
  border-radius: calc(8px * var(--sj-avatar-scale, 1));
}

.sj-avatar__image,
.sj-avatar__fallback {
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.sj-avatar__image--grayscale {
  filter: grayscale(100%);
}

.sj-avatar__fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #71717a;
  font-size: calc(14px * var(--sj-avatar-scale, 1));
  line-height: calc(20px * var(--sj-avatar-scale, 1));
}

.sj-avatar--sm .sj-avatar__fallback {
  font-size: calc(12px * var(--sj-avatar-scale, 1));
  line-height: calc(16px * var(--sj-avatar-scale, 1));
}

.sj-avatar__border {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  border: 1px solid #e4e4e7;
  border-radius: inherit;
  pointer-events: none;
}

.sj-avatar__badge {
  position: absolute;
  right: 0;
  bottom: 0;
  width: calc(10px * var(--sj-avatar-scale, 1));
  height: calc(10px * var(--sj-avatar-scale, 1));
  border-radius: 9999px;
  background: var(--sj-avatar-badge-color, #18181b);
  box-shadow: 0 0 0 calc(2px * var(--sj-avatar-scale, 1)) #ffffff;
}

.sj-avatar__badge--online {
  background: #16a34a;
}

.sj-avatar-group {
  display: flex;
  align-items: center;
}

.sj-avatar-group .sj-avatar,
.sj-avatar-group-count {
  box-shadow: 0 0 0 calc(2px * var(--sj-avatar-scale, 1)) #ffffff;
}

.sj-avatar-group .sj-avatar + .sj-avatar,
.sj-avatar-group .sj-avatar-group-count {
  margin-left: calc(-8px * var(--sj-avatar-scale, 1));
}

.sj-avatar-group-count {
  width: calc(32px * var(--sj-avatar-scale, 1));
  height: calc(32px * var(--sj-avatar-scale, 1));
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background: #f4f4f5;
  color: #71717a;
  font-size: calc(14px * var(--sj-avatar-scale, 1));
  line-height: calc(20px * var(--sj-avatar-scale, 1));
}
</style>
