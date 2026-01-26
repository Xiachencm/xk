// pages/doctor/manage/index.js
Page({
  data: {
    patients: [
      { id: 1, name: '患者A', records: '生活习惯记录...', reports: '体检报告...' }
    ],
    message: ''
  },
  onLoad: function () {
    // 加载患者列表
  },
  inputMessage: function (e) {
    this.setData({
      message: e.detail.value
    });
  },
  sendMessage: function () {
    // 发送留言
    wx.showToast({
      title: '留言发送成功',
      icon: 'success'
    });
    this.setData({
      message: ''
    });
  }
})