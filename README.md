# 志五的赚钱搭子 · my-site

纯静态落地页：免费额度/羊毛 + 技术笔记 + 微信群活码 + 跳转店铺下单。
无框架、无后端、无数据库，0 元托管。

## 已完成

- `index.html` 首页：首屏说明 + 看羊毛/进店下单/加群三个按钮，羊毛筛选、博客手风琴展开、主备店跳转。
- `join.html` 加群页：固定群码图、本地近似计数、7 天到期提醒、失效兜底说明。
- `js/config.js`：站点名、主店/备用店链接、群码图路径与有效期，全部集中在这一个文件。
- `js/deals-data.js`：羊毛条目（目前 2 条示例，待替换真实条目）。
- `js/posts-data.js`：技术笔记（目前 2 条示例，待替换真实文章）。
- `css/style.css`：手机优先响应式，375px / 1440px 两套布局。

## 仓库状态

- 仓库：https://github.com/yangzhisheng594-ux/my-site
- 站点代码已推送 main 分支。
- 尚未开启 GitHub Pages：需要本人在仓库 Settings → Pages → Source 选 main 分支、根目录 `/`，保存；等 1–2 分钟得到 `https://yangzhisheng594-ux.github.io/my-site/`。

## 你本人要做的步骤（按顺序）

### 1. 本地预览（可选，先看效果）

在 `my-site/` 文件夹里打开终端，运行：

```
python3 -m http.server 8000
```

浏览器打开 `http://localhost:8000`，手机宽度和电脑宽度各看一遍。看完按 Ctrl+C 停服务。

### 2. 填配置（改 `js/config.js`）

- `group.qrImage`：把真实群码图片放进 `assets/`，文件名保持 `group-qr-placeholder.svg` 不变，或改成你的文件名并同步改这里。
- `group.qrExpiresAt`：填群码有效期，格式 `YYYY-MM-DD`；不填页面会一直提示"未填写"。
- `shop.active`：`"primary"` 走主店，`"backup"` 走备用店，改一个词即可切换。
- 主店、备用店链接已按原文写好，不要动参数。

### 3. 补真实内容

- 羊毛：在 `js/deals-data.js` 复制一条示例对象，改标题、摘要、官方来源链接、核验日期、有效期；每条真实条目必须有官方来源链接和核验日期，不写"稳赚/保证"。
- 博客：在 `js/posts-data.js` 复制一条示例，改标题、日期、标签、正文段落。

### 4. 开启 Pages（本人操作）

1. 仓库 Settings → Pages → Source 选 `main` 分支、根目录 `/`，保存。
2. 等 1–2 分钟，得到 `https://yangzhisheng594-ux.github.io/my-site/`。
3. 把这个网址放到抖音简介、小红书简介、公众号文末。

备选托管：Netlify 拖入文件夹；Cloudflare Pages 连接仓库。

### 5. 上线后自检

- 手机微信打开网址：首屏 3 秒看懂"这站干嘛、点哪"。
- 点"进店下单"跳到正确店铺；切 `shop.active` 后刷新确认切换生效。
- 点"加微信群"能看到群码图，到期提醒正常。
- 羊毛卡片的官方来源链接能打开。

## 日常更新

- 换羊毛/博客：只改 `js/deals-data.js` 或 `js/posts-data.js`，重新推送，页面自动更新。
- 换群码：替换 `assets/` 里的图片、改 `config.js` 里的有效期，重新部署。
- 换店铺：只改 `config.js` 的 `shop.active`。

## 未实现（直说）

- 没有真实群码、真实羊毛、真实博客，目前全是占位/示例。
- Pages 尚未开启，还没有可访问网址。
- 群人数是浏览器本地近似计数，读不到真实群人数；没有评论、登录、表单收集。
- 不做代充、密钥转售、接口中转、批量注册、金币换算力、抽奖返现、拉人头分销。
