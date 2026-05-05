# 03 - CSS 架构分层详解

## 为什么 CSS 需要架构？

原项目的 `base.css` 有 842 行，混合了：
- body 基础样式
- 导航栏样式
- 卡片样式
- 加载动画
- 音乐播放器
- 汉堡菜单
- 响应式断点

当你要改"卡片的圆角"时，你需要在这个 842 行的文件中找到对应的代码块。这就是没有架构的痛苦。

## 五层架构

### L1: 基础层（Base）

**问自己**："如果我从零开始新建一个网站，最先需要什么？"

答案：
1. `reset.css` — 统一浏览器默认样式
2. `variables.css` — 定义颜色、间距、字号等设计令牌
3. `typography.css` — 排版基础（字体、行高、字间距）

**关键原则**：基础层不包含任何具体组件的样式。

### L2: 布局层（Layout）

**问自己**："页面的骨架是什么？元素怎么排列？"

答案：
1. `grid.css` — 页面整体布局（两栏、三栏、网格）
2. `header.css` — 顶部固定导航栏
3. `footer.css` — 底部

**关键原则**：布局层只关心"元素放在哪"，不关心"元素长什么样"。

### L3: 组件层（Components）

**问自己**："哪些 UI 块是可以在多个页面复用的？"

答案：导航菜单、卡片、按钮、加载动画、主题开关、侧边栏名片、技能进度条、时间线。

**关键原则**：每个组件一个文件，组件之间互相独立。

### L4: 页面层（Pages）

**问自己**："哪些样式只属于某一个页面？"

答案：首页的统计卡片排列方式、博客的标签筛选布局、联系页的表单样式。

**关键原则**：页面样式不应该影响其他页面。

### L5: 主题层（Themes）

**问自己**："如果我要支持亮/暗模式，怎么实现？"

答案：
- `dark.css` — 暗色主题变量（默认）
- `light.css` — 亮色主题变量覆盖

**关键原则**：主题层只覆盖变量，不写重复的布局/组件代码。

## 对比：原项目 vs 新项目

### 原项目的做法（不好）

```css
/* base.css 中的代码，混合了各种关注点 */
body, html { ... }
.header { ... }
.me-card { ... }
.lodding-wrap { ... }
.music-wrap { ... }
@media screen and (max-width: 950px) { ... }
```

### 新项目的做法（好）

```css
/* main.css — 只有一个入口文件 */
@import url("base/reset.css");       /* 1. 先重置 */
@import url("base/variables.css");   /* 2. 定义变量 */
@import url("base/typography.css");  /* 3. 排版 */
@import url("layout/grid.css");      /* 4. 布局 */
@import url("layout/header.css");
@import url("components/card.css");  /* 5. 组件 */
@import url("components/button.css");
@import url("pages/home.css");       /* 6. 页面 */
@import url("themes/light.css");     /* 7. 主题 */
```

## 核心心智模型

每次写 CSS 时问自己三个问题：

1. **这是全局基础**吗？→ L1 base/
2. **这可以复用**吗？→ L3 components/
3. **这只属于一个页面**吗？→ L4 pages/

如果回答不上来，先放在 L3 components/ —— 因为最终你可能会在其他地方用到它。

## 注意：@import 的性能

CSS 的 `@import` 会阻塞渲染（浏览器要等所有 @import 加载完才能渲染页面）。

**学习阶段**用 `@import` 是为了展示分层结构。

**生产环境**应该使用 Vite、Webpack 等构建工具将所有 CSS 合并为一个文件。本项目注释中也暗示了这一点。
