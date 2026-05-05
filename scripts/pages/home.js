/* ============================================
 * scripts/pages/home.js — 首页交互逻辑
 *
 * 教学点：页面级 JS 只包含该页面特有的交互逻辑。
 *   通用的（主题、加载、导航）放在 core/ 和 components/ 中。
 * ============================================ */

(function(global) {
    'use strict';

    var HomePage = {
        init: function() {
            // 首页目前没有需要额外初始化的独有逻辑
            // 轮播、视频弹窗、音乐播放器都由 components/ 各自管理
        }
    };

    global.App = global.App || {};
    global.App.HomePage = HomePage;

})(window);
