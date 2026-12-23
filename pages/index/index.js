const Config = require('../../utils/config.js')
const localMenuData = require('../../data/menu.js')
const localMenuListData = require('../../data/menu_list.js')
const localTipsData = require('../../data/tips.js')

const CACHE_KEY = 'wfll_static_data'
let menuByTable = { menu: localMenuData }

function normalizeMenuList(list) {
  if (!Array.isArray(list)) return []
  return list
    .filter(function (item) { return item && item.menu_name && item.table_name })
    .map(function (item, index) {
      return {
        id: item.id !== undefined ? item.id : index,
        menu_name: item.menu_name,
        table_name: item.table_name,
        disabled: item.disabled !== undefined ? item.disabled : 0,
      }
    })
}

function normalizeMenus(menus) {
  var result = {}
  if (!menus || typeof menus !== 'object') return result
  Object.keys(menus).forEach(function (tableName) {
    var list = menus[tableName]
    if (!Array.isArray(list)) return
    result[tableName] = list
      .map(function (item, index) {
        if (typeof item === 'string') {
          return { id: index, name: item }
        }
        if (!item) return null
        var name = item.name || item.menu_name || item.title
        if (!name) return null
        return {
          id: item.id !== undefined ? item.id : index,
          name: name,
        }
      })
      .filter(Boolean)
  })
  return result
}

function normalizeTips(list) {
  if (!Array.isArray(list)) return []
  return list
    .map(function (item, index) {
      if (typeof item === 'string') {
        return { id: index, tips: item }
      }
      if (!item) return null
      var text = item.tips || item.text || item.content
      if (!text) return null
      return {
        id: item.id !== undefined ? item.id : index,
        tips: text,
      }
    })
    .filter(Boolean)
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

  applyData(payload) {
    if (!payload || typeof payload !== 'object') {
      throw new Error('invalid data')
    }
    var menuList = normalizeMenuList(payload.menu_list)
    var menus = normalizeMenus(payload.menus)
    var tips = normalizeTips(payload.tips)
    if (!menuList.length || !Object.keys(menus).length) {
      throw new Error('empty data')
    }

    menuByTable = menus
    var selectedIndex = 0
    for (var i = 0; i < menuList.length; i++) {
      if (menuList[i].table_name === this.data.table_name) {
        selectedIndex = i
        break
      }
    }
    if (!menus[menuList[selectedIndex].table_name]) {
      selectedIndex = 0
    }
    var selected = menuList[selectedIndex]
    if (!menus[selected.table_name]) {
      throw new Error('menu table not found')
    }

    clearTimeout(this.data.that)
    this.setData({
      tips: tips,
      menu_list: menuList,
      picker_id: selectedIndex,
      table_name: selected.table_name,
      menu: '点击开始',
      isShow: true,
      times: 0,
      clicktimes: 0,
      btnable: false,
    })
    this.getMenuRequest()
  },

  applyLocalData() {
    this.applyData({
      menu_list: localMenuListData,
      menus: { menu: localMenuData },
      tips: localTipsData,
    })
  },

  loadRemoteData(done, notify) {
    var that = this
    if (!Config.DATA_URL) {
      if (done) done()
      return
    }
    var sep = Config.DATA_URL.indexOf('?') === -1 ? '?' : '&'
    wx.request({
      url: Config.DATA_URL + sep + 't=' + Date.now(),
      method: 'GET',
      timeout: 8000,
      header: {
        'Cache-Control': 'no-cache',
      },
      success: function (res) {
        if (res.statusCode !== 200 || !res.data) {
          if (notify) wx.showToast({ title: '更新失败，使用本地数据', icon: 'none' })
          return
        }
        try {
          that.applyData(res.data)
          wx.setStorageSync(CACHE_KEY, res.data)
          if (notify) wx.showToast({ title: '已更新', icon: 'success' })
        } catch (err) {
          console.warn('远程数据格式错误，继续使用本地数据', err)
          if (notify) wx.showToast({ title: '数据格式错误', icon: 'none' })
        }
      },
      fail: function (err) {
        console.warn('远程数据加载失败，继续使用本地数据', err)
        if (notify) wx.showToast({ title: '更新失败，使用本地数据', icon: 'none' })
      },
      complete: function () {
        if (done) done()
      },
    })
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
    var list = menuByTable[this.data.table_name] || []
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
      bkgmenu.style = 'position:absolute;left:' + bkgmenu.left + '%;top:' + bkgmenu.top +
        '%;color:' + bkgmenu.color + ';font-size:' + bkgmenu.font + 'px'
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

    this.applyLocalData()

    var cached = wx.getStorageSync(CACHE_KEY)
    if (cached) {
      try {
        this.applyData(cached)
      } catch (err) {
        wx.removeStorageSync(CACHE_KEY)
      }
    }
    this.loadRemoteData()
  },

  onPullDownRefresh() {
    this.loadRemoteData(function () {
      wx.stopPullDownRefresh()
    }, true)
  },

  onUnload() {
    clearTimeout(this.data.that)
  },
})
