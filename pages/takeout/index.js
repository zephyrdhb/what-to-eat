import Api from '../../api/index.js'
let animationShowHeight = 300
const app = getApp()
Page({
  /**
   * 页面的初始数据
   */
  data: {
    data: [],
    tips: [],
    tipslen: 0,
    menu: [],
    menulen: 0,
    comments: {},
    commentlen: 0,
    bkgMenus: [],
    bkgMenuslen: 0,
    menu_list: [],
    menulistlen: 0,
    windowHeight: 0,
    windowWidth: 0,
    clicktimes: 0,
    changetimes: 0,
    btnable: true,
    num: 0,
    menu: '点击开始',
    times: 0,
    that: {},
    isShow: true,
    animationData: "",
    showModalStatus: false,
    tips1: [],
    userInfo: {},
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    db: false,
    textarea: '',
    url: 'https://thirdwx.qlogo.cn/mmopen/vi_32/XXxfMYAJViaOJoYicXVGiaGZ6dvdvhAuMVmBj4oiauRL8ibdv5piac3sX4z9CW5tIrwVpWficUphw2Rz8maiag36RX6YNg/132',
    frameRate: 0.75,
    showView: false,
    icomment: [],
    scrollintoview: 'scrollBottom',
    picker_id: 0,
    pickeyisShow: true,
    table_name: 'menu',
    addr: 'location',
    canIUseGetUserProfile: false

  },
  click(e) {
    this.data.clicktimes += 1;
    var tipslen = this.data.tips.length
    // console.log(this.data.clicktimes)
    if (this.data.clicktimes == 5) {
      this.stop(e)
      wx.showModal({
        title: '非常温馨的提示',
        content: this.data.tips[parseInt(tipslen * Math.random())]
      })
      this.setData({
        btnable: "disabled"
      })
    } else {
      this.start(e)
    }
  },
  start(e) {
    var length = this.data.menulen
    this.setData({
      isShow: false
    })
    this.data.times += 1;
    this.data.menu = this.data.menus[parseInt(length * Math.random())];
    this.setData({
      menu: this.data.menu
    })
    if (this.data.times == 500) {
      // 取消
      clearTimeout(this.data.that)
      this.setData({
        times: 0
      })
      return;
    }
    console.log(this.data.times)
    this.data.that = setTimeout(this.start, 70)
  },
  stop(e) {
    this.setData({
      menu: this.data.menu,
      isShow: true,
      times: 0
    })
    clearTimeout(this.data.that)
    return;
  },
  handleinput(e) {
    this.setData({
      num: e.detail.value
    })
  },
  handletap(e) {
    console.log(e)
    const operation = e.currentTarget.dataset.operation;
    this.setData({
      num: this.data.num + operation,
      _opacity: this.data._opacity + 10
    })

  },
  showFrame: function () {
    // 显示遮罩层
    var animation = wx.createAnimation({
      duration: 200,
      timingFunction: "linear",
      delay: 0
    })
    // this.animation = animation
    animation.translateY(this.data.windowHeight).step()
    this.setData({
      animationData: animation.export(),
      showModalStatus: true
    })
    setTimeout(function () {
      animation.translateY((1 - this.data.frameRate) * this.data.windowHeight).step()
      this.setData({
        animationData: animation.export()
      })
    }.bind(this), 100)
  },
  hideFrame: function () {
    // 隐藏遮罩层
    var animation = wx.createAnimation({
      duration: 200,
      timingFunction: "linear",
      delay: 0
    })
    this.animation = animation;
    animation.translateY(animationShowHeight).step()
    this.setData({
      animationData: animation.export(),
    })
    setTimeout(function () {
      animation.translateY(0).step()
      this.setData({
        animationData: animation.export(),
        showModalStatus: false
      })
    }.bind(this), 200)
  },
  formSubmit: function () {
    console.log("已经提交")
  },

  getUserInfo: function (e) {
    console.log(this.data.textarea)
    if (this.data.textarea == "") {
      wx.showModal({
        title: '非常温馨的提示',
        content: "写一两个字也可以的。"
      })
    } else {
      wx.getUserProfile({
        desc: '用于完善用户资料', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
        success: (res) => {
          console.log(res)
          var nickName = res.userInfo.nickName
          var avatarUrl = res.userInfo.avatarUrl
          this.setData({
            db: true
          })
          if (this.data.db) {
            var comment = this.data.textarea
            console.log(this.data.textarea + '1')
            var icomment1 = {
              'comment': '',
              'avatarUrl': '',
              'index': ''
            }
            var icomment2 = this.data.icomment
            icomment1['icomment'] = comment
            icomment1['iavatarUrl'] = avatarUrl
            icomment1['index'] = 'id' + icomment2.length
            icomment2.push(icomment1)
            this.setData({
              icomment: icomment2,
              scrollintoview: icomment1['index'],
              textarea: ''
            })
            console.log(this.data.icomment.length)
            var data = {
              nickName: nickName,
              comment: comment,
              avatarUrl: avatarUrl
            }
            Api.setComment(data)
          }
        },
        fail: function (res) {
          console.log("未授权无法获取用户信息")
        }
      })
    }

  },

  textarea: function (e) {
    this.setData({
      textarea: e.detail.value
    })
    console.log(this.data.textarea)
  },

  getMenuRequest: function () {
    var table_name = this.data.table_name
    var url = 'https://zephyrd.cn/wxapi/get_menus_withtablename?table_name=' + table_name
    wx.request({
      url: url,
      data: {},
      method: "GET",
      header: {
        'content-Type': 'application/json'
      },
      success: (res) => {
        var data = []
        var keys = Object.keys(res.data)
        for (var i = 0; i < keys.length; i++) {
          data[i] = res.data[keys[i]].name
        }
        this.setData({
          menus: data,
          menulen: data.length,
        })
        this.randomBkg()

      },
      fail: function (res) {
        console.log("未获得menu信息")
      }

    })

  },

  pickerFunc: function (e) {
    this.data.changetimes += 1
    if (this.data.changetimes == 6) {
      wx.showModal({
        title: '非常温馨的提示',
        content: '好了 好了，别换那么多次版本了，适可而止'
      })
    }
    if (this.data.changetimes == 9) {
      wx.showModal({
        title: '非常温馨的提示',
        content: '说了不听，还换？告辞[抱拳]'
      })
      this.setData({
        pickeyisShow: false
      })
    }

    console.log(this.data.changetimes + 'change')
    this.setData({
      picker_id: e.detail.value
    })
    var id = this.data.picker_id
    var table_name = this.data.menu_list[id]['table_name']

    this.stop(e)
    this.setData({
      table_name: table_name,
      menu: '点击开始',
      isShow: true,
      clicktimes: 1
    })
    this.getShopList()
    console.log(table_name)

  },

  randomBkg: function () {
    var data = this.data.menus
    var bkgMenus = []
    for (var i = 0; i < data.length; i++) {
      var bkgmenu = {}
      var left1 = Math.random() * 10
      var left2 = Math.random() * 25 + 35

      var left = []
      left.push(left1)
      left.push(left2)

      var top1 = Math.random() * 33
      var top2 = Math.random() * 33 + 57
      var top = []
      top.push(top1)
      top.push(top2)

      bkgmenu['left'] = left[Math.floor(Math.random() * 2)]
      bkgmenu['top'] = top[Math.floor(Math.random() * 2)]
      var col = "#";
      for (var j = 0; j < 6; j++) col += parseInt(Math.random() * 16).toString(16);
      bkgmenu['color'] = col
      bkgmenu['menu'] = data[i]
      bkgmenu['font'] = this.data.windowWidth / 45 + Math.random() * 20
      bkgmenu['opacity'] = Math.floor(Math.random() * 4 + 1)
      bkgMenus.push(bkgmenu)
      if (i == 50) break
      // console.log(bkgmenu['menu'])
    }
    this.setData({
      bkgMenus: bkgMenus
    })
  },

  getShopList: function () {
    var i = setInterval(() => {
      if (this.data.addr != ('location' || undefined)) {
        clearInterval(i);
        var localaddr = this.data.addr
        console.log(this.data.addr)
        var data = {
          latitude: localaddr['latitude'],
          longitude: localaddr['longitude']
        }
        Api.getShopList(data).then(res => {
          if (res != undefined) {
            var data = []
            var keys = Object.keys(res)
            for (i = 0; i < keys.length; i++) {
              data[i] = res[keys[i]]
            }
            this.setData({
              menus: data,
              menulen: data.length,
              btnable: false
            })
            this.randomBkg()
          } else {

          }
        })

      }
    }, 100)
  },

  onLoad: function () {
    const that = this
    wx.getSystemInfo({
      success(res) {
        that.setData({
            windowHeight: res.windowHeight, // 宽度为res.windowWidth
            windowWidth: res.screenWidth,
          }),
          animationShowHeight = res.windowHeight
      }
    })

    if (wx.getUserProfile) {
      this.setData({
        canIUseGetUserProfile: true
      })
    }

    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })


    Api.getTips().then(res => {
      if (res != undefined) {
        var keys = Object.keys(res)
        var data = []
        for (var i = 0; i < keys.length; i++) {
          data[i] = res[keys[i]].tips
        }
        this.setData({
          tips: data,
          tipslen: data.length,
        })
      }
    })
    Api.getComment().then(res => {
      if (res != undefined) {
        var data = []
        var keys = Object.keys(res)
        for (var i = 0; i < keys.length; i++) {
          data[i] = res[keys[i]]
        }
        this.setData({
          comment: data,
          commentlen: data.length,
        })
      }
    })

    var i = setInterval(() => {
      console.log(111)
      if (that.data.addr != 'location' && that.data.addr != undefined) {
        clearInterval(i);
        wx.hideLoading({
          fail: () => {},
          success: () => {},
          complete: (complete) => {}
        })
        this.getShopList()

        Api.getMenuVersions().then(res => {
          if (res != undefined) {
            var keys = Object.keys(res)
            var data = []
            for (var i = 0; i < keys.length; i++) {
              var data_in = {}
              var key = keys[i]
              data_in['id'] = res[key]['id']
              data_in['menu_name'] = res[key]['menu_name']
              data_in['table_name'] = res[key]['table_name']
              data.push(data_in)
            }
            this.setData({
              menu_list: data,
              menulistlen: data.length,
            })
          } else {

          }
        })
      } else {
        app.getPermission(that);
      }
    }, 300)

  },
  /**   * 监听tabbar 切换点击事件   */
  onTabItemTap: function (item) {
    wx.showLoading({
      title: '获取定位中...',
      mask: true
    })
    var that = this;
    app.getAddrSetting(that)
    app.getPermission(that); //传入that值可以在app.js页面直接设置内容  
  }
})