<template>
  <view class="sj-data-table" :style="scaleStyle">
    <view v-if="showToolbar" class="sj-data-table__toolbar">
      <input class="sj-data-table__filter" :placeholder="filterPlaceholder" />
      <button class="sj-data-table__column-button">{{ columnsText }}</button>
    </view>
    <view class="sj-data-table__frame">
      <view class="sj-data-table__row sj-data-table__row--head">
        <view v-if="selectable" class="sj-data-table__cell sj-data-table__cell--check"><view class="sj-data-table__checkbox"></view></view>
        <view v-for="column in columns" :key="column.key" class="sj-data-table__cell" :class="{ 'is-right': column.align === 'right' }">{{ column.label }}</view>
        <view v-if="showActions" class="sj-data-table__cell sj-data-table__cell--action"></view>
      </view>
      <view v-for="(row, rowIndex) in rows" :key="rowIndex" class="sj-data-table__row">
        <view v-if="selectable" class="sj-data-table__cell sj-data-table__cell--check"><view class="sj-data-table__checkbox"></view></view>
        <view v-for="column in columns" :key="column.key" class="sj-data-table__cell" :class="{ 'is-right': column.align === 'right' }">{{ row[column.key] }}</view>
        <view v-if="showActions" class="sj-data-table__cell sj-data-table__cell--action">•••</view>
      </view>
    </view>
    <view v-if="showFooter" class="sj-data-table__footer">
      <text>{{ selectedText }}</text>
      <view class="sj-data-table__pager">
        <button class="sj-data-table__pager-button">{{ previousText }}</button>
        <button class="sj-data-table__pager-button">{{ nextText }}</button>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "SjDataTable",
  props: {
    scale: { type: Number, default: 0.8 },
    showToolbar: { type: Boolean, default: true },
    showFooter: { type: Boolean, default: true },
    selectable: { type: Boolean, default: true },
    showActions: { type: Boolean, default: true },
    filterPlaceholder: { type: String, default: "筛选邮箱..." },
    columnsText: { type: String, default: "列" },
    selectedText: { type: String, default: "已选择 0 / 5 行。" },
    previousText: { type: String, default: "上一页" },
    nextText: { type: String, default: "下一页" },
    columns: {
      type: Array,
      default: () => [
        { key: "status", label: "状态" },
        { key: "email", label: "邮箱" },
        { key: "amount", label: "金额", align: "right" },
      ],
    },
    rows: {
      type: Array,
      default: () => [
        { status: "success", email: "ken99@example.com", amount: "$316.00" },
        { status: "success", email: "Abe45@example.com", amount: "$242.00" },
        { status: "processing", email: "monserrat@example.com", amount: "$837.00" },
        { status: "failed", email: "carmella@example.com", amount: "$721.00" },
      ],
    },
  },
  computed: {
    scaleStyle() {
      return { "--sj-data-table-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-data-table{display:grid;gap:calc(12px*var(--sj-data-table-scale,1));font-size:calc(14px*var(--sj-data-table-scale,1));line-height:calc(20px*var(--sj-data-table-scale,1));color:#18181b}
.sj-data-table__toolbar,.sj-data-table__footer{display:flex;align-items:center;justify-content:space-between;gap:calc(12px*var(--sj-data-table-scale,1))}
.sj-data-table__filter{width:calc(240px*var(--sj-data-table-scale,1));height:calc(36px*var(--sj-data-table-scale,1));border:1px solid #d4d4d8;border-radius:calc(6px*var(--sj-data-table-scale,1));padding:0 calc(12px*var(--sj-data-table-scale,1));font-size:calc(14px*var(--sj-data-table-scale,1))}
.sj-data-table__column-button,.sj-data-table__pager-button{height:calc(32px*var(--sj-data-table-scale,1));border:1px solid #e4e4e7;border-radius:calc(6px*var(--sj-data-table-scale,1));background:#fff;padding:0 calc(12px*var(--sj-data-table-scale,1));font-size:calc(14px*var(--sj-data-table-scale,1))}
.sj-data-table__frame{overflow:hidden;border:1px solid #e4e4e7;border-radius:6px;background:#fff}
.sj-data-table__row{display:grid;grid-template-columns:calc(44px*var(--sj-data-table-scale,1)) 1fr 1.5fr 1fr calc(44px*var(--sj-data-table-scale,1));border-bottom:1px solid #e4e4e7}
.sj-data-table__row:last-child{border-bottom:0}
.sj-data-table__row--head{color:#71717a;font-weight:500}
.sj-data-table__cell{min-height:calc(48px*var(--sj-data-table-scale,1));display:flex;align-items:center;padding:0 calc(12px*var(--sj-data-table-scale,1))}
.sj-data-table__row--head .sj-data-table__cell{min-height:calc(40px*var(--sj-data-table-scale,1))}
.sj-data-table__cell.is-right{justify-content:flex-end}
.sj-data-table__checkbox{width:calc(16px*var(--sj-data-table-scale,1));height:calc(16px*var(--sj-data-table-scale,1));border:1px solid #e4e4e7;border-radius:4px}
.sj-data-table__footer{color:#71717a}
.sj-data-table__pager{display:flex;gap:calc(8px*var(--sj-data-table-scale,1))}
</style>
