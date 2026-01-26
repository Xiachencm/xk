// pages/patient/record/index.js
Page({
  data: {
    recordType: 'exam', // exam, habit, medicine
    examReport: '',
    habit: {
      exercise: '',
      sun: '',
      diet: ''
    },
    medicine: {
      time: '',
      type: ''
    }
  },
  onLoad: function (options) {
    this.setData({
      recordType: options.type || 'exam'
    });
  },
  inputExam: function (e) {
    this.setData({
      examReport: e.detail.value
    });
  },
  inputHabit: function (e) {
    const key = e.currentTarget.dataset.key;
    this.setData({
      [`habit.${key}`]: e.detail.value
    });
  },
  inputMedicine: function (e) {
    const key = e.currentTarget.dataset.key;
    this.setData({
      [`medicine.${key}`]: e.detail.value
    });
  },
  saveRecord: function () {
    // 保存记录逻辑
    wx.showToast({
      title: '记录保存成功',
      icon: 'success'
    });
  },
  takePhoto: function () {
    wx.chooseImage({
      count: 1,
      success: (res) => {
        this.setData({
          examReport: res.tempFilePaths[0]
        });
      }
    });
  }
})