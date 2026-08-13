/**
 * 工具函数
 */

/**
 * 获取当前时间问候语
 */
export function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 6) return { text: '夜深了', sub: '还没睡吗？照顾好自己' }
  if (hour < 9) return { text: '早上好', sub: '新的一天，慢慢来' }
  if (hour < 12) return { text: '上午好', sub: '记得喝水，别太拼' }
  if (hour < 14) return { text: '中午好', sub: '吃了吗？别凑合' }
  if (hour < 18) return { text: '下午好', sub: '辛苦了，休息一下' }
  if (hour < 22) return { text: '晚上好', sub: '今天辛苦了，先深呼吸吧' }
  return { text: '夜深了', sub: '该休息了，明天再说' }
}

/**
 * 格式化时间 HH:MM
 */
export function formatTime(date = new Date()) {
  const h = String(date.getHours()).padStart(2, '0')
  const m = String(date.getMinutes()).padStart(2, '0')
  return `${h}:${m}`
}

/**
 * 格式化日期
 */
export function formatDate(date = new Date()) {
  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  const weeks = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  return `${months[date.getMonth()]}${date.getDate()}日 ${weeks[date.getDay()]}`
}

/**
 * 获取状态栏高度（适配不同机型）
 */
export function getStatusBarHeight() {
  try {
    const info = uni.getWindowInfo()
    return info.statusBarHeight || 20
  } catch (e) {
    return 20
  }
}

/**
 * 颜色映射表
 */
export const COLOR_MAP = {
  teal: { bg: '#E1F5EE', fg: '#1D9E75' },
  coral: { bg: '#FAECE7', fg: '#D85A30' },
  green: { bg: '#EAF3DE', fg: '#639922' },
  blue: { bg: '#E6F1FB', fg: '#378ADD' },
  red: { bg: '#FCEBEB', fg: '#E24B4A' },
  amber: { bg: '#FAEEDA', fg: '#BA7517' },
  pink: { bg: '#FBEAF0', fg: '#D4537E' }
}

/**
 * 获取颜色值
 */
export function getColor(name) {
  return COLOR_MAP[name] || COLOR_MAP.blue
}

/**
 * 心情配置
 */
export const MOOD_CONFIG = [
  { label: '很好', color: '#9FE1CB' },
  { label: '还行', color: '#FAC775' },
  { label: '一般', color: '#D3D1C7' },
  { label: '有点低', color: '#B5D4F4' },
  { label: 'emo', color: '#F4C0D1' }
]
