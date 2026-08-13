<template>
  <view class="page">
    <!-- 打卡状态 -->
    <view class="card">
      <view class="checkin-header">
        <view class="checkin-icon" :class="{ done: checkinDone }">
          <text class="checkin-icon-text">{{ checkinDone ? '✓' : '○' }}</text>
        </view>
        <view class="checkin-info">
          <text class="checkin-title">
            {{ checkinDone ? '今日打卡已完成' : '今日还未打卡' }}
          </text>
          <text class="checkin-sub" v-if="checkinDone">
            {{ checkinTime }} 打卡，一切安好
          </text>
          <text class="checkin-sub" v-else>点击下方按钮完成今日打卡</text>
        </view>
      </view>
      <view class="next-checkin">
        <text class="next-text">下次打卡时间：</text>
        <text class="next-time">{{ nextCheckinTime }}</text>
      </view>
      <view class="checkin-btn-row" v-if="!checkinDone">
        <text class="checkin-btn" @tap="doCheckin">完成打卡</text>
      </view>
    </view>

    <!-- 无声求助 -->
    <view class="sos-section">
      <view class="sos-btn" @tap="triggerSOS">
        <text class="sos-icon">◇</text>
        <text class="sos-text">{{ sosPressing ? '发送中...' : '长按发送求助' }}</text>
      </view>
      <text class="sos-tip">静默发送位置信息给紧急联系人，无警报声</text>
    </view>

    <!-- 紧急联系人 -->
    <view class="card">
      <text class="card-label">紧急联系人</text>
      <view class="contact-row">
        <view class="contact-avatar" :style="{ background: contactColor.bg }">
          <text class="avatar-text" :style="{ color: contactColor.fg }">
            {{ contactInitial }}
          </text>
        </view>
        <view class="contact-info">
          <text class="contact-name">{{ contact.name || '未设置' }}</text>
          <text class="contact-phone">{{ contact.phone || '点击设置联系人' }}</text>
        </view>
        <text class="edit-btn" @tap="editContact">编辑</text>
      </view>
    </view>

    <!-- 隐私说明 -->
    <view class="privacy-box">
      <text class="lock-icon">🔒</text>
      <text class="privacy-text">
        所有数据仅存本地，求助信息通过系统短信/微信发送，不经任何服务器中转。
      </text>
    </view>

    <!-- 打卡设置 -->
    <view class="card">
      <text class="card-label">打卡设置</text>
      <view class="setting-row">
        <text class="setting-label">开启失联守护</text>
        <view class="toggle" :class="{ on: settings.enabled }" @tap="toggleSetting('enabled')">
          <view class="toggle-knob"></view>
        </view>
      </view>
      <view class="setting-row">
        <text class="setting-label">每日打卡时间</text>
        <text class="setting-value" @tap="pickTime">{{ settings.time }}</text>
      </view>
    </view>
  </view>
</template>

<script>
import { getStatusBarHeight, formatTime, getColor } from '../../utils/helpers.js'
import {
  getCheckin, doCheckin as doCheckinAction,
  getCheckinSettings, saveCheckinSettings
} from '../../utils/storage.js'

export default {
  data() {
    return {
      statusBarHeight: 20,
      checkinDone: false,
      checkinTime: '',
      nextCheckinTime: '明天 09:00',
      contact: { name: '小雨', phone: '138****6688' },
      settings: { enabled: false, time: '22:00' },
      sosPressing: false
    }
  },
  computed: {
    contactInitial() {
      return this.contact.name ? this.contact.name.charAt(0) : '?'
    },
    contactColor() {
      return getColor('blue')
    }
  },
  onLoad() {
    this.statusBarHeight = getStatusBarHeight()
    this.settings = getCheckinSettings()
    this.refreshCheckin()
  },
  onShow() {
    this.refreshCheckin()
  },
  methods: {
    goBack() {
      uni.navigateBack()
    },
    refreshCheckin() {
      const checkin = getCheckin()
      if (checkin) {
        this.checkinDone = true
        this.checkinTime = formatTime(new Date(checkin.time))
      } else {
        this.checkinDone = false
      }
    },
    doCheckin() {
      doCheckinAction()
      this.refreshCheckin()
      uni.showToast({
        title: '打卡成功，一切安好',
        icon: 'none',
        duration: 1500
      })
    },
    triggerSOS() {
      this.sosPressing = true
      uni.showModal({
        title: '无声求助',
        content: '将获取你的位置信息并通过微信/短信发送给紧急联系人，是否继续？',
        confirmText: '发送',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            this.sendSOS()
          }
        },
        complete: () => {
          this.sosPressing = false
        }
      })
    },
    sendSOS() {
      uni.getLocation({
        type: 'gcj02',
        success: (res) => {
          const msg = `我需要帮助，我的位置：${res.latitude.toFixed(6)},${res.longitude.toFixed(6)}`
          // 通过微信分享发送
          uni.showToast({
            title: '位置已获取，请选择分享方式',
            icon: 'none',
            duration: 2000
          })
          // 在实际应用中，这里可以调用 uni.share 或打开短信
        },
        fail: () => {
          uni.showToast({
            title: '位置获取失败，请检查权限',
            icon: 'none',
            duration: 2000
          })
        }
      })
    },
    editContact() {
      uni.showModal({
        title: '设置紧急联系人',
        editable: true,
        placeholderText: '输入联系人姓名',
        success: (res) => {
          if (res.confirm && res.content) {
            this.contact.name = res.content
            uni.showToast({ title: '联系人已更新', icon: 'none' })
          }
        }
      })
    },
    toggleSetting(key) {
      this.settings[key] = !this.settings[key]
      saveCheckinSettings(this.settings)
    },
    pickTime() {
      // 简化：用 picker
      const oldTime = this.settings.time
      uni.showModal({
        title: '设置打卡时间',
        content: `当前时间：${oldTime}，请在HBuilderX中使用picker组件选择时间`,
        showCancel: false
      })
    }
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #F1EFE8;
  padding: 24rpx 36rpx 40rpx;
}

