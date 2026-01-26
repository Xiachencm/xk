// pages/patient/knowledge/index.js
Page({
  data: {
    categories: ['饮食', '运动', '护理', '认知'],
    selectedCategory: '饮食',
    articles: [
      {
        title: '健康饮食建议',
        content: '多摄入钙质丰富的食物，如牛奶、豆制品等。',
        source: '来源：权威科普资料，仅供健康参考'
      }
    ]
  },
  onLoad: function () {
    this.loadArticles();
  },
  loadArticles: function () {
    // 根据分类加载文章
  },
  selectCategory: function (e) {
    this.setData({
      selectedCategory: e.currentTarget.dataset.category
    });
    this.loadArticles();
  }
})