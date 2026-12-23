import envs from '../utils/env.js';
let ajaxtimes = 0 //设置每次请求加载的图标
let service = (config) => {
    ajaxtimes++
    return new Promise((resolve, reject) => {
        wx.request({
            header: {
                'Content-Type': (config.header && config.header['Content-Type']) || "application/json",
                'Cache-Control': "no-cache",
                'mini-token': wx.getStorageSync('token'),
            },
            url: envs.api_host + (config.url.indexOf('/') === 0 ? config.url.substr(1) : config.url),
            method: (config.method || 'GET').toUpperCase(),
            data: {
                ...config.data
            },
            dataType: 'json',
            success: function (res) {
                if (res.statusCode === 200) {
                    let data = res.data;
                    resolve(data);
                } else {
                    reject(res);
                }
            },
            fail: function (res) {
                reject(res);
            },
            complete: function (res) {
                ajaxtimes--
                if (ajaxtimes === 0) {
                    // 关闭正在等待的图标
                    // wx.hideLoading()
                    wx.hideLoading({
                        fail: () => {},
                        success: () => {},
                        complete: (complete) => {}
                    })
                }
            }
        });
    });
};

export default service;