.nav-bar {
  display: flex;
  align-items: center;
  padding: 16rpx 36rpx 24rpx;
}

.back-btn {
  font-size: 36rpx;
  color: #888780;
  padding: 8rpx 16rpx;
}

.nav-title {
  font-size: 30rpx;
  font-weight: 500;
  color: #2C2C2A;
}

.content {
  padding: 0 36rpx 40rpx;
}

/* 打卡卡片 */
.card {
  background: #FFFFFF;
  border: 1rpx solid #D3D1C7;
  border-radius: 28rpx;
  padding: 32rpx;
  margin-bottom: 28rpx;
}

.checkin-header {
  display: flex;
  align-items: center;
  margin-bottom: 24rpx;
}

.checkin-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background: #F1EFE8;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.checkin-icon.done {
  background: #E1F5EE;
}

.checkin-icon-text {
  font-size: 36rpx;
  color: #888780;
}

.checkin-icon.done .checkin-icon-text {
  color: #1D9E75;
  font-weight: 500;
}

.checkin-info {
  flex: 1;
}

.checkin-title {
  display: block;
  font-size: 28rpx;
  font-weight: 500;
  color: #2C2C2A;
  margin-bottom: 4rpx;
}

.checkin-sub {
  font-size: 24rpx;
  color: #888780;
}

.next-checkin {
  background: #F1EFE8;
  border-radius: 20rpx;
  padding: 20rpx 24rpx;
}

.next-text {
  font-size: 24rpx;
  color: #5F5E5A;
}

.next-time {
  font-size: 24rpx;
  font-weight: 500;
  color: #2C2C2A;
}

.checkin-btn-row {
  margin-top: 20rpx;
  text-align: center;
}

.checkin-btn {
  display: inline-block;
  font-size: 26rpx;
  padding: 16rpx 48rpx;
  background: #E1F5EE;
  color: #1D9E75;
  border-radius: 20rpx;
  font-weight: 500;
}

.checkin-btn:active {
  opacity: 0.7;
}

/* SOS 按钮 */
.sos-section {
  text-align: center;
  margin-bottom: 32rpx;
}

.sos-btn {
  width: 240rpx;
  height: 240rpx;
  border-radius: 50%;
  background: #FCEBEB;
  border: 4rpx solid #F7C1C1;
  margin: 0 auto 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.sos-btn:active {
  transform: scale(0.95);
}

.sos-icon {
  font-size: 56rpx;
  color: #E24B4A;
  margin-bottom: 8rpx;
}

.sos-text {
  font-size: 24rpx;
  color: #A32D2D;
  font-weight: 500;
}

.sos-tip {
  font-size: 22rpx;
  color: #888780;
}

/* 联系人 */
.card-label {
  display: block;
  font-size: 26rpx;
  font-weight: 500;
  color: #2C2C2A;
  margin-bottom: 20rpx;
}

.contact-row {
  display: flex;
  align-items: center;
}

.contact-avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.avatar-text {
  font-size: 26rpx;
  font-weight: 500;
}

.contact-info {
  flex: 1;
}

.contact-name {
  display: block;
  font-size: 26rpx;
  font-weight: 500;
  color: #2C2C2A;
}

.contact-phone {
  font-size: 24rpx;
  color: #888780;
}

.edit-btn {
  font-size: 24rpx;
  color: #378ADD;
  padding: 8rpx 16rpx;
}

/* 隐私说明 */
.privacy-box {
  background: #F1EFE8;
  border-radius: 28rpx;
  padding: 24rpx 32rpx;
  display: flex;
  align-items: flex-start;
  margin-bottom: 28rpx;
}

.lock-icon {
  font-size: 24rpx;
  margin-right: 12rpx;
  margin-top: 2rpx;
}

.privacy-text {
  font-size: 22rpx;
  color: #888780;
  line-height: 1.5;
  flex: 1;
}

/* 设置 */
.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16rpx 0;
}

.setting-label {
  font-size: 26rpx;
  color: #2C2C2A;
}

.setting-value {
  font-size: 26rpx;
  color: #378ADD;
}

/* 开关 */
.toggle {
  width: 72rpx;
  height: 40rpx;
  border-radius: 20rpx;
  background: #D3D1C7;
  position: relative;
  transition: background 0.2s;
}

.toggle.on {
  background: #9FE1CB;
}

.toggle-knob {
  width: 32rpx;
  height: 32rpx;
  border-radius: 50%;
  background: #FFFFFF;
  position: absolute;
  top: 4rpx;
  left: 4rpx;
  transition: transform 0.2s;
}

.toggle.on .toggle-knob {
  transform: translateX(32rpx);
}
</style>
