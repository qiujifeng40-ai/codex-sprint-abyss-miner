# 深海寻宝 · 矿工肉鸽挖矿

竖屏优先的静态网页游戏，设计视口为 390 × 844。游戏用原生 ES 模块、Canvas 2D、Web Audio 和浏览器本地存储实现，无需安装前端依赖或执行构建。

## 本地运行和部署

在此目录运行以下命令，用浏览器打开 [本地游戏](http://127.0.0.1:8080/)。

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

GitHub Pages 的发布目录只需包含 `index.html`、`style.css`、`game.js`、`icon.png` 和完整的 `js/` 目录。保留文件间的相对位置即可部署到任意子路径。模块版通过 HTTP 或 HTTPS 加载。所有画面均在本地绘制，浏览器标签图标也由潜艇的 Canvas 图稿导出。

## 操作

| 动作 | 手机或鼠标 | 键盘 |
| --- | --- | --- |
| 发射抓钩 | 在摆动时轻点画面 | 空格、↓ |
| 丢弃钩上重物 | 回拉时按「爆破炸药」 | B |
| 暂停和继续 | 点击右上角暂停按钮 | Esc、P |
| 切换声音 | 点击扬声器 | 聚焦按钮后按 Enter |

每潜初始氧气为 45 秒。空钩中断连击，第 2 至第 5 次连续命中依次获得 ×1.2、×1.5、×2.0、×2.5 的倍率。每 3 连击和高价值回收各补氧 2 秒，额外氧气最多存到 60 秒。抓中红桶可连锁引爆并收取范围内的赏金。宝箱有额外金币、氧气或炸药。

氧气耗尽或清空可抓取的非岩石宝藏后进入改装商店。每次免费选一枚芯片，再用金币改装潜艇。买入耐压舱后，下一潜进入更深的地层。晶洞、遗迹和深渊的基础矿价依次为 ×1.55、×2.3、×3.4，每次下潜还会叠加潜次加成。小颗碎金与晶屑由磁吸和多爪装置收集，不影响清场。

暂停时可检查装配并保存回首页。游戏将本次进度、静音设置和历史纪录写入 `localStorage`，键名为 `abyss-miner.v1`。累计金币纪录按历次开局中最高的累计毛收入计算，购买改装只扣可用余额。重新开局保留历史纪录。浏览器禁用本地存储时，仍可在当前页面游玩。

## 验收

```sh
node verify.mjs
node --test tests/simulation.mjs
node verify.mjs --full
```

- 默认验收脚本自行启动临时静态服务，使用 `/workspace/exp-pal3-codex-test/node_modules/playwright-core` 和 `/usr/bin/google-chrome`，在子路径下以 390 × 844、2 倍像素密度测试。真实点击和按键产生收益，再验证装配、购买、下一潜和存档。脚本结束后自动关闭浏览器和服务。
- `screenshots/01-title.png`、`02-gameplay.png`、`03-shop.png` 分别记录首页、载矿回拉和改装商店。矿点、宝箱掉落及芯片每轮随机。
- `tests/simulation.mjs` 用固定种子测试物理、奖励、装配和场地边界。只依赖 Node.js 内置模块，本次验证使用 Node.js 24.24.0。
- `--full` 还会执行自然倒计时、尺寸切换和四层实玩。可单独指定 `--timer` 或 `--layers`。
- 只有在本机回环地址且网址带有 `?verify=1` 时才提供 `window.__ABYSS_DEBUG__`。它只能读取状态副本和结算当前潜次。普通入口和 GitHub Pages 均不暴露该接口。

## 文件分工

| 文件 | 职责 |
| --- | --- |
| `index.html`、`style.css`、`game.js` | 界面、视口适配、输入、存档和主循环 |
| `js/catalog.js`、`js/dive.js` | 地层配置、随机矿场、物理、经济与商店逻辑 |
| `js/ocean.js`、`js/reef.js`、`js/home.js`、`js/logo.js` | 水域、地貌与手绘标题 |
| `js/paint.js`、`js/treasure.js`、`js/vessel.js`、`js/icons.js` | Canvas 绘图、缓存、矿物、潜艇和图标 |
| `js/renderer.js`、`js/effects.js`、`js/interface.js`、`js/audio.js` | 回拉、粒子、仪表、改装界面和合成音效 |
