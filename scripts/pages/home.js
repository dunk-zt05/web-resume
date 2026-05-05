/* ============================================
 * scripts/pages/home.js — 首页交互逻辑
 *
 * 两个板块：
 *   1. 科创50 涨幅前十 — 东方财富 API 实时数据
 *   2. 每日笔记 + 日历 — localStorage 存储 + JSON 导出
 * ============================================ */

(function(global) {
    'use strict';

    var STORAGE_KEY = 'vito-notes';
    var STOCK_API = 'https://push2.eastmoney.com/api/qt/clist/get';
    var JSONP_COUNTER = 0;

    var HomePage = {
        // 当前选中的年份和月份
        _calYear: null,
        _calMonth: null,
        _selectedDate: null,

        init: function() {
            this._fetchStockData();
            this._initNotes();      // 先初始化笔记（设定 _selectedDate）
            this._initCalendar();   // 再渲染日历（此时 _selectedDate 已确定）
        },

        // ============================================
        // 板块1：科创50 股票（JSONP 方式，兼容 file:// 协议）
        // ============================================
        _fetchStockData: function() {
            var self = this;
            var loadingEl = document.getElementById('stockPanel').querySelector('.stock-loading');
            var tableEl = document.getElementById('stockTable');
            var bodyEl = document.getElementById('stockBody');
            var errorEl = document.getElementById('stockError');
            var updateEl = document.getElementById('stockUpdate');

            // 生成唯一回调名
            var cbName = '_stockCb' + (++JSONP_COUNTER) + '_' + Date.now();

            // 超时处理
            var timeoutId = setTimeout(function() {
                cleanup();
                loadingEl.style.display = 'none';
                errorEl.textContent = '数据加载超时，请检查网络连接';
                errorEl.style.display = 'block';
            }, 10000);

            function cleanup() {
                clearTimeout(timeoutId);
                delete window[cbName];
                var script = document.getElementById(cbName);
                if (script) script.parentNode.removeChild(script);
            }

            window[cbName] = function(json) {
                cleanup();
                loadingEl.style.display = 'none';

                if (!json.data || !json.data.diff) {
                    errorEl.textContent = '暂无数据（非交易时段）';
                    errorEl.style.display = 'block';
                    self._showUpdateTime(updateEl);
                    return;
                }

                var rows = '';
                json.data.diff.forEach(function(stock) {
                    var name = stock.f14 || '--';
                    var code = stock.f12 || '--';
                    var price = stock.f2 != null ? stock.f2.toFixed(2) : '--';
                    var pct = stock.f3 != null ? stock.f3 : 0;
                    var pctStr = (pct > 0 ? '+' : '') + pct.toFixed(2) + '%';
                    var cls = pct >= 0 ? 'stock-up' : 'stock-down';

                    rows += '<tr>' +
                        '<td>' + self._escape(name) + '</td>' +
                        '<td class="stock-code">' + code + '</td>' +
                        '<td>' + price + '</td>' +
                        '<td class="' + cls + '">' + pctStr + '</td>' +
                        '</tr>';
                });

                bodyEl.innerHTML = rows;
                tableEl.style.display = 'table';
                self._showUpdateTime(updateEl);
            };

            // 注入 script 标签
            var script = document.createElement('script');
            script.id = cbName;
            script.src = STOCK_API + '?pn=1&pz=10&po=1&np=1&fltt=2&invt=2' +
                '&fid=f3&fs=m:1+t:23' +
                '&fields=f2,f3,f4,f12,f14' +
                '&cb=' + cbName;
            script.onerror = function() {
                cleanup();
                loadingEl.style.display = 'none';
                errorEl.textContent = '数据加载失败，请检查网络连接';
                errorEl.style.display = 'block';
            };
            document.head.appendChild(script);
        },

        _showUpdateTime: function(el) {
            var now = new Date();
            var ts = now.getFullYear() + '-' +
                String(now.getMonth() + 1).padStart(2, '0') + '-' +
                String(now.getDate()).padStart(2, '0') + ' ' +
                String(now.getHours()).padStart(2, '0') + ':' +
                String(now.getMinutes()).padStart(2, '0') + ':' +
                String(now.getSeconds()).padStart(2, '0');
            el.textContent = '更新时间: ' + ts;
        },

        _escape: function(str) {
            var div = document.createElement('div');
            div.appendChild(document.createTextNode(str));
            return div.innerHTML;
        },

        // ============================================
        // 板块2：日历 + 笔记
        // ============================================
        _initCalendar: function() {
            var self = this;
            var now = new Date();
            this._calYear = now.getFullYear();
            this._calMonth = now.getMonth() + 1;

            document.getElementById('calPrev').addEventListener('click', function() {
                self._changeMonth(-1);
            });
            document.getElementById('calNext').addEventListener('click', function() {
                self._changeMonth(1);
            });

            this._renderCalendar();
        },

        _changeMonth: function(delta) {
            this._calMonth += delta;
            if (this._calMonth > 12) {
                this._calMonth = 1;
                this._calYear++;
            } else if (this._calMonth < 1) {
                this._calMonth = 12;
                this._calYear--;
            }
            this._renderCalendar();
        },

        _renderCalendar: function() {
            var self = this;
            var grid = document.getElementById('calGrid');
            var title = document.getElementById('calTitle');

            title.textContent = this._calYear + '年' + this._calMonth + '月';

            var firstDay = new Date(this._calYear, this._calMonth - 1, 1).getDay();
            var daysInMonth = new Date(this._calYear, this._calMonth, 0).getDate();
            var notes = this._loadNotes();

            var today = new Date();
            var todayStr = today.getFullYear() + '-' +
                String(today.getMonth() + 1).padStart(2, '0') + '-' +
                String(today.getDate()).padStart(2, '0');

            var html = '';

            // 填充上个月的空白格
            for (var i = 0; i < firstDay; i++) {
                html += '<div class="calendar-day other-month"></div>';
            }

            // 本月每一天
            for (var d = 1; d <= daysInMonth; d++) {
                var dateStr = this._calYear + '-' +
                    String(this._calMonth).padStart(2, '0') + '-' +
                    String(d).padStart(2, '0');
                var hasNote = notes[dateStr] && notes[dateStr].trim() !== '';

                var cls = 'calendar-day';
                if (dateStr === todayStr) cls += ' today';
                if (dateStr === this._selectedDate) cls += ' selected';

                html += '<div class="' + cls + '" data-date="' + dateStr + '">' +
                    '<span>' + d + '</span>' +
                    '<div class="note-dot ' + (hasNote ? 'has-note' : 'no-note') + '"></div>' +
                    '</div>';
            }

            grid.innerHTML = html;

            // 绑定日期点击
            grid.querySelectorAll('.calendar-day:not(.other-month)').forEach(function(el) {
                el.addEventListener('click', function() {
                    var date = this.getAttribute('data-date');
                    self._selectedDate = date;
                    self._renderCalendar();
                    self._loadNoteForDate(date);
                });
            });
        },

        // ============================================
        // 笔记逻辑
        // ============================================
        _initNotes: function() {
            var self = this;

            // 如果 localStorage 为空，尝试从初始 JSON 文件导入
            if (!localStorage.getItem(STORAGE_KEY)) {
                this._loadSeedNotes();
            }

            // 默认选中今天
            var today = new Date();
            var todayStr = today.getFullYear() + '-' +
                String(today.getMonth() + 1).padStart(2, '0') + '-' +
                String(today.getDate()).padStart(2, '0');
            this._selectedDate = todayStr;
            this._loadNoteForDate(todayStr);

            // 保存按钮
            document.getElementById('noteSave').addEventListener('click', function() {
                self._saveCurrentNote();
            });

            // 导出按钮
            document.getElementById('noteExport').addEventListener('click', function() {
                self._exportNotes();
            });
        },

        _loadSeedNotes: function() {
            var self = this;
            // 尝试加载 data/notes.json 作为初始数据
            fetch('../data/notes.json')
                .then(function(res) { return res.json(); })
                .then(function(json) {
                    if (Object.keys(json).length > 0) {
                        localStorage.setItem(STORAGE_KEY, JSON.stringify(json));
                    }
                })
                .catch(function() {
                    // 文件不存在或无数据，忽略
                });
        },

        _loadNotes: function() {
            try {
                return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
            } catch (e) {
                return {};
            }
        },

        _saveNotes: function(notes) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
        },

        _loadNoteForDate: function(dateStr) {
            var notes = this._loadNotes();
            var content = notes[dateStr] || '';

            document.getElementById('noteDate').textContent = dateStr;
            document.getElementById('noteText').value = content;
        },

        _saveCurrentNote: function() {
            if (!this._selectedDate) return;

            var text = document.getElementById('noteText').value;
            var notes = this._loadNotes();

            if (text.trim() === '') {
                delete notes[this._selectedDate];
            } else {
                notes[this._selectedDate] = text;
            }

            this._saveNotes(notes);
            this._renderCalendar();

            // 轻提示
            var saveBtn = document.getElementById('noteSave');
            var originalText = saveBtn.textContent;
            saveBtn.textContent = '已保存!';
            saveBtn.style.opacity = '0.7';
            setTimeout(function() {
                saveBtn.textContent = originalText;
                saveBtn.style.opacity = '';
            }, 1200);
        },

        _exportNotes: function() {
            var notes = this._loadNotes();
            var jsonStr = JSON.stringify(notes, null, 2);
            var blob = new Blob([jsonStr], { type: 'application/json' });
            var url = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = url;
            a.download = 'notes-' + this._calYear + '-' +
                String(this._calMonth).padStart(2, '0') + '.json';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
    };

    global.App = global.App || {};
    global.App.HomePage = HomePage;

})(window);
