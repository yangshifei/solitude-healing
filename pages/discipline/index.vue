<template>
  <view class="page">
    <!-- 今日习惯 -->
    <view class="card">
      <text class="card-label">今天的小习惯</text>
      <view class="habit-list">
        <view
          v-for="habit in habits"
          :key="habit.id"
          class="habit-row"
        >
          <view
            class="habit-check"
            :class="{ done: isDone(habit.id) }"
            @tap="toggleHabit(habit.id)"
          >
            <text v-if="isDone(habit.id)" class="check-mark">✓</text>
          </view>
          <text class="habit-name" :class="{ done: isDone(habit.id) }">
            {{ habit.name }}
          </text>
          <text class="habit-status">{{ isDone(habit.id) ? '已完成' : '待完成' }}</text>
        </view>
      </view>
    </view>

    <!-- 松弛文案 -->
    <view class="quote-box">
      <text class="quote-text">没完成也没关系，\n今天活着就已经很努力了。</text>
    </view>

    <!-- 熬夜提醒 -->
    <view class="card">
      <view class="setting-row">
        <view class="setting-info">
          <text class="setting-label">熬夜修复提醒</text>
          <text class="setting-sub">{{ settings.nightReminderTime }} 温柔提醒你休息</text>
        </view>
        <view
          class="toggle"
          :class="{ on: settings.nightReminder }"
          @tap="toggleNightReminder"
        >
          <view class="toggle-knob"></view>
        </view>
      </view>
    </view>

    <!-- 摆烂包容说明 -->
    <view class="chill-box">
      <text class="chill-title">关于摆烂</text>
      <text class="chill-text">
        这里没有连续打卡天数，没有排行榜，没有积分。偶尔做不到很正常，习惯记录只是帮你看见自己，不是用来绑架你的。
      </text>
    </view>
  </view>
</template>

<script>
import { getStatusBarHeight, getColor } from '../../utils/helpers.js'
import {
  getHabits, getTodayHabits, toggleHabit as toggleHabitAction,
  getSettings, saveSettings
} from '../../utils/storage.js'

export default {
  data() {
    return {
      statusBarHeight: 20,
      habits: [],
      doneIds: [],
      settings: { nightReminder: true, nightReminderTime: '23:30' }
    }
  },
  onLoad() {
    this.statusBarHeight = getStatusBarHeight()
  },
  onShow() {
    this.habits = getHabits()
    this.doneIds = getTodayHabits()
    this.settings = getSettings()
  },
  methods: {
    goBack() {
      uni.navigateBack()
    },
    isDone(id) {
      return this.doneIds.includes(id)
    },
    toggleHabit(id) {
      this.doneIds = toggleHabitAction(id)
      if (this.doneIds.includes(id)) {
        uni.showToast({
          title: '完成了一个小习惯，很棒',
          icon: 'none',
          duration: 1200
        })
      }
    },
    toggleNightReminder() {
      this.settings.nightReminder = !this.settings.nightReminder
      saveSettings(this.settings)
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

/* 卡片 */
.card {
  background: #FFFFFF;
  border: 1rpx solid #D3D1C7;
  border-radius: 28rpx;
  padding: 32rpx;
  margin-bottom: 28rpx;
}

.card-label {
  display: block;
  font-size: 26rpx;
  font-weight: 500;
  color: #2C2C2A;
  margin-bottom: 28rpx;
}

/* 习惯列表 */
.habit-list {
  display: flex;
  flex-direction: column;
  gap: 28rpx;
}

.habit-row {
  display: flex;
  align-items: center;
}

.habit-check {
  width: 44rpx;
  height: 44rpx;
  border-radius: 50%;
  border: 3rpx solid #D3D1C7;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.habit-check.done {
  background: #E1F5EE;
  border-color: #9FE1CB;
}

.check-mark {
  font-size: 24rpx;
  color: #1D9E75;
  font-weight: 500;
}

.habit-name {
  flex: 1;
  font-size: 26rpx;
  color: #2C2C2A;
}

.habit-name.done {
  color: #888780;
  text-decoration: line-through;
}

.habit-status {
  font-size: 22rpx;
  color: #888780;
}

/* 文案 */
.quote-box {
  background: #F1EFE8;
  border-radius: 28rpx;
  padding: 36rpx 32rpx;
  text-align: center;
  margin-bottom: 28rpx;
}

.quote-text {
  font-size: 26rpx;
  color: #5F5E5A;
  line-height: 1.7;
}

/* 设置 */
.setting-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.setting-info {
  flex: 1;
}

.setting-label {
  display: block;
  font-size: 26rpx;
  font-weight: 500;
  color: #2C2C2A;
}

.setting-sub {
  display: block;
  font-size: 24rpx;
  color: #888780;
  margin-top: 4rpx;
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

/* 摆烂说明 */
.chill-box {
  background: #F1EFE8;
  border-radius: 28rpx;
  padding: 32rpx;
}

.chill-title {
  display: block;
  font-size: 24rpx;
  font-weight: 500;
  color: #5F5E5A;
  margin-bottom: 12rpx;
}

.chill-text {
  font-size: 24rpx;
  color: #888780;
  line-height: 1.7;
}
</style>
