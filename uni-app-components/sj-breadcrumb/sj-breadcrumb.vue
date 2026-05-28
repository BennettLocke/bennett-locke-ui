<template>
  <view class="sj-breadcrumb" :style="scaleStyle" :dir="dir">
    <view class="sj-breadcrumb-list">
      <template v-for="(item, index) in normalizedItems" :key="index">
        <view class="sj-breadcrumb-item">
          <text v-if="item.type === 'ellipsis'" class="sj-breadcrumb-ellipsis" aria-hidden="true">...</text>
          <text v-else-if="item.type === 'dropdown'" class="sj-breadcrumb-dropdown">
            {{ item.label }}
            <text class="sj-breadcrumb-dropdown-icon">⌄</text>
          </text>
          <navigator v-else-if="item.url && index < normalizedItems.length - 1" class="sj-breadcrumb-link" :url="item.url" :open-type="item.openType || 'navigate'" hover-class="none">
            {{ item.label }}
          </navigator>
          <text v-else :class="index === normalizedItems.length - 1 ? 'sj-breadcrumb-page' : 'sj-breadcrumb-link'">
            {{ item.label }}
          </text>
        </view>
        <view v-if="index < normalizedItems.length - 1" class="sj-breadcrumb-separator" aria-hidden="true">
          {{ separator }}
        </view>
      </template>
    </view>
  </view>
</template>

<script>
export default {
  name: "SjBreadcrumb",
  props: {
    items: {
      type: Array,
      default: () => [],
    },
    separator: {
      type: String,
      default: "›",
    },
    dir: {
      type: String,
      default: "",
    },
    scale: {
      type: Number,
      default: 1,
    },
  },
  computed: {
    normalizedItems() {
      return this.items.map((item) => {
        if (typeof item === "string") return { label: item };
        return {
          label: item.label || item.text || "",
          url: item.url || "",
          type: item.type || "",
          openType: item.openType || "",
        };
      });
    },
    scaleStyle() {
      return { "--sj-breadcrumb-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-breadcrumb-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(6px * var(--sj-breadcrumb-scale, 1));
  color: #71717a;
  font-size: calc(14px * var(--sj-breadcrumb-scale, 1));
  line-height: calc(20px * var(--sj-breadcrumb-scale, 1));
}

.sj-breadcrumb-item {
  display: inline-flex;
  align-items: center;
  gap: calc(4px * var(--sj-breadcrumb-scale, 1));
}

.sj-breadcrumb-link,
.sj-breadcrumb-page,
.sj-breadcrumb-dropdown,
.sj-breadcrumb-separator {
  display: inline-flex;
  align-items: center;
}

.sj-breadcrumb-link {
  color: inherit;
  text-decoration: none;
}

.sj-breadcrumb-page {
  color: #09090b;
}

.sj-breadcrumb-separator {
  justify-content: center;
  color: currentColor;
}

.sj-breadcrumb-ellipsis {
  width: calc(20px * var(--sj-breadcrumb-scale, 1));
  height: calc(20px * var(--sj-breadcrumb-scale, 1));
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.sj-breadcrumb-dropdown {
  gap: calc(4px * var(--sj-breadcrumb-scale, 1));
  color: inherit;
}

.sj-breadcrumb-dropdown-icon {
  font-size: calc(14px * var(--sj-breadcrumb-scale, 1));
  line-height: calc(20px * var(--sj-breadcrumb-scale, 1));
}
</style>
