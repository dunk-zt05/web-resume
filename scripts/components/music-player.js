/* ============================================
 * scripts/components/music-player.js — 音乐播放器组件
 *
 * 教学点：从 index1.js 中提取的音乐播放逻辑。
 *   单一职责：只处理背景音乐的播放和暂停。
 * ============================================ */

(function(global) {
    'use strict';

    var MusicPlayer = {
        init: function() {
            this._bindEvents();
        },

        _bindEvents: function() {
            var $wrap = $('#musicwrap');
            var $audio = $('#play1');

            if (!$wrap.length || !$audio.length) return;

            $wrap.on('click', function() {
                if ($wrap.hasClass('paused')) {
                    $wrap.removeClass('paused');
                    $audio[0].play();
                } else {
                    $wrap.addClass('paused');
                    $audio[0].pause();
                }
            });
        }
    };

    global.App = global.App || {};
    global.App.MusicPlayer = MusicPlayer;

})(window);
