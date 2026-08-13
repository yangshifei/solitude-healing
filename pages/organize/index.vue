<template>
  <view class="page">
    <!-- 即将到期 -->
    <text class="section-label">即将到期</text>
    <view class="reminder-list">
      <view
        v-for="item in reminders"
        :key="item.id"
        class="reminder-card"
        :style="{ borderLeftColor: getColor(item.color).fg }"
      >
        <text class="reminder-title">{{ item.title }}</text>
        <text class="reminder-detail">
          还有{{ item.days }}天到期 · {{ item.detail }}
        </text>
      </view>
    </view>

    <!-- 采购清单 -->
    <text class="section-label">今日采购清单</text>
    <view class="card">
      <view
        v-for="item in shoppingList"
        :key="item.id"
        class="shopping-row"
      >
        <view
          class="shopping-check"
          :class="{ done: item.done }"
          @tap="toggleShopping(item.id)"
        >
          <text v-if="item.done" class="check-mark">✓</text>
        </view>
        <text class="shopping-name" :class="{ done: item.done }">
          {{ item.name }}
        </text>
      </view>

      <!-- 添加新项 -->
      <view class="add-row">
        <input
          class="add-input"
          v-model="newItem"
          placeholder="添加采购项..."
          :maxlength="20"
        />
        <text class="add-btn" @tap="addShopping">添加</text>
      </view>
    </view>

    <!-- 添加提醒 -->
    <view class="add-reminder-section">
      <text class="section-label">添加到期提醒</text>
      <view class="card">
        <input
          class="form-input"
          v-model="newReminder.title"
          placeholder="事项名称（如：交水费）"
          :maxlength="20"
        />
        <input
          class="form-input"
          v-model="newReminder.detail"
          placeholder="详情（如：120元）"
          :maxlength="30"
        />
        <view class="form-row">
          <text class="form-label">还有几天到期</text>
          <input
            class="form-number"
            v-model="newReminder.days"
            type="number"
            placeholder="7"
          />
        </view>
        <view class="form-row">
          <text class="form-label">颜色标签</text>
          <view class="color-pick">
            <view
              v-for="c in colors"
              :key="c"
              class="color-dot"
              :style="{ background: getColor(c).fg }"
              :class="{ active: newReminder.color === c }"
              @tap="newReminder.color = c"
            ></view>
          </view>
        </view>
        <text class="submit-btn" @tap="addReminder">添加提醒</text>
      </view>
    </view>
  </view>
</template>

<script>
import { getStatusBarHeight, getColor } from '../../utils/helpers.js'
import {
  getReminders, addReminder as addReminderAction,
  getShopping, toggleShopping as toggleShoppingAction, saveShopping
} from '../../utils/storage.js'

export default {
  data() {
    return {
      statusBarHeight: 20,
      reminders: [],
      shoppingList: [],
      newItem: '',
      newReminder: { title: '', detail: '', days: 7, color: 'blue' },
      colors: ['teal', 'coral', 'green', 'blue', 'amber', 'pink']
    }
  },
  onLoad() {
    this.statusBarHeight = getStatusBarHeight()
  },
  onShow() {
    this.refreshData()
  },
  methods: {
    getColor,
    goBack() {
      uni.navigateBack()
    },
    refreshData() {
      this.reminders = getReminders().sort((a, b) => a.days - b.days)
      this.shoppingList = getShopping()
    },
    toggleShopping(id) {
      this.shoppingList = toggleShoppingAction(id)
    },
    addShopping() {
      if (!this.newItem.trim()) {
        uni.showToast({ title: '请输入采购项', icon: 'none' })
        return
      }
      this.shoppingList.push({
        id: Date.now(),
        name: this.newItem.trim(),
        done: false
      })
      saveShopping(this.shoppingList)
      this.newItem = ''
      uni.showToast({ title: '已添加', icon: 'none', duration: 1000 })
    },
    addReminder() {
      if (!this.newReminder.title.trim()) {
        uni.showToast({ title: '请输入事项名称', icon: 'none' })
        return
      }
      addReminderAction({
        title: this.newReminder.title.trim(),
        detail: this.newReminder.detail.trim() || '无',
        days: Number(this.newReminder.days) || 7,
        color: this.newReminder.color
      })
      this.newReminder = { title: '', detail: '', days: 7, color: 'blue' }
      this.refreshData()
      uni.showToast({ title: '提醒已添加', icon: 'none', duration: 1000 })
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

.section-label {
  display: block;
  font-size: 24rpx;
  color: #888780;
  margin-bottom: 20rpx;
}

/* 提醒卡片 */
.reminder-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
  margin-bottom: 40rpx;
}

.reminder-card {
  background: #FFFFFF;
  border: 1rpx solid #D3D1C7;
  border-left: 6rpx solid #378ADD;
  border-radius: 0 24rpx 24rpx 0;
  padding: 24rpx 28rpx;
}

.reminder-title {
  display: block;
  font-size: 26rpx;
  font-weight: 500;
  color: #2C2C2A;
  margin-bottom: 4rpx;
}

.reminder-detail {
  font-size: 24rpx;
  color: #888780;
}

/* 采购清单 */
.card {
  background: #FFFFFF;
  border: 1rpx solid #D3D1C7;
  border-radius: 28rpx;
  padding: 28rpx 32rpx;
  margin-bottom: 40rpx;
}

.shopping-row {
  display: flex;
  align-items: center;
  padding: 12rpx 0;
}

.shopping-check {
  width: 36rpx;
  height: 36rpx;
  border-radius: 8rpx;
  border: 2rpx solid #D3D1C7;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.shopping-check.done {
  background: #E1F5EE;
  border-color: #9FE1CB;
}

.check-mark {
  font-size: 20rpx;
  color: #1D9E75;
  font-weight: 500;
}

.shopping-name {
  font-size: 26rpx;
  color: #2C2C2A;
}

.shopping-name.done {
  color: #888780;
  text-decoration: line-through;
}

/* 添加采购项 */
.add-row {
  display: flex;
  align-items: center;
  margin-top: 20rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #E8E6DF;
}

.add-input {
  flex: 1;
  font-size: 26rpx;
  color: #2C2C2A;
  padding: 12rpx 0;
}

.add-btn {
  font-size: 24rpx;
  color: #378ADD;
  padding: 8rpx 16rpx;
}

/* 添加提醒表单 */
.form-input {
  width: 100%;
  box-sizing: border-box;
  font-size: 26rpx;
  color: #2C2C2A;
  border: 1rpx solid #D3D1C7;
  border-radius: 16rpx;
  padding: 16rpx 20rpx;
  margin-bottom: 16rpx;
  background: #F1EFE8;
}

.form-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16rpx;
}

.form-label {
  font-size: 26rpx;
  color: #2C2C2A;
}

.form-number {
  width: 120rpx;
  font-size: 26rpx;
  text-align: center;
  border: 1rpx solid #D3D1C7;
  border-radius: 16rpx;
  padding: 12rpx;
  background: #F1EFE8;
  color: #2C2C2A;
}

.color-pick {
  display: flex;
  gap: 12rpx;
}

.color-dot {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  opacity: 0.4;
}

.color-dot.active {
  opacity: 1;
  outline: 3rpx solid #2C2C2A;
  outline-offset: 2rpx;
}

.submit-btn {
  display: block;
  text-align: center;
  font-size: 26rpx;
  padding: 16rpx;
  background: #E1F5EE;
  color: #1D9E75;
  border-radius: 20rpx;
  font-weight: 500;
  margin-top: 8rpx;
}

.submit-btn:active {
  opacity: 0.7;
}
</style>
