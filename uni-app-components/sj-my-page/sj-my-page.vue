<template>
  <view class="sj-my-page">
    <view class="sj-my-page__nav">
      <text class="sj-my-page__nav-title">{{ navTitle }}</text>
    </view>

    <scroll-view class="sj-my-page__body" scroll-y :show-scrollbar="false">
      <view class="sj-my-page__profile-card" @tap="emitProfileTap">
        <view :class="['sj-my-page__avatar', avatarToneClass]">
          <image v-if="avatarUrl" class="sj-my-page__avatar-image" :src="avatarUrl" mode="aspectFill" />
          <text v-else>{{ avatarLabel }}</text>
        </view>
        <view class="sj-my-page__profile-main">
          <view class="sj-my-page__profile-head">
            <text class="sj-my-page__name">{{ displayName }}</text>
            <text class="sj-my-page__role">{{ roleText }}</text>
          </view>
          <text class="sj-my-page__status">{{ statusText }}</text>
        </view>
        <view class="sj-my-page__chevron"></view>
      </view>

      <view class="sj-my-page__notice">
        <view class="sj-my-page__notice-icon">i</view>
        <text class="sj-my-page__notice-title">{{ noticeTitle }}</text>
        <text class="sj-my-page__notice-text">{{ noticeText }}</text>
      </view>

      <view class="sj-my-page__menu-card">
        <button
          v-for="item in normalizedMenuItems"
          :key="item.action"
          class="sj-my-page__menu-item"
          @tap="handleMenuTap(item)"
        >
          <view :class="['sj-my-page__menu-icon', `sj-my-page__menu-icon--${item.icon}`]"></view>
          <view class="sj-my-page__menu-main">
            <text class="sj-my-page__menu-title">{{ item.label }}</text>
            <text class="sj-my-page__menu-description">{{ item.description }}</text>
          </view>
          <view class="sj-my-page__chevron"></view>
        </button>
      </view>

      <view class="sj-my-page__actions">
        <button v-if="isLoggedIn" class="sj-my-page__secondary" @tap="submitLogout">退出登录</button>
        <button v-else class="sj-my-page__primary" @tap="submitLogin">登录账号</button>
      </view>
    </scroll-view>

    <view v-if="showBottomNav" class="sj-my-page__bottom">
      <sj-bottom-nav
        active="user"
        :fixed="false"
        :auto-navigate="false"
        @change="$emit('tab-change', $event)"
        @navigate="$emit('navigate', $event)"
      />
    </view>
  </view>
</template>

<script>
import SjBottomNav from "../sj-bottom-nav/sj-bottom-nav.vue";

function cleanText(value) {
  return String(value || "").trim();
}

function firstText(...values) {
  return values.map(cleanText).find(Boolean) || "";
}

function defaultMenuItems() {
  return [
    { label: "订单", description: "查询订单进度", action: "orders", icon: "order" },
    { label: "联系客服", description: "电话、微信、地址", action: "contact", icon: "contact" },
    { label: "账号资料", description: "客户绑定与权限", action: "profile", icon: "profile" },
    { label: "设置", description: "登录与通用设置", action: "settings", icon: "settings" },
  ];
}

