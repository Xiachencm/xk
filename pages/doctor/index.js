// pages/doctor/index.js
Page({
  data: {
    patients: [],
    pushes: [],
    archives: []
  },
  onLoad: function () {
    // 加载医护端数据
    this.loadPatients();
    this.loadPushes();
    this.loadArchives();
  },
  loadPatients: function () {
    // 加载患者管理
  },
  loadPushes: function () {
    // 加载科普推送
  },
  loadArchives: function () {
    // 加载随访存档
  },
  managePatient: function () {
    wx.navigateTo({
      url: '/pages/doctor/manage/index'
    });
  },
  pushKnowledge: function () {
    // 科普推送
  },
  archiveVisit: function () {
    // 随访存档
  }
})