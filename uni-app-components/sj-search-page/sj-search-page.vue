<template>
  <view class="sj-search-page">
    <view class="sj-search-page__nav">
      <button class="sj-search-page__back" @tap="$emit('back')">
        <text class="sj-search-page__back-icon"></text>
      </button>
      <view class="sj-search-page__search">
        <view class="sj-search-page__search-icon"></view>
        <input
          v-model="localKeyword"
          class="sj-search-page__input"
          confirm-type="search"
          :placeholder="placeholder"
          @confirm="submit"
        />
      </view>
    </view>

    <scroll-view class="sj-search-page__body" scroll-y :show-scrollbar="false">
      <view v-if="!searched" class="sj-search-page__panel">
        <view v-if="history.length" class="sj-search-page__section">
          <view class="sj-search-page__section-head">
            <text class="sj-search-page__title">最近搜索</text>
            <button class="sj-search-page__clear" @tap="$emit('clear-history')">清空</button>
          </view>
          <view class="sj-search-page__chips">
            <button
              v-for="item in history"
              :key="item"
              class="sj-search-page__chip"
              @tap="selectKeyword(item)"
            >
              {{ item }}
            </button>
          </view>
        </view>

        <view v-if="hotKeywords.length" class="sj-search-page__section">
          <view class="sj-search-page__section-head">
            <text class="sj-search-page__title">热门搜索</text>
          </view>
          <view class="sj-search-page__chips">
            <button
              v-for="(item, index) in hotKeywords"
              :key="item"
              :class="['sj-search-page__chip', index === 0 ? 'sj-search-page__chip--active' : '']"
              @tap="selectKeyword(item)"
            >
              {{ item }}
            </button>
          </view>
        </view>
      </view>

      <view v-else-if="products.length" class="sj-search-page__panel">
        <view class="sj-search-page__result-head">
          <text class="sj-search-page__result-title">搜索结果</text>
          <text class="sj-search-page__result-count">{{ resultText }}</text>
        </view>
        <view class="sj-search-page__sort">
          <button
            v-for="item in sortOptions"
            :key="item.value"
            :class="['sj-search-page__sort-item', activeSort === item.value ? 'is-active' : '']"
            @tap="selectSort(item.value)"
          >
            {{ item.label }}
          </button>
        </view>
        <view class="sj-search-page__grid">
          <sj-category-product-card
            v-for="item in displayProducts"
            :key="item.id || item.productCode || item.product_code"
            :product="item"
            badge-mode="color-option"
            compact
            @tap="handleProductTap(item)"
          />
        </view>
      </view>

      <view v-else class="sj-search-page__empty">
        <view class="sj-search-page__empty-inner">
          <view class="sj-search-page__empty-mark">?</view>
          <text class="sj-search-page__empty-title">没有找到相关产品</text>
          <text class="sj-search-page__empty-text">换个产品编号、名称或规格再试试</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
import SjCategoryProductCard from "../sj-category-product-card/sj-category-product-card.vue";

function cleanText(value) {
  return String(value || "").trim();
}

export default {
  name: "SjSearchPage",
  components: { SjCategoryProductCard },
  emits: ["search", "back", "clear-history", "sort-change", "product-tap"],
  props: {
    keyword: { type: String, default: "" },
    placeholder: { type: String, default: "搜索产品编号、名称、规格" },
    history: { type: Array, default: () => [] },
    hotKeywords: { type: Array, default: () => [] },
    products: { type: Array, default: () => [] },
    searched: { type: Boolean, default: false },
    total: { type: Number, default: 0 },
    activeSort: { type: String, default: "comprehensive" },
    sortOptions: {
      type: Array,
      default: () => [
        { label: "综合", value: "comprehensive" },
        { label: "最新", value: "latest" },
        { label: "价格", value: "price" },
      ],
    },
  },
  data() {
    return {
      localKeyword: this.keyword,
    };
  },
  computed: {
    displayProducts() {
      return this.products.map((item) => {
        const hasModel = item && (item.hasModel || item.has_model || item.model_url || item.model3d_url || item.model_file_url);
        if (!hasModel || item.modelBadgeText || item.model_badge_text) return item;
        return { ...item, modelBadgeText: "3D视图" };
      });
    },
    resultText() {
      const total = Number(this.total || this.products.length || 0);
      return total ? `${total} 款产品` : "";
    },
  },
  watch: {
    keyword(nextValue) {
      this.localKeyword = nextValue;
    },
  },
  methods: {
    submit() {
      this.$emit("search", cleanText(this.localKeyword));
    },
    selectKeyword(keyword) {
      this.localKeyword = keyword;
      this.$emit("search", cleanText(keyword));
    },
    selectSort(value) {
      this.$emit("sort-change", value);
    },
    handleProductTap(item) {
      this.$emit("product-tap", item);
    },
  },
};
</script>