export default {
  name: "SjMyPage",
  components: { SjBottomNav },
  emits: ["login", "logout", "profile-tap", "menu-tap", "navigate", "tab-change"],
  props: {
    navTitle: { type: String, default: "我的" },
    user: { type: Object, default: () => ({}) },
    loggedIn: { type: Boolean, default: false },
    role: { type: String, default: "guest" },
    menuItems: { type: Array, default: () => defaultMenuItems() },
    showBottomNav: { type: Boolean, default: true },
    avatarFallback: { type: String, default: "SJ" },
  },
  computed: {
    normalizedUser() {
      return this.user || {};
    },
    isLoggedIn() {
      return Boolean(this.loggedIn);
    },
    resolvedRole() {
      return cleanText(this.normalizedUser.role || this.normalizedUser.role_key || this.role || "guest");
    },
    displayName() {
      if (!this.isLoggedIn) return "游客浏览";
      return firstText(
        this.normalizedUser.company,
        this.normalizedUser.party_name,
        this.normalizedUser.customer_name,
        this.normalizedUser.nickname,
        this.normalizedUser.name,
        this.normalizedUser.username,
        "肆计包装用户"
      );
    },
    roleText() {
      const roleMap = {
        guest: "游客",
        customer: "客户",
        employee: "员工",
        staff: "员工",
        admin: "管理员",
        manager: "管理员",
      };
      return roleMap[this.resolvedRole] || "用户";
    },
    statusText() {
      if (!this.isLoggedIn) return "登录后可查询订单进度，也可以继续浏览产品。";
      if (["employee", "staff", "admin", "manager"].includes(this.resolvedRole)) {
        return "内部账号可查看生产订单，并按权限更新进度。";
      }
      return "客户账号可查询自己的订单进度。";
    },
    noticeTitle() {
      if (!this.isLoggedIn) return "账号能力";
      return ["employee", "staff", "admin", "manager"].includes(this.resolvedRole) ? "生产权限" : "客户查询";
    },
    noticeText() {
      if (!this.isLoggedIn) return "未登录也可以浏览商品；登录后可以同步订单查询权限。";
      return ["employee", "staff", "admin", "manager"].includes(this.resolvedRole)
        ? "生产部账号默认展示需要制作和配送的订单。"
        : "客户只查看与自己绑定的订单，默认不开放编辑。";
    },
    avatarUrl() {
      return firstText(this.normalizedUser.avatar, this.normalizedUser.avatar_url, this.normalizedUser.headimgurl);
    },
    avatarLabel() {
      if (!this.isLoggedIn) return this.avatarFallback;
      const value = firstText(this.displayName, this.normalizedUser.mobile, this.normalizedUser.phone, this.avatarFallback);
      const first = Array.from(value)[0] || this.avatarFallback;
      return /[a-z0-9]/i.test(first) ? value.slice(0, 2).toUpperCase() : first;
    },
    avatarSeed() {
      const seed = firstText(
        this.normalizedUser.id,
        this.normalizedUser.user_id,
        this.normalizedUser.mobile,
        this.normalizedUser.phone,
        this.displayName,
        this.avatarFallback
      );
      return Array.from(seed).reduce((total, char) => total + char.charCodeAt(0), 0);
    },
    avatarToneClass() {
      return `sj-my-page__avatar--tone-${this.avatarSeed % 4}`;
    },
    normalizedMenuItems() {
      const source = this.menuItems && this.menuItems.length ? this.menuItems : defaultMenuItems();
      return source.map((item, index) => ({
        label: item.label || item.title || "",
        description: item.description || item.desc || "",
        action: item.action || item.value || String(index),
        icon: item.icon || "settings",
        raw: item,
      })).filter((item) => item.label);
    },
  },
  methods: {
    defaultMenuItems,
    submitLogin() {
      this.$emit("login");
    },
    submitLogout() {
      this.$emit("logout");
    },
    emitProfileTap() {
      this.$emit("profile-tap", this.normalizedUser);
    },
    handleMenuTap(item) {
      this.$emit("menu-tap", item);
    },
    emitNavigate(item) {
      this.$emit("navigate", item);
    },
  },
};
</script>

