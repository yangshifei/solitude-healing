<template>
  <view class="quote-card">
    <text class="quote-text">{{ text }}</text>
  </view>
</template>

<script>
export default {
  name: 'QuoteCard',
  props: {
    text: { type: String, default: '' }
  }
}
</script>

<style scoped>
.quote-card {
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
