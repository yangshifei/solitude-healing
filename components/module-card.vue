<template>
  <view class="module-card" @tap="handleTap">
    <view class="icon-box" :style="{ background: color.bg }">
      <text class="icon-text" :style="{ color: color.fg }">{{ icon }}</text>
    </view>
    <text class="card-title">{{ title }}</text>
    <text class="card-sub">{{ subtitle }}</text>
  </view>
</template>

<script>
import { getColor } from '../utils/helpers.js'

export default {
  name: 'ModuleCard',
  props: {
    title: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    icon: { type: String, default: '' },
    colorName: { type: String, default: 'blue' },
    url: { type: String, default: '' }
  },
  computed: {
    color() {
      return getColor(this.colorName)
    }
  },
  methods: {
    handleTap() {
      if (this.url) {
        uni.navigateTo({ url: this.url })
      }
      this.$emit('tap')
    }
  }
}
</script>

<style scoped>
.module-card {
  background: #FFFFFF;
  border: 1rpx solid #D3D1C7;
  border-radius: 28rpx;
  padding: 32rpx 28rpx;
  display: flex;
  flex-direction: column;
  transition: opacity 0.12s;
}

.module-card:active {
  opacity: 0.7;
}

.icon-box {
  width: 76rpx;
  height: 76rpx;
  border-radius: 22rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 28rpx;
}

.icon-text {
  font-size: 36rpx;
  font-weight: 500;
}

.card-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #2C2C2A;
  margin-bottom: 6rpx;
}

.card-sub {
  font-size: 24rpx;
  color: #888780;
}
</style>
