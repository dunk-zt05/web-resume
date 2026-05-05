/* ============================================
 * scripts/components/carousel.js — 轮播组件
 *
 * 教学点：从 index1.js 中提取出来的轮播逻辑
 *   原项目将轮播、视频弹窗、音乐播放器全写在一个文件里。
 *   现在按功能拆分为独立模块。
 * ============================================ */

(function(global) {
    'use strict';

    var Carousel = {
        init: function() {
            this._bindControls();
        },

        _bindControls: function() {
            var $track = $('#carouselTrack');
            if (!$track.length) return;

            // 计算每个轮播项的宽度
            var itemWidth = parseFloat(
                $('.carousel-item').css('width').replace(/[^0-9\-]/g, '')
            ) + 7;

            var itemCount = $('.carousel-item').length;
            var maxOffset = (itemCount - 1) * itemWidth;

            // 设置轨道总宽度
            $track.css('width', itemCount * itemWidth + 'px');

            // 向左滚动
            $('#leftimg').on('click', function() {
                var transform = $track.css('transform');
                var matrix = transform.replace(/[^0-9\-,]/g, '').split(',');
                var current = parseFloat(matrix[4]) || 0;
                if (current < 0) current = -current;
                if (current >= maxOffset) return;

                var next = -(current + itemWidth);
                $track.css('transform', 'translate3d(' + next + 'px, 0, 0)');
            });

            // 向右滚动
            $('#rightimg').on('click', function() {
                var transform = $track.css('transform');
                var matrix = transform.replace(/[^0-9\-,]/g, '').split(',');
                var current = parseFloat(matrix[4]) || 0;
                if (current >= 0 || current < -maxOffset) return;

                var next = current + itemWidth;
                $track.css('transform', 'translate3d(' + next + 'px, 0, 0)');
            });
        }
    };

    global.App = global.App || {};
    global.App.Carousel = Carousel;

})(window);
