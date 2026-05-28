<template>
  <view class="sj-drawer" :class="{ 'is-open': open }" :style="scaleStyle">
    <slot name="trigger">
      <button @click="$emit('update:open', true)">{{ triggerText }}</button>
    </slot>
    <view v-if="open" class="sj-drawer-overlay" @click="$emit('update:open', false)"></view>
    <view v-if="open" class="sj-drawer-content" :class="'sj-drawer-content--' + side">
      <view class="sj-drawer-handle"></view>
      <view class="sj-drawer-header">
        <text class="sj-drawer-title">{{ title }}</text>
        <text class="sj-drawer-description">{{ description }}</text>
      </view>
      <view class="sj-drawer-body"><slot /></view>
      <view class="sj-drawer-footer">
        <slot name="footer">
          <button>提交</button>
          <button @click="$emit('update:open', false)">取消</button>
        </slot>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "SjDrawer",
  emits: ["update:open"],
  props: {
    open: { type: Boolean, default: false },
    side: { type: String, default: "bottom" },
    triggerText: { type: String, default: "打开抽屉" },
    title: { type: String, default: "确认操作" },
    description: { type: String, default: "这个操作会影响当前内容。" },
    scale: { type: Number, default: 1 },
  },
  computed: {
    scaleStyle() {
      return { "--sj-drawer-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-drawer-overlay{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.45)}
.sj-drawer-content{box-sizing:border-box;position:fixed;z-index:51;display:grid;gap:calc(16px*var(--sj-drawer-scale,1));padding:calc(24px*var(--sj-drawer-scale,1));border:1px solid #e4e4e7;background:#fff;color:#18181b;box-shadow:0 20px 50px rgba(0,0,0,.18)}
.sj-drawer-content--bottom{left:50%;bottom:0;width:min(100vw,calc(560px*var(--sj-drawer-scale,1)));border-radius:calc(12px*var(--sj-drawer-scale,1)) calc(12px*var(--sj-drawer-scale,1)) 0 0;transform:translateX(-50%)}
.sj-drawer-content--top{left:50%;top:0;width:min(100vw,calc(560px*var(--sj-drawer-scale,1)));border-radius:0 0 calc(12px*var(--sj-drawer-scale,1)) calc(12px*var(--sj-drawer-scale,1));transform:translateX(-50%)}
.sj-drawer-content--right{top:0;right:0;width:min(calc(360px*var(--sj-drawer-scale,1)),100vw);height:100vh}
.sj-drawer-content--left{top:0;left:0;width:min(calc(360px*var(--sj-drawer-scale,1)),100vw);height:100vh}
.sj-drawer-handle{width:calc(40px*var(--sj-drawer-scale,1));height:calc(4px*var(--sj-drawer-scale,1));justify-self:center;border-radius:9999px;background:#d4d4d8}
.sj-drawer-header{display:grid;gap:calc(6px*var(--sj-drawer-scale,1));text-align:center}
.sj-drawer-title{font-size:calc(18px*var(--sj-drawer-scale,1));line-height:calc(28px*var(--sj-drawer-scale,1));font-weight:600}
.sj-drawer-description{color:#71717a;font-size:calc(14px*var(--sj-drawer-scale,1));line-height:calc(20px*var(--sj-drawer-scale,1))}
.sj-drawer-footer{display:grid;gap:calc(8px*var(--sj-drawer-scale,1))}
</style>
