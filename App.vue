<script>
export default {
  onLaunch() {
    console.log('独处自愈馆启动')
  },
  onShow() {
    console.log('独处自愈馆显示')
  },
  onHide() {
    console.log('独处自愈馆隐藏')
  }
}
</script>

<style>
/* 全局样式 */
page {
  background-color: #F1EFE8;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC',
    'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  font-size: 28rpx;
  color: #2C2C2A;
  -webkit-font-smoothing: antialiased;
}

view, text {
  box-sizing: border-box;
}

/* 隐藏滚动条 */
::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}
</style>
