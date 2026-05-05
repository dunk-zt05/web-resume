/* ============================================
 * scripts/main.js — JS 入口文件
 *
 * 教学点：为什么需要一个 JS 入口？
 *
 * 这是整个项目的"启动文件"，负责：
 *   1. 创建全局命名空间 App，防止变量污染全局作用域
 *   2. 按正确的顺序初始化各个模块
 *   3. 管理模块间的依赖关系
 *
 * 初始化顺序很重要：
 *   1. Theme    —— 最先初始化（决定页面视觉主题）
 *   2. Router   —— 导航、锚点滚动、汉堡菜单
 *   3. CanvasBg —— 背景粒子（依赖 Paper.js）
 *
 * DOM 就绪后初始化：
 *   4. 各组件（Carousel, VideoModal, MusicPlayer）
 *   5. 页面特有逻辑
 *
 * 全部资源加载完成后：
 *   6. Loading —— 淡出加载动画
 *     （必须最后执行，因为加载动画要等页面"真正完成"后才能隐藏。
 *       如果在 DOM ready 时就隐藏，图片/视频可能还没加载完。）
 *
 * 关于命名空间模式：
 *   在 ES Module 普及之前，这是 JS 模块化的主流做法。
 *   所有模块挂在一个全局对象 window.App 下，避免命名冲突。
 *   现代项目应使用 ES Modules（import/export）+ 打包工具。
 * ============================================ */

(function() {
    'use strict';

    // ---- 安全调用：一个模块失败不影响其他模块 ----
    function safeInit(name, fn) {
        try {
            fn();
        } catch (e) {
            // 实际项目中可以接入错误上报（如 Sentry），这里先用 console 输出
            console.error('[App] 初始化失败: ' + name, e);
        }
    }

    // ---- DOM 就绪后立即执行 ----
    $(document).ready(function() {
        // 第一阶段：核心模块
        safeInit('Theme',    function() { if (App.Theme)    App.Theme.init(); });
        safeInit('Router',   function() { if (App.Router)   App.Router.init(); });
        safeInit('CanvasBg', function() { if (App.CanvasBg) App.CanvasBg.init(); });

        // 第二阶段：组件模块
        safeInit('Carousel',    function() { if (App.Carousel)    App.Carousel.init(); });
        safeInit('VideoModal',  function() { if (App.VideoModal)  App.VideoModal.init(); });
        safeInit('MusicPlayer', function() { if (App.MusicPlayer) App.MusicPlayer.init(); });

        // 第三阶段：页面特有逻辑
        safeInit('HomePage',     function() { if (App.HomePage)     App.HomePage.init(); });
        safeInit('ProjectsPage', function() { if (App.ProjectsPage) App.ProjectsPage.init(); });
        safeInit('ResumePage',   function() { if (App.ResumePage)   App.ResumePage.init(); });
        safeInit('ContactPage',  function() { if (App.ContactPage)  App.ContactPage.init(); });
        safeInit('BlogPage',     function() { if (App.BlogPage)     App.BlogPage.init(); });
    });

    // ---- 全部资源（图片/视频等）加载完成后，隐藏加载动画 ----
    $(window).on('load', function() {
        safeInit('Loading', function() { if (App.Loading) App.Loading.init(); });
    });

})();
