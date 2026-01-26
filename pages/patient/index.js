// pages/patient/index.js
Page({
  data: {
    records: [],
    knowledge: [],
    reminders: [],
    shares: [],
    charts: []
  },
  onLoad: function () {
    // 加载患者端数据
    this.loadRecords();
    this.loadKnowledge();
    this.loadReminders();
    this.loadShares();
    this.loadCharts();
  },
  loadRecords: function () {
    // 加载信息记录
  },
  loadKnowledge: function () {
    // 加载科普查阅
  },
  loadReminders: function () {
    // 加载生活提醒
  },
  loadShares: function () {
    // 加载心情分享
  },
  loadCharts: function () {
    // 加载数据查看
  },
  recordInfo: function () {
    wx.navigateTo({
      url: '/pages/patient/record/index?type=exam'
    });
  },
  viewKnowledge: function () {
    wx.navigateTo({
      url: '/pages/patient/knowledge/index'
    });
  },
  setReminder: function () {
    wx.navigateTo({
      url: '/pages/patient/reminder/index'
    });
  },
  shareMood: function () {
    // 心情分享
  },
  viewData: function () {
    wx.navigateTo({
      url: '/pages/patient/chart/index'
    });
  }
})