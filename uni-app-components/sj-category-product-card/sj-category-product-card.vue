<template>
  <view
    class="sj-category-product-card"
    :class="{ 'sj-category-product-card--compact': compact }"
    :style="cardStyle"
    @tap="handleTap"
  >
    <view class="sj-category-product-card__media">
      <image
        v-if="cover"
        class="sj-category-product-card__image"
        :src="cover"
        mode="aspectFill"
      />
      <view v-else class="sj-category-product-card__placeholder">{{ emptyText }}</view>
      <view v-if="visibleSwatches.length" class="sj-category-product-card__swatches">
        <view
          v-for="(item, index) in visibleSwatches"
          :key="item.value + index"
          class="sj-category-product-card__swatch"
          :class="{ 'sj-category-product-card__swatch--light': item.isLight }"
          :style="{ background: item.value }"
        ></view>
      </view>
    </view>

    <view class="sj-category-product-card__body">
      <view class="sj-category-product-card__badges">
        <text v-if="code" class="sj-category-product-card__badge sj-category-product-card__badge--code">{{ code }}</text>
        <text
          v-if="usesColorOptionBadge && colorOptionBadgeText"
          class="sj-category-product-card__badge sj-category-product-card__badge--option"
        >
          {{ colorOptionBadgeText }}
        </text>
        <template v-if="!usesColorOptionBadge">
          <text
            v-for="tag in visibleCategoryLabels"
            :key="tag"
            class="sj-category-product-card__badge sj-category-product-card__badge--category"
          >
            {{ tag }}
          </text>
        </template>
        <text v-if="modelBadgeText" class="sj-category-product-card__badge sj-category-product-card__badge--model">{{ modelBadgeText }}</text>
      </view>

      <view class="sj-category-product-card__title" :class="{ 'sj-category-product-card__title--bracket': titleNeedsOpticalAlign }">
        {{ title }}
      </view>

      <view class="sj-category-product-card__details">
        <text v-if="colorText" class="sj-category-product-card__detail sj-category-product-card__detail--colors">{{ colorText }}</text>
      </view>

      <view class="sj-category-product-card__meta">
        <text v-if="packText" class="sj-category-product-card__detail sj-category-product-card__detail--pack">{{ packText }}</text>
        <text class="sj-category-product-card__price">{{ priceText }}</text>
      </view>
    </view>
  </view>
</template>

<script>
function cleanText(value) {
  return String(value || "").trim();
}

