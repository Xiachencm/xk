// app.js
App({
  onLaunch: function () {
    // 启动小程序时唤醒语音助手
    this.initVoiceAssistant();
  },
  initVoiceAssistant: function () {
    // 初始化语音助手逻辑
    console.log('语音助手已唤醒');
  },
  globalData: {
    userInfo: null
  }
})