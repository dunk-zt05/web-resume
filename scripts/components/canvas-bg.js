/* ============================================
 * scripts/components/canvas-bg.js — 星空粒子背景
 *
 * 基于 Paper.js 的星空粒子动画。
 * 从原项目的 js/canvas.js 移植而来。
 *
 * 教学点：原文件名是 canvas.js，含义不明确。
 *   现在命名为 canvas-bg.js，清楚地表明它是背景动画。
 * ============================================ */

(function(global) {
    'use strict';

    var CanvasBg = {
        init: function() {
            // Paper.js 需要挂载到 canvas 元素上
            // 如果 Paper.js 未加载或 canvas 不存在，静默跳过
            if (typeof paper === 'undefined') return;

            var canvas = document.getElementById('triangle-lost-in-space');
            if (!canvas) return;

            paper.setup(canvas);

            // 创建中心"飞船"三角形
            var triangle = new paper.Path.RegularPolygon(
                new paper.Point(paper.view.center.x, paper.view.center.y),
                3,
                15
            );
            triangle.fillColor = '#ff8181';
            triangle.opacity = 0.6;

            // 创建 50 个星星
            var stars = [];
            for (var i = 0; i < 50; i++) {
                var star = new paper.Path.Circle({
                    center: paper.Point.random().multiply(paper.view.size),
                    radius: Math.random() * 2 + 1,
                    fillColor: '#ffffff'
                });
                star.opacity = Math.random() * 0.5 + 0.3;
                star.velocity = new paper.Point(
                    (Math.random() - 0.5) * 0.5,
                    (Math.random() - 0.5) * 0.5
                );
                stars.push(star);
            }

            // 鼠标视差效果
            var mousePos = paper.view.center.clone();
            paper.view.onMouseMove = function(event) {
                mousePos = event.point.clone();
            };

            // 动画循环
            paper.view.onFrame = function() {
                // 三角形跟随鼠标轻微移动
                var offset = mousePos.subtract(paper.view.center).divide(20);
                triangle.position = paper.view.center.add(offset);

                // 星星漂移
                for (var j = 0; j < stars.length; j++) {
                    stars[j].position = stars[j].position.add(stars[j].velocity);

                    // 边界环绕
                    if (stars[j].position.x < 0) stars[j].position.x = paper.view.size.width;
                    if (stars[j].position.x > paper.view.size.width) stars[j].position.x = 0;
                    if (stars[j].position.y < 0) stars[j].position.y = paper.view.size.height;
                    if (stars[j].position.y > paper.view.size.height) stars[j].position.y = 0;
                }
            };
        }
    };

    global.App = global.App || {};
    global.App.CanvasBg = CanvasBg;

})(window);
