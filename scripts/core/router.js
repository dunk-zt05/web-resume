/* ============================================
 * scripts/core/router.js — 导航与路由模块
 *
 * 教学点：职责分离
 *   将导航激活状态管理、锚点滚动、汉堡菜单
 *   从 base.js 中独立出来。
 *
 * 包含三个功能：
 *   1. 锚点导航平滑滚动
 *   2. 汉堡菜单展开/收起
 *   3. 侧边栏卡片滚动吸附
 * ============================================ */

(function(global) {
    'use strict';

    var Router = {
        init: function() {
            this._bindNavClicks();
            this._bindHamburgerMenu();
            this._bindScrollSpy();
        },

        /**
         * 锚点导航平滑滚动
         */
        _bindNavClicks: function() {
            $('.navbtn').on('click touch', function() {
                var target = $($(this).attr('href'));
                if (target.length) {
                    $('html,body').animate({
                        scrollTop: target.offset().top - 100
                    }, 500);
                }
                return false;
            });
        },

        /**
         * 汉堡菜单（移动端）
         */
        _bindHamburgerMenu: function() {
            $('#minmenu').on('click', function() {
                var isActive = $(this).hasClass('active');
                if (isActive) {
                    $(this).removeClass('active');
                    $('.menu_list').removeClass('active');
                } else {
                    $(this).addClass('active');
                    $('.menu_list').addClass('active');
                }
            });
        },

        /**
         * 侧边栏卡片滚动吸附
         * 当页面滚动超过卡片位置时，将其固定在屏幕中央
         */
        _bindScrollSpy: function() {
            var $card = $('#mycard');
            if (!$card.length) return;

            var cardTop = $card.offset().top;

            window.addEventListener('scroll', function() {
                var scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
                if (scrollTop > cardTop) {
                    $card.addClass('scroll');
                } else {
                    $card.removeClass('scroll');
                }
            });
        }
    };

    global.App = global.App || {};
    global.App.Router = Router;

})(window);