<style scoped>
.sj-search-page {
  box-sizing: border-box;
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #f4f4f5;
  color: #18181b;
  font-family: "PingFang SC", "PingFang TC", "Microsoft YaHei UI", "Microsoft YaHei", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  letter-spacing: 0;
}

.sj-search-page__nav {
  box-sizing: border-box;
  flex: none;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 52px 12px 10px;
  background: #ffffff;
  border-bottom: 1px solid #e4e4e7;
}

.sj-search-page__search {
  box-sizing: border-box;
  height: 32px;
  min-width: 0;
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0 14px;
  border: 1px solid #d9d9d9;
  border-radius: 20px;
  background: #ffffff;
}

.sj-search-page__back {
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: #18181b;
}

.sj-search-page__back::after {
  border: 0;
}

.sj-search-page__back-icon {
  width: 11px;
  height: 11px;
  margin-left: 3px;
  border-left: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: rotate(45deg);
}

.sj-search-page__search-icon {
  position: relative;
  width: 13px;
  height: 13px;
  flex: 0 0 auto;
  border: 2px solid #a1a1aa;
  border-radius: 999px;
}

.sj-search-page__search-icon::after {
  content: "";
  position: absolute;
  right: -5px;
  bottom: -4px;
  width: 7px;
  height: 2px;
  border-radius: 999px;
  background: #a1a1aa;
  transform: rotate(45deg);
}

.sj-search-page__input {
  min-width: 0;
  height: 32px;
  flex: 1 1 auto;
  color: #18181b;
  font-size: 14px;
  line-height: 32px;
  font-weight: 500;
}

.sj-search-page__body {
  box-sizing: border-box;
  min-height: 0;
  flex: 1 1 auto;
  padding: 14px;
}

.sj-search-page__panel,
.sj-search-page__section {
  box-sizing: border-box;
  display: grid;
  gap: 14px;
}

.sj-search-page__section {
  gap: 10px;
  padding: 16px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 0 0 1px rgba(24, 24, 27, 0.08);
}

.sj-search-page__section-head,
.sj-search-page__result-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.sj-search-page__title,
.sj-search-page__result-title {
  color: #18181b;
  font-size: 15px;
  line-height: 22px;
  font-weight: 700;
}

.sj-search-page__clear {
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: #71717a;
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
}

.sj-search-page__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.sj-search-page__chip {
  box-sizing: border-box;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: #f4f4f5;
  color: #3f3f46;
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
}

.sj-search-page__chip--active {
  background: #18181b;
  color: #fafafa;
}

.sj-search-page__result-head {
  align-items: flex-end;
  padding: 2px 2px 0;
}

.sj-search-page__result-title {
  font-size: 17px;
  line-height: 24px;
}

.sj-search-page__result-count {
  color: #71717a;
  font-size: 12px;
  line-height: 18px;
  font-weight: 500;
}

.sj-search-page__sort {
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 4px 2px 12px;
}

.sj-search-page__sort-item {
  position: relative;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: #71717a;
  font-size: 13px;
  line-height: 20px;
  font-weight: 600;
}

.sj-search-page__sort-item.is-active {
  color: #18181b;
  font-weight: 800;
}

.sj-search-page__sort-item.is-active::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -5px;
  width: 18px;
  height: 3px;
  border-radius: 999px;
  background: #18181b;
  transform: translateX(-50%);
}

.sj-search-page__grid {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding: 1px 2px 2px;
}

.sj-search-page__empty {
  box-sizing: border-box;
  min-height: 320px;
  display: grid;
  place-items: center;
  padding: 48px 22px;
  border-radius: 14px;
  background: #ffffff;
  text-align: center;
  box-shadow: 0 0 0 1px rgba(24, 24, 27, 0.08);
}

.sj-search-page__empty-inner {
  display: grid;
  justify-items: center;
  gap: 8px;
}

.sj-search-page__empty-mark {
  width: 54px;
  height: 54px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: #f4f4f5;
  color: #71717a;
  font-size: 24px;
  line-height: 1;
  font-weight: 700;
}

.sj-search-page__empty-title {
  color: #18181b;
  font-size: 16px;
  line-height: 24px;
  font-weight: 700;
}

.sj-search-page__empty-text {
  color: #71717a;
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
}

:deep(.sj-category-product-card__badges) {
  display: flex;
  margin-left: -2px;
}

:deep(.sj-category-product-card__badge) {
  height: 18px;
  padding: 2px 7px;
  font-size: 11px;
  line-height: 15px;
}

:deep(.sj-category-product-card__meta) {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px;
}

:deep(.sj-category-product-card__price) {
  margin-left: auto;
}
</style>
