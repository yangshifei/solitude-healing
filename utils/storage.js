/**
 * 本地存储封装
 * 所有数据仅存本地，不上传云端
 */

const STORAGE_PREFIX = 'healing_'

function key(name) {
  return STORAGE_PREFIX + name
}

/**
 * 存储数据
 */
export function save(name, data) {
  try {
    uni.setStorageSync(key(name), JSON.stringify(data))
  } catch (e) {
    console.error('存储失败:', name, e)
  }
}

/**
 * 读取数据
 */
export function load(name, defaultVal = null) {
  try {
    const raw = uni.getStorageSync(key(name))
    if (raw === '' || raw === undefined || raw === null) {
      return defaultVal
    }
    return JSON.parse(raw)
  } catch (e) {
    console.error('读取失败:', name, e)
    return defaultVal
  }
}

/**
 * 删除数据
 */
export function remove(name) {
  try {
    uni.removeStorageSync(key(name))
  } catch (e) {
    console.error('删除失败:', name, e)
  }
}

/* ========== 打卡记录 ========== */

/**
 * 获取今日打卡状态
 */
export function getCheckin() {
  const today = new Date().toISOString().slice(0, 10)
  const records = load('checkin_records', {})
  return records[today] || null
}

/**
 * 执行打卡
 */
export function doCheckin() {
  const today = new Date().toISOString().slice(0, 10)
  const records = load('checkin_records', {})
  records[today] = {
    time: new Date().toISOString(),
    status: 'ok'
  }
  save('checkin_records', records)
  return records[today]
}

/**
 * 获取打卡设置
 */
export function getCheckinSettings() {
  return load('checkin_settings', {
    enabled: false,
    time: '22:00',
    contactName: '',
    contactPhone: ''
  })
}

/**
 * 保存打卡设置
 */
export function saveCheckinSettings(settings) {
  save('checkin_settings', settings)
}

/* ========== 情绪记录 ========== */

/**
 * 记录心情
 * @param {number} mood 0-4 对应 很好/还行/一般/有点低/emo
 * @param {string} note 备注
 */
export function saveMood(mood, note = '') {
  const today = new Date().toISOString().slice(0, 10)
  const records = load('mood_records', [])
  const existing = records.findIndex(r => r.date === today)
  const entry = { date: today, mood, note, time: new Date().toISOString() }
  if (existing >= 0) {
    records[existing] = entry
  } else {
    records.push(entry)
  }
  save('mood_records', records)
}

/**
 * 获取最近30天情绪记录
 */
export function getMoodRecords(days = 30) {
  const records = load('mood_records', [])
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - days)
  return records.filter(r => new Date(r.date) >= cutoff)
}

/**
 * 获取今日心情
 */
export function getTodayMood() {
  const today = new Date().toISOString().slice(0, 10)
  const records = load('mood_records', [])
  return records.find(r => r.date === today)
}

/* ========== 习惯记录 ========== */

/**
 * 获取默认习惯列表
 */
export function getDefaultHabits() {
  return [
    { id: 1, name: '喝够水', color: 'teal' },
    { id: 2, name: '11点前放下手机', color: 'blue' },
    { id: 3, name: '出门走走10分钟', color: 'green' }
  ]
}

/**
 * 获取习惯列表
 */
export function getHabits() {
  return load('habits', getDefaultHabits())
}

/**
 * 保存习惯列表
 */
export function saveHabits(habits) {
  save('habits', habits)
}

/**
 * 切换习惯完成状态
 */
export function toggleHabit(habitId) {
  const today = new Date().toISOString().slice(0, 10)
  const records = load('habit_records', {})
  if (!records[today]) records[today] = []
  const idx = records[today].indexOf(habitId)
  if (idx >= 0) {
    records[today].splice(idx, 1)
  } else {
    records[today].push(habitId)
  }
  save('habit_records', records)
  return records[today]
}

/**
 * 获取今日已完成习惯
 */
export function getTodayHabits() {
  const today = new Date().toISOString().slice(0, 10)
  const records = load('habit_records', {})
  return records[today] || []
}

/* ========== 提醒事项 ========== */

/**
 * 获取提醒列表
 */
export function getReminders() {
  return load('reminders', [
    { id: 1, title: '交房租', days: 3, detail: '2500元', color: 'amber' },
    { id: 2, title: '视频会员续费', days: 7, detail: '爱奇艺', color: 'blue' },
    { id: 3, title: '护肤品保质期', days: 15, detail: '精华液', color: 'teal' }
  ])
}

/**
 * 保存提醒列表
 */
export function saveReminders(reminders) {
  save('reminders', reminders)
}

/**
 * 添加提醒
 */
export function addReminder(reminder) {
  const list = getReminders()
  reminder.id = Date.now()
  list.push(reminder)
  saveReminders(list)
  return list
}

/* ========== 采购清单 ========== */

/**
 * 获取采购清单
 */
export function getShopping() {
  return load('shopping', [
    { id: 1, name: '抽纸', done: true },
    { id: 2, name: '洗衣液', done: false },
    { id: 3, name: '垃圾袋', done: false }
  ])
}

/**
 * 保存采购清单
 */
export function saveShopping(list) {
  save('shopping', list)
}

/**
 * 切换采购项状态
 */
export function toggleShopping(itemId) {
  const list = getShopping()
  const item = list.find(i => i.id === itemId)
  if (item) {
    item.done = !item.done
    saveShopping(list)
  }
  return list
}

/* ========== 设置 ========== */

/**
 * 获取设置
 */
export function getSettings() {
  return load('settings', {
    nightReminder: true,
    nightReminderTime: '23:30',
    breathingPace: 4
  })
}

/**
 * 保存设置
 */
export function saveSettings(settings) {
  save('settings', settings)
}

/* ========== 治愈文案库 ========== */

/**
 * 内置治愈文案
 */
export const HEALING_TEXTS = [
  '你不用每时每刻都很好，偶尔不好也没关系。',
  '允许自己偶尔停下来，不是所有的路都需要跑着走。',
  '今天活着就已经很努力了，不必再苛责自己。',
  '深夜的孤独不是你的错，明天太阳照常升起。',
  '你值得被温柔对待，包括被自己温柔对待。',
  '没关系，慢慢来，所有的花都有自己的花期。',
  '独处不是孤独，是你和自己相处的珍贵时光。',
  '累了就休息，这不是摆烂，这是充电。',
  '你已经做得很好了，只是没有人告诉你而已。',
  '情绪来了就让它来，走了就让它走，你不必抓住它。'
]

/**
 * 随机获取一条治愈文案
 */
export function getRandomText() {
  const idx = Math.floor(Math.random() * HEALING_TEXTS.length)
  return HEALING_TEXTS[idx]
}
