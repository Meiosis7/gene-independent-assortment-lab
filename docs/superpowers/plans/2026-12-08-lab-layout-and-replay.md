# 自由组合实验室布局与重播 Implementation Plan

**Goal:** 重做页面的信息层次与响应式视觉；组合按钮从复制前重播完整过程，复制后的两条姐妹染色单体各有一个相同基因标记。

**Architecture:** 保持单文件离线 HTML 与现有 SVG 分裂模型。更新展示结构、响应式样式和播放入口，保留杂交与推演计算。

**Tech Stack:** HTML、CSS、原生 JavaScript、SVG、Node.js 回归检查、GitHub Pages。

## Global Constraints

- 保留一生儿《高中生物一本通》与必修2标识，不恢复教材章节栏。
- 保留现有公开 GitHub Pages 地址。
- 不以隐藏姐妹染色单体的基因标记解决重叠。
- 组合按钮从复制前开始完整播放，不跳到后期。

### Task 1: 组合重播与双基因标记

**Files:** `index.html`；临时回归检查 `/private/tmp/assortment-replay-check.cjs` 与 `/private/tmp/assortment-sister-label-check.cjs`。

- [x] 运行旧实现的重播检查并确认失败。
- [x] 使用以下顺序更新选择入口，随后保持既有配子计算：

```js
pauseMei();
cancelTween();
tweenQueue = null;
orient = o;
setTime(0);
playMei();
```

- [x] 检查两种选择在初期、中期、后期和播放结束时都回到 0 并开始播放。
- [x] 运行双标记回归检查：`node /private/tmp/assortment-sister-label-check.cjs index.html`。

### Task 2: 页面呈现

**Files:** `index.html`。

- [x] 重排为书名栏、主标题、三个模块导航、主要动画与观察侧栏。
- [x] 侧栏按本步讲解、定律实质、配子结果排列；图内小字改为独立说明与图例。
- [x] 桌面双栏、平板与手机自然滚动；手机控制区与阶段按钮各占独立整行。
- [x] 将原始调试轴数值从显示文案移除，保留学习进度。
- [x] 运行 JavaScript 语法与 HTML 结构检查；浏览器预览连接超时，未确认实际渲染。

### Task 3: 发布

**Files:** `README.md`、`index.html`。

- [x] 更新说明并执行 `git diff --check`。
- [ ] 提交并推送到现有 main 分支。
- [ ] 等待 GitHub Pages 部署成功，HTTP 检查正式入口并逐字节比对本地版本。