<style scoped>
.sj-my-page {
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

.sj-my-page__nav {
  position: relative;
  height: 105px;
  flex: none;
  background: #ffffff;
  border-bottom: 1px solid #e4e4e7;
}

.sj-my-page__nav-title {
  position: absolute;
  left: 176rpx;
  right: 176rpx;
  top: 104rpx;
  overflow: hidden;
  color: #18181b;
  font-size: 32rpx;
  line-height: 44rpx;
  font-weight: 600;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sj-my-page__body {
  min-height: 0;
  flex: 1 1 auto;
  overflow: auto;
  display: grid;
  align-content: start;
  gap: 20rpx;
  padding: 24rpx;
  padding-bottom: 32rpx;
}

.sj-my-page__profile-card,
.sj-my-page__notice,
.sj-my-page__menu-card {
  border: 1rpx solid #e4e4e7;
  background: #ffffff;
}

.sj-my-page__profile-card {
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 24rpx;
  padding: 24rpx;
  border-radius: 28rpx;
  box-shadow: 0 0 0 1rpx rgba(24, 24, 27, 0.04);
}

.sj-my-page__avatar {
  width: 104rpx;
  height: 104rpx;
  flex: 0 0 auto;
  overflow: hidden;
  display: grid;
  place-items: center;
  border-radius: 32rpx;
  background: #18181b;
  color: #ffffff;
  font-size: 34rpx;
  line-height: 1;
  font-weight: 800;
}

.sj-my-page__avatar--tone-0 { background: #18181b; }
.sj-my-page__avatar--tone-1 { background: #1f4f46; }
.sj-my-page__avatar--tone-2 { background: #6b4e16; }
.sj-my-page__avatar--tone-3 { background: #334155; }

.sj-my-page__avatar-image {
  width: 100%;
  height: 100%;
  display: block;
}

.sj-my-page__profile-main,
.sj-my-page__menu-main {
  min-width: 0;
  flex: 1 1 auto;
  display: grid;
}

.sj-my-page__profile-main {
  gap: 10rpx;
}

.sj-my-page__profile-head {
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.sj-my-page__name {
  min-width: 0;
  overflow: hidden;
  color: #18181b;
  font-size: 34rpx;
  line-height: 48rpx;
  font-weight: 750;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sj-my-page__role {
  height: 40rpx;
  display: inline-flex;
  align-items: center;
  flex: none;
  padding: 0 14rpx;
  border-radius: 999px;
  background: #f4f4f5;
  color: #71717a;
  font-size: 22rpx;
  line-height: 40rpx;
  font-weight: 650;
}

.sj-my-page__status,
.sj-my-page__notice-text,
.sj-my-page__menu-description {
  color: #71717a;
  font-weight: 500;
}

.sj-my-page__status {
  min-width: 0;
  font-size: 23rpx;
  line-height: 34rpx;
}

.sj-my-page__chevron {
  position: relative;
  width: 32rpx;
  height: 32rpx;
  flex: 0 0 auto;
}

.sj-my-page__chevron::after {
  content: "";
  position: absolute;
  top: 6rpx;
  left: 8rpx;
  width: 16rpx;
  height: 16rpx;
  border-top: 3rpx solid #a1a1aa;
  border-right: 3rpx solid #a1a1aa;
  transform: rotate(45deg);
}

.sj-my-page__notice {
  display: grid;
  grid-template-columns: 34rpx minmax(0, 1fr);
  gap: 8rpx 16rpx;
  padding: 20rpx;
  border-radius: 24rpx;
}

.sj-my-page__notice-icon {
  grid-row: span 2;
  width: 34rpx;
  height: 34rpx;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 2rpx;
  border: 3rpx solid currentColor;
  border-radius: 999px;
  font-size: 21rpx;
  line-height: 1;
  font-weight: 700;
}

.sj-my-page__notice-title,
.sj-my-page__menu-title {
  color: #18181b;
  font-weight: 700;
}

.sj-my-page__notice-title {
  font-size: 27rpx;
  line-height: 38rpx;
}

.sj-my-page__notice-text {
  font-size: 23rpx;
  line-height: 34rpx;
}

.sj-my-page__menu-card {
  overflow: hidden;
  border-radius: 28rpx;
  box-shadow: 0 0 0 1rpx rgba(24, 24, 27, 0.04);
}

.sj-my-page__menu-item {
  min-height: 104rpx;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin: 0;
  padding: 20rpx 24rpx;
  border: 0;
  border-bottom: 1rpx solid #e4e4e7;
  background: transparent;
  color: inherit;
  font-family: inherit;
  text-align: left;
}

.sj-my-page__menu-item:last-child {
  border-bottom: 0;
}

.sj-my-page__menu-item::after {
  border: 0;
}

.sj-my-page__menu-icon {
  position: relative;
  width: 56rpx;
  height: 56rpx;
  flex: 0 0 auto;
  border-radius: 20rpx;
  background: #f4f4f5;
  color: #18181b;
}

.sj-my-page__menu-icon::before,
.sj-my-page__menu-icon::after {
  content: "";
  position: absolute;
  box-sizing: border-box;
}

.sj-my-page__menu-icon--order::before {
  left: 16rpx;
  top: 12rpx;
  width: 24rpx;
  height: 32rpx;
  border: 3rpx solid currentColor;
  border-radius: 4rpx;
}

.sj-my-page__menu-icon--order::after {
  left: 21rpx;
  top: 21rpx;
  width: 14rpx;
  height: 3rpx;
  background: currentColor;
  box-shadow: 0 9rpx 0 currentColor;
}

.sj-my-page__menu-icon--contact::before {
  left: 12rpx;
  top: 14rpx;
  width: 32rpx;
  height: 24rpx;
  border: 3rpx solid currentColor;
  border-radius: 14rpx;
}

.sj-my-page__menu-icon--contact::after {
  left: 21rpx;
  top: 37rpx;
  width: 12rpx;
  height: 9rpx;
  border-left: 3rpx solid currentColor;
  border-bottom: 3rpx solid currentColor;
  transform: skewX(-24deg);
}

.sj-my-page__menu-icon--profile::before {
  left: 19rpx;
  top: 12rpx;
  width: 18rpx;
  height: 18rpx;
  border: 3rpx solid currentColor;
  border-radius: 999px;
}

.sj-my-page__menu-icon--profile::after {
  left: 12rpx;
  bottom: 12rpx;
  width: 32rpx;
  height: 14rpx;
  border: 3rpx solid currentColor;
  border-radius: 999px 999px 8rpx 8rpx;
}

.sj-my-page__menu-icon--settings::before {
  inset: 14rpx;
  border: 3rpx solid currentColor;
  border-radius: 999px;
  box-shadow: 0 -9rpx 0 -6rpx currentColor, 0 9rpx 0 -6rpx currentColor, -9rpx 0 0 -6rpx currentColor, 9rpx 0 0 -6rpx currentColor;
}

.sj-my-page__menu-icon--settings::after {
  left: 24rpx;
  top: 24rpx;
  width: 8rpx;
  height: 8rpx;
  border-radius: 999px;
  background: currentColor;
}

.sj-my-page__menu-main {
  gap: 4rpx;
}

.sj-my-page__menu-title {
  overflow: hidden;
  font-size: 27rpx;
  line-height: 38rpx;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sj-my-page__menu-description {
  font-size: 23rpx;
  line-height: 34rpx;
}

.sj-my-page__actions {
  display: grid;
  gap: 16rpx;
}

.sj-my-page__primary,
.sj-my-page__secondary {
  width: 100%;
  height: 84rpx;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0 28rpx;
  border-radius: 999px;
  font-family: inherit;
  font-size: 28rpx;
  line-height: 40rpx;
  font-weight: 700;
  letter-spacing: 0;
  white-space: nowrap;
}

.sj-my-page__primary {
  border: 0;
  background: #18181b;
  color: #ffffff;
}

.sj-my-page__secondary {
  border: 1rpx solid #e4e4e7;
  background: #ffffff;
  color: #18181b;
}

.sj-my-page__primary::after,
.sj-my-page__secondary::after {
  border: 0;
}

.sj-my-page__bottom {
  flex: none;
  padding: 0 24rpx 16rpx;
}
</style>
