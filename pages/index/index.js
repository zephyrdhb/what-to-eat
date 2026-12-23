const menuData = require('../../data/menu.js')
const menuListData = require('../../data/menu_list.js')
const tipsData = require('../../data/tips.js')

const MENU_BY_TABLE = {
  menu: menuData,
}

Page({
  data: {
    tips: [],
    menus: [],
    menulen: 0,
    bkgMenus: [],
    menu_list: [],
    windowHeight: 0,
    windowWidth: 0,
    clicktimes: 0,
    changetimes: 0,
    btnable: false,
    menu: '点击开始',
    times: 0,
    that: {},
    isShow: true,
    picker_id: 0,
    pickeyisShow: true,
    table_name: 'menu',
  },

  click() {
    this.data.clicktimes += 1
    var tipslen = this.data.tips.length
    if (this.data.clicktimes == 5) {
      this.stop()
      if (tipslen > 0) {
        wx.showModal({
          title: '非常温馨的提示',
          content: this.data.tips[parseInt(tipslen * Math.random())].tips,
        })
      }
      this.setData({
        btnable: 'disabled',
      })
    } else {
      this.start()
    }
  },

  start() {
    var length = this.data.menulen
    if (!length) return
    this.setData({
      isShow: false,
    })
    this.data.times += 1
    this.setData({
      menu: this.data.menus[parseInt(length * Math.random())],
    })
    if (this.data.times == 500) {
      clearTimeout(this.data.that)
      this.setData({
        times: 0,
      })
      return
    }
    this.data.that = setTimeout(this.start.bind(this), 70)
  },

  stop() {
    this.setData({
      menu: this.data.menu,
      isShow: true,
      times: 0,
    })
    clearTimeout(this.data.that)
  },

  pickerFunc(e) {
    this.data.changetimes += 1
    if (this.data.changetimes == 6) {
      wx.showModal({
        title: '非常温馨的提示',
        content: '好了 好了，别换那么多次版本了，适可而止',
      })
    }
    if (this.data.changetimes == 9) {
      wx.showModal({
        title: '非常温馨的提示',
        content: '说了不听，还换？告辞[抱拳]',
      })
      this.setData({
        pickeyisShow: false,
      })
    }
    this.setData({
      picker_id: e.detail.value,
    })
    var selected = this.data.menu_list[this.data.picker_id]
    if (!selected) return
    this.stop()
    this.setData({
      table_name: selected.table_name,
      menu: '点击开始',
      isShow: true,
      clicktimes: 1,
    })
    this.getMenuRequest()
  },

  getMenuRequest() {
    var list = MENU_BY_TABLE[this.data.table_name] || []
    var names = list.map(function (item) { return item.name })
    this.setData({
      menus: names,
      menulen: names.length,
    })
    this.randomBkg()
  },

  randomBkg() {
    var data = this.data.menus
    var bkgMenus = []
    for (var i = 0; i < data.length; i++) {
      var bkgmenu = {}
      bkgmenu.id = i
      var left1 = Math.random() * 10
      var left2 = Math.random() * 25 + 35

      var left = [left1, left2]
      var top1 = Math.random() * 33
      var top2 = Math.random() * 33 + 57
      var top = [top1, top2]

      bkgmenu.left = left[Math.floor(Math.random() * 2)]
      bkgmenu.top = top[Math.floor(Math.random() * 2)]
      var col = '#'
      for (var j = 0; j < 6; j++) col += parseInt(Math.random() * 16).toString(16)
      bkgmenu.color = col
      bkgmenu.menu = data[i]
      bkgmenu.font = this.data.windowWidth / 30 + Math.random() * 20
      bkgmenu.opacity = Math.floor(Math.random() * 4 + 1)
      bkgMenus.push(bkgmenu)
      if (i == 50) break
    }
    this.setData({
      bkgMenus: bkgMenus,
    })
  },

  onLoad() {
    const that = this
    wx.getSystemInfo({
      success(res) {
        that.setData({
          windowHeight: res.windowHeight,
          windowWidth: res.screenWidth,
        })
      },
    })

    this.setData({
      tips: tipsData,
      menu_list: menuListData,
    })
    this.getMenuRequest()
  },

  onUnload() {
    clearTimeout(this.data.that)
  },
})