function splitTextList(value) {
  if (Array.isArray(value)) return value.flatMap(splitTextList);
  return cleanText(value)
    .split(/[、，,/|]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function uniqueTextList(value) {
  const result = [];
  splitTextList(value).forEach((item) => {
    if (item && !result.includes(item)) result.push(item);
  });
  return result;
}

function numericOptionCount(...values) {
  return values
    .map((value) => Number(value || 0))
    .find((value) => Number.isFinite(value) && value > 0) || 0;
}

function colorValueFromItem(item) {
  if (!item) return "";
  if (typeof item === "string") return item;
  return item.name || item.label || item.colorName || item.color_name || item.value || item.hex || item.color || item.background || "";
}

function uniqueColorCount(value) {
  const values = Array.isArray(value)
    ? value.flatMap((item) => splitTextList(colorValueFromItem(item)))
    : splitTextList(value);

  return new Set(values.map((item) => cleanText(item).toLowerCase()).filter(Boolean)).size;
}

function colorOptionCount(product = {}) {
  const explicitCount = numericOptionCount(
    product.colorCount,
    product.color_count,
    product.colorOptionCount,
    product.color_option_count
  );
  const textCount = uniqueColorCount([
    product.colorNames,
    product.color_names,
    product.available_colors,
    product.colorText,
    product.color_text,
    product.color,
  ]);
  const swatchCount = Math.max(uniqueColorCount(product.colorSwatches), uniqueColorCount(product.swatches));
  const count = Math.max(explicitCount, textCount, swatchCount);
  return count > 1 ? count : 0;
}

function giftBoxSizeBadgeText(value) {
  const text = cleanText(value);
  if (!text || /泡袋/.test(text)) return "";
  const match = text.match(/(二三两|半斤|一两|二两|三两|六小盒|6小盒|三小盒)/);
  if (!match) return "";
  return match[1] === "6小盒" ? "六小盒" : match[1];
}

function formatPackText(value) {
  const text = cleanText(value);
  if (!text) return "";
  if (/^件规[:：]/.test(text)) return text;
  if (/\/件$/.test(text)) return `件规：${text}`;

  const packMatch = text.match(/1\s*件\s*(\d+(?:\.\d+)?)\s*([\u4e00-\u9fa5A-Za-z]+)/);
  if (packMatch) return `件规：${packMatch[1]}${packMatch[2]}/件`;

  return text;
}

function normalizeSwatch(item) {
  if (!item) return null;
  if (typeof item === "string") return { value: item, isLight: false };
  const value = item.value || item.hex || item.color || item.background || "";
  if (!value) return null;
  return {
    value,
    isLight: Boolean(item.isLight),
  };
}

export default {
  name: "SjCategoryProductCard",
  emits: ["tap"],
  props: {
    product: { type: Object, default: () => ({}) },
    scale: { type: Number, default: 1 },
    compact: { type: Boolean, default: false },
    emptyText: { type: String, default: "暂无图片" },
    badgeMode: { type: String, default: "category" },
  },
  computed: {
    cardStyle() {
      return { "--sj-category-product-card-scale": this.scale };
    },
    cover() {
      return this.product.cover || this.product.images || this.product.spu_main_image_url || "";
    },
    code() {
      return this.product.productCode || this.product.product_code || this.product.coding || this.product.sku_no || "";
    },
    title() {
      return this.product.productName || this.product.title || this.product.name || (this.code ? `产品 ${this.code}` : "肆计包装产品");
    },
    titleNeedsOpticalAlign() {
      return /^【/.test(this.title);
    },
    contextualCategoryLabel() {
      return this.product.currentCategoryName || this.product.current_category_name || this.product.currentCategory || this.product.current_category || "";
    },
    usesColorOptionBadge() {
      return this.badgeMode === "color-option";
    },
    colorOptionBadgeText() {
      const count = colorOptionCount(this.product);
      return count > 1 ? `${count}色可选` : "";
    },
    visibleCategoryLabels() {
      const current = this.contextualCategoryLabel;
      if (current) return [current].slice(0, 2);
      const size = giftBoxSizeBadgeText(this.product.sizeLabel || this.product.size_label || this.product.size || this.product.spec_label);
      if (size) return [size].slice(0, 2);
      const categorySize = giftBoxSizeBadgeText(this.product.categoryTags || this.product.categoryName || this.product.categoryLabel || this.product.category_label || this.product.product_category_text || this.product.category_name);
      return (categorySize ? [categorySize] : []).slice(0, 2);
    },
    modelBadgeText() {
      if (this.product.modelBadgeText || this.product.model_badge_text) return this.product.modelBadgeText || this.product.model_badge_text;
      return this.product.hasModel || this.product.has_model || this.product.model_url || this.product.model3d_url || this.product.model_file_url ? "3D视图" : "";
    },
    colorText() {
      return uniqueTextList(this.product.colorText || this.product.color_text || this.product.colorNames || this.product.color_names || this.product.available_colors || this.product.color).join(" / ");
    },
    packText() {
      return formatPackText(this.product.packText || this.product.pack_text || this.product.pieceText || this.product.piece_text || this.product.case_pack_text || this.product.case_pack_qty);
    },
    priceText() {
      return this.product.priceText || `¥${this.product.min_price || this.product.price || "0.00"}`;
    },
    visibleSwatches() {
      return (this.product.colorSwatches || this.product.swatches || [])
        .map(normalizeSwatch)
        .filter(Boolean)
        .slice(0, 5);
    },
  },
  methods: {
    handleTap() {
      this.$emit("tap", this.product);
    },
  },
};
</script>

<style scoped>
.sj-category-product-card {
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 0;
  border-radius: calc(14px * var(--sj-category-product-card-scale, 1));
  background: #ffffff;
  color: #18181b;
  box-shadow: 0 0 0 1px rgba(24, 24, 27, 0.1);
  font-family: "PingFang SC", "PingFang TC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  letter-spacing: 0;
}

.sj-category-product-card__media {
  box-sizing: border-box;
  position: relative;
  width: 100%;
  height: 0;
  overflow: hidden;
  padding-bottom: 100%;
  background: #f4f4f5;
}

.sj-category-product-card__image,
.sj-category-product-card__placeholder {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.sj-category-product-card__image {
  display: block;
}

.sj-category-product-card__placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #71717a;
  font-size: calc(14px * var(--sj-category-product-card-scale, 1));
  line-height: calc(20px * var(--sj-category-product-card-scale, 1));
}

.sj-category-product-card__swatches {
  position: absolute;
  right: calc(12px * var(--sj-category-product-card-scale, 1));
  bottom: calc(12px * var(--sj-category-product-card-scale, 1));
  max-width: calc(100% - 24px);
  display: flex;
  align-items: center;
  gap: calc(4px * var(--sj-category-product-card-scale, 1));
  padding: calc(6px * var(--sj-category-product-card-scale, 1)) calc(8px * var(--sj-category-product-card-scale, 1));
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.72);
  box-shadow: 0 4px 16px rgba(24, 24, 27, 0.12);
}

.sj-category-product-card__swatch {
  width: calc(14px * var(--sj-category-product-card-scale, 1));
  height: calc(4px * var(--sj-category-product-card-scale, 1));
  flex: 0 0 auto;
  border-radius: 999px;
  opacity: 0.86;
}

.sj-category-product-card__swatch--light {
  box-shadow: inset 0 0 0 1px rgba(24, 24, 27, 0.32);
}

.sj-category-product-card__body {
  display: grid;
  gap: calc(7px * var(--sj-category-product-card-scale, 1));
  padding: calc(12px * var(--sj-category-product-card-scale, 1));
}

.sj-category-product-card__badges {
  min-width: 0;
  display: flex;
  align-items: center;
  gap: calc(6px * var(--sj-category-product-card-scale, 1));
  overflow: hidden;
}

.sj-category-product-card__badge {
  box-sizing: border-box;
  max-width: 100%;
  height: calc(20px * var(--sj-category-product-card-scale, 1));
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: calc(2px * var(--sj-category-product-card-scale, 1)) calc(8px * var(--sj-category-product-card-scale, 1));
  border-radius: 999px;
  font-size: calc(12px * var(--sj-category-product-card-scale, 1));
  line-height: calc(16px * var(--sj-category-product-card-scale, 1));
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.sj-category-product-card__badge--code {
  flex: 0 0 auto;
  background: #18181b;
  color: #fafafa;
}

.sj-category-product-card__badge--category {
  min-width: 0;
  background: #f4f4f5;
  color: #52525b;
}

.sj-category-product-card__badge--option {
  min-width: 0;
  background: #f4f4f5;
  color: #52525b;
}

.sj-category-product-card__badge--model {
  flex: 0 0 auto;
  background: #eef2ff;
  color: #3730a3;
}

.sj-category-product-card__title {
  margin: 0;
  display: -webkit-box;
  overflow: hidden;
  color: #18181b;
  font-size: calc(16px * var(--sj-category-product-card-scale, 1));
  line-height: calc(20px * var(--sj-category-product-card-scale, 1));
  font-weight: 600;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.sj-category-product-card__title--bracket {
  margin-left: calc(-2px * var(--sj-category-product-card-scale, 1));
}

.sj-category-product-card__title--bracket + .sj-category-product-card__details,
.sj-category-product-card__title--bracket ~ .sj-category-product-card__meta {
  margin-left: calc(-2px * var(--sj-category-product-card-scale, 1));
}

.sj-category-product-card__details {
  min-width: 0;
  display: grid;
  gap: calc(2px * var(--sj-category-product-card-scale, 1));
}

.sj-category-product-card__detail {
  min-width: 0;
  overflow: hidden;
  color: #71717a;
  font-size: calc(13px * var(--sj-category-product-card-scale, 1));
  line-height: calc(18px * var(--sj-category-product-card-scale, 1));
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.sj-category-product-card__detail--colors {
  color: #52525b;
}

.sj-category-product-card__detail--pack {
  color: #71717a;
}

.sj-category-product-card__meta {
  min-width: 0;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: calc(10px * var(--sj-category-product-card-scale, 1));
}

.sj-category-product-card__spec {
  min-width: 0;
  overflow: hidden;
  color: #71717a;
  font-size: calc(13px * var(--sj-category-product-card-scale, 1));
  line-height: calc(18px * var(--sj-category-product-card-scale, 1));
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.sj-category-product-card__price {
  flex: 0 0 auto;
  color: #18181b;
  font-size: calc(20px * var(--sj-category-product-card-scale, 1));
  line-height: calc(26px * var(--sj-category-product-card-scale, 1));
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

.sj-category-product-card--compact .sj-category-product-card__body {
  gap: calc(6px * var(--sj-category-product-card-scale, 1));
  padding: calc(10px * var(--sj-category-product-card-scale, 1));
}

.sj-category-product-card--compact .sj-category-product-card__title {
  font-size: calc(14px * var(--sj-category-product-card-scale, 1));
  line-height: calc(19.25px * var(--sj-category-product-card-scale, 1));
}
</style>
