<template>
  <view class="page">
    <!-- 状态栏占位 -->
    <view :style="{ height: statusBarHeight + 'px' }"></view>

    <!-- 顶部时间栏 -->
    <view class="top-bar">
      <text class="time">{{ currentTime }}</text>
      <text class="date">{{ currentDate }}</text>
    </view>

    <!-- 问候语 -->
    <view class="greeting">
      <text class="greeting-text">{{ greeting.text }}</text>
      <text class="greeting-sub">{{ greeting.sub }}</text>
    </view>

    <!-- 四大模块卡片 -->
    <view class="module-grid">
      <moduleCard
        title="独居安全守护"
        :subtitle="checkinStatus"
        icon="◇"
        colorName="teal"
        url="/pages/safety/index"
      />
      <moduleCard
        title="情绪自愈急救箱"
        subtitle="emo了？来这里"
        icon="♡"
        colorName="coral"
        url="/pages/healing/index"
      />
      <moduleCard
        title="反内卷轻自律"
        :subtitle="habitStatus"
        icon="❀"
        colorName="green"
        url="/pages/discipline/index"
      />
      <moduleCard
        title="独居生活轻整理"
        :subtitle="reminderStatus"
        icon="▦"
        colorName="blue"
        url="/pages/organize/index"
      />
    </view>

    <!-- 治愈文案 -->
    <quoteCard :text="healingText" />
  </view>
</template>

<script>
import moduleCard from '../../components/module-card.vue'
import quoteCard from '../../components/quote-card.vue'
import { getGreeting, formatTime, formatDate, getStatusBarHeight } from '../../utils/helpers.js'
import { getCheckin, getTodayHabits, getHabits, getReminders, getRandomText } from '../../utils/storage.js'

export default {
  components: { moduleCard, quoteCard },
  data() {
    return {
      statusBarHeight: 20,
      currentTime: '',
      currentDate: '',
      greeting: { text: '', sub: '' },
      checkinStatus: '今日未打卡',
      habitStatus: '3个小习惯',
      reminderStatus: '2件待提醒',
      healingText: ''
    }
  },
  onLoad() {
    this.statusBarHeight = getStatusBarHeight()
    this.greeting = getGreeting()
    this.healingText = getRandomText()
    this.refreshData()
  },
  onShow() {
    this.refreshData()
    this.updateTime()
  },
  methods: {
    updateTime() {
      this.currentTime = formatTime()
      this.currentDate = formatDate()
    },
    refreshData() {
      // 打卡状态
      const checkin = getCheckin()
      if (checkin) {
        const t = new Date(checkin.time)
        this.checkinStatus = `今日已打卡 ${formatTime(t)}`
      } else {
        this.checkinStatus = '今日未打卡'
      }

      // 习惯状态
      const habits = getHabits()
      const done = getTodayHabits()
      this.habitStatus = `${habits.length}个小习惯`

      // 提醒状态
      const reminders = getReminders()
      const pending = reminders.filter(r => r.days <= 7).length
      this.reminderStatus = `${pending}件待提醒`

      this.updateTime()
    }
  }
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #F1EFE8;
  padding: 0 36rpx 40rpx;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8rpx 8rpx 0;
  margin-bottom: 56rpx;
}

.time {
  font-size: 26rpx;
  font-weight: 500;
  color: #5F5E5A;
}

.date {
  font-size: 22rpx;
  color: #888780;
}

.greeting {
  margin-bottom: 60rpx;
}

.greeting-text {
  display: block;
  font-size: 48rpx;
  font-weight: 500;
  color: #2C2C2A;
  letter-spacing: 1rpx;
  margin-bottom: 12rpx;
}

.greeting-sub {
  font-size: 26rpx;
  color: #888780;
}

.module-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24rpx;
  margin-bottom: 40rpx;
}
</style>
