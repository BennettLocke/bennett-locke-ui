<template>
  <view class="sj-settings-page">
    <view class="sj-settings-page__nav">
      <button class="sj-settings-page__back" aria-label="返回" @tap="submitBack"></button>
      <text class="sj-settings-page__nav-title">{{ navTitle }}</text>
    </view>

    <scroll-view class="sj-settings-page__body" scroll-y :show-scrollbar="false">
      <view class="sj-settings-page__summary">
        <text class="sj-settings-page__summary-title">{{ summaryTitle }}</text>
        <text class="sj-settings-page__summary-text">{{ summaryText }}</text>
      </view>

      <view class="sj-settings-page__section">
        <text class="sj-settings-page__section-title">账号设置</text>
        <button
          v-for="item in accountItems"
          :key="item.action"
          class="sj-settings-page__item"
          @tap="handleItemTap(item)"
        >
          <view :class="['sj-settings-page__icon', `sj-settings-page__icon--${item.icon}`]"></view>
          <view class="sj-settings-page__main">
            <text class="sj-settings-page__label">{{ item.label }}</text>
            <text class="sj-settings-page__description">{{ item.description }}</text>
          </view>
          <text v-if="item.value" class="sj-settings-page__value">{{ item.value }}</text>
          <view class="sj-settings-page__chevron"></view>
        </button>
      </view>

      <view v-if="passwordPanelOpen" class="sj-settings-page__password-panel">
        <view class="sj-settings-page__password-head">
          <view class="sj-settings-page__password-copy">
            <text class="sj-settings-page__password-title">设置登录密码</text>
            <text class="sj-settings-page__password-text">用于账号密码登录。</text>
          </view>
          <button class="sj-settings-page__password-close" @tap="closePasswordPanel">取消</button>
        </view>
        <view class="sj-settings-page__field">
          <text class="sj-settings-page__field-label">当前密码</text>
          <input
            class="sj-settings-page__field-input"
            password
            :value="passwordForm.old_password"
            placeholder="首次设置可不填"
            placeholder-class="sj-settings-page__field-placeholder"
            @input="updatePasswordField('old_password', $event)"
          >
        </view>
        <view class="sj-settings-page__field">
          <text class="sj-settings-page__field-label">新密码</text>
          <input
            class="sj-settings-page__field-input"
            password
            :value="passwordForm.new_password"
            placeholder="至少 6 位"
            placeholder-class="sj-settings-page__field-placeholder"
            @input="updatePasswordField('new_password', $event)"
          >
        </view>
        <view class="sj-settings-page__field">
          <text class="sj-settings-page__field-label">确认密码</text>
          <input
            class="sj-settings-page__field-input"
            password
            :value="passwordForm.confirm_password"
            placeholder="再次输入新密码"
            placeholder-class="sj-settings-page__field-placeholder"
            @input="updatePasswordField('confirm_password', $event)"
          >
        </view>
        <text v-if="passwordError" class="sj-settings-page__password-error">{{ passwordError }}</text>
        <button
          class="sj-settings-page__password-submit"
          :disabled="passwordBusyState"
          @tap="submitPassword"
        >{{ passwordBusyState ? '保存中' : '保存密码' }}</button>
      </view>

      <view class="sj-settings-page__section">
        <text class="sj-settings-page__section-title">通用设置</text>
        <button
          v-for="item in generalItems"
          :key="item.action"
          :class="['sj-settings-page__item', item.static ? 'is-static' : '']"
          @tap="handleItemTap(item)"
        >
          <view :class="['sj-settings-page__icon', `sj-settings-page__icon--${item.icon}`]"></view>
          <view class="sj-settings-page__main">
            <text class="sj-settings-page__label">{{ item.label }}</text>
            <text class="sj-settings-page__description">{{ item.description }}</text>
          </view>
          <text v-if="item.value" class="sj-settings-page__value">{{ item.value }}</text>
          <view v-if="!item.static" class="sj-settings-page__chevron"></view>
        </button>
      </view>

      <view class="sj-settings-page__actions">
        <button v-if="loggedIn" class="sj-settings-page__logout" @tap="submitLogout">退出登录</button>
        <button v-else class="sj-settings-page__login" @tap="submitLogin">登录账号</button>
      </view>
    </scroll-view>
  </view>
</template>

<script>
function cleanText(value) {
  return String(value || "").trim();
}

function maskPhone(value) {
  const phone = cleanText(value);
  if (!phone || phone.length < 7) return "";
  return `${phone.slice(0, 3)}****${phone.slice(-4)}`;
}

