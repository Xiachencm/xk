// pages/patient/reminder/index.js
Page({
  data: {
    reminders: [],
    newReminder: {
      type: 'diet',
      time: '',
      message: ''
    }
  },
  onLoad: function () {
    this.loadReminders();
  },
  loadReminders: function () {
    // 加载提醒列表
  },
  inputReminder: function (e) {
    const key = e.currentTarget.dataset.key;
    this.setData({
      [`newReminder.${key}`]: e.detail.value
    });
  },
  addReminder: function () {
    // 添加提醒
    const reminders = this.data.reminders;
    reminders.push(this.data.newReminder);
    this.setData({
      reminders: reminders,
      newReminder: { type: 'diet', time: '', message: '' }
    });
    wx.showToast({
      title: '提醒添加成功',
      icon: 'success'
    });
  },
  deleteReminder: function (e) {
    const index = e.currentTarget.dataset.index;
    const reminders = this.data.reminders;
    reminders.splice(index, 1);
    this.setData({
      reminders: reminders
    });
  }
})