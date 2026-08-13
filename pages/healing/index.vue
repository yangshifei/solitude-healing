<template>
  <view class="page">
    <!-- 呼吸引导 -->
    <view class="breath-section">
      <view class="breath-circle" :class="{ breathing: isBreathing }">
        <text class="breath-text">{{ breathText }}</text>
      </view>
      <text class="breath-tip" @tap="toggleBreathing">
        {{ isBreathing ? '点击停止' : '点击开始 · 跟着节奏呼吸' }}
      </text>
    </view>

    <!-- 白噪音 -->
    <view class="card">
      <text class="card-label">白噪音</text>
      <view class="noise-row">
        <view
          v-for="item in noiseList"
          :key="item.key"
          class="noise-btn"
          :class="{ active: activeNoise === item.key }"
          @tap="pickNoise(item.key)"
        >
          <text class="noise-icon">{{ item.icon }}</text>
          <text class="noise-name">{{ item.name }}</text>
        </view>
      </view>
    </view>

    <!-- 心情记录 -->
    <view class="card">
      <text class="card-label">此刻心情</text>
      <view class="mood-row">
        <view
          v-for="(mood, idx) in moodList"
          :key="idx"
          class="mood-circle"
          :class="{ selected: selectedMood === idx }"
          :style="{ background: mood.color }"
          @tap="pickMood(idx)"
        >
        </view>
      </view>
      <view class="mood-labels">
        <text
          v-for="(mood, idx) in moodList"
          :key="idx"
          class="mood-label"
        >{{ mood.label }}</text>
      </view>
    </view>

    <!-- 内耗清理 -->
    <view class="card">
      <text class="card-label">内耗清理</text>
      <textarea
        class="friction-input"
        v-model="frictionText"
        placeholder="写下脑子里的杂念，写完一键清空..."
        :maxlength="500"
      />
      <view class="friction-actions">
        <text class="clear-btn" @tap="clearFriction">一键清空</text>
      </view>
    </view>

    <!-- 治愈文案 -->
    <view class="quote-box">
      <text class="quote-text">{{ healingText }}</text>
    </view>
  </view>
</template>

<script>
import { getStatusBarHeight, MOOD_CONFIG } from '../../utils/helpers.js'
import { saveMood, getTodayMood, getRandomText } from '../../utils/storage.js'

