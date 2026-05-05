/* ============================================
 * scripts/core/loading.js — 页面加载动画模块
 *
 * 教学点：从 base.js 的混杂代码中提取单一功能
 *   原项目的 base.js 包含了主题切换、导航、滚动、
 *   加载动画等多种职责，现在拆分为独立模块。
 *
 * 职责：页面加载完成后，淡出并隐藏加载动画。
 * ============================================ */

(function(global) {
    'use strict';

    var Loading = {
        init: function() {
            var $loading = $('.lodding-wrap');
            var opacity = parseFloat($loading.css('opacity')) || 1;
            var timer = null;

            timer = setInterval(function() {
                opacity -= 0.1;
                $loading.css('opacity', opacity);

                if (opacity <= 0) {
                    $loading.css('display', 'none');
                    clearInterval(timer);
                }
            }, 100);
        }
    };

    global.App = global.App || {};
    global.App.Loading = Loading;

})(window);