export default {
  name: "SjSettingsPage",
  emits: ["back", "item-tap", "logout", "login", "password-submit"],
  props: {
    navTitle: { type: String, default: "设置" },
    user: { type: Object, default: () => ({}) },
    loggedIn: { type: Boolean, default: false },
    version: { type: String, default: "0.1.0" },
    passwordBusy: { type: Boolean, default: false },
  },
  data() {
    return {
      passwordPanelOpen: false,
      passwordSubmitting: false,
      passwordError: "",
      passwordForm: {
        old_password: "",
        new_password: "",
        confirm_password: "",
      },
    };
  },
  computed: {
    normalizedUser() {
      return this.user || {};
    },
    displayPhone() {
      return maskPhone(this.normalizedUser.phone || this.normalizedUser.mobile || this.normalizedUser.account);
    },
    summaryTitle() {
      return this.loggedIn ? "账号设置" : "游客设置";
    },
    summaryText() {
      return this.loggedIn
        ? "登录、安全与服务入口。"
        : "登录后同步订单查询和账号安全。";
    },
    passwordBusyState() {
      return this.passwordBusy || this.passwordSubmitting;
    },
    accountItems() {
      return [
        {
          label: "手机号绑定",
          description: this.loggedIn ? "快捷登录与客户匹配" : "登录后绑定",
          value: this.displayPhone || (this.loggedIn ? "未绑定" : ""),
          action: "phone",
          icon: "phone",
        },
        {
          label: "账号密码",
          description: "登录密码",
          value: this.loggedIn ? "设置" : "",
          action: "password",
          icon: "password",
        },
        {
          label: "微信绑定",
          description: "微信一键登录",
          value: this.loggedIn ? "可用" : "",
          action: "wechat",
          icon: "wechat",
        },
      ];
    },
    generalItems() {
      return [
        { label: "联系客服", description: "咨询与售后", action: "contact", icon: "contact" },
        { label: "用户协议", description: "账号使用规则", action: "agreement", icon: "document" },
        { label: "隐私政策", description: "个人信息保护", action: "privacy", icon: "document" },
        { label: "清除缓存", description: "释放本地空间", action: "clear-cache", icon: "trash" },
        { label: "当前版本", description: "肆计包装", value: this.version, action: "version", icon: "info", static: true },
      ];
    },
  },
  methods: {
    submitBack() {
      this.$emit("back");
    },
    handleItemTap(item) {
      if (!item || item.static) return;
      if (item.action === "password" && this.loggedIn) {
        this.openPasswordPanel();
        return;
      }
      this.$emit("item-tap", item);
    },
    submitLogout() {
      this.$emit("logout");
    },
    submitLogin() {
      this.$emit("login");
    },
    openPasswordPanel() {
      this.passwordPanelOpen = true;
      this.passwordError = "";
    },
    closePasswordPanel() {
      if (this.passwordBusyState) return;
      this.passwordPanelOpen = false;
      this.resetPasswordForm();
    },
    resetPasswordForm() {
      this.passwordSubmitting = false;
      this.passwordError = "";
      this.passwordForm = {
        old_password: "",
        new_password: "",
        confirm_password: "",
      };
    },
    updatePasswordField(field, event) {
      const value = event && event.detail ? event.detail.value : event;
      this.passwordForm = {
        ...this.passwordForm,
        [field]: String(value || ""),
      };
    },
    submitPassword() {
      if (this.passwordBusyState) return;
      const oldPassword = cleanText(this.passwordForm.old_password);
      const newPassword = cleanText(this.passwordForm.new_password);
      const confirmPassword = cleanText(this.passwordForm.confirm_password);
      if (newPassword.length < 6) {
        this.passwordError = "新密码至少 6 位";
        return;
      }
      if (newPassword !== confirmPassword) {
        this.passwordError = "两次密码不一致";
        return;
      }
      this.passwordError = "";
      this.passwordSubmitting = true;
      this.$emit("password-submit", {
        old_password: oldPassword,
        current_password: oldPassword,
        new_password: newPassword,
        password: newPassword,
      });
    },
    finishPasswordSubmit(result = {}) {
      this.passwordSubmitting = false;
      if (result.success) {
        this.passwordPanelOpen = false;
        this.resetPasswordForm();
        return;
      }
      this.passwordError = result.message || "保存失败";
    },
  },
};
</script>

<style scoped>
@import "../../css-components/settings-page.css";
</style>