export default {
  data() {
    return {
      statusBarHeight: 20,
      isBreathing: false,
      breathText: '深呼吸',
      breathTimer: null,
      activeNoise: 'rain',
      noiseList: [
        { key: 'rain', name: '雨声', icon: '☂' },
        { key: 'wind', name: '晚风', icon: '≈' },
        { key: 'forest', name: '森林', icon: '♣' }
      ],
      moodList: MOOD_CONFIG,
      selectedMood: -1,
      frictionText: '',
      healingText: ''
    }
  },
  onLoad() {
    this.statusBarHeight = getStatusBarHeight()
    this.healingText = getRandomText()
    const todayMood = getTodayMood()
    if (todayMood) {
      this.selectedMood = todayMood.mood
    }
  },
  onUnload() {
    this.stopBreathing()
  },
  methods: {
    goBack() {
      uni.navigateBack()
    },
    toggleBreathing() {
      if (this.isBreathing) {
        this.stopBreathing()
      } else {
        this.startBreathing()
      }
    },
    startBreathing() {
      this.isBreathing = true
      let isInhale = true
      const cycle = () => {
        this.breathText = isInhale ? '吸气...' : '呼气...'
        isInhale = !isInhale
      }
      cycle()
      this.breathTimer = setInterval(cycle, 4000)
    },
    stopBreathing() {
      this.isBreathing = false
      this.breathText = '深呼吸'
      if (this.breathTimer) {
        clearInterval(this.breathTimer)
        this.breathTimer = null
      }
    },
    pickNoise(key) {
      this.activeNoise = key
      uni.showToast({
        title: `已切换到${this.noiseList.find(n => n.key === key).name}`,
        icon: 'none',
        duration: 1200
      })
      // 实际播放需引入音频文件，此处仅做UI切换
    },
    pickMood(idx) {
      this.selectedMood = idx
      saveMood(idx)
      uni.showToast({
        title: '已记录今日心情',
        icon: 'none',
        duration: 1200
      })
    },
    clearFriction() {
      if (!this.frictionText) {
        uni.showToast({ title: '还没有写任何内容', icon: 'none' })
        return
      }
      this.frictionText = ''
      uni.showToast({
        title: '杂念已清空，轻松前行',
        icon: 'none',
        duration: 1500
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

/* 呼吸引导 */
.breath-section {
  text-align: center;
  padding: 40rpx 0 48rpx;
}

.breath-circle {
  width: 184rpx;
  height: 184rpx;
  border-radius: 50%;
  background: #B5D4F4;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.4s ease;
}

.breath-circle.breathing {
  animation: breathe 4s ease-in-out infinite;
}

@keyframes breathe {
  0%, 100% { transform: scale(0.82); opacity: 0.6; }
  50% { transform: scale(1.18); opacity: 1; }
}

.breath-text {
  font-size: 26rpx;
  color: #185FA5;
  font-weight: 500;
}

.breath-tip {
  display: block;
  font-size: 24rpx;
  color: #888780;
  margin-top: 28rpx;
}

/* 通用卡片 */
.card {
  background: #FFFFFF;
  border: 1rpx solid #D3D1C7;
  border-radius: 28rpx;
  padding: 28rpx 32rpx;
  margin-bottom: 28rpx;
}

.card-label {
  display: block;
  font-size: 26rpx;
  font-weight: 500;
  color: #2C2C2A;
  margin-bottom: 24rpx;
}

/* 白噪音 */
.noise-row {
  display: flex;
  gap: 16rpx;
}

.noise-btn {
  flex: 1;
  background: #F1EFE8;
  border-radius: 20rpx;
  padding: 20rpx 12rpx;
  text-align: center;
}

.noise-btn.active {
  background: #E6F1FB;
}

.noise-icon {
  display: block;
  font-size: 36rpx;
  margin-bottom: 8rpx;
}

.noise-btn .noise-icon {
  color: #888780;
}

.noise-btn.active .noise-icon {
  color: #378ADD;
}

.noise-name {
  font-size: 22rpx;
  color: #5F5E5A;
}

.noise-btn.active .noise-name {
  color: #185FA5;
}

/* 心情 */
.mood-row {
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.mood-circle {
  width: 68rpx;
  height: 68rpx;
  border-radius: 50%;
  transition: transform 0.15s;
}

.mood-circle:active {
  transform: scale(0.88);
}

.mood-circle.selected {
  outline: 4rpx solid #5F5E5A;
  outline-offset: 6rpx;
}

.mood-labels {
  display: flex;
  justify-content: space-around;
  margin-top: 16rpx;
}

.mood-label {
  font-size: 20rpx;
  color: #888780;
}

/* 内耗清理 */
.friction-input {
  width: 100%;
  box-sizing: border-box;
  border: 1rpx solid #D3D1C7;
  border-radius: 20rpx;
  padding: 20rpx 24rpx;
  font-size: 26rpx;
  color: #2C2C2A;
  background: #F1EFE8;
  height: 128rpx;
}

.friction-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 16rpx;
}

.clear-btn {
  font-size: 24rpx;
  padding: 12rpx 32rpx;
  border: 1rpx solid #D3D1C7;
  border-radius: 16rpx;
  background: #FFFFFF;
  color: #5F5E5A;
}

.clear-btn:active {
  background: #F1EFE8;
}

/* 治愈文案 */
.quote-box {
  background: #F1EFE8;
  border-radius: 28rpx;
  padding: 36rpx 32rpx;
  text-align: center;
}

.quote-text {
  font-size: 26rpx;
  color: #5F5E5A;
  line-height: 1.7;
}
</style>
