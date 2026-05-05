/* ============================================
 * scripts/pages/contact.js — 联系页交互逻辑
 *
 * 教学点：关注点分离
 *   原项目将表单提交逻辑内联在 HTML 的 onclick 中。
 *   现在移到独立的 JS 文件，用事件绑定替代内联事件。
 * ============================================ */

(function(global) {
    'use strict';

    var ContactPage = {
        init: function() {
            this._bindFormSubmit();
        },

        /**
         * 表单提交处理
         */
        _bindFormSubmit: function() {
            $('#sendMessageBtn').on('click', function() {
                var name = $('#contactName').val().trim();
                var email = $('#contactEmail').val().trim();
                var message = $('#contactMessage').val().trim();

                if (!name || !email || !message) {
                    alert('请填写完整的留言信息');
                    return;
                }

                // 教学提示：实际项目中这里应该发 AJAX 请求
                // 原项目使用 mailto 协议，这里保留简单实现
                var mailto = 'Mailto:1457321681@qq.com'
                    + '?Subject=' + encodeURIComponent('来自 ' + name + ' 的留言')
                    + '&Body=' + encodeURIComponent(
                        '姓名：' + name + '\n'
                        + '邮箱：' + email + '\n'
                        + '留言：' + message
                    );

                window.location.href = mailto;
            });
        }
    };

    global.App = global.App || {};
    global.App.ContactPage = ContactPage;

})(window);
