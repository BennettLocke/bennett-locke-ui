<template>
  <view class="sj-dialog" :class="{ 'is-open': open }" :style="scaleStyle">
    <slot name="trigger">
      <button class="sj-dialog-trigger" @click="$emit('update:open', true)">{{ triggerText }}</button>
    </slot>
    <view v-if="open" class="sj-dialog-overlay" @click="$emit('update:open', false)"></view>
    <view v-if="open" class="sj-dialog-content">
      <button v-if="showClose" class="sj-dialog-close" @click="$emit('update:open', false)">×</button>
      <view class="sj-dialog-header">
        <text class="sj-dialog-title">{{ title }}</text>
        <text class="sj-dialog-description">{{ description }}</text>
      </view>
      <view class="sj-dialog-body"><slot /></view>
      <view class="sj-dialog-footer">
        <slot name="footer">
          <button>取消</button>
          <button>保存</button>
        </slot>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "SjDialog",
  emits: ["update:open"],
  props: {
    open: { type: Boolean, default: false },
    triggerText: { type: String, default: "打开对话框" },
    title: { type: String, default: "编辑资料" },
    description: { type: String, default: "在这里修改资料信息，保存后立即生效。" },
    showClose: { type: Boolean, default: true },
    scale: { type: Number, default: 1 },
  },
  computed: {
    scaleStyle() {
      return { "--sj-dialog-scale": this.scale };
    },
  },
};
</script>

<style scoped>
.sj-dialog-overlay{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.45)}
.sj-dialog-content{box-sizing:border-box;position:fixed;top:50%;left:50%;z-index:51;width:min(calc(100vw - 32px),calc(384px*var(--sj-dialog-scale,1)));display:grid;gap:calc(16px*var(--sj-dialog-scale,1));padding:calc(24px*var(--sj-dialog-scale,1));border-radius:calc(12px*var(--sj-dialog-scale,1));background:#fff;color:#18181b;box-shadow:0 0 0 1px rgba(24,24,27,.1),0 20px 50px rgba(0,0,0,.22);transform:translate(-50%,-50%)}
.sj-dialog-header{display:grid;gap:calc(6px*var(--sj-dialog-scale,1))}
.sj-dialog-title{font-size:calc(18px*var(--sj-dialog-scale,1));line-height:calc(28px*var(--sj-dialog-scale,1));font-weight:600}
.sj-dialog-description{color:#71717a;font-size:calc(14px*var(--sj-dialog-scale,1));line-height:calc(20px*var(--sj-dialog-scale,1))}
.sj-dialog-body{display:grid;gap:calc(12px*var(--sj-dialog-scale,1))}
.sj-dialog-footer{display:flex;justify-content:flex-end;gap:calc(8px*var(--sj-dialog-scale,1))}
.sj-dialog-close{position:absolute;top:calc(16px*var(--sj-dialog-scale,1));right:calc(16px*var(--sj-dialog-scale,1));border:0;background:transparent;color:#71717a}
</style>
