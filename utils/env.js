const accountInfo = wx.getAccountInfoSync();
var envs = {}
// env类型
var env = ""
const baseApi = {
  // 开发版
  develop: {api_host:"https://wxapi.zephyrd.cn/",img_host:""},
  // 体验版
  trial: {api_host:"https://wxapi.zephyrd.cn/",img_host:""},
  // 正式版
  release: {api_host:"https://wxapi.zephyrd.cn/",img_host:""}
};

//当手机处于低版本的情况下,直接将地址写成开发版的
if (!accountInfo.miniProgram.envVersion) {
  // console.error("获取运行环境失败!");
  envs = {api_host:"https://wxapi.zephyrd.cn/",img_host:""}
} else {
  env = accountInfo.miniProgram.envVersion
  // console.log(env)
  // request请求baseURL
  envs = baseApi[env];
}
export default envs;