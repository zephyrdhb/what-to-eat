import api from './api.js';
/* 首页 */
const iApi = {

  getShopList: (data) => {
    wx.showLoading({
      title: '加载中',
      mask: true
    })
    return api({
      url: 'get_shop_list',
      method: 'get',
      data: data
    })
  },
  getMenuLists: (data) => {
    return api({
      url: 'get_menus_withtablename',
      method: 'get',
      data: data
    })
  },
  getMenuVersions: (data) => {
    return api({
      url: 'get_menu_list',
      method: 'get',
      data: data
    })
  },
  getComment: (data) => {
    return api({
      url: 'get_comment',
      method: 'get',
      data: data
    })
  },
  getTips: (data) => {
    return api({
      url: 'get_tips',
      method: 'get',
      data: data
    })
  },
  setComment: (data) => {
    return api({
      url: 'comment',
      method: 'get',
      data: data
    })
  },

}
export default iApi;