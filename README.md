# what-to-eat

静态微信小程序「吃点什么呢？」。菜单、菜谱、提示语全部来自远程 `data.json`，启动时拉取并写入本地缓存；离线或请求失败时使用上次缓存。

## 数据读取位置

- 数据源文件：根目录 `data.json`
- 远程地址配置：`utils/config.js` 的 `DATA_URL`
- 请求与渲染逻辑：`pages/index/index.js` 的 `loadRemoteData` / `applyData`

## 更新数据

直接修改仓库根目录的 `data.json` 并推送即可。页面支持下拉刷新远程数据。

默认地址使用 jsDelivr 托管本仓库的 `data.json`：

```text
https://cdn.jsdelivr.net/gh/zephyrdhb/what-to-eat@main/data.json
```

生产环境建议换成自己的静态托管（腾讯云 COS/OSS + CDN、Cloudflare Pages 等），并把域名加入小程序后台的 `request 合法域名`。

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
