# wfll_FrontEnd

静态微信小程序「吃点什么呢？」。菜单、菜谱、提示语不再依赖后端接口，启动时从远程 `data.json` 加载，失败时回退到本地内置数据。

## 远程数据

- 远程地址配置在 `utils/config.js` 的 `DATA_URL`
- 默认使用 jsDelivr 托管本仓库的 `data.json`
- 修改仓库根目录 `data.json` 并推送即可更新菜单/菜谱/提示语
- 生产环境建议替换为自己的静态托管（腾讯云 COS/OSS + CDN、Cloudflare Pages 等），并把域名加入小程序后台的 `request 合法域名`
- 页面支持下拉刷新远程数据；请求失败会继续使用本地缓存或 `data/*.js` 默认数据

## 数据结构

```json
{
  "version": 1,
  "menu_list": [
    { "id": 0, "menu_name": "菜谱版", "table_name": "menu", "disabled": 1 }
  ],
  "menus": {
    "menu": [
      { "id": 0, "name": "酸辣土豆丝" }
    ]
  },
  "tips": [
    { "id": 0, "tips": "别再按啦 快决定" }
  ]
}
```
