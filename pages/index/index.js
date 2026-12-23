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
    btnable: false,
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

  },
  click(e) {
    this.data.clicktimes += 1;
    var tipslen = this.data.tips.length
    if (this.data.clicktimes == 5) {
      this.stop(e)
      wx.showModal({
        title: '非常温馨的提示',
        content: this.data.tips[parseInt(tipslen * Math.random())]['tips'], 
      });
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
    this.setData({
      menu: this.data.menus[parseInt(length * Math.random())]
    })
    if (this.data.times == 500) {
      // 取消
      clearTimeout(this.data.that)
      this.setData({
        times: 0
      })
      return;
    }
    this.data.that = setTimeout(this.start.bind(this), 70)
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

  showFrame: function () {
    // 显示遮罩层
    var animation = wx.createAnimation({
      duration: 200,
      timingFunction: "ease-in-out",
      delay: 0
    })
    this.animation = animation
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

  subComment: function (e) {
    if (this.data.textarea == "") {
      wx.showModal({
        title: '非常温馨的提示',
        content: "写一两个字也可以的。"
      })
    } else {
      var comment = this.data.textarea
      var avatarUrl = 'https://robohash.org/0d10570d4863ee8bcd58eb040ea0b741?set=set4&bgset=&size=200x200'
      var tmp_comment = this.data.comment
      var add_comment = {
        'comment': comment,
        'avatarUrl': avatarUrl,
        'index': 'id' + tmp_comment.length
      }
      tmp_comment.push(add_comment)
      this.setData({
        comment: tmp_comment,
        textarea: ''
      })
      // add comment then scroll to bottom
      this.setData({
        scrollintoview: 'scrollBottom',
      })
      Api.setComment(add_comment).then(res => {
        if (res != undefined) {
            console.log(res)
        }
      })
    }

  },

  receive_textarea: function (e) {
    this.setData({
      textarea: e.detail.value
    })
  },

  getMenuRequest: function () {
    var data = {
      table_name: this.data.table_name
    }
    Api.getMenuLists(data).then(res => {
      var data = []
      var keys = Object.keys(res)
      for (var i = 0; i < keys.length; i++) {
        data[i] = res[keys[i]].name
      }
      this.setData({
        menus: data,
        menulen: data.length,
      })
      this.randomBkg()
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
    this.setData({
      picker_id: e.detail.value
    })
    var table_name = this.data.menu_list[this.data.picker_id]['table_name']
    this.stop(e)
    this.setData({
      table_name: table_name,
      menu: '点击开始',
      isShow: true,
      clicktimes: 1
    })
    this.getMenuRequest()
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
      bkgmenu['font'] = this.data.windowWidth / 30 + Math.random() * 20
      bkgmenu['opacity'] = Math.floor(Math.random() * 4 + 1)
      bkgMenus.push(bkgmenu)
      if (i == 50) break
      // console.log(bkgmenu['menu'])
    }
    this.setData({
      bkgMenus: bkgMenus
    })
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

    Api.getTips().then(res => {
      if (res != undefined) {
        var data = []
        for (let tip of res){
          data.push(tip)
        }
        this.setData({
          tips: data,
          tipslen: data.length,
        })
      }
    })

    this.getMenuRequest()

    Api.getComment().then(res => {
      if (res != undefined) {
        var data = []
        for (let comm of res){
          data.push(comm)
        }
        this.setData({
          comment: data,
          commentlen: data.length,
        })
      }
    })

    Api.getMenuVersions().then(res => {
      if (res != undefined) {
        var data = []
        for (let menu of res){
          var data_in = {}
          data_in['id'] = menu['id']
          data_in['menu_name'] = menu['menu_name']
          data_in['table_name'] = menu['table_name']
          data.push(data_in)
        }
        this.setData({
          menu_list: data,
          menulistlen: data.length,
        })
      } else {

      }
    })

  },
})