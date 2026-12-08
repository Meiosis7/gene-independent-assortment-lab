# 基因自由组合定律实验室

一生儿《高中生物一本通》· 必修 2《遗传与进化》

包含减数分裂、杂交棋盘、正推逆推三个交互模块。采用书页式布局与手机竖屏排版。“减 I 后期组合”提供“组合方式1”“组合方式2”，点击后从复制前完整重播。复制后的两条姐妹染色单体各显示一个相同基因，标记错开并用引线对应位置。图片、样式及脚本均内嵌于 `index.html`，可以直接下载后离线打开。

[公开网页](https://meiosis7.github.io/gene-independent-assortment-lab/)

## 本机预览

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

浏览器打开 http://127.0.0.1:8765/ 。

## 回归检查

```sh
node tests/replay.cjs
node tests/sister-labels.cjs
```

检查两种组合从不同播放状态重播，以及姐妹染色单体的双基因标记。
