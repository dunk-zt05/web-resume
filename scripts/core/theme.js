/* ============================================
 * scripts/core/theme.js — 主题切换模块
 *
 * 教学点1：单一职责原则
 *   这个模块只做一件事：管理亮/暗主题切换。
 *   不处理导航、不处理加载动画、不处理粒子背景。
 *
 * 教学点2：从 JS setProperty 到 CSS class 切换
 *   原项目：在 JS 中逐条调用 setProperty 修改 8 个 CSS 变量
 *   新项目：JS 只需切换 <html> 上的 class，
 *           所有颜色变化由 CSS 中的 .theme-light 规则自动处理
 *
 * 教学点3：状态持久化
 *   使用 sessionStorage 记住用户的选择，
 *   刷新页面后不丢失主题偏好。
 *   如果需要跨会话记住，可以用 localStorage。
 * ============================================ */

(function(global) {
    'use strict';

    var Theme = {
        /**
         * 初始化主题
         * 恢复用户上次的选择，或默认使用暗色主题
         */
        init: function() {
            var saved = sessionStorage.getItem('theme');
            var html = document.documentElement;

            if (saved === 'light') {
                html.classList.add('theme-light');
                this._syncToggle(true);  // true = 亮色模式
            } else {
                html.classList.remove('theme-light');
                this._syncToggle(false); // false = 暗色模式
            }

            this._bindEvents();
        },

        /**
         * 切换主题
         */
        toggle: function() {
            var html = document.documentElement;
            var isLight = html.classList.toggle('theme-light');

            sessionStorage.setItem('theme', isLight ? 'light' : 'dark');
            this._syncToggle(isLight);
        },

        /**
         * 同步开关按钮的外观
         * @param {boolean} isLight - 是否亮色模式
         */
        _syncToggle: function(isLight) {
            var $radio = $('#myRadio');
            var $nav = $('.navigation');

            if (isLight) {
                // 亮色模式：滑块在左边，移除 active
                $radio.removeClass('active');
                $nav.removeClass('active');
            } else {
                // 暗色模式：滑块在右边，添加 active
                $radio.addClass('active');
                $nav.addClass('active');
            }
        },

        /**
         * 绑定开关点击事件
         */
        _bindEvents: function() {
            var self = this;
            $('#myRadio').on('click', function() {
                self.toggle();
            });
        }
    };

    // 挂载到全局命名空间
    global.App = global.App || {};
    global.App.Theme = Theme;

})(window);
