/* ============================================
 * scripts/pages/resume.js — 简历页交互逻辑
 *
 * 教学点：关注点分离
 *   原项目将技能进度条宽度的设置写在 HTML 的内联 <script> 中。
 *   现在移到独立的 JS 文件，HTML 保持纯净。
 *
 *   进度条宽度通过 data-width 属性读取，而不是硬编码在 JS 中。
 *   这样修改百分比时只需改 HTML 属性，不需要改 JS 代码。
 * ============================================ */

(function(global) {
    'use strict';

    var ResumePage = {
        init: function() {
            this._animateSkillBars();
        },

        /**
         * 技能进度条动画
         * 从 data-width 属性读取目标宽度，然后动画过渡到目标值
         */
        _animateSkillBars: function() {
            var $progressBars = $('.progress > span');

            // 页面加载后延迟一点触发动画（等 DOM 就绪）
            setTimeout(function() {
                $progressBars.each(function() {
                    var targetWidth = $(this).data('width');
                    if (targetWidth) {
                        $(this).css('width', targetWidth + '%');
                    }
                });
            }, 300);
        }
    };

    global.App = global.App || {};
    global.App.ResumePage = ResumePage;

})(window);
