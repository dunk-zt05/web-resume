/* ============================================
 * scripts/components/music-player.js — 音乐播放器组件
 *
 * 教学点：单一职责 — 只处理背景音乐的播放和暂停。
 *
 * 交互：点击右下角圆形按钮，切换播放/暂停。
 *   播放时按钮有脉冲动画 + 高亮色。
 *   暂停时恢复灰色静态状态。
 * ============================================ */

(function(global) {
    'use strict';

    var MusicPlayer = {
        init: function() {
            this._bindEvents();
        },

        _bindEvents: function() {
            var audio = document.getElementById('bgMusic');
            var btn = document.getElementById('musicBtn');

            if (!audio || !btn) return;

            btn.addEventListener('click', function() {
                if (audio.paused) {
                    audio.play().then(function() {
                        btn.classList.add('playing');
                        btn.setAttribute('title', '暂停音乐');
                    }).catch(function() {
                        // 浏览器可能阻止自动播放，静默处理
                    });
                } else {
                    audio.pause();
                    btn.classList.remove('playing');
                    btn.setAttribute('title', '播放音乐');
                }
            });
        }
    };

    global.App = global.App || {};
    global.App.MusicPlayer = MusicPlayer;

})(window);
