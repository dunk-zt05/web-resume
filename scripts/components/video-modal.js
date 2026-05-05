/* ============================================
 * scripts/components/video-modal.js — 视频弹窗组件
 *
 * 教学点：从 index1.js 中提取的视频弹窗逻辑。
 *   单一职责：只处理视频弹窗的打开和关闭。
 * ============================================ */

(function(global) {
    'use strict';

    var VideoModal = {
        init: function() {
            this._bindEvents();
        },

        _bindEvents: function() {
            var $overlay = $('#zhezhao');
            var $video = $('#videoResumeC');

            // 点击播放按钮，打开弹窗并播放视频
            $('#playbuttom').on('click', function() {
                $overlay.addClass('active');
                if ($video.length) {
                    $video[0].play();
                }
            });

            // 点击关闭按钮，关闭弹窗并暂停视频
            $('#zhezhaoClose').on('click', function() {
                if ($overlay.hasClass('active')) {
                    $overlay.removeClass('active');
                    if ($video.length) {
                        $video[0].pause();
                    }
                }
            });
        }
    };

    global.App = global.App || {};
    global.App.VideoModal = VideoModal;

})(window);
