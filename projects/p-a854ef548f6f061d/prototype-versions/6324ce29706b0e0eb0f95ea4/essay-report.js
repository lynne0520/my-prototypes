/* ════════════════════════════════════════════════════════════════
       essay-report.html · 班级作文报告（由学生智批报告聚合生成）
       - URL 参数：?hw= 作业 &cls= 班级 &q= 作文题 qid &role= &embed=
       - 作业含多道作文题时顶部 pill 切换；语文/英语按题目学科渲染不同模块集
       - 全部汇总数字由 rpEssayStudents() 学生级 mock 实时聚合，不手写结论
       ════════════════════════════════════════════════════════════════ */
window.rpMountEssay = function () {
    'use strict';
    /* 可重入挂载：宿主内联切换视图时先销毁上一次挂载注册的 document 级监听，避免累积；
       独立页只挂载一次，行为与旧 IIFE 完全一致 */
    if (window.__rpEssayDestroy) window.__rpEssayDestroy();
    var __cleanups = [];
    function onDoc(type, fn, opt) {
        document.addEventListener(type, fn, opt);
        __cleanups.push(function () { document.removeEventListener(type, fn, opt); });
    }
    window.__rpEssayDestroy = function () {
        __cleanups.forEach(function (f) { f(); });
        __cleanups = [];
        /* 挂 body 下的候选弹窗 / 原卷弹窗随挂载一起销毁，避免切视图后残留遮罩 */
        var xm = document.getElementById('esExcelMask');
        if (xm && xm.parentNode) xm.parentNode.removeChild(xm);
        var pm = document.getElementById('esPaperMask');
        if (pm && pm.parentNode) pm.parentNode.removeChild(pm);
        window.__rpEssayDestroy = null;
    };
        /* 参数统一读 RP_PARAMS（report-data.js）：独立页 = URL/__RPQ 解析结果；
           内联挂载 = 宿主经 rpSetParams 热设置，切题不再整页导航 */
        var HW = RP_PARAMS.hw || 'HW-0820-EN';
        var CLS = RP_PARAMS.cls || '71';
        var QS = rpEssayQuestions(HW);
        var QID = RP_PARAMS.q || (QS.length ? QS[0].qid : '');
        var QU = QS.filter(function (x) { return x.qid === QID; })[0] || QS[0];
        if (QU) QID = QU.qid;
        var C = RP_CLASSES.find(function (x) { return x.cls === CLS; });
        var STUS = QU ? rpEssayStudents(HW, QID, CLS) : [];
        var VALID = STUS.filter(function (s) { return !s.noReport; });
        var NOREP = STUS.filter(function (s) { return s.noReport; });
        /* 姓名显示开关：英语模块 5「典型错误例句」/ 模块 7「润色提升」默认不勾选（隐藏学生姓名）；
           导出壳页以 ?names=m5,m7 指定显示姓名的模块（源页渲染时按此带上 es-names-on 类） */
        var NAME_SHOW = (function () {
            var q = new URLSearchParams((typeof window.__RPQ === 'string' && window.__RPQ) ? window.__RPQ : location.search);
            var list = (q.get('names') || '').split(',');
            return { m5: list.indexOf('m5') > -1, m7: list.indexOf('m7') > -1 };
        })();
/* 模块 6「学生佳句」三类维度的归一化字典：声明置顶，任何渲染函数调用前均已赋值 */
var RP_EN_SYN_CANON = [
    { k: '倒装', re: /倒装|invers/i },
    { k: '主语从句', re: /主语从句/ },
    { k: '宾语从句', re: /宾语从句/ },
    { k: '定语从句', re: /定语从句/ },
    { k: '状语从句', re: /状语从句/ },
    { k: '强调句', re: /强调句|强调结构/ },
    { k: '虚拟语气', re: /虚拟语气/ },
    { k: '被动语态', re: /被动语态/ }
];
var RP_EN_DESC_LABEL = { action: '动作描写', psychology: '心理描写', environment: '环境描写', dialogue: '对话描写' };
var RP_EN_DESC_ORDER = ['action', 'psychology', 'environment', 'dialogue'];
/* 归一化后仍算「单词」的固定连接词：书面是短语形态，语义上是一个词 */
var RP_EN_VOCAB_SINGLE = ['in conclusion', 'in summary', 'overall'];

        /* ── 小工具 ── */
        function esc(s) { return rpEsc(s == null ? '' : s); }
        /* 转义后还原智批字段自带的 <b> 改动标注（polished_sentences 的 basic_improvement / advanced_expression） */
        function escBold(s) {
            return esc(s).replace(/&lt;b&gt;/g, '<b>').replace(/&lt;\/b&gt;/g, '</b>');
        }
/* 英语「亮点」总数 = 高级词汇 + 高分句式 + 生动描写（三类维度合计） */
function enHiN(s) {
    return s.vocab.length + s.syntax.length + ((s.descriptions && s.descriptions.length) || 0);
}
        /* 与 class/grade 同构：opt.prd / star / help / tight，序号用纯数字（1–8），与班级 / 年级报告一致 */
        function mod(id, no, title, sub, aside, body, opt) {
            opt = opt || {};
            return '<section class="mod' + (opt.nameMod ? ' es-name-mod' : '') + (opt.nameMod && opt.namesOn ? ' es-names-on' : '') + '" id="' + id + '">'
                + (opt.prd ? '<span class="prd-badge" data-prd="' + opt.prd + '" title="查看 PRD ' + opt.prd + '：' + esc(title) + '">' + opt.prd + '</span>' : '')
                + '<div class="mod-h"><span class="mod-no">' + no + '</span>'
                + '<span class="mod-title">' + esc(title) + (opt.star ? ' <span class="star">' + rpStar() + '</span>' : '') + '</span>'
                + (sub ? '<span class="mod-sub">' + esc(sub) + '</span>' : '')
                + (opt.help ? opt.help : '')
                + (aside ? '<div class="mod-aside">' + aside + '</div>' : '')
                + '</div><div class="mod-b' + (opt.tight ? ' tight' : '') + '">' + body + '</div></section>';
        }
        /* 模块头「显示学生姓名」复选框（模块 5 / 7 专用）：默认不勾选即隐藏姓名；
           控件带 no-print：进纸面与导出稿不输出（导出稿姓名状态由导出设置子选项决定） */
        function nameToggleHtml(key) {
            return '<label class="es-name-tog no-print" title="勾选后显示学生姓名">'
                + '<input type="checkbox" class="es-name-chk" data-name-mod="' + key + '"' + (NAME_SHOW[key] ? ' checked' : '') + '>'
                + '<span>显示学生姓名</span></label>';
        }
        /* KPI 卡：tip 非空时整卡可悬停 / 可聚焦，下方浮出名单明细（详见 .k-tip） */
        function kpi(lb, val, ref, cls2, tip) {
            return '<div class="kpi' + (cls2 ? ' ' + cls2 : '') + (tip ? ' kpi-tipable' : '') + '"'
                + (tip ? ' tabindex="0"' : '') + '><div class="k-lb">' + lb + '</div>'
                + '<div class="k-v">' + val + '</div><div class="k-ref">' + (ref || '') + '</div>'
                + (tip ? '<div class="k-tip">' + tip + '</div>' : '') + '</div>';
        }
        /* 指标释义小问号（中位数 / 标准差）：跟在 k-ref 数值后，hover 时由 report-data.js 的 [data-tip]
           全局浮层（.rp-chart-tip，深底白字、跟随鼠标）出说明；纯展示，无任何编辑 / 点击行为 */
        var KPI_TIPS = {
            median: '中位数：全班得分从低到高排序后的中间值。\n不受个别极端分影响，与均分对照看偏斜。',
            sd: '标准差：得分率偏离平均分的程度。\n越小越集中；越大两极分化越明显。'
        };
        function kpiQ(key) {
            var t = KPI_TIPS[key] || '';
            return '<span class="k-q" role="img" aria-label="' + esc(t) + '" data-tip="' + esc(t) + '">?</span>';
        }
        /* 名单块：sub 可选（无报告名单要标异常卷），空名单给一行说明不给空白 */
        function tipBlock(title, arr, emptyMsg, sub) {
            return '<div class="kt-b"><b class="kt-h">' + title + '（' + arr.length + ' 人）</b>'
                + '<span class="kt-l">' + (arr.length
                    ? arr.map(function (s) { return esc(s.name) + (sub ? '<i>' + sub(s) + '</i>' : ''); }).join('、')
                    : '<i class="na">' + emptyMsg + '</i>') + '</span></div>';
        }
        /* 已批/已交：副标与悬停浮层都只讲未交；无报告人数与名单不再上卡，异常卷只在明细表（m8）逐人标注 */
        function kpiSubmit(B) {
            var unsub = rpUnsubmitted(CLS);
            return kpi('已批/已交', B.n + '<small> / ' + (C ? C.total : '—') + ' 人</small>',
                '未交 <em class="k-num">' + unsub.length + '</em> 人', '',
                tipBlock('未交名单', unsub, '本班无未交学生'));
        }
        /* 最高分：姓名与分值同行（值行 = 大数字 + 姓名，标签行只留「最高分」）；
           卡底行只示最低分分值，不带任何学生名单；并列超 3 人时只列前 2 位 + 标签行「共 N 人」，悬停浮层给完整名单 */
        function kpiTop(B) {
            var tops = VALID.filter(function (s) { return s.score === B.max; });
            var names = tops.map(function (s) { return esc(s.name); });
            var shown = names.length > 3 ? names.slice(0, 2) : names;
            var lb = '<span class="k-lb-t">最高分</span>'
                + (names.length > 3 ? '<span class="k-lb-more">共 ' + names.length + ' 人</span>' : '');
            var val = '<span class="k-v-num">' + (B.max == null ? '—' : B.max) + '</span>'
                + '<span class="k-v-nm">' + (shown.length
                    ? shown.map(function (n, i) { return '<i>' + n + (i < shown.length - 1 ? '、' : '') + '</i>'; }).join('')
                    : '<i>—</i>') + '</span>';
            return kpi(lb, val,
                '最低分 <em class="k-num">' + (B.min == null ? '—' : B.min) + '</em>', 'kpi-top',
                names.length > 3
                    ? tipBlock('最高分名单 · ' + (B.max == null ? '—' : B.max) + ' 分', tops, '暂无有效卷')
                    : '');
        }
        /* 优秀率 / 及格率：两科同口径（优秀 = 得分率 ≥ 85%，及格 = 得分率 ≥ 60%），
           低分人数超预警线时整卡投 bad。抽成公共卡，避免两科各自维持一套口径 */
        function kpiRates(B) {
            var p = function (k) { return B.n ? Math.round(k / B.n * 100) : 0; };
            return kpi('优秀率', p(B.exN) + '<small>%</small>', B.exN + ' 人得分率 ≥ 85%')
                + kpi('及格率', p(B.passN) + '<small>%</small>', B.lowN + ' 人得分率 < 60% · 占 ' + p(B.lowN) + '%',
                    B.n && B.lowN / B.n * 100 > RP_CONFIG.lowWarn ? 'bad' : '');
        }
        var PALETTE = ['#2468f2', '#f59e0b', '#8b5cf6', '#10b981', '#ec4899', '#06b6d4', '#f97316', '#64748b'];

        /* ════════ 通用聚合：分数统计 ════════ */
        function aggBase(valid, full) {
            var n = valid.length;
            var scores = valid.map(function (s) { return s.score; });
            var mean = n ? Math.round(scores.reduce(function (a, v) { return a + v; }, 0) / n * 10) / 10 : null;
            var rates = valid.map(function (s) { return s.rate; });
            return {
                n: n, mean: mean,
                rateMean: mean == null ? null : Math.round(mean / full * 1000) / 10,
                max: n ? Math.max.apply(null, scores) : null,
                min: n ? Math.min.apply(null, scores) : null,
                median: rpMedian(scores),
                sd: rpSd(rates, n ? rates.reduce(function (a, v) { return a + v; }, 0) / n : 0),
                exN: valid.filter(function (s) { return s.rate >= 85; }).length,
                passN: valid.filter(function (s) { return s.rate >= 60; }).length,
                lowN: valid.filter(function (s) { return s.rate < 60; }).length
            };
        }

        /* ════════ 汇总结论：纯文本逐条单行（取消表格样式）════════
           o = { tag, headline, items:[{ n, rule, val, concl, hit }], foot }
           一行一条：判定项：结论（本次取值）；规则进标题旁「?」（rpHelp），结论随本次数据重算 */
        function conclLines(o) {
            var rows = (o.items || []).map(function (x) {
                return '<p class="es-cl-l' + (x.hit ? ' hit' : '') + '"><b>' + esc(x.n) + '</b>：'
                    + '<span class="cc">' + (x.concl == null ? '—' : x.concl) + '</span>'
                    + '<span class="cv">（' + (x.val == null ? '—' : x.val) + '）</span></p>';
            }).join('');
            return '<div class="es-cl">'
                + '<div class="es-cl-h"><span class="es-cl-tag">' + esc(o.tag || '汇总结论') + '</span><b>' + o.headline + '</b></div>'
                + rows
                + (o.foot ? '<div class="rp-note">' + o.foot + '</div>' : '')
                + '</div>';
        }

        /* ════════ 分数分段：语文按一~五类文 / 英语按第一~五档 ════════
           段数据自带学生名单（按得分降序），人数占比以饼图呈现、各档学生以表格明细呈现 */
        var SEG_EN = [
            { k: '第五档', c: '#95de64' }, { k: '第四档', c: '#8fb5fa' }, { k: '第三档', c: '#ffbf00' },
            { k: '第二档', c: '#fa8c16' }, { k: '第一档', c: '#cf1322' }, { k: '零分', c: '#c0c4cc' }
        ];
        function segData(subject, grades) {
            var meta = subject === 'en' ? SEG_EN : (grades || []).map(function (g) { return { k: g.g, c: g.color }; });
            return meta.map(function (m) {
                var stus = VALID.filter(function (s) { return s.level === m.k; })
                    .sort(function (a, b) { return b.score - a.score; });
                return { k: m.k, c: m.c, v: stus.length, stus: stus };
            });
        }
        /* 人数占比饼图：纯内联 SVG 按各档人数切分扇区（零依赖，打印 / 导出清晰），
           扇区与图例带 data-segjump，点击定位并高亮下方该档分组行；占比 ≥ 8% 的扇区内标百分比 */
        function segPieHtml(segs, denom) {
            var cx = 90, cy = 90, r = 82, acc = 0, out = '';
            segs.forEach(function (s) {
                if (!s.v) return;
                var a0 = acc / denom * Math.PI * 2, a1 = (acc + s.v) / denom * Math.PI * 2;
                var pct = Math.round(s.v / denom * 100), d;
                if (a1 - a0 >= Math.PI * 2 - 1e-4) {
                    d = 'M' + cx + ' ' + (cy - r) + 'a' + r + ' ' + r + ' 0 1 0 0.01 0Z';
                } else {
                    var x0 = (cx + r * Math.sin(a0)).toFixed(2), y0 = (cy - r * Math.cos(a0)).toFixed(2);
                    var x1 = (cx + r * Math.sin(a1)).toFixed(2), y1 = (cy - r * Math.cos(a1)).toFixed(2);
                    var la = (a1 - a0) > Math.PI ? 1 : 0;
                    d = 'M' + cx + ' ' + cy + 'L' + x0 + ' ' + y0 + 'A' + r + ' ' + r + ' 0 ' + la + ' 1 ' + x1 + ' ' + y1 + 'Z';
                }
                out += '<path class="es-pie-s" d="' + d + '" fill="' + s.c + '" data-segjump="' + esc(s.k) + '">'
                    + '<title>' + esc(s.k) + ' · ' + s.v + ' 人 · ' + pct + '%</title></path>';
                if (pct >= 8) {
                    var mid = (a0 + a1) / 2;
                    var tx = (cx + r * 0.62 * Math.sin(mid)).toFixed(1);
                    var ty = (cy - r * 0.62 * Math.cos(mid)).toFixed(1);
                    out += '<text class="es-pie-t" x="' + tx + '" y="' + ty + '">' + pct + '%</text>';
                }
                acc += s.v;
            });
            return '<svg class="es-pie" viewBox="0 0 180 180" role="img" aria-label="各档位人数占比饼图">' + out + '</svg>';
        }
        /* 错误类型饼图（英语 m4）：按班级人次切分扇区，扇区内标人次（占比 ≥ 8% 才标），
           扇区 / 图例带 data-errjump，点击等价于点对应表格行 */
        function errPieHtml(list, colorOf) {
            var total = list.reduce(function (a, t) { return a + t.cnt; }, 0) || 1;
            var cx = 90, cy = 90, r = 82, acc = 0, out = '';
            list.forEach(function (t) {
                if (!t.cnt) return;
                var a0 = acc / total * Math.PI * 2, a1 = (acc + t.cnt) / total * Math.PI * 2;
                var pct = Math.round(t.cnt / total * 100), d;
                if (a1 - a0 >= Math.PI * 2 - 1e-4) {
                    d = 'M' + cx + ' ' + (cy - r) + 'a' + r + ' ' + r + ' 0 1 0 0.01 0Z';
                } else {
                    var x0 = (cx + r * Math.sin(a0)).toFixed(2), y0 = (cy - r * Math.cos(a0)).toFixed(2);
                    var x1 = (cx + r * Math.sin(a1)).toFixed(2), y1 = (cy - r * Math.cos(a1)).toFixed(2);
                    var la = (a1 - a0) > Math.PI ? 1 : 0;
                    d = 'M' + cx + ' ' + cy + 'L' + x0 + ' ' + y0 + 'A' + r + ' ' + r + ' 0 ' + la + ' 1 ' + x1 + ' ' + y1 + 'Z';
                }
                out += '<path class="es-pie-s" d="' + d + '" fill="' + colorOf(t.type) + '" data-errjump="' + esc(t.type) + '">'
                    + '<title>' + esc(t.type) + ' · 班级 ' + t.cnt + ' 人次 · ' + pct + '%</title></path>';
                if (pct >= 8) {
                    var mid = (a0 + a1) / 2;
                    var tx = (cx + r * 0.62 * Math.sin(mid)).toFixed(1);
                    var ty = (cy - r * 0.62 * Math.cos(mid)).toFixed(1);
                    out += '<text class="es-pie-t" x="' + tx + '" y="' + ty + '">' + t.cnt + '</text>';
                }
                acc += t.cnt;
            });
            return '<svg class="es-pie" viewBox="0 0 180 180" role="img" aria-label="错误类型班级人次分布饼图">' + out + '</svg>';
        }
        /* 各档学生明细表：首列为档位（同档多行合并为一个单元格 rowspan，给色点 + 档位 + 人数 · 占比），
           其右每行并排 4 名学生（姓名 / 成绩 × 4）提高密度，不再横插档位分组行；
           姓名沿用 [data-act="view"] 委托打开该生个人智批报告 */
        var SEG_TBL_PAIR = 4;
        function segTableHtml(segs, denom) {
            var rows = '';
            segs.forEach(function (s) {
                if (!s.v) return;
                var pct = Math.round(s.v / denom * 100);
                var rowN = Math.ceil(s.stus.length / SEG_TBL_PAIR);
                for (var i = 0; i < s.stus.length; i += SEG_TBL_PAIR) {
                    rows += '<tr class="es-seg-row">';
                    /* 档位单元格只在该档第一行输出，rowspan 跨满本档全部学生行 */
                    if (!i) {
                        rows += '<td class="c-lv es-seg-lv" rowspan="' + rowN + '" data-seg="' + esc(s.k) + '">'
                            + '<span class="es-seg-lv-n"><i style="background:' + s.c + '"></i>' + esc(s.k) + '</span>'
                            + '<small>' + s.v + ' 人 · ' + pct + '%</small></td>';
                    }
                    for (var c = 0; c < SEG_TBL_PAIR; c++) {
                        var st = s.stus[i + c], mid = c ? ' c-mid' : '';
                        if (st) {
                            rows += '<td class="c-nm' + mid + '"><button type="button" class="es-seg-name" data-act="view" data-name="' + esc(st.name) + '" data-num="' + esc(st.examNum) + '" data-lv="' + esc(s.k) + '"'
                                + ' title="查看 ' + esc(st.name) + ' 的个人智批报告">' + esc(st.name) + '</button></td>'
                                + '<td class="num c-sc">' + st.score + '<small> 分</small></td>';
                        } else {
                            rows += '<td class="c-nm c-blank' + mid + '"></td><td class="num c-sc c-blank"></td>';
                        }
                    }
                    rows += '</tr>';
                }
            });
            if (!rows) rows = '<tr class="es-seg-row"><td colspan="' + (2 * SEG_TBL_PAIR + 1) + '"><div class="es-empty">本次暂无学生</div></td></tr>';
            var head = '<th class="c-lv">档位</th>';
            for (var h = 0; h < SEG_TBL_PAIR; h++) {
                head += '<th class="c-nm' + (h ? ' c-mid' : '') + '">学生姓名</th><th class="num c-sc">成绩</th>';
            }
            return '<table class="tbl es-seg-tbl"><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table>';
        }

        /* ════════ 学生个人智批报告弹窗 ════════
           点击档位名单 / 明细表上的学生 → 弹窗打开该生个人智批报告。
           原型内无学生原稿扫描图与全文，左栏用该生的批注与修改记录还原，右栏为评分维度详情 */
        var EN_DIM_NAME = { content: '内容维度', language: '语言维度', structure: '结构维度' };
        var CN_DIM_NAME = { content: '内容维度', expression: '表达维度', development: '发展维度' };
        var stuMask = document.getElementById('esStuMask');

        /* 星级 / 维度评语 / 右栏 tab：与个人智批报告（report.html / report-split）同构——
           维度卡为「维度名 + 星级 + 一句评语」（星级替代分数，不再直接展示得分与满分），右栏按「智批详情 / 润色提升」分 tab */
        /* 星级 = 得分 ÷ 满分 × 5，就近凑成半星（只允许 0.5 的倍数）：小数 < 0.25 舍为整星、
           0.25~0.75 取半星、> 0.75 进一整星，正好卡在 0.25 / 0.75 边界时往高取——
           3.1→3、3.4→3.5、3.8→4、3.25→3.5、3.75→4；异常数据超满分按 5 星封顶 */
        function starHalf(got, full) {
            var v = full > 0 ? got / full * 5 : 0;
            return Math.max(0, Math.min(5, Math.round(v * 2) / 2));
        }
        /* 星级渲染：双层 ★ 文本——底层灰星定宽、上层彩星按 width 百分比裁切，天然支持半星；
           tip 为悬停说明（如「得分 15 / 满分 20」），星级本身不再直接展示数字 */
        function starHtml(v, color, cls, tip) {
            return '<span' + (cls ? ' class="' + cls + '"' : '') + (tip ? ' title="' + esc(tip) + '"' : '') + '>'
                + '<span class="stars"><span class="stars-bg">★★★★★</span>'
                + '<span class="stars-fg" style="width:' + (v * 20) + '%;color:' + color + '">★★★★★</span>'
                + '</span></span>';
        }
        /* 维度星级分层名单（模块 3，两科共用）：名单档位按整星分档（星级 = round(维度得分 ÷ 维度满分 × 5)，
           比卡头 / 弹窗卡的半星口径粗一档）；五档完整列出（无学生的档显示 0 人），
           每档列出该档学生（按总分降序），超 8 人显示前 8 位 + 总人数，悬停看全部 */
        function dimStarRows(k) {
            var out = '', star, i, stars, list, names;
            for (star = 5; star >= 1; star--) {
                list = VALID.filter(function (s) {
                    return s.dimFull[k] > 0 && Math.round(s.dims[k] / s.dimFull[k] * 5) === star;
                }).sort(function (a, b) { return b.score - a.score; });
                stars = '';
                for (i = 0; i < 5; i++) stars += i < star ? '★' : '☆';
                names = list.map(function (s) { return s.name; });
                out += '<div class="cn-star-row' + (list.length ? '' : ' is-empty') + '">'
                    + '<span class="cn-star-n">' + stars + '</span>'
                    + '<span class="cn-star-c">' + list.length + ' 人</span>'
                    + '<span class="cn-star-ls" title="' + esc(names.join('、')) + '">'
                    + (list.length ? esc(names.slice(0, 8).join('、')) + (names.length > 8 ? ' 等 ' + names.length + ' 人' : '') : '—')
                    + '</span></div>';
            }
            return out;
        }
        /* 原型无 dimension_comments 字段（真实报告由模型生成）：该生建议中同维度条目优先，
           无对应条目时按该维度得分率三档取一句 */
        var EN_DIM_SAY = {
            content: ['要点齐全，身份与语气贴合写作任务', '要点基本覆盖，个别细节展开不足', '要点覆盖不全，缺少具体事例支撑'],
            language: ['词汇与句式丰富，语法错误少，表达地道', '表达基本准确，存在少量语法与搭配问题', '语法错误较密集，影响表达准确性'],
            structure: ['衔接自然，段落层次清晰，收束有力', '有基本衔接词，段落划分可更清楚', '缺少衔接词，整体成段、层次不清']
        };
        function enDimSay(k, rate, sugg) {
            var hit = sugg.filter(function (g) { return g.category === k; })[0];
            if (hit) return hit.content;
            return EN_DIM_SAY[k][rate >= 85 ? 0 : rate >= 65 ? 1 : 2];
        }
        function stuTabs(defs) {
            var bar = defs.map(function (d, i) {
                return '<button type="button" class="es-stu-tab' + (i ? '' : ' on') + '" data-stab="' + d.k + '">' + d.n + '</button>';
            }).join('');
            var panes = defs.map(function (d, i) {
                return '<div class="es-stu-pane' + (i ? '' : ' on') + '" data-pane="' + d.k + '">' + d.body + '</div>';
            }).join('');
            return '<div class="es-stu-tabs">' + bar + '</div>' + panes;
        }

        function stuSec(title, sub, inner) {
            return '<section class="es-stu-sec"><h4 class="es-stu-h">' + title + (sub ? '<small>' + sub + '</small>' : '') + '</h4>' + inner + '</section>';
        }
        function stuDim(name, got, full, sub) {
            var pct = full ? Math.max(0, Math.min(100, got / full * 100)) : 0;
            return '<div class="es-stu-dim' + (sub ? ' sub' : '') + '"><span class="dn">' + esc(name) + '</span>'
                + '<span class="db"><i style="width:' + pct.toFixed(1) + '%"></i></span>'
                + '<span class="dv">' + (sub ? '<b>' + Math.round(got) + '%</b>' : '<b>' + got + '</b> / ' + full) + '</span></div>';
        }
        function stuItems(arr) {
            return arr.length ? arr.join('') : '<div class="es-stu-empty">本次无记录</div>';
        }
        function stuModalEn(s) {
            var errs = s.errors.map(function (e, i) {
                return '<div class="es-stu-item"><div class="t"><span class="es-stu-num">' + (i + 1) + '</span><span class="es-tag err">' + esc(e.type) + '</span></div>'
                    + '<span class="corr"><del>' + esc(e.original) + '</del> → <ins>' + esc(e.correction) + '</ins></span>'
                    + (e.note ? '<span class="why">' + esc(e.note) + '</span>' : '') + '</div>';
            });
            var pol = s.polished.map(function (p) {
                return '<div class="es-stu-item"><div class="t"><span class="es-tag">更多表达</span></div>'
                    + '<span class="orig">' + esc(p.original) + '</span>'
                    + '<span class="corr"><span class="es-stu-lb">基础提升</span><ins>' + escBold(p.basic_improvement) + '</ins>'
                    + (p.basic_note ? '<span class="es-stu-nb">（' + esc(p.basic_note) + '）</span>' : '') + '</span>'
                    + '<span class="corr"><span class="es-stu-lb">高级表达</span><ins>' + escBold(p.advanced_expression) + '</ins>'
                    + (p.advanced_note ? '<span class="es-stu-nb">（' + esc(p.advanced_note) + '）</span>' : '') + '</span>'
                    + '</div>';
            });
            var voc = s.vocab.map(function (v) {
                return '<div class="es-stu-item"><div class="t"><b>' + esc(v.word) + '</b></div>'
                    + (v.sent ? '<span class="orig">' + esc(v.sent) + '</span>' : '')
                    + '<span class="why">' + esc(v.note || '') + '</span></div>';
            }).concat(s.syntax.map(function (y) {
                return '<div class="es-stu-item"><div class="t"><span class="es-tag">' + esc(y.syntax_type) + '</span></div><span class="orig">' + esc(y.sentence) + '</span>'
                    + (y.note ? '<span class="why">' + esc(y.note) + '</span>' : '') + '</div>';
            })).concat((s.descriptions || []).map(function (d) {
                return '<div class="es-stu-item"><div class="t"><span class="es-tag">' + esc(RP_EN_DESC_LABEL[d.description_type] || d.description_type) + '</span></div><span class="orig">' + esc(d.sentence) + '</span>'
                    + (d.note ? '<span class="why">' + esc(d.note) + '</span>' : '') + '</div>';
            }));
            /* 维度卡与星级口径同个人报告：星级 = 得分 ÷ 满分 × 5 就近凑半星，不再直接展示得分 / 满分 */
            var dimRate = function (k) { return Math.round(s.dims[k] / s.dimFull[k] * 100); };
            var worst = ['content', 'language', 'structure'].sort(function (a, b) { return dimRate(a) - dimRate(b); })[0];
            var dimCards = ['content', 'language', 'structure'].map(function (k) {
                return '<div class="es-stu-dimcard"><div class="dh"><span class="dn2">' + EN_DIM_NAME[k] + '</span>'
                    + starHtml(starHalf(s.dims[k], s.dimFull[k]), '#f5a623', 'st', '得分 ' + s.dims[k] + ' / 满分 ' + s.dimFull[k])
                    + '</div>'
                    + '<div class="dc">' + esc(enDimSay(k, dimRate(k), s.suggestions)) + '</div></div>';
            }).join('');
            var basic = '<div class="es-stu-basic"><span>全文 <b>' + s.wordCount + '</b> 词</span><span>满分 <b>' + QU.full + '</b> 分</span>'
                + '<span>错误 <b>' + s.errors.length + '</b> 处</span><span>亮点 <b>' + enHiN(s) + '</b> 处</span></div>';
            var overall = '本篇 <b>' + s.score + ' / ' + QU.full + '</b> 分（得分率 ' + s.rate + '%，' + esc(s.level) + '），三维中 <b>'
                + EN_DIM_NAME[worst] + '</b> 最弱（' + dimRate(worst) + '%），全篇 ' + s.errors.length + ' 处错误、'
                + enHiN(s) + ' 处佳句亮点（高级词汇 / 高分句式 / 生动描写）。';
            var sug = s.suggestions.map(function (g) {
                return '<div class="es-stu-item"><div class="t"><span class="es-tag">' + esc(EN_DIM_NAME[g.category] || g.category) + '</span></div><span class="orig">' + esc(g.content) + '</span></div>';
            });
            var left = stuSec('批注与修改', s.errors.length + ' 处', stuItems(errs));
            var right = stuTabs([
                { k: 'score', n: '智批详情', body: basic + '<div class="es-stu-overall">' + overall + '</div>'
                    + stuSec('评分维度详情', '星级 = 得分 ÷ 满分 × 5 · 就近凑半星', dimCards)
                    + stuSec('教学建议', '按最弱维度给出', stuItems(sug)) },
                { k: 'polish', n: '润色提升', body: stuSec('更多表达', s.polished.length + ' 条', stuItems(pol))
                    + stuSec('佳句亮点', s.vocab.length + ' 词 · ' + s.syntax.length + ' 句 · ' + ((s.descriptions && s.descriptions.length) || 0) + ' 处描写', stuItems(voc)) }
            ]);
            return { l: left, r: right };
        }
        function stuModalCn(s) {
            var annos = s.annos.filter(function (a) { return a.type !== 'highlight'; }).map(function (a, i) {
                return '<div class="es-stu-item"><div class="t"><span class="es-stu-num">' + (i + 1) + '</span><span class="es-tag err">' + esc(RP_CN_ANNO_LABEL[a.type] || a.type) + '</span>'
                    + (a.para ? '<span class="es-tag">第 ' + a.para + ' 段</span>' : '') + '</div>'
                    + '<span class="orig">' + esc(a.text || a.content || '') + '</span></div>';
            });
            var hls = s.annos.filter(function (a) { return a.type === 'highlight'; }).map(function (a) {
                return '<div class="es-stu-item"><div class="t"><span class="es-tag ok">' + esc(a.label || '亮点') + '</span>'
                    + (a.para ? '<span class="es-tag">第 ' + a.para + ' 段</span>' : '') + '</div>'
                    + '<span class="orig">' + esc(a.text || a.content || '') + '</span></div>';
            }).concat(s.strengths.map(function (x) {
                return '<div class="es-stu-item"><div class="t"><span class="es-tag ok">亮点</span></div><span class="orig">' + esc(x) + '</span></div>';
            }));
            var pol = s.polish.map(function (p) {
                return '<div class="es-stu-item"><div class="t"><span class="es-tag">润色建议</span><b>' + esc(p.method || '') + '</b></div>'
                    + '<span class="orig">' + esc(p.original) + '</span>'
                    + '<span class="corr"><ins>' + esc(p.polished) + '</ins></span></div>';
            });
            var dimRate = function (k) { return Math.round(s.dims[k] / s.dimFull[k] * 100); };
            var worstC = ['content', 'expression', 'development'].sort(function (a, b) { return dimRate(a) - dimRate(b); })[0];
            var dimCards = ['content', 'expression', 'development'].map(function (k) {
                return '<div class="es-stu-dimcard"><div class="dh"><span class="dn2">' + CN_DIM_NAME[k] + '</span>'
                    + starHtml(starHalf(s.dims[k], s.dimFull[k]), '#f5a623', 'st', '得分 ' + s.dims[k] + ' / 满分 ' + s.dimFull[k])
                    + '</div>'
                    + RP_CN_DIM_ITEMS[k].map(function (it) {
                        return stuDim(RP_CN_ITEM_NAME[it] || it, s.items[it] || 0, 100, true);
                    }).join('') + '</div>';
            }).join('');
            var overall = '本篇 <b>' + s.score + ' / ' + QU.full + '</b> 分（得分率 ' + s.rate + '%，' + esc(s.level) + '），三维中 <b>'
                + CN_DIM_NAME[worstC] + '</b> 最弱（' + dimRate(worstC) + '%），'
                + (s.dedTotal ? '扣分合计 ' + s.dedTotal + ' 分' : '本次无扣分') + '，全文 ' + s.wordCount + ' 字。';
            var ded = s.deductions.map(function (d) {
                return '<div class="es-stu-item"><div class="t"><span class="es-tag err">' + esc(RP_CN_DEDUCT_LABEL[d.type] || d.type) + '</span></div><span class="why">扣 ' + d.deduction + ' 分</span></div>';
            });
            var wk = s.weaknesses.map(function (x) {
                return '<div class="es-stu-item"><div class="t"><span class="es-tag err">待提升</span></div><span class="orig">' + esc(x) + '</span></div>';
            });
            var left = stuSec('旁批问题', annos.length + ' 条', stuItems(annos));
            var right = stuTabs([
                { k: 'score', n: '评分维度详情', body: dimCards },
                { k: 'detail', n: '批改详情', body: '<div class="es-stu-overall">' + overall + '</div>'
                    + stuSec('亮点赏析', hls.length + ' 条', stuItems(hls))
                    + stuSec('扣分明细', s.dedTotal ? '合计 −' + s.dedTotal + ' 分' : '本次无扣分', stuItems(ded))
                    + stuSec('待提升', s.weaknesses.length + ' 条', stuItems(wk)) },
                { k: 'polish', n: '全文润色', body: stuSec('润色建议', pol.length + ' 条', stuItems(pol)) }
            ]);
            return { l: left, r: right };
        }
        /* 顶部标签行：同个人报告，列出该生命中的错误 / 问题类型（去重，最多 6 个），有亮点时补一个绿标 */
        function stuTags(s, en) {
            var seen = {}, list = [];
            (en ? s.errors.map(function (e) { return e.type; })
                : s.annos.filter(function (a) { return a.type !== 'highlight'; }).map(function (a) { return RP_CN_ANNO_LABEL[a.type] || a.type; })
            ).forEach(function (t) { if (!seen[t]) { seen[t] = 1; list.push(t); } });
            var html = list.slice(0, 6).map(function (t) { return '<span class="es-stu-tag err">' + esc(t) + '</span>'; }).join('');
            var okN = en ? enHiN(s)
                : (s.strengths.length + s.annos.filter(function (a) { return a.type === 'highlight'; }).length);
            if (okN) html += '<span class="es-stu-tag ok">' + (en ? '好词好句' : '亮点') + ' ' + okN + '</span>';
            return html ? '<div class="es-stu-tags">' + html + '</div>' : '';
        }
        function stuModalHtml(s) {
            var en = QU.subject === 'en';
            var head = '<div class="es-stu-head"><div class="es-stu-t"><h3>' + (en ? '英语作文智批报告' : '语文作文智能批改报告') + '</h3>'
                + '<span class="es-stu-sub">' + esc(QU.genre) + ' · ' + esc(CLS) + ' 班 · 演示原型</span></div>'
                + stuSwitchHtml(s)
                + '<button type="button" class="es-stu-x" id="esStuX" title="关闭（Esc）">×</button></div>';
            var info = '<div class="es-stu-info"><span class="who">' + esc(s.name) + '</span>'
                + '<span>考号 ' + esc(s.examNum) + '</span>'
                + '<span>要求 ' + esc(QU.wordReq) + '</span>'
                + '<span>' + (en ? '全文 ' + s.wordCount + ' 词' : '全文 ' + s.wordCount + ' 字') + '</span>'
                + '<span>满分 ' + QU.full + ' 分</span>'
                + '<span class="sc"><b>' + s.score + '</b> 分</span>'
                + '<span class="rt">得分率 ' + s.rate + '%</span>'
                + '<span class="lv">' + esc(s.level) + '</span></div>';
            var note = '<p class="es-stu-note">演示原型不含学生原稿扫描件与全文：左栏按该生批注记录还原，右栏按个人智批报告结构（'
                + (en ? '智批详情 / 润色提升' : '评分维度详情 / 批改详情 / 全文润色') + '）组织。</p>';
            var b = (en ? stuModalEn(s) : stuModalCn(s));
            return '<div class="es-stu-modal" role="dialog" aria-modal="true" aria-label="学生个人智批报告">' + head + info + stuTags(s, en)
                + '<div class="es-stu-body"><div class="es-stu-left">' + note + b.l + '</div><div class="es-stu-right">' + b.r + '</div></div></div>';
        }
        /* 弹窗内当前学生与切换范围：档位名单进入时在该档内切换，明细表进入时在全班已智批学生内切换。
           切换标识用考号而非姓名：班级数据存在同名学生（34 人中 14 组重名），按姓名切分会永远切不到第二个同名者 */
        var STU_CTX = { num: '', list: [], scope: '', tab: '' };
        function stuSorted(list) {
            return list.slice().sort(function (a, b) { return b.score - a.score || String(a.examNum).localeCompare(String(b.examNum)); });
        }
        function stuByNum(num) {
            return VALID.filter(function (x) { return String(x.examNum) === String(num); })[0];
        }
        function stuPickListHtml(curNum) {
            return '<div class="es-stu-pick-list" id="esStuPickList" hidden>' + stuSorted(VALID).map(function (s) {
                return '<button type="button" class="es-stu-pick-item' + (String(s.examNum) === String(curNum) ? ' on' : '') + '"'
                    + ' data-stu="' + esc(s.examNum) + '" title="考号 ' + esc(s.examNum) + '">'
                    + '<span class="nm">' + esc(s.name) + '</span><span class="num">' + esc(s.examNum) + '</span>'
                    + '<span class="sc">' + s.score + '</span><span class="lv">' + esc(s.level) + '</span></button>';
            }).join('') + '</div>';
        }
        function stuSwitchHtml(s) {
            var total = STU_CTX.list.length, only = total < 2;
            var scopeTxt = STU_CTX.scope === 'all' ? '全班已智批 ' + total + ' 人' : esc(STU_CTX.scope) + ' ' + total + ' 人';
            return '<div class="es-stu-switch">'
                + '<button type="button" class="es-stu-nav" data-stu-nav="prev" title="上一位学生"' + (only ? ' disabled' : '') + '>‹</button>'
                + '<div class="es-stu-pick">'
                + '<button type="button" class="es-stu-pick-btn" id="esStuPickBtn" title="考号 ' + esc(s.examNum) + '，点击切换学生">' + esc(s.name)
                + '<span class="es-stu-pick-meta">' + scopeTxt + '</span><i>▾</i></button>'
                + stuPickListHtml(s.examNum)
                + '</div>'
                + '<button type="button" class="es-stu-nav" data-stu-nav="next" title="下一位学生"' + (only ? ' disabled' : '') + '>›</button>'
                + '</div>';
        }
        function openStuModal(name, lv, num) {
            var s = num ? stuByNum(num) : VALID.filter(function (x) { return x.name === name; })[0];
            if (!s) { rpToast('未找到该生的智批报告', true); return; }
            var list = lv ? VALID.filter(function (x) { return x.level === lv; }) : VALID.slice();
            STU_CTX = { num: String(s.examNum), list: stuSorted(list).map(function (x) { return String(x.examNum); }), scope: lv ? lv : 'all', tab: '' };
            renderStuModal();
        }
        function renderStuModal() {
            var s = stuByNum(STU_CTX.num);
            if (!s) return;
            stuMask.innerHTML = stuModalHtml(s);
            stuMask.hidden = false;
            document.body.style.overflow = 'hidden';
            /* 嵌入态：iframe 内的遮罩盖不到宿主顶部，由宿主补一段同色遮罩（report-data.js 提供） */
            if (typeof rpMaskSync === 'function') rpMaskSync();
            /* 切换学生后保持当前页签 */
            if (STU_CTX.tab) {
                var tb = stuMask.querySelector('.es-stu-tab[data-stab="' + STU_CTX.tab + '"]');
                if (tb) tb.click();
            }
            var x = stuMask.querySelector('#esStuX');
            if (x) x.focus();
        }
        function stuSwitchTo(num) {
            var pl = stuMask.querySelector('#esStuPickList');
            if (pl) pl.hidden = true;
            if (!num || String(num) === STU_CTX.num) return;
            if (!stuByNum(num)) return;
            STU_CTX.num = String(num);
            renderStuModal();
        }
        function closeStuModal() {
            stuMask.hidden = true;
            stuMask.innerHTML = '';
            document.body.style.overflow = '';
            if (typeof rpMaskSync === 'function') rpMaskSync();
        }
        stuMask.addEventListener('click', function (e) {
            if (e.target === stuMask || e.target.closest('#esStuX')) { closeStuModal(); return; }
            /* 上一位 / 下一位：在当前切换范围内循环 */
            var nav = e.target.closest('[data-stu-nav]');
            if (nav) {
                var dir = nav.getAttribute('data-stu-nav') === 'prev' ? -1 : 1;
                var n = STU_CTX.list.length;
                if (n > 1) {
                    var ni = STU_CTX.list.indexOf(STU_CTX.num);
                    if (ni < 0) ni = 0;
                    stuSwitchTo(STU_CTX.list[(ni + dir + n) % n]);
                }
                return;
            }
            /* 姓名下拉：展开 / 选中（展开后把当前学生滚动到可视区） */
            var pb = e.target.closest('#esStuPickBtn');
            if (pb) {
                var pl = stuMask.querySelector('#esStuPickList');
                if (pl) {
                    pl.hidden = !pl.hidden;
                    if (!pl.hidden) {
                        var on = pl.querySelector('.es-stu-pick-item.on');
                        if (on) pl.scrollTop = Math.max(0, on.offsetTop - (pl.clientHeight - on.offsetHeight) / 2);
                    }
                }
                return;
            }
            var pi = e.target.closest('.es-stu-pick-item');
            if (pi) { stuSwitchTo(pi.getAttribute('data-stu')); return; }
            /* 点弹窗其他处收起下拉 */
            var pl2 = stuMask.querySelector('#esStuPickList');
            if (pl2 && !pl2.hidden && !e.target.closest('.es-stu-pick')) pl2.hidden = true;
            /* 右栏 tab 切换：只换 pane，不动左栏（左栏是该生批注，与 tab 无关） */
            var tb = e.target.closest('.es-stu-tab');
            if (!tb) return;
            var k = tb.getAttribute('data-stab'), i;
            STU_CTX.tab = k;
            var tabs = stuMask.querySelectorAll('.es-stu-tab'), panes = stuMask.querySelectorAll('.es-stu-pane');
            for (i = 0; i < tabs.length; i++) tabs[i].className = 'es-stu-tab' + (tabs[i].getAttribute('data-stab') === k ? ' on' : '');
            for (i = 0; i < panes.length; i++) panes[i].className = 'es-stu-pane' + (panes[i].getAttribute('data-pane') === k ? ' on' : '');
            var rb = stuMask.querySelector('.es-stu-right');
            if (rb) rb.scrollTop = 0;
        });
        onDoc('keydown', function (e) {
            if (e.key !== 'Escape') return;
            if (paperModalEl()) { paperCloseModal(); return; }
            if (excelModalEl()) { excelCloseModal(); return; }
            if (!stuMask.hidden) closeStuModal();
        });
        function segBlock(segs, opt) {
            var total = segs.reduce(function (a, s) { return a + s.v; }, 0);
            var denom = total || 1;
            var legend = segs.map(function (s) {
                var pct = Math.round(s.v / denom * 100);
                return '<button type="button" class="es-pie-lg' + (s.v ? '' : ' off') + '"'
                    + (s.v ? ' data-segjump="' + esc(s.k) + '"' : ' disabled')
                    + ' title="' + esc(s.k) + ' · ' + s.v + ' 人' + (s.v ? ' · ' + pct + '%' : '') + '">'
                    + '<i style="background:' + s.c + '"></i>'
                    + '<span class="lg-n">' + esc(s.k) + '</span>'
                    + '<b>' + s.v + '</b><small>' + (s.v ? pct + '%' : '') + '</small></button>';
            }).join('');
            return '<div class="es-cell">'
                + '<div class="es-cell-t">得分分段 <small>' + opt.unit + '</small></div>'
                + '<div class="es-seg">'
                + '<div class="es-seg-side">'
                + '<div class="es-pie-wrap">' + segPieHtml(segs, denom) + '</div>'
                + '<div class="es-pie-side">'
                + '<div class="es-cell-t">各档位人数占比 <small>共 ' + total + ' 人</small></div>'
                + '<div class="es-pie-legend">' + legend + '</div>'
                + '</div></div>'
                + '<div class="es-seg-main">'
                + '<div class="es-cell-t">各档位学生名单 <small>按成绩降序 · 点击姓名查看个人智批报告</small></div>'
                + '<div class="es-seg-table">' + segTableHtml(segs, denom) + '</div>'
                + '</div>'
                + '</div></div>';
        }

        /* ════════ 英语聚合 ════════ */
        function aggEn(valid) {
            var dims = ['content', 'language', 'structure'].map(function (k) {
                var sum = valid.reduce(function (a, s) { return a + s.dims[k]; }, 0);
                var fsum = valid.reduce(function (a, s) { return a + s.dimFull[k]; }, 0);
                return { k: k, sum: sum, full: fsum, rate: fsum ? Math.round(sum / fsum * 1000) / 10 : 0 };
            });
            /* 高频错误：按类型聚合人次 + 涉及学生 */
            var typeMap = {};
            valid.forEach(function (s) {
                s.errors.forEach(function (e) {
                    if (!typeMap[e.type]) typeMap[e.type] = { type: e.type, cnt: 0, stus: {}, sample: e };
                    typeMap[e.type].cnt++;
                    typeMap[e.type].stus[s.examNum] = s.name;
                });
            });
            var errTypes = Object.keys(typeMap).map(function (k) {
                var t = typeMap[k];
                return {
                    type: t.type, cnt: t.cnt, stuN: Object.keys(t.stus).length,
                    stuNames: Object.keys(t.stus).map(function (x) { return t.stus[x]; }),
                    sample: t.sample
                };
            }).sort(function (a, b) { return b.cnt - a.cnt; });
            /* 典型错误例句：例句出自单个学生的卷面，不存在「一句多人」的统计维度，
               因此不再按同句合并、不再统计同句人数：
               类内按学生出现顺序收录，同一原句只保留首次出现（作者即首次写到的学生），
               每条例句挂一位作者；类间按人次降序（与模块 4 同源）。 */
            var sentGrp = {};
            valid.forEach(function (s) {
                s.errors.forEach(function (e) {
                    if (!sentGrp[e.type]) sentGrp[e.type] = [];
                    var list = sentGrp[e.type], i;
                    for (i = 0; i < list.length; i++) {
                        if (list[i].original === e.original) return;   /* 同句已收录 */
                    }
                    list.push({ original: e.original, correction: e.correction, note: e.note, author: s.name });
                });
            });
            /* 类序跟随 errTypes（已按人次降序），保证模块 4 对比表与模块 5 分组的类序一致 */
            var errGroups = errTypes.filter(function (t) { return sentGrp[t.type]; }).map(function (t) {
                return { type: t.type, cnt: t.cnt, stuN: t.stuN, stuNames: t.stuNames, sents: sentGrp[t.type] };
            });
            return { dims: dims, errTypes: errTypes, errGroups: errGroups };
        }

        /* ════════ 模块 6「学生佳句」：三维归一化与分组 ════════
           1) 高级句式：syntax_type 按关键词归一化后再分组
              （倒装句 / not only 倒装 / so 倒装 / 让步倒装 → 倒装）
           2) 高级词汇：word.trim().toLowerCase() 作 group key（连字符与多余空白折成空格），
              展示保留首次出现的原始大小写（take part in / Take part in / take-part-in 归为同一条目）
           3) 生动描写：description_type 为受控枚举（action / psychology / environment / dialogue），直接映射中文
           三类维度互不混排，各自成块；组内每条句子都挂上写作该句的学生姓名 */
        function enSynCanon(t) {
            t = String(t == null ? '' : t).trim();
            for (var i = 0; i < RP_EN_SYN_CANON.length; i++) {
                if (RP_EN_SYN_CANON[i].re.test(t)) return RP_EN_SYN_CANON[i].k;
            }
            return t.replace(/句$/, '') || '其他';
        }
        /* 词条 group key：去首尾空格 + 统一小写；连字符与多余空白折成空格，
           使 take part in / Take part in / take-part-in 归为同一条目 */
        function enVocabKey(w) {
            return String(w == null ? '' : w).trim().toLowerCase()
                .replace(/[-‐‑–—]/g, ' ').replace(/\s+/g, ' ').trim();
        }
        /* 词条展示名：保留首次出现的原始大小写，连字符按空格呈现，保证组名与句中写法一致 */
        function enVocabLabel(w) {
            return String(w == null ? '' : w).trim()
                .replace(/[-‐‑–—]/g, ' ').replace(/\s+/g, ' ').trim();
        }
        /* 词汇 / 短语判定基于归一化后的 group key（连字符视作空格），保证同一词条不同写法判定一致 */
        function enVocabKind(key) {
            var t = String(key || '').replace(/[-‐‑–—]/g, ' ').replace(/\s+/g, ' ').trim();
            if (RP_EN_VOCAB_SINGLE.indexOf(t) >= 0) return 'word';
            return t.split(' ').length > 1 ? 'phrase' : 'word';
        }
        function aggEnBest(valid) {
            var synMap = {}, synSeq = [], vocMap = {}, vocSeq = [], desMap = {}, desSeq = [];
            function put(map, seq, k, label, s, text, raw, note) {
                if (!k) return;
                if (!map[k]) { map[k] = { key: k, label: label, items: [], seen: {} }; seq.push(k); }
                var g = map[k], sig = s.examNum + '|' + text;
                if (g.seen[sig]) return;
                g.seen[sig] = 1;
                g.items.push({ name: s.name, examNum: s.examNum, text: text, raw: raw, note: note || '' });
            }
            valid.forEach(function (s) {
                (s.syntax || []).forEach(function (y) {
                    var k = enSynCanon(y.syntax_type);
                    put(synMap, synSeq, k, k, s, y.sentence, y.syntax_type, y.note);
                });
                (s.vocab || []).forEach(function (v) {
                    var k = enVocabKey(v.word);
                    if (!k) return;
                    put(vocMap, vocSeq, k, enVocabLabel(v.word), s, v.sent || '', v.word, v.note);
                });
                (s.descriptions || []).forEach(function (d) {
                    if (!RP_EN_DESC_LABEL[d.description_type]) return;
                    put(desMap, desSeq, d.description_type, RP_EN_DESC_LABEL[d.description_type], s, d.sentence, d.description_type, d.note);
                });
            });
            function stamp(g) {
                var n = {};
                g.items.forEach(function (x) { n[x.examNum] = 1; });
                g.n = Object.keys(n).length;
                delete g.seen;
                return g;
            }
            function finish(seq, map) {
                return seq.map(function (k) { return stamp(map[k]); }).sort(function (a, b) { return b.n - a.n; });
            }
            return {
                syn: finish(synSeq, synMap),
                voc: finish(vocSeq, vocMap),
                /* 生动描写按受控枚举固定顺序，不按人数排：避免同一批描写因人数抖动在页面上跳来跳去 */
                des: RP_EN_DESC_ORDER.map(function (t) { return desMap[t]; }).filter(Boolean).map(function (g) { return stamp(g); })
            };
        }
        /* ════════ 模块 7「润色提升」：第三、四档学生作文的三类提升聚合 ════════
           来源字段（学生级智批报告 report.html 三个板块）：
             更多表达 ← polished_sentences（original / basic_improvement / basic_note /
                        advanced_expression / advanced_note）
             内容提升 ← content_improvements、逻辑提升 ← logic_improvements（type / original / improved / reason）
           只取本次第三档 / 第四档学生（档位按 ES-02 得分率阈值映射，异常卷与其余档位不参与）；
           更多表达：真实数据里各生被润色的原句互不相同、无法归并，故不合并——逐生逐条独立保留，
             一人可能多条，每条挂本人姓名，顺序第四档在前、同档按得分降序，学生内保持原序；
           内容 / 逻辑提升：同一条目（type + 原句 + 提升句）合并为一条并列出姓名（顺序同上），
             按受控 type 枚举固定组序，类内按涉及人数降序 */
        var RP_EN_CONTENT_ORDER = ['细节丰富', '情感深化', '结尾升华', '情节推进'];
        var RP_EN_LOGIC_ORDER = ['逻辑衔接词', '句意衔接'];
        function aggEnPolish(valid) {
            var rank = { '第四档': 0, '第三档': 1 };
            /* 只取 3-4 档：第四档在前，同档按得分降序；名单顺序即条目内姓名顺序 */
            var list = valid.filter(function (s) { return s.level === '第四档' || s.level === '第三档'; })
                .sort(function (a, b) { return (rank[a.level] - rank[b.level]) || (b.score - a.score); });
            /* 更多表达不合并：一条原句一张卡，保留三层表达（原句 / 基础提升 / 高级表达）与学生姓名 */
            var more = [];
            list.forEach(function (s) {
                (s.polished || []).forEach(function (x) {
                    more.push({
                        name: s.name, examNum: s.examNum,
                        original: x.original || '',
                        basic: x.basic_improvement || '', basicNote: x.basic_note || '',
                        advanced: x.advanced_expression || '', advancedNote: x.advanced_note || ''
                    });
                });
            });
            function build(field) {
                var map = {}, seq = [];
                list.forEach(function (s) {
                    (s[field] || []).forEach(function (x) {
                        var type = x.type || '';
                        var k = type + '|' + x.original + '|' + x.improved;
                        if (!map[k]) {
                            map[k] = { key: k, type: type, original: x.original, improved: x.improved, reason: x.reason || x.note || '', items: [], seen: {} };
                            seq.push(k);
                        }
                        var g = map[k];
                        if (g.seen[s.examNum]) return;
                        g.seen[s.examNum] = 1;
                        g.items.push({ name: s.name, examNum: s.examNum });
                    });
                });
                return seq.map(function (k) {
                    var g = map[k];
                    g.n = g.items.length;
                    delete g.seen;
                    return g;
                });
            }
            function byType(arr, order) {
                return arr.sort(function (a, b) {
                    var ia = order.indexOf(a.type), ib = order.indexOf(b.type);
                    if (ia < 0) ia = 99;
                    if (ib < 0) ib = 99;
                    return (ia - ib) || (b.n - a.n);
                });
            }
            return {
                more: more,
                content: byType(build('contentUp'), RP_EN_CONTENT_ORDER),
                logic: byType(build('logicUp'), RP_EN_LOGIC_ORDER)
            };
        }
        /* ── 词条高亮：容忍词形变体，避免同一模块内有的组有高亮、有的组没有 ──
           ① 词条开头的系动词 / 助动词剥掉，只留核心短语（be devoted to → devoted to）；
           ② 首个词元允许常见屈折变化（take → takes / took / taking / taken；overcome → overcame）；
           ③ 省略号按「前后两段 + 短间隔」处理（take ... into account）；
           ④ 词元之间允许空格或连字符，故 take part in 与 take-part-in 两种写法都能命中 */
        var RP_EN_VINF = {
            'take': 'take|takes|took|taking|taken',
            'make': 'make|makes|made|making',
            'give': 'give|gives|gave|giving|given',
            'get': 'get|gets|got|getting',
            'put': 'put|puts|putting',
            'overcome': 'overcome|overcomes|overcame|overcoming',
            'become': 'become|becomes|became|becoming',
            'write': 'write|writes|wrote|writing|written'
        };
        var RP_EN_LEAD_AUX = { 'be': 1, 'being': 1, 'been': 1, 'is': 1, 'are': 1, 'am': 1, 'was': 1, 'were': 1 };
        /* 词元 → 正则片段：首个词元可屈折，其余按字面；词元之间允许空格或连字符 */
        function esHiTokens(toks, flexHead) {
            return toks.map(function (x, idx) {
                if (flexHead && idx === 0) {
                    var w = x.toLowerCase();
                    if (RP_EN_VINF[w]) return '(?:' + RP_EN_VINF[w] + ')';
                    return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\w*';
                }
                return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            }).join('[\\s\\-]+');
        }
        /* 词条 → 高亮正则；无法安全匹配时返回 null（该组不高亮） */
        function esHiPattern(p) {
            if (p.indexOf('...') >= 0) {
                var segs = p.split('...').map(function (x) { return x.trim(); }).filter(Boolean);
                if (segs.length < 2) return null;
                var first = segs[0].split(' ').filter(Boolean);
                var last = segs[segs.length - 1].split(' ').filter(Boolean);
                if (!first.length || !last.length) return null;
                return esHiTokens(first, true) + '[\\s\\S]{0,80}?' + esHiTokens(last, false);
            }
            /* 其它含符号的词条不参与高亮，避免误伤 */
            if (/[^A-Za-z ]/.test(p)) return null;
            var toks = p.split(' ').filter(Boolean);
            if (!toks.length) return null;
            while (toks.length > 1 && RP_EN_LEAD_AUX[toks[0].toLowerCase()]) toks.shift();
            return esHiTokens(toks, true);
        }
        function esHiWord(text, label, key) {
            var e = esc(text);
            var cands = [label, key];
            for (var i = 0; i < cands.length; i++) {
                var p = String(cands[i] == null ? '' : cands[i]).trim()
                    .replace(/[-‐‑–—]/g, ' ').replace(/\s+/g, ' ').trim();
                if (!p) continue;
                var pat = esHiPattern(p);
                if (!pat) continue;
                var out = e.replace(new RegExp('(' + pat + ')', 'gi'), '<em>$1</em>');
                if (out !== e) return out;
            }
            return e;
        }

        /* ════════ 语文聚合 ════════ */
        function aggCn(valid) {
            var dims = ['content', 'expression', 'development'].map(function (k) {
                var sum = valid.reduce(function (a, s) { return a + s.dims[k]; }, 0);
                var fsum = valid.reduce(function (a, s) { return a + s.dimFull[k]; }, 0);
                return { k: k, sum: sum, full: fsum, rate: fsum ? Math.round(sum / fsum * 1000) / 10 : 0 };
            });
            /* 13 子项：班级平均 pct */
            var items = [];
            Object.keys(RP_CN_DIM_ITEMS).forEach(function (k) {
                RP_CN_DIM_ITEMS[k].forEach(function (it) {
                    var sum = valid.reduce(function (a, s) { return a + (s.items[it] || 0); }, 0);
                    items.push({ k: it, dim: k, rate: valid.length ? Math.round(sum / valid.length) : 0 });
                });
            });
            /* 类文分布 */
            var grades = ['一类文', '二类文', '三类文', '四类文', '五类文'].map(function (g, i) {
                return { g: g, v: valid.filter(function (s) { return s.level === g; }).length, color: ['#95de64', '#8fb5fa', '#ffbf00', '#fa8c16', '#cf1322'][i] };
            });
            /* 扣分明细：按类型聚合人次与合计扣分 */
            var dedMap = {};
            valid.forEach(function (s) {
                s.deductions.forEach(function (d) {
                    if (!dedMap[d.type]) dedMap[d.type] = { type: d.type, cnt: 0, sum: 0 };
                    dedMap[d.type].cnt++;
                    dedMap[d.type].sum += -d.deduction;
                });
            });
            var deds = Object.keys(dedMap).map(function (k) { return dedMap[k]; }).sort(function (a, b) { return b.cnt - a.cnt; });
            /* 旁批问题与亮点：每条批注都出自一位学生自己的作文，人人写的内容不同，
               无法跨学生归并统计，只能按类型汇总（问题按批注类型、亮点按 highlight 的
               label 亮点标签）；类内逐条列出，每条各挂一位来源学生与其段落序号 */
            var annoMap = {}, hlMap = {};
            valid.forEach(function (s) {
                s.annos.forEach(function (a) {
                    var it = { text: a.text || a.content || '', name: s.name, examNum: s.examNum, score: s.score, para: a.para || 0 };
                    if (a.type === 'highlight') {
                        var lb = a.label || '其他亮点';
                        if (!hlMap[lb]) hlMap[lb] = { label: lb, cnt: 0, stus: {}, list: [] };
                        hlMap[lb].cnt++;
                        hlMap[lb].stus[s.examNum] = s.name;
                        hlMap[lb].list.push(it);
                        return;
                    }
                    if (!annoMap[a.type]) annoMap[a.type] = { type: a.type, cnt: 0, stus: {}, list: [] };
                    annoMap[a.type].cnt++;
                    annoMap[a.type].stus[s.examNum] = s.name;
                    annoMap[a.type].list.push(it);
                });
            });
            function nameList(o) { return Object.keys(o).map(function (x) { return o[x]; }); }
            /* 类内按学生得分降序（与明细表同序），同一学生再按段落序 */
            function byStuScore(a, b) { return b.score - a.score || a.para - b.para; }
            function annoRows(m) {
                return Object.keys(m).map(function (k) {
                    var t = m[k];
                    return {
                        type: t.type, cnt: t.cnt, stuN: Object.keys(t.stus).length,
                        stuNames: nameList(t.stus),
                        items: t.list.slice().sort(byStuScore)
                    };
                }).sort(function (a, b) { return b.cnt - a.cnt; });
            }
            /* 亮点同样只按标签类型汇总，标签内逐条列出、每条各挂一位来源学生 */
            function hlRows(m) {
                return Object.keys(m).map(function (k) {
                    var t = m[k];
                    return {
                        label: t.label, cnt: t.cnt, stuN: Object.keys(t.stus).length,
                        stuNames: nameList(t.stus),
                        items: t.list.slice().sort(byStuScore)
                    };
                }).sort(function (a, b) { return b.cnt - a.cnt; });
            }
            /* 作文素材推荐：取自各生个人报告「写作素材库」（成语 / 名言 / 素材三类），
               跨学生按条目内容归一化去重，同一条目只列一条并统计推荐人数（按考号去重），
               类内按推荐人数降序、同数保持首次出现顺序 */
            function matCollect(field, parse, keyFn) {
                var map = {}, keys = [];
                valid.forEach(function (s) {
                    (s[field] || []).forEach(function (raw) {
                        var item = parse(raw);
                        if (!item) return;
                        var key = keyFn(item).toLowerCase().replace(/\s+/g, '');
                        if (!key) return;
                        if (!map[key]) { map[key] = { item: item, cnt: 0, stus: {}, order: keys.length }; keys.push(key); }
                        var t = map[key];
                        if (!t.stus[s.examNum]) { t.stus[s.examNum] = s.name; t.cnt++; }
                    });
                });
                return keys.map(function (k) {
                    var t = map[k];
                    return { item: t.item, cnt: t.cnt, names: Object.keys(t.stus).map(function (x) { return t.stus[x]; }), order: t.order };
                }).sort(function (a, b) { return b.cnt - a.cnt || a.order - b.order; });
            }
            /* 成语：词条文本（兼容对象形态 {text}/{idiom}），并补齐释义与例句——
               优先取词条对象自带的 meaning / example，缺省时查 RP_CN_IDIOM_INFO 词典 */
            var idioms = matCollect('idioms', function (x) {
                var t = typeof x === 'string' ? x : (x && (x.text || x.idiom)) || '';
                t = String(t).trim();
                if (!t) return null;
                var info = (typeof RP_CN_IDIOM_INFO !== 'undefined' && RP_CN_IDIOM_INFO[t]) || ['', ''];
                var obj = x && typeof x === 'object' ? x : {};
                var meaning = String(obj.meaning || obj.definition || obj.explain || info[0] || '').trim();
                var example = String(obj.example || obj.sentence || info[1] || '').trim();
                return { text: t, meaning: meaning, example: example };
            }, function (it) { return it.text; });
            /* 名言：正文 + 出处（作者/书名） */
            var quotes = matCollect('quotes', function (x) {
                if (typeof x === 'string') { x = x.trim(); return x ? { content: x, author: '' } : null; }
                if (!x) return null;
                var c = String(x.content || x.text || '').trim(), a = String(x.author || '').trim();
                return c ? { content: c, author: a } : null;
            }, function (it) { return it.content + '|' + it.author; });
            /* 素材：标题 + 描述，兼容「标题：描述」字符串形态 */
            var materials = matCollect('materials', function (m) {
                var title = '', desc = '';
                if (m && typeof m === 'object') {
                    title = m.title || ''; desc = m.description || m.desc || '';
                } else {
                    var str = String(m == null ? '' : m), cut = str.search(/[：:]/);
                    title = cut >= 0 ? str.slice(0, cut) : str;
                    desc = cut >= 0 ? str.slice(cut + 1) : '';
                }
                title = String(title).trim(); desc = String(desc).trim();
                return (title || desc) ? { title: title || desc, desc: desc } : null;
            }, function (it) { return it.title; });
            /* 推荐标题：标题 + 推荐理由，跨学生按标题正文去重（忽略书名号与空白） */
            var titleRecs = matCollect('title_recommendations', function (x) {
                if (typeof x === 'string') { x = x.trim(); return x ? { title: x, note: '' } : null; }
                if (!x) return null;
                var t = String(x.title || x.text || '').trim(), n = String(x.note || x.reason || '').trim();
                return t ? { title: t, note: n } : null;
            }, function (it) { return it.title.replace(/[《》〈〉「」『』"“”\s]/g, ''); });
            return {
                dims: dims, items: items, grades: grades, deds: deds,
                annos: annoRows(annoMap), highlights: hlRows(hlMap),
                idioms: idioms, quotes: quotes, materials: materials, titleRecs: titleRecs
            };
        }

        /* ════════ 语文 m5·AI 共性问题与亮点分析汇总 ════════
           与问题榜 / 共性亮点同源聚合（A.annos、A.highlights 均已按条数降序）：
           问题侧：① 整体研判——问题总量、涉及人数 / 覆盖率、前 3 类集中度；
                   ② 重点问题 Top 3——条数 / 人数 / 涉及全班比例 + 同类文案出现频次最高者（高频表现）+ 按类型取改进建议；
                   ③ 讲评优先级——按条数降序串起前 3 类；
           亮点侧：① 亮点研判——亮点总量、涉及人数 / 覆盖率、前 3 类集中度、亮点与问题条数比；
                   ② 共性亮点 Top 3——同结构卡片（绿色调）+ 按亮点标签取推广建议；
                   ③ 亮点推广——按条数降序串起前 3 类。
           全部数字由学生级智批报告现算，与问题榜 / 亮点榜逐一对齐；建议文案按类型取字典，不含数字 */
        var RP_CN_ANNO_ADVICE = {
            factual_error: '写引证前先核对文学史常识（朝代、作者、作品体裁），拿不准的典故宁换不用。',
            structure_issue: '动笔前列三行提纲：入题—分论点—收束；控制开头铺垫，段间补过渡句，结尾回扣开头。',
            shallow_theme: '审题后追问「个人—社会—时代」三层，把观点从「是什么」推进到「为什么 / 怎么办」。',
            logic_issue: '每个分论点写完自查：论据是否直接支撑论点，分论点之间有无交叉、矛盾或因果倒置。',
            grammar: '成稿后逐段通读，专查缺主语、搭配不当、语义重复、句式杂糅四类高频语病。',
            word_choice: '替换口头词与重复词，成语先确认适用对象与褒贬，避免望文生义。',
            weak_argument: '每个分论点配「1 事实 + 1 道理」，叙述与议论按 1:2 配比，优先选用有时代感的新素材。',
            typo: '整理个人易错字表（形近字、同音字），写完重点检查成语与高频词用字。',
            off_topic: '审题时圈出关键词与限定语，开篇即回应题意，全文围绕中心论点展开。',
            word_count_short: '动笔前估算字数，按段落分配篇幅，避免结尾删减导致收束仓促。',
            title_missing: '动笔前先拟题，标题须指向中心论点，避免漏写或过于宽泛。'
        };
        /* 共性亮点推广建议：按亮点标签取字典（固定 10 类），未命中标签走兜底句 */
        var RP_CN_HL_ADVICE = {
            '排比起势': '开篇可用排比、引用或设问起势，入题要快、要扣住题意关键词。',
            '立意扣题': '动笔前圈定中心论点，每段回扣一次，确保全文无游离段落。',
            '首尾呼应': '结尾回扣开头或标题，用同一意象 / 句式收束，让结构闭环。',
            '引用贴切': '引用要紧贴语境与人物身份，化用诗句、名言比生硬摘抄更自然。',
            '素材鲜活': '多积累有时代感的新素材，避免反复使用同一旧例。',
            '语言典雅': '用成语、书面语与恰当修辞增强文气，同时注意用词准确得体。',
            '论证有力': '每个分论点配「事实论据 + 道理分析」，事例与论点咬合要紧密。',
            '细节传神': '记叙或举例时写具体的动作、神态与环境细节，让画面可感。',
            '思辨见长': '在并列之外多走一步，辨析概念关系（如「外放」与「内守」），写出层次。',
            '结构清晰': '分论点独立成段，段首句式整齐，段间加过渡，让脉络一目了然。'
        };
        function cnAiSummary(A, B) {
            var groups = A.annos || [], hls = A.highlights || [];
            if ((!groups.length && !hls.length) || !B.n) return '';
            /* 问题 / 亮点同构汇总：总条数、涉及学生（按考号去重）、覆盖率（1 位小数） */
            var sumOf = function (arr) {
                var total = 0, stu = {};
                arr.forEach(function (g) {
                    total += g.cnt;
                    (g.items || []).forEach(function (it) { stu[it.examNum] = 1; });
                });
                var n = Object.keys(stu).length;
                return { total: total, stuN: n, cov: Math.round(n / B.n * 1000) / 10 };
            };
            /* 每类的高频表现：同类文案按出现人次计，取前 2 条（问题文案剥掉「类型：」前缀，亮点保留原文） */
            var repOf = function (g, strip) {
                var tc = {}, order = [];
                (g.items || []).forEach(function (it) {
                    var t = String(it.text || '');
                    if (strip) t = t.replace(/^[^：:]{1,10}[：:]\s*/, '');
                    t = t.trim();
                    if (!t) return;
                    if (!tc[t]) { tc[t] = 0; order.push(t); }
                    tc[t]++;
                });
                var reps = order.map(function (t) { return { t: t, n: tc[t] }; })
                    .sort(function (a, b) { return b.n - a.n; }).slice(0, 2);
                return {
                    html: reps.length ? reps.map(function (r) { return esc(r.t) + (r.n > 1 ? '（' + r.n + ' 人次）' : ''); }).join('；') : '—',
                    lb: reps.length && reps[0].n > 1 ? '高频表现' : '典型表现'
                };
            };
            /* 集中度判定：前 3 类合计占比 ≥ 60% 较为集中、≥ 45% 相对集中、否则较为分散 */
            var spreadOf = function (p) { return p >= 60 ? '较为集中' : (p >= 45 ? '相对集中' : '较为分散'); };

            var eStat = sumOf(groups), hStat = sumOf(hls);
            /* —— 问题侧 —— */
            var lbl = function (g) { return RP_CN_ANNO_LABEL[g.type] || g.type; };
            var eTops = groups.slice(0, 3);
            var eTopSum = eTops.reduce(function (a, g) { return a + g.cnt; }, 0);
            var eTopPct = eStat.total ? Math.round(eTopSum / eStat.total * 100) : 0;
            var errLead = groups.length
                ? '<p class="es-aisum-lead"><b>整体研判</b>本次作文共批出 <b>' + eStat.total + '</b> 条旁批问题，覆盖 <b>' + eStat.stuN + '</b> / ' + B.n
                    + ' 名已智批学生（<b>' + eStat.cov + '%</b>）。其中「' + esc(lbl(eTops[0])) + '」最突出（' + eTops[0].cnt + ' 条 / ' + eTops[0].stuN + ' 人）'
                    + (eTops.length > 1 ? '，其次为' + eTops.slice(1).map(function (g) { return '「' + esc(lbl(g)) + '」'; }).join('、') : '')
                    + '；前 ' + eTops.length + ' 类合计占问题条数的 <b>' + eTopPct + '%</b>，问题分布' + spreadOf(eTopPct) + '。</p>'
                : '<p class="es-aisum-lead"><b>整体研判</b>本次未批出旁批问题。</p>';
            var errCards = eTops.map(function (g, i) {
                var pct = Math.round(g.stuN / B.n * 1000) / 10;
                var rep = repOf(g, true);
                var adv = RP_CN_ANNO_ADVICE[g.type] || '对照本类批注逐条回看学生原稿，归类共性问题后在讲评课集中订正。';
                return '<section class="es-ai-card">'
                    + '<div class="es-ai-h"><span class="es-ai-no">' + (i + 1) + '</span>'
                    + '<span class="es-tag err">' + esc(lbl(g)) + '</span>'
                    + '<span class="es-ai-cnt"><b>' + g.cnt + '</b> 条 · <b>' + g.stuN + '</b> 人</span>'
                    + '<span class="es-ai-pct">涉及全班 ' + pct + '%</span></div>'
                    + '<div class="es-ai-bar"><i style="width:' + Math.max(2, Math.min(100, pct)) + '%"></i></div>'
                    + '<p class="es-ai-txt"><b>' + rep.lb + '</b>：' + rep.html + '</p>'
                    + '<p class="es-ai-txt"><b>改进建议</b>：' + esc(adv) + '</p>'
                    + '</section>';
            }).join('');
            var errFocus = groups.length
                ? '<div class="es-aisum-focus"><b>讲评优先级</b><span>'
                    + eTops.map(function (g) { return esc(lbl(g)); }).join(' → ')
                    + '（前 ' + eTops.length + ' 类合计 ' + eTopSum + ' 条，占全部问题的 ' + eTopPct + '%）</span></div>'
                : '';

            /* —— 亮点侧 —— */
            var hlLbl = function (g) { return g.label || '其他亮点'; };
            var hTops = hls.slice(0, 3);
            var hTopSum = hTops.reduce(function (a, g) { return a + g.cnt; }, 0);
            var hTopPct = hStat.total ? Math.round(hTopSum / hStat.total * 100) : 0;
            var hlLead, hlBlock = '', hlFocus = '';
            if (hls.length) {
                hlLead = '<p class="es-aisum-lead is-hl"><b>亮点研判</b>本次作文共批出 <b>' + hStat.total + '</b> 条亮点批注，覆盖 <b>' + hStat.stuN + '</b> / ' + B.n
                    + ' 名已智批学生（<b>' + hStat.cov + '%</b>）。其中「' + esc(hlLbl(hTops[0])) + '」最亮眼（' + hTops[0].cnt + ' 条 / ' + hTops[0].stuN + ' 人）'
                    + (hTops.length > 1 ? '，其次为' + hTops.slice(1).map(function (g) { return '「' + esc(hlLbl(g)) + '」'; }).join('、') : '')
                    + '；前 ' + hTops.length + ' 类合计占亮点的 <b>' + hTopPct + '%</b>，亮点分布' + spreadOf(hTopPct)
                    + '；亮点 ' + hStat.total + ' 条 : 问题 ' + eStat.total + ' 条，亮点覆盖面'
                    + (hStat.cov >= 50 ? '较广' : (hStat.cov >= 25 ? '一般' : '偏窄，可先在班内示范推广')) + '。</p>';
                var hlCards = hTops.map(function (g, i) {
                    var pct = Math.round(g.stuN / B.n * 1000) / 10;
                    var rep = repOf(g, false);
                    var adv = RP_CN_HL_ADVICE[hlLbl(g)] || '对照本类亮点逐条回看学生原稿，在讲评课上集中展示并鼓励迁移。';
                    return '<section class="es-ai-card is-hl">'
                        + '<div class="es-ai-h"><span class="es-ai-no">' + (i + 1) + '</span>'
                        + '<span class="es-tag ok">' + esc(hlLbl(g)) + '</span>'
                        + '<span class="es-ai-cnt"><b>' + g.cnt + '</b> 条 · <b>' + g.stuN + '</b> 人</span>'
                        + '<span class="es-ai-pct">涉及全班 ' + pct + '%</span></div>'
                        + '<div class="es-ai-bar"><i style="width:' + Math.max(2, Math.min(100, pct)) + '%"></i></div>'
                        + '<p class="es-ai-txt"><b>' + rep.lb + '</b>：' + rep.html + '</p>'
                        + '<p class="es-ai-txt"><b>推广建议</b>：' + esc(adv) + '</p>'
                        + '</section>';
                }).join('');
                hlBlock = '<div class="es-aisum-sub"><b>亮点分析</b><span>前 ' + hTops.length + ' 类共性亮点 · 按条数降序</span></div>'
                    + '<div class="es-aisum-grid is-hl">' + hlCards + '</div>';
                hlFocus = '<div class="es-aisum-focus is-hl"><b>亮点推广</b><span>'
                    + hTops.map(function (g) { return esc(hlLbl(g)); }).join(' → ')
                    + '（前 ' + hTops.length + ' 类合计 ' + hTopSum + ' 条，占全部亮点的 ' + hTopPct + '%）</span></div>';
            } else {
                hlLead = '<p class="es-aisum-lead is-hl"><b>亮点研判</b>本次未批出亮点批注，讲评时可结合高分范文补强亮点示范。</p>';
            }

            var meta = '基于 ' + B.n + ' 份学生智批报告 · ' + eStat.total + ' 条旁批问题'
                + (hStat.total ? ' · ' + hStat.total + ' 条亮点批注' : '') + '生成';
            return '<div class="es-aisum" id="cn-aisum">'
                + '<div class="es-aisum-h"><span class="es-aisum-badge">✦ AI 分析</span>'
                + '<span class="es-aisum-t">共性问题与亮点分析汇总</span>'
                + '<span class="es-aisum-meta">' + meta + '</span></div>'
                + '<div class="es-aisum-bd">'
                + errLead + hlLead
                + (errCards ? '<div class="es-aisum-grid">' + errCards + '</div>' : '')
                + hlBlock
                + errFocus + hlFocus
                + '</div></div>';
        }

        /* ════════ m5 纠错详情：原句与修订的词级差异 ════════
           一句话里学生往往只错一个词，整句列出来读者还得自己找，因此另起「纠错详情」列：
           按词对齐两句话，只抽出不成对的词段渲染成「原词 → 改词」徽章（如 tell → told）；
           单侧没有词（整词删 / 整词补）记 ∅。整句上下文仍留在「原句与修订」列，两列分工直读 */
        function enTokens(s) {
            return String(s || '').match(/[A-Za-z0-9'’\-]+|[^\sA-Za-z0-9'’\-]/g) || [];
        }
        /* 词段回拼：标点不前置空格，避免「yesterday .」这类断词观感 */
        function enJoinToks(toks) {
            return toks.reduce(function (s, t, i) { return s + (i && !/^[.,;:!?%)\]'"]/.test(t) ? ' ' : '') + t; }, '');
        }
        /* 最长公共词序对齐后，把连续的不成对词归并成段（Keep health → Keeping healthy 视为一处改动） */
        function enDiffSegs(a, b) {
            var n = a.length, m = b.length, i, j;
            var dp = [];
            for (i = 0; i <= n; i++) { dp.push([]); for (j = 0; j <= m; j++) dp[i][j] = 0; }
            for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) {
                dp[i][j] = a[i].toLowerCase() === b[j].toLowerCase()
                    ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
            }
            var segs = [], cur = null;
            var push = function (kind, tok) {
                if (!cur) { cur = { del: [], ins: [] }; segs.push(cur); }
                cur[kind].push(tok);
            };
            i = 0; j = 0;
            while (i < n || j < m) {
                if (i < n && j < m && a[i].toLowerCase() === b[j].toLowerCase()) { cur = null; i++; j++; continue; }
                if (j < m && (i >= n || dp[i][j + 1] >= dp[i + 1][j])) { push('ins', b[j]); j++; }
                else { push('del', a[i]); i++; }
            }
            return segs;
        }
        function enDiffHtml(original, correction) {
            var segs = enDiffSegs(enTokens(original), enTokens(correction));
            if (!segs.length) return '<span class="es-diff-same">与修订一致</span>';
            return '<span class="es-diff">' + segs.map(function (sg) {
                var o = enJoinToks(sg.del), c = enJoinToks(sg.ins);
                return '<span class="es-diff-chip" title="原句「' + esc(o || '—') + '」→ 修订「' + esc(c || '删去') + '">'
                    + (o ? '<span class="o">' + esc(o) + '</span>' : '<span class="nil">∅</span>')
                    + '<i class="ar">→</i>'
                    + (c ? '<span class="n">' + esc(c) + '</span>' : '<span class="nil">∅</span>')
                    + '</span>';
            }).join('') + '</span>';
        }

        /* ════════ 类型标签 + 定高内滚面板（英语 m5 / 语文 m5 问题榜共用） ════════
           groups 已按人次降序；首类默认选中，每次只展开一类的全部条目；
           面板定高内滚，切换类型不改变模块占高；全部面板都在 DOM 里，
           打印时由 @media print 全量回展（纸质稿要全集） */
        function ttBlock(id, groups, unit, cntWord, good) {
            cntWord = cntWord || '人次';
            var chips = groups.map(function (g, i) {
                return '<button type="button" role="tab" class="es-tt-chip' + (i ? '' : ' on') + '"'
                    + ' aria-selected="' + (i ? 'false' : 'true') + '" data-tt="' + esc(g.type) + '"'
                    + ' title="' + esc(g.label + '：' + g.cnt + ' ' + cntWord + ' / ' + g.stuN + ' 人') + '">'
                    + esc(g.label) + '<b>' + g.cnt + '</b></button>';
            }).join('');
            var panes = groups.map(function (g, i) {
                return '<section class="es-tt-pane' + (i ? '' : ' on') + '" role="tabpanel" data-tt-pane="' + esc(g.type) + '">'
                    + '<div class="es-tt-ph"><span class="es-tag ' + (good ? 'ok' : 'err') + '">' + esc(g.label) + '</span>'
                    + '<span class="es-err-c"><b>' + g.cnt + '</b> ' + cntWord + ' · <b>' + g.stuN + '</b> 人</span></div>'
                    + '<div class="es-tt-meta">' + g.metaHtml + '</div>'
                    + '<div class="es-tt-scroll">' + g.bodyHtml + '</div></section>';
            }).join('');
            return '<div class="es-tt' + (good ? ' es-tt-good' : '') + '" id="' + id + '">'
                + '<div class="es-tt-bar" role="tablist" aria-label="类型切换">' + chips + '</div>'
                + '<div class="es-tt-body">' + panes + '</div></div>';
        }
        /* 面板头计数 + 学生名单（前 6 人 + 「等 N 人」，全量悬停可见） */
        function ttMeta(cnt, stuN, names, extra, cntWord) {
            return '<span class="es-err-c"><b>' + cnt + '</b> ' + (cntWord || '人次') + ' · <b>' + stuN + '</b> 人' + (extra || '') + '</span>'
                + '<span class="es-err-stus" title="' + esc(names.join('、')) + '">'
                + esc(names.slice(0, 6).join('、')) + (names.length > 6 ? ' 等 ' + names.length + ' 人' : '') + '</span>';
        }

        /* ════════ 题目切换条 ════════ */
        /* 题号标签：纯数字题号显示「第 N 题」，非数字（如「第一节」）原样显示，避免「第 第一节 题」 */
        function noLabel(no) { return /^\d+$/.test(no) ? '第 ' + no + ' 题' : no; }
        function qbarHtml() {
            var pills = QS.length > 1
                ? '<div class="es-q-pills">' + QS.map(function (x) {
                    return '<button type="button" class="es-pill' + (x.qid === QID ? ' on' : '') + '" data-q="' + x.qid + '">'
                        + esc(noLabel(x.no)) + ' · ' + esc(x.genre.split(' ')[0]) + '</button>';
                }).join('') + '</div>'
                : '';
            /* 题目标签行（学科 / 题号 / 文体 / 满分 / 字数 / 已智批）已按需求取消，不再渲染 .es-q-tags */
            /* 结构化评分标准（英语、语文题均提供 rubric，结构与答题卡评分标准一致）：
               - 普通字段行 { k, v }（题型 / 交际目的 / 材料核心 / 续写结构要素等）
               - 英语应用文内容要点 { k, points:[{ t, s, full, partial, none }], total }，每条给分值 + 完整/部分/缺失三档判定
               - 语文立意分层 { k, bands:[{ name, range, tier, judge, points[] }], hint }（一类～四类立意）
               - 列表块 { k, ul:[...], hint }（亮点方向 / 失误情形 / 论据参考）
               - 小节标题行 { sep }（如「续写结构」）
               - 兼容旧式要点胶囊行 { k, list:[{ t, s }], total }
               纯只读展示（无输入控件）；展开题干时与字数要求一并显示，折叠态隐藏，打印由 @media print 强制展开 */
            var rub = '';
            if (QU.rubric) {
                rub = '<div class="es-q-rubric">'
                    + '<div class="es-q-rhd"><span class="es-q-rt">评分标准</span>'
                    + '<span class="es-q-rw">字数要求 <b>' + esc(QU.wordReq) + '</b></span></div>'
                    + QU.rubric.rows.map(function (row) {
                        if (row.sep) return '<div class="es-q-sep">' + esc(row.sep) + '</div>';
                        var val;
                        if (row.points) {
                            val = '<span class="es-q-p3s">' + row.points.map(function (p, i) {
                                return '<span class="es-q-p3"><span class="es-q-p3h"><i>' + (i + 1) + '</i>'
                                    + '<span class="es-q-p3t">' + esc(p.t) + '</span>'
                                    + (p.s != null ? '<b>' + p.s + ' 分</b>' : '') + '</span>'
                                    + '<span class="es-q-p3d">'
                                    + (p.full ? '<span class="es-q-p3c"><em class="full">完整</em>' + esc(p.full) + '</span>' : '')
                                    + (p.partial ? '<span class="es-q-p3c"><em class="part">部分</em>' + esc(p.partial) + '</span>' : '')
                                    + (p.none ? '<span class="es-q-p3c"><em class="none">缺失</em>' + esc(p.none) + '</span>' : '')
                                    + '</span></span>';
                            }).join('')
                                + (row.total != null ? '<span class="es-q-rtotal">要点合计 ' + row.total + ' 分</span>' : '')
                                + '</span>';
                        } else if (row.bands) {
                            val = '<span class="es-q-bandw">'
                                + (row.hint ? '<span class="es-q-hint">' + esc(row.hint) + '</span>' : '')
                                + row.bands.map(function (b, i) {
                                    return '<span class="es-q-band" data-band="' + (i + 1) + '">'
                                        + '<span class="es-q-band-h"><span class="es-q-band-n">' + esc(b.name) + '</span>'
                                        + (b.range ? '<span class="es-q-band-r">' + esc(b.range) + '</span>' : '')
                                        + (b.tier ? '<span class="es-q-band-t">' + esc(b.tier) + '</span>' : '')
                                        + '</span>'
                                        + (b.judge ? '<span class="es-q-band-j">' + esc(b.judge) + '</span>' : '')
                                        + (b.points && b.points.length ? '<span class="es-q-ul">' + b.points.map(function (t) {
                                            return '<span class="es-q-li">' + esc(t) + '</span>';
                                        }).join('') + '</span>' : '')
                                        + '</span>';
                                }).join('')
                                + '</span>';
                        } else if (row.ul) {
                            val = (row.hint ? '<span class="es-q-hint">' + esc(row.hint) + '</span>' : '')
                                + '<span class="es-q-ul">' + row.ul.map(function (t) {
                                    return '<span class="es-q-li">' + esc(t) + '</span>';
                                }).join('') + '</span>';
                        } else if (row.list) {
                            val = '<span class="es-q-pts">' + row.list.map(function (p, i) {
                                return '<span class="es-q-pt"><i>' + (i + 1) + '</i>' + esc(p.t)
                                    + (p.s != null ? '<b>' + p.s + ' 分</b>' : '') + '</span>';
                            }).join('')
                                + (row.total != null ? '<span class="es-q-rtotal">合计 ' + row.total + ' 分</span>' : '')
                                + '</span>';
                        } else val = esc(row.v);
                        var hint = (row.hint && !row.bands && !row.ul) ? '<span class="es-q-hint">' + esc(row.hint) + '</span>' : '';
                        return '<div class="es-q-ri"><span class="es-q-rk">' + esc(row.k) + '</span>'
                            + '<span class="es-q-rv">' + hint + val + '</span></div>';
                    }).join('')
                    + '</div>';
            }
            return '<div class="es-qcard" id="es-qbar">'
                + '<span class="prd-badge" data-prd="ES-01" title="查看 PRD ES-01：作文报告准入与多题切换">ES-01</span>'
                /* 标题行只留标题与题目切换；题目信息区只保留题干（默认折叠一行）+ 展开后的评分标准 */
                + '<div class="es-q-head"><span class="es-q-title">班级作文报告</span>' + pills + '</div>'
                + '<div class="es-q-info collapsed" id="esQInfo">'
                + '<div class="es-q-text" id="esQText">' + esc(QU.title) + '</div>'
                + rub
                + '<button type="button" class="es-q-toggle" id="esQToggle" aria-expanded="false" aria-controls="esQText">展开<i>▾</i></button>'
                + '</div></div>';
        }

        /* ════════ 优秀范文明细（英语模块 8、语文模块 7 共用） ════════
           取代原「学生得分明细」：默认只列得分率 ≥ 75% 的已智批学生（按得分降序），
           教师可从其余已智批学生中手动添加、也可把个别学生移出名单；
           增删结果按「作业 / 题目 / 班级」存 sessionStorage，切题或刷新后保留，
           「恢复默认」一键回到得分率 ≥ 75% 的初始名单；
           「添加学生」开居中弹窗选人（点学生即加入并留在弹窗内继续选）；
           名单行「查看原卷」开学生作文答题卡大弹窗（paperOpenModal），
           「查看报告」复用 [data-act="view"] 委托打开该生个人智批报告 */
        var EXCEL_RATE = 75;
        var EXCEL_KEY = 'rp-excel-' + HW + '-' + CLS + '-' + QID;
        var excelState = (function () {
            try {
                var o = JSON.parse(sessionStorage.getItem(EXCEL_KEY) || 'null');
                if (o && Array.isArray(o.add) && Array.isArray(o.del)) {
                    return { add: o.add.map(String), del: o.del.map(String) };
                }
            } catch (e) {}
            return { add: [], del: [] };
        })();
        function excelSave() {
            try { sessionStorage.setItem(EXCEL_KEY, JSON.stringify(excelState)); } catch (e) {}
        }
        function excelPool() {
            return VALID.slice().sort(function (a, b) {
                return b.score - a.score || String(a.examNum).localeCompare(String(b.examNum));
            });
        }
        function excelDefault() { return VALID.filter(function (s) { return s.rate >= EXCEL_RATE; }); }
        function excelRoster() {
            return excelPool().filter(function (s) {
                var num = String(s.examNum);
                if (excelState.add.indexOf(num) >= 0) return true;
                if (excelState.del.indexOf(num) >= 0) return false;
                return s.rate >= EXCEL_RATE;
            });
        }
        function excelCands() {
            var inList = {};
            excelRoster().forEach(function (s) { inList[String(s.examNum)] = 1; });
            return excelPool().filter(function (s) { return !inList[String(s.examNum)]; });
        }
        function excelHasEdit() { return excelState.add.length + excelState.del.length > 0; }
        function excelTableHtml() {
            var en = QU.subject === 'en', list = excelRoster();
            if (!list.length) return '<div class="es-empty">当前名单为空，可点「添加学生」手动加入</div>';
            /* 语文名单表：与班级作文报告【定性分析】明细表同列（姓名 / 题目 / 成绩 / 字数 / 立意 / 选材 / 结构 / 核心要素 / 作文档位），
               不设「分层等级」列，末列为该生类文（作文档位）；行尾挂「查看原卷」「查看报告」「移除」操作
               （操作列要放两个按钮 + 文字「移除」，列宽由 11% 调到 19%，长文本列相应收窄保总和 100%） */
            if (!en) {
                return '<div class="tbl-wrap"><table class="tbl es-xl-tbl es-xl-cn"><colgroup>'
                    + '<col style="width:6.5%"><col style="width:10%"><col style="width:4.5%"><col style="width:4%">'
                    + '<col style="width:13.5%"><col style="width:10%"><col style="width:13.5%"><col style="width:13%">'
                    + '<col style="width:6%"><col style="width:19%">'
                    + '</colgroup><thead><tr>'
                    + '<th>姓名</th><th>题目</th><th class="num">成绩</th><th class="num">字数</th>'
                    + '<th>立意</th><th>选材</th><th>结构</th><th>核心要素</th><th>作文档位</th>'
                    + '<th class="no-print">操作</th></tr></thead><tbody>'
                    + list.map(function (s) {
                        var structure = s.structurePattern || '';
                        if (s.structurePoints) structure = structure ? structure + '（' + s.structurePoints + '）' : s.structurePoints;
                        return '<tr>'
                            + '<td class="es-xl-c-nm"><b class="es-xl-nm">' + esc(s.name) + '</b></td>'
                            + '<td class="es-xl-c-t">' + esc(s.essayTitle || '—') + '</td>'
                            + '<td class="num">' + s.score + '</td>'
                            + '<td class="num">' + (s.wordCount || '—') + '</td>'
                            + '<td class="es-xl-c-t">' + esc(s.stance || '—') + '</td>'
                            + '<td class="es-xl-c-t">' + esc(s.materialType || '—') + '</td>'
                            + '<td class="es-xl-c-t">' + esc(structure || '—') + '</td>'
                            + '<td class="es-xl-c-t">' + esc(s.coreElements || '—') + '</td>'
                            + '<td class="es-xl-c-lv"><span class="es-tag">' + esc(s.level || '—') + '</span></td>'
                            + '<td class="no-print"><span class="es-xl-ops">'
                            + '<button type="button" class="rp-btn sm" data-act="paper" data-name="' + esc(s.name) + '" data-num="' + esc(s.examNum) + '" title="查看 ' + esc(s.name) + ' 的作文原卷">查看原卷</button>'
                            + '<button type="button" class="rp-btn sm" data-act="view" data-name="' + esc(s.name) + '" data-num="' + esc(s.examNum) + '">查看报告</button>'
                            + '<button type="button" class="es-xl-del" data-excel="del" data-num="' + esc(s.examNum) + '" title="将 ' + esc(s.name) + ' 移出名单">移除</button>'
                            + '</span></td></tr>';
                    }).join('') + '</tbody></table></div>';
            }
            return '<div class="tbl-wrap"><table class="tbl es-xl-tbl"><thead><tr>'
                + '<th>序号</th><th>姓名</th><th>考号</th><th class="num">得分</th><th class="num">得分率</th>'
                + '<th>' + (en ? '档位' : '类文') + '</th><th class="num">' + (en ? '词数' : '字数') + '</th>'
                + '<th class="no-print">操作</th></tr></thead><tbody>'
                + list.map(function (s, i) {
                    return '<tr><td>' + (i + 1) + '</td>'
                        + '<td><b class="es-xl-nm">' + esc(s.name) + '</b></td>'
                        + '<td>' + esc(s.examNum) + '</td>'
                        + '<td class="num">' + s.score + '</td><td class="num">' + s.rate + '%</td>'
                        + '<td><span class="es-tag">' + esc(s.level) + '</span></td>'
                        + '<td class="num">' + s.wordCount + '</td>'
                        + '<td class="no-print"><span class="es-xl-ops">'
                        + '<button type="button" class="rp-btn sm" data-act="paper" data-name="' + esc(s.name) + '" data-num="' + esc(s.examNum) + '" title="查看 ' + esc(s.name) + ' 的作文原卷">查看原卷</button>'
                        + '<button type="button" class="rp-btn sm" data-act="view" data-name="' + esc(s.name) + '" data-num="' + esc(s.examNum) + '">查看报告</button>'
                        + '<button type="button" class="es-xl-del" data-excel="del" data-num="' + esc(s.examNum) + '" title="将 ' + esc(s.name) + ' 移出名单">移除</button>'
                        + '</span></td></tr>';
                }).join('') + '</tbody></table></div>';
        }
        /* ── 查看原卷：学生作文答题卡大弹窗（名单操作列「查看原卷」入口） ──
           与个人智批报告弹窗职责分开：这里只看该生原卷卷面——语文按作文稿纸方格排、英语按横线答题纸排，
           纸面右上给红笔得分。原型不含学生原稿扫描件：语文按该生定性画像（题目 / 立意 / 名言 / 素材 /
           成语）拼出演示样张，英语用该生已生成的原稿段落（s.essay.orig）；底部统一标注「演示样张 ·
           非真实扫描件」。弹窗挂 body 下（同添加学生弹窗，避免内联挂载的动画 transform 劫持 fixed 包含块），
           点遮罩 / × / Esc 关闭 */
        function paperModalEl() { return document.getElementById('esPaperMask'); }
        /* 语文演示样张正文：按该生定性画像字段（题目 / 立意 / 名言 / 素材 / 成语）拼 6 段，
           同一学生每次打开结果稳定；纯演示样张，不是该生真实原稿 */
        /* 备用素材 / 名言池：学生画像里素材或名言不足两条时按学生取一条不重名的，避免演示样张整段重复 */
        var ES_PM_MAT_FB = [
            { title: '景德镇制瓷', description: '景德镇手工制瓷须经拉坯、利坯、施釉、画坯、烧窑数十道工序，一件成品常需数月等待。' },
            { title: '王津修钟表', description: '故宫钟表修复师王津修复古钟表数十年，一座旧钟常需数月，逐个零件清洗校正方能重新走动。' },
            { title: '榫卯结构', description: '传统木构以榫卯咬合，不靠一钉一铁；手工凿卯的功夫，恰是机器标准件难以替代的部分。' },
            { title: 'AI 一键生成', description: 'AI 可在数秒内生成一幅画或一篇文章，而反复修改、推翻重来的过程，恰是创作者能力生长的路径。' }
        ];
        var ES_PM_QUOTE_FB = [
            { content: '志不求易者成，事不避难者进。', author: '《后汉书》' },
            { content: '道虽迩，不行不至；事虽小，不为不成。', author: '《荀子》' },
            { content: '少年易老学难成，一寸光阴不可轻。', author: '朱熹' },
            { content: '合抱之木，生于毫末；九层之台，起于累土。', author: '《老子》' }
        ];
        function cnPaperEssay(s) {
            var q = (s.quotes && s.quotes[0]) || { content: '天行健，君子以自强不息。', author: '《周易》' };
            var q2 = (s.quotes && s.quotes[1]) || null;
            var m0 = (s.materials && s.materials[0]) || { title: '制陶', description: '古人制陶，一坯之成，必经七十二手，每一道工序都不能省。' };
            var m1 = (s.materials && s.materials[1]) || null;
            var idm = s.idioms && s.idioms.length ? s.idioms : ['持之以恒', '精益求精', '玉汝于成'];
            var i0 = idm[0], i1 = idm[1] || idm[0], i2 = idm[2] || idm[0];
            var st = s.stance || '被省略的工序里，藏着不可替代的东西';
            var title = s.essayTitle || '被省略的工序';
            var ph = esPmHash('paper|' + (s.examNum || '') + '|' + (s.name || ''));
            if (!m1 || m1.title === m0.title) {
                m1 = m0;
                for (var a = 0; a < ES_PM_MAT_FB.length; a++) {
                    var cm = ES_PM_MAT_FB[(ph + a) % ES_PM_MAT_FB.length];
                    if (cm.title !== m0.title) { m1 = cm; break; }
                }
            }
            if (!q2 || q2.content === q.content) {
                q2 = q;
                for (var b = 0; b < ES_PM_QUOTE_FB.length; b++) {
                    var cq = ES_PM_QUOTE_FB[(ph + b) % ES_PM_QUOTE_FB.length];
                    if (cq.content !== q.content) { q2 = cq; break; }
                }
            }
            var paras = [
                '「' + q.content + '」' + (q.author ? '——' + q.author : '') + '。古人制陶，一坯之成，必经七十二手，每一道工序都不能省；今天用 3D 打印，几十分钟便可制成一件形制相近的瓷。' + st + '，这不仅是一句判断，更是我们这一代人在加速时代必须写下的回答。',
                '效率的边界，在于「' + i0 + '」。' + m0.title + '的事例令人深思：' + m0.description + '可见被省略的并非只是时间，而是工序沉淀在人身上的东西。',
                '过程的厚度，来自「' + i1 + '」。' + m1.title + '同样给人启发：' + m1.description + '那些看似冗余的重复，终将内化为一个人的眼与手。',
                '再往深处看，答案系于「' + i2 + '」。「' + q2.content + '」' + (q2.author ? '——' + q2.author : '') + '。当效率成为手段而非目的，人才不会在加速中失去自己的位置。',
                '我也曾被「一键完成」的便利所吸引。可抄来的答案、代写的文字，交上去的只是结果，长不出来的却是自己。于是我又回到稿纸前，一笔一画重新来过。',
                '回望制陶的七十二手，' + st + '。愿我们都能守住「' + i2 + '」的定力，不回避该亲历的磨砺，在效率时代写下属于自己的篇章。'
            ];
            return { title: title, paragraphs: paras };
        }
        /* 作文稿纸排版（移植自「作文稿纸仿手写」引擎，仅保留 DOM 渲染所需的排版与仿手写扰动）：
           24 格 × 20 行一页、标题居中、段首缩进 2 格、行首闭标点挤进上一格、行尾开标点移至下一行；
           逐字抖动由每格内联 CSS 变量驱动（同字序每次渲染一致，不闪烁） */
        var ES_PM_COLS = 24, ES_PM_ROWS = 20;
        var ES_PM_CLOSE = '，。、；：？！）】》」』〉〕…—·”’％‰,.;:?!)]}%';
        var ES_PM_OPEN = '（【《「『〈〔“([{';
        var ES_PM_PUNCT = '，。、；：？！';
        function esPmHash(str) {
            var h = 2166136261 >>> 0;
            for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
            return h >>> 0;
        }
        function esPmRnd(a) {
            return function () {
                a |= 0; a = (a + 0x6D2B79F5) | 0;
                var t = Math.imul(a ^ (a >>> 15), 1 | a);
                t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
                return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
            };
        }
        function esPmCell(ch, key) {
            var rnd = esPmRnd(esPmHash(key + '|' + ch));
            return {
                ch: ch,
                rot: (rnd() * 2 - 1) * 1.44,                 /* ±1.44°（jitter 0.6 对应 ±2.4° × 0.6） */
                dx: (rnd() * 2 - 1) * 0.03,                  /* em */
                dy: (rnd() * 2 - 1) * 0.036 + 0.012,
                sc: 1 + (rnd() * 2 - 1) * 0.036,
                ink: 0.82 + rnd() * 0.12,
                sq: ''
            };
        }
        function esPmLayout(essay) {
            var lines = [], seq = 0;
            var mk = function (ch) { return esPmCell(ch, (seq++) + ':' + ch); };
            var blankRow = function () { var a = [], i; for (i = 0; i < ES_PM_COLS; i++) a.push(null); return a; };
            var title = String(essay.title || '').replace(/^《|》$/g, '').trim();
            if (title) {
                var tc = Array.from(title);
                for (var ti = 0; ti < tc.length; ti += ES_PM_COLS) {
                    var seg = tc.slice(ti, ti + ES_PM_COLS), st = Math.floor((ES_PM_COLS - seg.length) / 2);
                    var trow = blankRow();
                    for (var k = 0; k < seg.length; k++) trow[st + k] = mk(seg[k]);
                    lines.push(trow);
                }
            }
            (essay.paragraphs || []).forEach(function (p) {
                var chars = Array.from(String(p || '').replace(/\s+/g, ''));
                if (!chars.length) return;
                var row = [null, null];                      /* 段首缩进 2 格 */
                var i = 0;
                while (i < chars.length) {
                    var ch = chars[i];
                    if (ES_PM_OPEN.indexOf(ch) >= 0 && row.length === ES_PM_COLS - 1) {
                        row.push(null); lines.push(row); row = [];   /* 行尾禁则 */
                    }
                    if (row.length >= ES_PM_COLS) {
                        if (ES_PM_CLOSE.indexOf(ch) >= 0) {           /* 行首禁则：挤进上一行末格 */
                            var prev = row[ES_PM_COLS - 1];
                            if (prev && prev.sq.length < 2) { prev.sq += ch; i++; continue; }
                        }
                        lines.push(row); row = [];
                    }
                    row.push(mk(ch)); i++;
                }
                if (row.length) lines.push(row);
            });
            if (!lines.length) lines.push(blankRow());
            while (lines.length % ES_PM_ROWS !== 0) lines.push(blankRow());
            var pages = [];
            for (var r = 0; r < lines.length; r += ES_PM_ROWS) pages.push(lines.slice(r, r + ES_PM_ROWS));
            return pages;
        }
        function esPmGridHtml(essay) {
            var pages = esPmLayout(essay);
            var h = '<div class="es-pw-pages" style="--es-pw-cols:' + ES_PM_COLS + ';--es-pw-font-k:.74">';
            pages.forEach(function (page, pi) {
                h += '<div class="es-pw-page"><div class="es-pw-frame"><div class="es-pw-grid">';
                page.forEach(function (row) {
                    h += '<div class="es-pw-row">';
                    for (var c = 0; c < ES_PM_COLS; c++) {
                        var cell = row[c];
                        if (!cell) { h += '<div class="es-pw-cell"></div>'; continue; }
                        var p = ES_PM_PUNCT.indexOf(cell.ch) >= 0 ? ' es-pw-punct' : '';
                        h += '<div class="es-pw-cell"><i class="es-pw-ch' + p + '"'
                            + ' style="--r:' + cell.rot.toFixed(2) + 'deg;--x:' + cell.dx.toFixed(3) + 'em;--y:' + cell.dy.toFixed(3)
                            + 'em;--s:' + cell.sc.toFixed(3) + ';--o:' + cell.ink.toFixed(2) + '">' + esc(cell.ch) + '</i>'
                            + (cell.sq ? '<b class="es-pw-sq">' + esc(cell.sq) + '</b>' : '') + '</div>';
                    }
                    h += '</div>';
                });
                h += '</div></div></div><div class="es-pw-pageno">第 ' + (pi + 1) + ' 页 / 共 ' + pages.length + ' 页</div>';
            });
            return h + '</div>';
        }
        /* 英语原稿：横线答题纸（每页 16 行、按单词折行、段首选行缩进、称谓 / 落款右对齐） */
        function esPmRuledHtml(s) {
            var e = s.essay || null;
            var rows = [];
            if (e && e.title) rows.push({ t: e.title, cls: ' is-title' });
            (e && e.orig ? e.orig : []).forEach(function (p) {
                var words = String(p || '').split(/\s+/).filter(function (w) { return w.length; });
                var cur = '', first = true;
                words.forEach(function (w) {
                    if (!cur.length) { cur = w; return; }
                    if ((cur + ' ' + w).length <= 78) cur += ' ' + w;
                    else { rows.push({ t: cur, cls: first ? ' is-p1' : '' }); first = false; cur = w; }
                });
                if (cur.length) rows.push({ t: cur, cls: first ? ' is-p1' : '' });
            });
            if (e && e.sign) e.sign.forEach(function (x) { rows.push({ t: x, cls: ' is-sign' }); });
            var PER = 16, pages = [];
            if (!rows.length) rows.push({ t: '', cls: '' });
            while (rows.length % PER !== 0) rows.push({ t: '', cls: '' });
            for (var i = 0; i < rows.length; i += PER) pages.push(rows.slice(i, i + PER));
            var h = '';
            pages.forEach(function (page, pi) {
                h += '<div class="es-pw-page is-en"><div class="es-pw-lines">';
                page.forEach(function (r) {
                    h += '<div class="es-pw-ln' + r.cls + '">' + esc(r.t) + '</div>';
                });
                h += '</div></div><div class="es-pw-pageno">第 ' + (pi + 1) + ' 页 / 共 ' + pages.length + ' 页</div>';
            });
            return h;
        }
        function paperModalHtml(s) {
            var en = QU.subject === 'en';
            var title = en ? ((s.essay && s.essay.title) || '—') : (s.essayTitle || '—');
            var sub = esc(CLS) + ' 班 · ' + esc(s.name) + ' · 考号 ' + esc(s.examNum)
                + ' · 题目 ' + esc(title) + ' · ' + (en ? '词数 ' : '字数 ') + s.wordCount
                + ' · 满分 ' + QU.full + ' 分 · 得分 ' + s.score + ' 分（' + s.rate + '% · ' + esc(s.level) + '）';
            var head = '<div class="es-pw-head"><div class="es-pw-head-t">进步中学 · ' + (en ? '英语' : '语文') + ' 作文答题卡</div>'
                + '<div class="es-pw-head-wm">演示样张</div>'
                + '<div class="es-pw-head-i">班级：' + esc(CLS) + ' 班　　姓名：' + esc(s.name) + '　　考号：' + esc(s.examNum)
                + '　　题目：' + esc(title) + '</div>'
                + '<div class="es-pw-stamp">' + s.score + '</div></div>';
            var body = en ? esPmRuledHtml(s) : esPmGridHtml(cnPaperEssay(s));
            return '<div class="es-pm-panel" role="dialog" aria-modal="true" aria-label="学生作文原卷">'
                + '<div class="es-pm-h"><b>学生原卷</b><span class="es-pm-sub">' + sub + '</span>'
                + '<button type="button" class="es-pm-x" data-paper-x title="关闭（Esc）">×</button></div>'
                + '<div class="es-pm-b"><div class="es-pm-sheet">' + head + body + '</div></div>'
                + '<div class="es-pm-f">智能批改演示样张 · 非真实扫描件 · 按该生智批画像还原原卷版式</div></div>';
        }
        function paperCloseModal() {
            var m = paperModalEl();
            if (m && m.parentNode) m.parentNode.removeChild(m);
            if ((!stuMask || stuMask.hidden) && !excelModalEl()) document.body.style.overflow = '';
            if (typeof rpMaskSync === 'function') rpMaskSync();
        }
        function paperOpenModal(num) {
            var s = num ? stuByNum(num) : null;
            if (!s) { rpToast('未找到该生的作文记录', true); return; }
            paperCloseModal();
            var m = paperModalEl();
            if (!m) {
                m = document.createElement('div');
                m.id = 'esPaperMask';
                m.className = 'es-pm-mask rp-scope';
                document.body.appendChild(m);
            }
            m.innerHTML = paperModalHtml(s);
            m.hidden = false;
            m.onclick = function (e) {
                if (e.target === m || (e.target.closest && e.target.closest('[data-paper-x]'))) paperCloseModal();
            };
            document.body.style.overflow = 'hidden';
            if (typeof rpMaskSync === 'function') rpMaskSync();
            var x = m.querySelector('.es-pm-x');
            if (x) x.focus();
        }
        /* 添加学生候选弹窗：候选学生以居中弹窗选择（不再占名单上方一行）；弹窗挂 body 下
           （内联挂载时 .wb-pane.active 的入场动画含 transform，会劫持 pane 内 fixed 的包含块）；
           点学生即加入并留在弹窗内继续选，点遮罩 / × / 完成 / Esc 关闭 */
        function excelModalEl() { return document.getElementById('esExcelMask'); }
        function excelModalHtml() {
            var cands = excelCands();
            return '<div class="es-xl-modal" role="dialog" aria-modal="true" aria-label="添加学生到优秀范文明细名单">'
                + '<div class="es-xl-mh"><b>添加学生</b>'
                + '<span class="es-xl-mc">可添加 ' + cands.length + ' 人 · 未在名单内的已智批学生（按得分降序）</span>'
                + '<button type="button" class="es-xl-mx" data-excel-x title="关闭（Esc）">×</button></div>'
                + '<div class="es-xl-mb">'
                + (cands.length ? '<div class="es-xl-cands">' + cands.map(function (s) {
                    return '<button type="button" class="es-xl-cand" data-excel="add" data-num="' + esc(s.examNum) + '"'
                        + ' title="添加 ' + esc(s.name) + '（考号 ' + esc(s.examNum) + ' · ' + s.score + ' 分 · 得分率 ' + s.rate + '%）">'
                        + '<span class="nm">' + esc(s.name) + '</span><span class="rt">' + s.score + ' 分</span><span class="plus">＋</span></button>';
                }).join('') + '</div>' : '<div class="es-empty">其余已智批学生均已在名单中</div>')
                + '</div>'
                + '<div class="es-xl-mf"><span class="es-xl-mf-t">点击学生即加入名单，可连续添加；移出名单请在名单行点「移除」</span>'
                + '<button type="button" class="rp-btn sm" data-excel-x>完成</button></div></div>';
        }
        function refreshExcelModal() {
            var m = excelModalEl();
            if (m) m.innerHTML = excelModalHtml();
        }
        function excelCloseModal() {
            var m = excelModalEl();
            if (m && m.parentNode) m.parentNode.removeChild(m);
            if (!stuMask || stuMask.hidden) document.body.style.overflow = '';
        }
        function excelOpenModal() {
            var m = excelModalEl();
            if (!m) {
                m = document.createElement('div');
                m.id = 'esExcelMask';
                m.className = 'es-xl-mask rp-scope';
                document.body.appendChild(m);
            }
            m.onclick = function (e) {
                if (e.target === m || (e.target.closest && e.target.closest('[data-excel-x]'))) { excelCloseModal(); return; }
                var b = e.target.closest && e.target.closest('[data-excel="add"]');
                if (!b) return;
                var num = b.getAttribute('data-num') || '';
                if (!num) return;
                excelState.del = excelState.del.filter(function (x) { return x !== num; });
                if (excelState.add.indexOf(num) < 0) excelState.add.push(num);
                excelSave();
                refreshExcelMod();
                refreshExcelModal();
            };
            m.innerHTML = excelModalHtml();
            document.body.style.overflow = 'hidden';
            var x = m.querySelector('.es-xl-mx');
            if (x) x.focus();
        }
        function excelBodyHtml() {
            var list = excelRoster(), defN = excelDefault().length;
            return '<div class="es-xl-bar no-print">'
                + '<span class="es-xl-cnt">名单 <b>' + list.length + '</b> 人<small>默认得分率 ≥ ' + EXCEL_RATE + '% 共 ' + defN + ' 人</small></span>'
                + '<span class="es-xl-acts">'
                + '<button type="button" class="rp-btn sm" data-excel="pick" aria-haspopup="dialog">＋ 添加学生</button>'
                + (excelHasEdit() ? '<button type="button" class="es-xl-reset" data-excel="reset" title="恢复默认名单（得分率 ≥ ' + EXCEL_RATE + '%）">恢复默认</button>' : '')
                + '</span></div>'
                + excelTableHtml();
        }
        /* 名单局部刷新：只重写本模块 body 容器，不重排整页、不丢滚动位置 */
        function refreshExcelMod() {
            var box = document.getElementById('esExcel');
            if (box) box.innerHTML = excelBodyHtml();
        }

        /* ════════ 英语 m3「维度得分」· 维度 AI 评价（规则拼装，版式对齐 m5 的 AI 分析卡） ════════
           逐维度汇总学生智批报告，每张维度卡底部挂一块 AI 评价：
           ① 整体评价：本维度班级得分率 + 三维名次 + 与学科组差（pp）+ 得分率档位定性；
           ② 建议指向：个人报告 suggestions 按 category 归类，给涉及学生数 / 占比 + 最高频建议原文（人次）；
           ③ 数据支撑：内容 ← 第三、四档学生 contentUp 条目类型分布；语言 ← 语法错误人次 / 首要类型 + 佳句亮点人数与处数；
                       结构 ← 第三、四档学生 logicUp 条目类型分布；
           ④ 讲评落点：取该维度最高频建议原文作专项讲评方向，无建议时取固定策略字典。
           全部数字由学生级数据现算；接入大模型时按 prompt/英语作文报告-m3-维度得分AI评价汇总-提示词.md 生成同构 JSON */
        var RP_EN_DIM_BAND = function (rate) {
            return rate >= 85 ? '优势维度' : rate >= 70 ? '良好' : rate >= 55 ? '中等' : rate >= 35 ? '偏弱' : '薄弱';
        };
        var RP_EN_DIM_ACTION = {
            content: '对照题目要点逐条核查审题与要点覆盖，讲评时用学生原稿示范补足细节与收束。',
            language: '按高频错误类型逐类订正，并安排高级词汇 / 句式替换练习。',
            structure: '按段落功能重排提纲，补衔接词并示范结尾回扣主题。'
        };
        function enDimAiHtml(k, meta, d, B, diffPP, g, A, POL) {
            if (!B.n) return '';
            var rank = A.dims.slice().sort(function (a, b) { return b.rate - a.rate; })
                .map(function (x) { return x.k; }).indexOf(k) + 1;
            var cmp = diffPP > 0.05 ? '高于学科组 <b>+' + diffPP.toFixed(1) + 'pp</b>'
                : (diffPP < -0.05 ? '低于学科组 <b>' + Math.abs(diffPP).toFixed(1) + 'pp</b>' : '与学科组持平');
            var lead = '本班「' + meta.n + '」平均得分率 <b>' + d.rate + '%</b>，三维中排第 <b>' + rank + '</b>，'
                + cmp + '（' + g.n + ' 人），属' + RP_EN_DIM_BAND(d.rate) + '。';
            /* 教学建议按维度归类：涉及学生按考号去重；建议原文按完全相同文案归并计数（同文案先出现者在前） */
            var sugStu = {}, sugMap = {}, sugSeq = [];
            VALID.forEach(function (s) {
                (s.suggestions || []).forEach(function (x) {
                    if (x.category !== k) return;
                    sugStu[s.examNum] = 1;
                    var t = String(x.content || '').trim();
                    if (!t) return;
                    if (!sugMap[t]) { sugMap[t] = 0; sugSeq.push(t); }
                    sugMap[t]++;
                });
            });
            var sugN = Object.keys(sugStu).length;
            var topSug = sugSeq.map(function (t) { return { t: t, n: sugMap[t] }; })
                .sort(function (a, b) { return b.n - a.n; })[0] || null;
            /* 建议原文自带句末句号，嵌入「」引用时去掉尾标点，避免「…。」观感 */
            var stripEnd = function (t) { return t.replace(/[。；;.\s]+$/, ''); };
            var sugLine = sugN
                ? '<b>' + sugN + '</b> 名学生（' + (Math.round(sugN / B.n * 1000) / 10) + '%）的个人报告把该维度列为改进方向'
                    + (topSug ? '，最高频建议「' + esc(stripEnd(topSug.t)) + '」（' + topSug.n + ' 人次）' : '') + '。'
                : '本次无学生个人报告把该维度列为改进方向。';
            var ev;
            if (k === 'language') {
                var errTot = 0, errStu = {}, hiStu = {}, hiTot = 0;
                VALID.forEach(function (s) {
                    (s.errors || []).forEach(function (e) { errTot++; errStu[s.examNum] = 1; });
                    var hn = (s.vocab || []).length + (s.syntax || []).length + ((s.descriptions || []).length);
                    if (hn) hiStu[s.examNum] = 1;
                    hiTot += hn;
                });
                var et = A.errTypes[0];
                ev = '全班共批出 <b>' + errTot + '</b> 人次语法错误、涉及 <b>' + Object.keys(errStu).length + '</b> 人'
                    + (et ? '，最突出为「' + esc(et.type) + '」（' + et.cnt + ' 人次 / ' + et.stuN + ' 人）' : '')
                    + '；<b>' + Object.keys(hiStu).length + '</b> 名学生有佳句亮点，共 <b>' + hiTot + '</b> 处（高级词汇 / 高分句式 / 生动描写）。';
            } else {
                var arr = k === 'content' ? POL.content : POL.logic;
                var upName = k === 'content' ? '内容提升' : '逻辑提升';
                var pStu = {}, tc = {}, pOrder = [];
                arr.forEach(function (x) {
                    (x.items || []).forEach(function (it) { pStu[it.examNum] = 1; });
                    if (x.type) {
                        if (!tc[x.type]) { tc[x.type] = 0; pOrder.push(x.type); }
                        tc[x.type]++;
                    }
                });
                var pTop = pOrder.map(function (t) { return { t: t, n: tc[t] }; })
                    .sort(function (a, b) { return b.n - a.n; })[0];
                ev = arr.length
                    ? '第三、四档 <b>' + Object.keys(pStu).length + '</b> 名学生共纳入 <b>' + arr.length + '</b> 条' + upName
                        + (pTop ? '，最集中于「' + esc(pTop.t) + '」（' + pTop.n + ' 条，占 ' + Math.round(pTop.n / arr.length * 100) + '%）' : '') + '。'
                    : '本次第三、四档学生暂无' + upName + '条目。';
            }
            var adv = topSug
                ? '围绕最高频建议「' + esc(stripEnd(topSug.t)) + '」组织专项讲评，再对照上列证据逐条订正。'
                : RP_EN_DIM_ACTION[k];
            return '<div class="es-dim-ai">'
                + '<div class="es-dim-ai-h"><span class="es-dim-ai-badge" style="color:' + meta.c + ';border-color:' + meta.c + ';background:' + meta.c + '14">✦ AI 评价</span>'
                + '<span class="es-dim-ai-meta">基于 ' + B.n + ' 份学生智批报告</span></div>'
                + '<p class="es-dim-ai-lead">' + lead + '</p>'
                + '<ul class="es-dim-ai-li">'
                + '<li><b class="es-dim-ai-k">建议指向</b> ' + sugLine + '</li>'
                + '<li><b class="es-dim-ai-k">数据支撑</b> ' + ev + '</li>'
                + '<li><b class="es-dim-ai-k">讲评落点</b> ' + adv + '</li>'
                + '</ul></div>';
        }

        /* ════════ 英语模块集 ════════ */
        var DIM_NAME_EN = { content: '内容', language: '语言', structure: '结构' };
        function enHtml() {
            var B = aggBase(VALID, QU.full), A = aggEn(VALID), out = '';
            /* m1 概览（卡片底色与班级 / 年级报告概览一致：统一浅蓝底） */
            var cards = '<div class="kpi-grid m1-kpi es-kpi">'
                + kpiSubmit(B)
                + kpi('班级均分', B.mean == null ? '<span class="na">—</span>' : B.mean + '<small> / ' + QU.full + '</small>', '中位数 ' + (B.median == null ? '—' : B.median) + kpiQ('median'))
                + kpi('平均得分率', B.rateMean == null ? '<span class="na">—</span>' : B.rateMean + '<small>%</small>', '标准差 ' + B.sd + kpiQ('sd'), B.rateMean != null && B.rateMean < RP_CONFIG.lecture ? 'warn' : '')
                + kpiTop(B)
                + kpiRates(B)
                + '</div>';
            /* 作文概览模块只保留 KPI 卡：汇总结论已按需求取消 */
            out += mod('m1', '1', '作文概览', '', '', cards, { prd: 'ES-02' });
            /* m2 分数分布：按第一~五档分段，点击段块 / 段标签看该档学生名单 */
            out += mod('m2', '2', '档位分布', '', '', segBlock(segData('en'), {
                unit: '按得分率档位 · 单位：人'
            }));
            /* m3 维度得分：与语文模块 3 同一套维度卡（.cn-dim 两科共用），卡头给维度星级（半星制，
               均分 / 满分收进悬停提示），卡内给得分率；英语卡再挂两行——学科组对比（学科组星级 + 得分率差）
               与 5 档星级分层名单。星级口径与最弱维度及来源字段统一见 PRD ES-04 / ES-02，页面不再输出底注 */
            var EN_DIM_META = {
                content: { n: '内容维度', c: '#5b8ff9' },
                language: { n: '语言维度', c: '#2bb673' },
                structure: { n: '结构维度', c: '#f5a623' }
            };
            var enNum = function (v) { var t = Math.round(v * 10) / 10; return t % 1 === 0 ? String(t) : t.toFixed(1); };
            /* 学科组口径：同作业同题下全部已批阅班级（含本班）的已智批学生 */
            var GROUP_STU = rpEssayGroupStudents(HW, QID);
            var groupDim = function (k) {
                var sum = 0, fsum = 0;
                GROUP_STU.forEach(function (s) { sum += s.dims[k]; fsum += s.dimFull[k]; });
                var n = GROUP_STU.length;
                return { n: n, mean: n ? sum / n : 0, fullMean: n ? fsum / n : 0, rate: fsum ? Math.round(sum / fsum * 1000) / 10 : 0 };
            };
            /* 维度星级分层：与语文模块 3 共用 dimStarRows（星级口径与分层名单格式两科一致）；
               POL 供 m3 维度 AI 评价取第三、四档内容 / 逻辑提升统计，m7 复用同一份 */
            var POL = aggEnPolish(VALID);
            var enCards = A.dims.map(function (d) {
                var meta = EN_DIM_META[d.k];
                var clsMean = B.n ? d.sum / B.n : 0, clsFull = B.n ? d.full / B.n : 0;
                var g = groupDim(d.k);
                var diffPP = Math.round((d.rate - g.rate) * 10) / 10;
                var dcls = diffPP > 0.05 ? 'up' : (diffPP < -0.05 ? 'down' : 'flat');
                return '<div class="cn-dim">'
                    + '<div class="cn-dim-h"><span class="cn-dim-n"><i style="background:' + meta.c + '"></i>' + meta.n + '</span>'
                    + starHtml(starHalf(clsMean, clsFull), meta.c, 'cn-dim-s', '班级均分 ' + enNum(clsMean) + ' / 满分 ' + enNum(clsFull))
                    + '</div>'
                    + '<div class="cn-dim-rate"><span class="cn-bar"><i style="width:' + Math.min(100, d.rate) + '%;background:' + meta.c + '"></i></span>'
                    + '<b class="cn-it-v">' + d.rate + '<small>%</small></b></div>'
                    + '<div class="cn-dim-cmp">学科组 ' + starHtml(starHalf(g.mean, g.fullMean), meta.c, '', '学科组均分 ' + enNum(g.mean) + ' / 满分 ' + enNum(g.fullMean))
                    + '<span class="' + dcls + '">' + (diffPP > 0 ? '+' : '') + diffPP.toFixed(1) + 'pp</span>'
                    + '<span class="n">' + g.n + ' 人</span></div>'
                    + '<div class="cn-stars">' + dimStarRows(d.k) + '</div>'
                    + enDimAiHtml(d.k, meta, d, B, diffPP, g, A, POL)
                    + '</div>';
            }).join('');
            out += mod('m3', '3', '维度得分', '', '',
                '<div class="cn-dims">' + enCards + '</div>',
                { prd: 'ES-04' });
            /* m4 高频语法错误：左对比表 + 右错误类型饼图。行序按班级错误人次降序（与模块 5 分组同序）；
               每类一行依次列出错误类型 / 班级错误人次 / 学科组错误人次 / 班级错误人数 / 学科组错误人数；
               整行可点，兼作模块 5 的筛选器；饼图按班级错误人次切分，点扇区 / 图例等价于点对应行 */
            var ERR_COLORS = ['#2468f2', '#f59e0b', '#8b5cf6', '#10b981', '#ec4899', '#06b6d4',
                '#f97316', '#64748b', '#84cc16', '#ef4444', '#14b8a6', '#a855f7'];
            var groupErr = {}, groupErrStu = {};
            GROUP_STU.forEach(function (s) {
                (s.errors || []).forEach(function (e) {
                    groupErr[e.type] = (groupErr[e.type] || 0) + 1;
                    if (!groupErrStu[e.type]) groupErrStu[e.type] = {};
                    groupErrStu[e.type][s.examNum] = 1;
                });
            });
            var errTotal = A.errTypes.reduce(function (a, t) { return a + t.cnt; }, 0);
            var errColor = {};
            A.errTypes.forEach(function (t, i) { errColor[t.type] = ERR_COLORS[i % ERR_COLORS.length]; });
            /* 本班已智批人数（未交 / 异常卷不计入错误统计）写进「班级错误人数」表头悬停口径；
               学科组 = 同作业同题全部已批阅班级的已智批学生 */
            var clsTotalTip = '本班已智批 ' + B.n + ' 人'
                + (C && C.total ? '（班级总人数 ' + C.total + '，未交 / 异常卷不参与错误统计）' : '');
            var grdTotalTip = '学科组（同作业同题全部已批阅班级）犯该类错误的学生数（按学生去重，共 ' + GROUP_STU.length + ' 人）';
            var errRows = A.errTypes.map(function (t) {
                var gv = groupErr[t.type] || 0;
                var gs = groupErrStu[t.type] ? Object.keys(groupErrStu[t.type]).length : 0;
                var tip = t.type + '：班级错误 ' + t.cnt + ' 人次 / 犯该错 ' + t.stuN + ' 人（共 ' + B.n + ' 人）；'
                    + '学科组错误 ' + gv + ' 人次 / 犯该错 ' + gs + ' 人（' + GROUP_STU.length + ' 人）';
                return '<tr class="es-errrow" data-type="' + esc(t.type) + '" role="button" tabindex="0"'
                    + ' title="' + esc(tip) + '">'
                    + '<td class="et"><i class="es-err-dot" style="background:' + errColor[t.type] + '"></i>' + esc(t.type) + '</td>'
                    + '<td class="num">' + t.cnt + '</td>'
                    + '<td class="num">' + gv + '</td>'
                    + '<td class="num">' + t.stuN + '</td>'
                    + '<td class="num">' + gs + '</td></tr>';
            }).join('');
            var errTable = '<table class="tbl es-errtab"><thead><tr>'
                + '<th>错误类型</th>'
                + '<th class="num" title="本班该类错误出现总人次（同一学生同类多处计多次）">班级错误人次</th>'
                + '<th class="num" title="学科组该类错误出现总人次（同作业同题全部已批阅班级的已智批学生合计）">学科组错误人次</th>'
                + '<th class="num" title="本班犯该类错误的学生数（按学生去重）；' + esc(clsTotalTip) + '">班级错误人数</th>'
                + '<th class="num" title="' + esc(grdTotalTip) + '">学科组错误人数</th>'
                + '</tr></thead><tbody>' + errRows + '</tbody></table>';
            var errLegend = A.errTypes.map(function (t) {
                var pct = errTotal ? Math.round(t.cnt / errTotal * 100) : 0;
                return '<button type="button" class="es-pie-lg" data-errjump="' + esc(t.type) + '"'
                    + ' title="' + esc(t.type + ' · 班级 ' + t.cnt + ' 人次 · ' + pct + '%') + '">'
                    + '<i style="background:' + errColor[t.type] + '"></i>'
                    + '<span class="lg-n">' + esc(t.type) + '</span>'
                    + '<b>' + t.cnt + '</b><small>' + pct + '%</small></button>';
            }).join('');
            var errViz = A.errTypes.length
                ? '<div class="es-err-viz">'
                    + '<div class="es-err-main">' + errTable + '</div>'
                    + '<div class="es-err-side">'
                    + '<div class="es-pie-wrap">' + errPieHtml(A.errTypes, function (tp) { return errColor[tp]; }) + '</div>'
                    + '<div class="es-pie-side">'
                    + '<div class="es-cell-t">错误类型分布 <small>按班级人次 · 共 ' + errTotal + ' 人次</small></div>'
                    + '<div class="es-pie-legend es-err-lg">' + errLegend + '</div>'
                    + '</div></div></div>'
                : '<div class="es-empty">本次未批出语法错误</div>';
            out += mod('m4', '4', '高频语法错误', '', '',
                errViz,
                { prd: 'ES-03' });
            /* m5 典型错误例句：类型标签按人次降序（与模块 4 同源），每次只展开一个类型的全部例句；
               面板定高内滚，切换类型不推下方模块。例句出自单个学生的卷面，不存在「一句多人」，
               因此不合并同句、不统计同句人数，每条只标一位作者 */
            var errTT = A.errGroups.length ? ttBlock('es-err-tt', A.errGroups.map(function (g) {
                /* 列序：序号 / 纠错详情（词级差异，一眼看到改了什么词）/ 说明与知识点 / 原句与修订（同格对照）/ 姓名 */
                var rows = g.sents.map(function (p, i) {
                    return '<tr><td class="num">' + (i + 1) + '</td>'
                        + '<td class="ed">' + enDiffHtml(p.original, p.correction) + '</td>'
                        + '<td class="et">' + esc(p.note) + '</td>'
                        + '<td class="es-pair"><del class="es-del">' + esc(p.original) + '</del>'
                        + '<ins class="es-ins">' + esc(p.correction) + '</ins></td>'
                        + '<td class="au c-author">' + esc(p.author) + '</td></tr>';
                }).join('');
                return {
                    type: g.type, label: g.type, cnt: g.cnt, stuN: g.stuN,
                    metaHtml: ttMeta(g.cnt, g.stuN, g.stuNames || [], ' · <b>' + g.sents.length + '</b> 条例句'),
                    bodyHtml: '<table class="tbl es-err-tbl">'
                        + '<colgroup><col class="c-num"><col class="c-diff"><col class="c-note"><col class="c-pair"><col class="c-author"></colgroup>'
                        + '<thead><tr><th class="num">#</th><th>纠错详情</th><th>说明 / 知识点</th><th>原句 / 修订</th><th class="c-author">姓名</th></tr></thead>'
                        + '<tbody>' + rows + '</tbody></table>'
                };
            }), '例句') : '';
            out += mod('m5', '5', '典型错误例句', '', errTT ? nameToggleHtml('m5') : '',
                errTT || '<div class="es-empty">本次无句子级错误</div>',
                errTT ? { nameMod: true, namesOn: NAME_SHOW.m5 } : {});
            /* m6 学生佳句：高级句式 / 高级词汇 / 生动描写 三类维度各自独立分组，每句挂学生姓名；
               三类维度按本次实际内容汇聚为页签（最多三个）：某维度没有任何分组时不出现该页签 */
            var B6 = aggEnBest(VALID);
            /* 条目行：姓名徽章 + 句子原文 + 紧跟的理由原文（次级灰小字，无理由则不占位） */
            function esBqList(items, hi) {
                return '<ul class="es-bq-list">' + items.map(function (it) {
                    return '<li class="es-bq"><span class="es-bq-n">' + esc(it.name) + '</span>'
                        + '<span class="es-bq-s">' + (hi ? hi(it) : esc(it.text))
                        + (it.note ? '<span class="es-bq-r">（' + esc(it.note) + '）</span>' : '') + '</span></li>';
                }).join('') + '</ul>';
            }
            /* 维度块：标题栏（维度名 + 汇总数）+ 内容区 */
            function esDim(dim, name, groups, inner) {
                var stu = {};
                groups.forEach(function (g) { g.items.forEach(function (it) { stu[it.examNum] = 1; }); });
                var head = '<div class="es-bd-h"><span class="es-bd-n"><i></i>' + esc(name) + '</span>'
                    + '<span class="es-bd-c">' + groups.length + ' 组 · ' + Object.keys(stu).length + ' 人</span></div>';
                if (!groups.length) {
                    return '<section class="es-bd" data-dim="' + dim + '">' + head
                        + '<div class="es-bd-b"><div class="es-empty">本次无' + esc(name) + '亮点</div></div></section>';
                }
                return '<section class="es-bd" data-dim="' + dim + '">' + head
                    + '<div class="es-bd-b">' + inner + '</div></section>';
            }
            /* 分类块：组头（类型 / 词条 + 使用人数）+ 组内姓名句列表 */
            function esGrp(titleHtml, g, listHtml) {
                return '<div class="es-bgrp"><div class="es-bgrp-h">' + titleHtml
                    + '<span class="es-bgrp-c"><b>' + g.n + '</b> 人使用 · ' + g.items.length + ' 句</span></div>'
                    + listHtml + '</div>';
            }
            var synBody = B6.syn.map(function (g) {
                return esGrp('<span class="es-bgrp-t"><span class="es-bgrp-k">' + esc(g.label) + '</span></span>', g, esBqList(g.items));
            }).join('');
            var vocBody = B6.voc.map(function (g) {
                return esGrp('<span class="es-bgrp-t is-word">' + esc(g.label) + '</span>'
                    + '<span class="es-bgrp-k">' + (enVocabKind(g.key) === 'phrase' ? '高级短语' : '高级词汇') + '</span>', g,
                    esBqList(g.items, function (it) { return esHiWord(it.text, g.label, g.key); }));
            }).join('');
            var desBody = B6.des.map(function (g) {
                return esGrp('<span class="es-bgrp-t"><span class="es-bgrp-k">' + esc(g.label) + '</span></span>', g, esBqList(g.items));
            }).join('');
            /* 维度页签：按维度实际内容生成（无分组则不出页签，页签数可少于三个），页签上标该维度句数；
               面板用 hidden 切换，同一时刻只显示一个维度 */
            var m6Dims = [
                { k: 'syn', name: '高级句式', groups: B6.syn, body: synBody },
                { k: 'voc', name: '高级词汇', groups: B6.voc, body: vocBody },
                { k: 'des', name: '生动描写', groups: B6.des, body: desBody }
            ].filter(function (d) { return d.groups.length > 0; });
            var m6Html;
            if (!m6Dims.length) {
                m6Html = '<div class="es-empty">本次无佳句亮点</div>';
            } else {
                m6Html = '<div class="es-bt">'
                    + '<div class="es-bt-bar" role="tablist" aria-label="佳句维度切换">'
                    + m6Dims.map(function (d, i) {
                        var sn = 0;
                        d.groups.forEach(function (g) { sn += g.items.length; });
                        return '<button type="button" role="tab" class="es-bt-tab' + (i ? '' : ' on') + '"'
                            + ' aria-selected="' + (i ? 'false' : 'true') + '" tabindex="' + (i ? '-1' : '0') + '"'
                            + ' data-btab="' + d.k + '" data-dim="' + d.k + '">'
                            + '<span class="es-bt-n">' + esc(d.name) + '</span>'
                            + '<span class="es-bt-c">' + sn + ' 句</span></button>';
                    }).join('')
                    + '</div>'
                    + m6Dims.map(function (d, i) {
                        return '<div class="es-bt-pane" data-bpane="' + d.k + '"' + (i ? ' hidden' : '') + '>'
                            + esDim(d.k, d.name, d.groups, d.body) + '</div>';
                    }).join('')
                    + '</div>';
            }
            out += mod('m6', '6', '学生佳句', '', '',
                m6Html, { prd: 'ES-05' });
            /* m7 润色提升：第三、四档学生作文的三类提升（更多表达 / 内容提升 / 逻辑提升）各自成页签、分别展示，
               每条挂学生姓名；页签交互复用模块 6 的 data-btab 事件委托，无需新增监听 */
            var P7 = POL;
            /* 条目卡（内容提升 / 逻辑提升）：头部类型标签 + 姓名（同条多人按第四档在前、得分降序），
               正文「原句 / 提升」两行对照，底注理由（无理由不占位） */
            function esPtCard(g) {
                return '<div class="es-pt">'
                    + '<div class="es-pt-h' + (g.type ? '' : ' es-pt-h-name') + '">' + (g.type ? '<span class="es-bgrp-k">' + esc(g.type) + '</span>' : '')
                    + '<span class="es-pt-ns">' + g.items.map(function (it) { return esc(it.name); }).join('、') + '</span></div>'
                    + '<div class="es-pt-o"><span class="es-lb">原句</span><span class="es-pt-s">' + esc(g.original) + '</span></div>'
                    + '<div class="es-pt-u"><span class="es-lb">提升</span><span class="es-pt-s">' + esc(g.improved) + '</span></div>'
                    + (g.reason ? '<div class="es-pt-r">' + esc(g.reason) + '</div>' : '')
                    + '</div>';
            }
            /* 条目卡（更多表达）：各生原句不同、无法合并，逐生逐条独立成卡（一名学生）；
               正文保留三层「原句 / 基础提升 / 高级表达」，改动处以 <b> 标色，
               基础提升 / 高级表达的理由以括号紧随对应提升句之后（行内可折行） */
            function esPtMoreCard(it) {
                return '<div class="es-pt">'
                    + '<div class="es-pt-h es-pt-h-name"><span class="es-pt-ns">' + esc(it.name) + '</span></div>'
                    + '<div class="es-pt-row is-o"><span class="es-lb">原句</span><span class="es-pt-t">' + esc(it.original) + '</span></div>'
                    + '<div class="es-pt-row is-b"><span class="es-lb">基础提升</span><span class="es-pt-t">' + escBold(it.basic)
                    + (it.basicNote ? '<span class="es-pt-nb">（' + esc(it.basicNote) + '）</span>' : '') + '</span></div>'
                    + '<div class="es-pt-row is-a"><span class="es-lb">高级表达</span><span class="es-pt-t">' + escBold(it.advanced)
                    + (it.advancedNote ? '<span class="es-pt-nb">（' + esc(it.advancedNote) + '）</span>' : '') + '</span></div>'
                    + '</div>';
            }
            /* 类别块：标题栏（类别名 + 条数·人数）+ 条目卡网格（复用 .es-bd-b 双列）；
               isMore 时条目为「一卡一生一条」（不合并，人数按学生去重） */
            function esPtPane(dim, name, arr, isMore) {
                var stu = {};
                if (isMore) arr.forEach(function (it) { stu[it.examNum] = 1; });
                else arr.forEach(function (g) { g.items.forEach(function (it) { stu[it.examNum] = 1; }); });
                var head = '<div class="es-bd-h"><span class="es-bd-n"><i></i>' + esc(name) + '</span>'
                    + '<span class="es-bd-c">' + arr.length + ' 条 · ' + Object.keys(stu).length + ' 人</span></div>';
                if (!arr.length) {
                    return '<section class="es-bd" data-dim="' + dim + '">' + head
                        + '<div class="es-bd-b"><div class="es-empty">本次第三、四档作文无' + esc(name) + '</div></div></section>';
                }
                return '<section class="es-bd" data-dim="' + dim + '">' + head
                    + '<div class="es-bd-b">' + (isMore ? arr.map(esPtMoreCard) : arr.map(esPtCard)).join('') + '</div></section>';
            }
            /* 页签：按三类实际内容生成（无内容不出页签），页签上标该类条数；同一时刻只显示一类 */
            var m7Dims = [
                { k: 'more', name: '更多表达', arr: P7.more, isMore: true },
                { k: 'content', name: '内容提升', arr: P7.content },
                { k: 'logic', name: '逻辑提升', arr: P7.logic }
            ].filter(function (d) { return d.arr.length > 0; });
            var m7Html;
            if (!m7Dims.length) {
                m7Html = '<div class="es-empty">本次第三、四档作文无润色提升</div>';
            } else {
                m7Html = '<div class="es-bt">'
                    + '<div class="es-bt-bar" role="tablist" aria-label="润色提升类别切换">'
                    + m7Dims.map(function (d, i) {
                        return '<button type="button" role="tab" class="es-bt-tab' + (i ? '' : ' on') + '"'
                            + ' aria-selected="' + (i ? 'false' : 'true') + '" tabindex="' + (i ? '-1' : '0') + '"'
                            + ' data-btab="' + d.k + '" data-dim="' + d.k + '">'
                            + '<span class="es-bt-n">' + esc(d.name) + '</span>'
                            + '<span class="es-bt-c">' + d.arr.length + ' 条</span></button>';
                    }).join('')
                    + '</div>'
                    + m7Dims.map(function (d, i) {
                        return '<div class="es-bt-pane" data-bpane="' + d.k + '"' + (i ? ' hidden' : '') + '>'
                            + esPtPane(d.k, d.name, d.arr, d.isMore) + '</div>';
                    }).join('')
                    + '</div>';
            }
            out += mod('m7', '7', '润色提升', '', m7Dims.length ? nameToggleHtml('m7') : '', m7Html,
                { prd: 'ES-06', nameMod: m7Dims.length > 0, namesOn: NAME_SHOW.m7 });
            /* m8 优秀范文明细（取代原「学生得分明细」；新增模块 7「润色提升」后由原模块 7 顺延为模块 8，
               语文模块集无润色提升，其优秀范文明细仍为模块 7） */
            out += mod('m8', '8', '优秀范文明细', '', '',
                '<div class="es-xl" id="esExcel">' + excelBodyHtml() + '</div>', { prd: 'ES-07' });
            return out;
        }

        /* ════════ 语文模块集 ════════ */
        var DIM_NAME_CN = { content: '内容', expression: '表达', development: '发展' };
        function cnHtml() {
            var B = aggBase(VALID, QU.full), A = aggCn(VALID), out = '';
            var cards = '<div class="kpi-grid m1-kpi es-kpi">'
                + kpiSubmit(B)
                + kpi('班级均分', B.mean == null ? '<span class="na">—</span>' : B.mean + '<small> / ' + QU.full + '</small>', '中位数 ' + (B.median == null ? '—' : B.median) + kpiQ('median'))
                + kpi('平均得分率', B.rateMean == null ? '<span class="na">—</span>' : B.rateMean + '<small>%</small>', '标准差 ' + B.sd + kpiQ('sd'), B.rateMean != null && B.rateMean < 60 ? 'warn' : '')
                + kpiTop(B)
                + kpiRates(B)
                + '</div>';
            /* 作文概览模块只保留 KPI 卡：汇总结论已按需求取消 */
            out += mod('m1', '1', '作文概览', '', '', cards, { prd: 'ES-02' });
            /* m2 分数分布：按一~五类文分段，点击段块 / 类文标签看该段学生名单 */
            out += mod('m2', '2', '档位分布（类文）', '', '', segBlock(segData('cn', A.grades), {
                unit: '按类文分档 · 单位：人'
            }));
            /* m3 评分维度详情：三维横向三列，各自带上子项组合查看（维度星级 + 子项达成率同卡），
               一维一色（内容蓝 / 表达绿 / 发展橙），口径见 PRD ES-04 */
            var CN_DIM_META = {
                content: { n: '内容维度', c: '#5b8ff9' },
                expression: { n: '表达维度', c: '#2bb673' },
                development: { n: '发展维度', c: '#f5a623' }
            };
            var cnNum = function (v) { var t = Math.round(v * 10) / 10; return t % 1 === 0 ? String(t) : t.toFixed(1); };
            var dimCards = A.dims.map(function (d) {
                var meta = CN_DIM_META[d.k];
                return '<div class="cn-dim">'
                    + '<div class="cn-dim-h"><span class="cn-dim-n"><i style="background:' + meta.c + '"></i>' + meta.n + '</span>'
                    + starHtml(starHalf(d.sum / B.n, d.full / B.n), meta.c, 'cn-dim-s', '班级均分 ' + cnNum(d.sum / B.n) + ' / 满分 ' + cnNum(d.full / B.n))
                    + '</div>'
                    + A.items.filter(function (it) { return it.dim === d.k; }).map(function (it) {
                        return '<div class="cn-it">'
                            + '<span class="cn-it-n">' + esc(RP_CN_ITEM_NAME[it.k] || it.k) + '</span>'
                            + '<span class="cn-bar"><i style="width:' + Math.min(100, it.rate) + '%;background:' + meta.c + '"></i></span>'
                            + '<b class="cn-it-v">' + it.rate + '<small>%</small></b>'
                            + '</div>';
                    }).join('')
                    + '<div class="cn-stars">' + dimStarRows(d.k) + '</div>'
                    + '</div>';
            }).join('');
            out += mod('m3', '3', '评分维度详情', '', '',
                '<div class="cn-dims">' + dimCards + '</div>',
                { prd: 'ES-04' });
            /* m4 扣分明细 */
            var dedTbl = A.deds.length
                ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>扣分项</th><th class="num">人次</th><th class="num">涉及学生占比</th><th class="num">合计扣分</th></tr></thead><tbody>'
                    + A.deds.map(function (d) {
                        return '<tr><td><span class="es-tag err">' + esc(RP_CN_DEDUCT_LABEL[d.type] || d.type) + '</span></td><td class="num">' + d.cnt + '</td>'
                            + '<td class="num">' + Math.round(d.cnt / B.n * 100) + '%</td><td class="num">−' + d.sum + ' 分</td></tr>';
                    }).join('') + '</tbody></table></div>'
                : '<div class="es-empty">本次无扣分项</div>';
            out += mod('m4', '4', '扣分明细汇总', '', '', dedTbl);
            /* m5 旁批问题 + 共性亮点：每条批注 / 亮点都出自一位学生自己的作文，人人不同，
               只按类型汇总（问题按批注类型、亮点按亮点标签），类内逐条列出，
               每条各标一位来源学生与其段落，不做跨学生文案归并；两栏共用同一张四列表格 */
            var cnTbl = function (items, colName) {
                var rows = items.map(function (it, i) {
                    return '<tr><td class="num">' + (i + 1) + '</td>'
                        + '<td>' + esc(it.text) + '</td>'
                        + '<td class="pos">' + (it.para ? '第' + it.para + '段' : '—') + '</td>'
                        + '<td><div class="stus" title="' + esc(it.name + '（考号 ' + it.examNum + '）') + '">' + esc(it.name) + '</div></td></tr>';
                }).join('');
                return '<table class="tbl cn-anno-tbl">'
                    + '<colgroup><col class="c-num"><col><col class="c-pos"><col class="c-stu"></colgroup>'
                    + '<thead><tr><th class="num">#</th><th>' + colName + '</th><th>段落</th><th>学生</th></tr></thead>'
                    + '<tbody>' + rows + '</tbody></table>';
            };
            var annoTT = A.annos.length ? ttBlock('cn-anno-tt', A.annos.map(function (a) {
                return {
                    type: a.type, label: RP_CN_ANNO_LABEL[a.type] || a.type, cnt: a.cnt, stuN: a.stuN,
                    metaHtml: ttMeta(a.cnt, a.stuN, a.stuNames || [], '', '条'),
                    bodyHtml: cnTbl(a.items, '批注内容')
                };
            }), '批注', '条') : '';
            /* 共性亮点：与问题榜同构（绿色调标签），同为四列表格 + 定高内滚面板 */
            var hlTT = A.highlights.length ? ttBlock('cn-hl-tt', A.highlights.map(function (h) {
                return {
                    type: h.label, label: h.label, cnt: h.cnt, stuN: h.stuN,
                    metaHtml: ttMeta(h.cnt, h.stuN, h.stuNames || [], '', '条'),
                    bodyHtml: cnTbl(h.items, '亮点内容')
                };
            }), '亮点', '条', true) : '';
            /* AI 共性问题与亮点分析汇总：通栏卡片置于问题榜上方，结论由问题榜 / 亮点榜同源数据生成（问题紫调、亮点绿调）；
               不进 es-grid2w、不用 es-cell，保持两栏等高与既有列结构不变 */
            out += mod('m5', '5', '旁批问题与共性亮点', '', '', cnAiSummary(A, B) + '<div class="es-grid2w">'
                + '<div class="es-cell"><div class="es-cell-t">问题榜</div>' + (annoTT || '<div class="es-empty">本次无旁批问题</div>') + '</div>'
                + '<div class="es-cell"><div class="es-cell-t">共性亮点</div>' + (hlTT || '<div class="es-empty">本次无亮点批注</div>') + '</div></div>');
            /* m6 作文素材推荐：汇总各生个人报告「写作素材库」（推荐标题 / 成语 / 名言 / 素材），
               推荐标题通栏置顶，成语 / 名言 / 素材三栏并排；类内去重合并、按推荐人数降序 */
            var matCnt = function (x) {
                return '<span class="es-mat-c" title="' + esc(x.names.join('、')) + '"><b>' + x.cnt + '</b> 人推荐</span>';
            };
            var matCol = function (name, arr, inner, wide) {
                return '<section class="es-mcol' + (wide ? ' is-wide' : '') + '"><div class="es-mcol-t">' + name
                    + '<small>' + arr.length + ' 条 · 去重合并</small></div>'
                    + (arr.length ? inner : '<div class="es-empty">本次无' + name + '推荐</div>') + '</section>';
            };
            /* 推荐标题：一条一卡（标题 + 推荐理由 + 推荐人数），悬停看推荐学生名单 */
            var trecHtml = matCol('推荐标题', A.titleRecs, '<div class="es-trecs">' + A.titleRecs.map(function (x) {
                return '<div class="es-trec" title="' + esc(x.names.join('、')) + '">'
                    + '<span class="es-trec-t">' + esc(x.item.title) + '</span>'
                    + (x.item.note ? '<span class="es-trec-n">' + esc(x.item.note) + '</span>' : '')
                    + matCnt(x) + '</div>';
            }).join('') + '</div>', true);
            /* 成语：词条卡（词条 + 推荐人数 → 释义 → 例句），例句中该成语加粗高亮 */
            var idiomHtml = matCol('成语', A.idioms, '<div class="es-idioms">' + A.idioms.map(function (x) {
                var w = esc(x.item.text), ex = esc(x.item.example || '');
                if (ex && w) ex = ex.split(w).join('<em>' + w + '</em>');
                return '<div class="es-idiom" title="' + esc(x.names.join('、')) + '">'
                    + '<div class="es-idiom-h"><span class="es-idiom-w">' + w + '</span>' + matCnt(x) + '</div>'
                    + (x.item.meaning ? '<div class="es-idiom-def"><i>释义</i><span>' + esc(x.item.meaning) + '</span></div>' : '')
                    + (ex ? '<div class="es-idiom-ex"><i>例句</i><span>' + ex + '</span></div>' : '')
                    + '</div>';
            }).join('') + '</div>');
            var quoteHtml = matCol('名言', A.quotes, '<div class="es-quotes">' + A.quotes.map(function (x) {
                return '<div class="es-quote"><div class="es-quote-c">' + esc(x.item.content) + '</div>'
                    + '<div class="es-quote-f"><span class="es-quote-a">' + (x.item.author ? '——' + esc(x.item.author) : '') + '</span>'
                    + matCnt(x) + '</div></div>';
            }).join('') + '</div>');
            var matsHtml = matCol('素材', A.materials, '<div class="es-mats">' + A.materials.map(function (m) {
                return '<div class="es-mat"><div class="es-mat-h"><span class="es-mat-t">' + esc(m.item.title) + '</span>' + matCnt(m) + '</div>'
                    + '<div class="es-mat-d">' + esc(m.item.desc || '') + '</div></div>';
            }).join('') + '</div>');
            out += mod('m6', '6', '作文素材推荐', '', '',
                '<div class="es-mats3">' + trecHtml + idiomHtml + quoteHtml + matsHtml + '</div>');
            /* m7 优秀范文明细（取代原「学生得分明细」） */
            out += mod('m7', '7', '优秀范文明细', '', '',
                '<div class="es-xl" id="esExcel">' + excelBodyHtml() + '</div>', { prd: 'ES-07' });
            return out;
        }

        /* ════════ 组装渲染 ════════ */
        function anchorsEn() {
            return [
                { id: 'm1', no: '1', name: '概览结论' }, { id: 'm2', no: '2', name: '档位分布' },
                { id: 'm3', no: '3', name: '维度得分' }, { id: 'm4', no: '4', name: '高频错误' },
                { id: 'm5', no: '5', name: '典型错误例句' }, { id: 'm6', no: '6', name: '学生佳句' },
                { id: 'm7', no: '7', name: '润色提升' }, { id: 'm8', no: '8', name: '优秀范文明细' }
            ];
        }
        /* 语文模块集 7 个（无「共性评价与教学建议」，其亮点 / 问题已并入模块 5） */
        function anchorsCn() {
            return [
                { id: 'm1', no: '1', name: '概览结论' }, { id: 'm2', no: '2', name: '档位分布' },
                { id: 'm3', no: '3', name: '评分维度' }, { id: 'm4', no: '4', name: '扣分明细' },
                { id: 'm5', no: '5', name: '旁批亮点' }, { id: 'm6', no: '6', name: '作文素材推荐' },
                { id: 'm7', no: '7', name: '优秀范文明细' }
            ];
        }
        function emptyState(msg) {
            document.getElementById('rp-main').innerHTML = '<section class="mod"><div class="mod-b"><div class="es-empty">'
                + '<div style="font-size:15px;font-weight:600;color:var(--rp-text);margin-bottom:6px">作文报告不可用</div>' + msg + '</div></div></section>';
            rpInitShell([]);
        }

        /* ── 主流程（页底「汇总口径 · 数据来源 · 假设说明」已收进 PRD ES-02，不再渲染）── */
        if (!QS.length) { emptyState('本作业不含已智批的作文题目（hw=' + esc(HW) + '）。'); return; }
        if (!C || C.status !== 'reviewed') { emptyState('该班级尚未批阅或不存在（cls=' + esc(CLS) + '）。'); return; }
        if (!VALID.length) { emptyState('本班暂无已智批的作文报告。'); return; }

        if (!window.__RP_INLINE) document.title = '班级作文报告 · ' + QU.genre + ' · 讲评试卷 4.0';
        document.getElementById('rp-main').innerHTML = qbarHtml() + (QU.subject === 'en' ? enHtml() : cnHtml());
        /* 导出不再直接 window.print()：打开 export-essay.html 导出壳页（可调版的 HTML），由壳页再另存为 PDF */
        rpInitShell(QU.subject === 'en' ? anchorsEn() : anchorsCn(),
            '<button type="button" class="rp-btn primary" onclick="rpExportSettings(\'export-essay.html\')">导出 / 打印</button>');

        /* 显示学生姓名开关（模块 5 / 7）：勾选切换本模块 es-names-on 类，未勾选（默认）隐藏学生姓名 */
        onDoc('change', function (e) {
            var chk = e.target && e.target.closest && e.target.closest('.es-name-chk');
            if (!chk) return;
            var sec = chk.closest('section.mod');
            if (sec) sec.classList.toggle('es-names-on', chk.checked);
            var k = chk.getAttribute('data-name-mod');
            if (k) NAME_SHOW[k] = chk.checked;
        });

        /* 题目切换（button 非 a[href]，embed 拦截器放行） */
        document.getElementById('es-qbar').addEventListener('click', function (e) {
            var p = e.target.closest('.es-pill');
            if (p && p.dataset.q !== QID) rpGo({ q: p.dataset.q });
        });
        /* 题目信息折叠：默认一行（题干首行），展开后显示完整题干与评分标准（结构化要点 + 字数要求）；
           打印时由 @media print 强制展开，不依赖本交互 */
        document.getElementById('esQToggle').addEventListener('click', function () {
            var qi = document.getElementById('esQInfo');
            var open = qi.className.indexOf('collapsed') < 0;
            qi.className = open ? 'es-q-info collapsed' : 'es-q-info';
            this.innerHTML = open ? '展开<i>▾</i>' : '收起<i>▴</i>';
            this.setAttribute('aria-expanded', open ? 'false' : 'true');
        });
        /* 查看原卷 / 查看报告：优秀范文明细操作列两个入口；档位名单学生姓名沿用 [data-act="view"] */
        document.getElementById('rp-main').addEventListener('click', function (e) {
            var b = e.target.closest('[data-act="view"]');
            if (b) { e.preventDefault(); openStuModal(b.dataset.name, b.dataset.lv || '', b.dataset.num || ''); return; }
            var p = e.target.closest('[data-act="paper"]');
            if (p) { e.preventDefault(); paperOpenModal(p.dataset.num || ''); }
        });
        /* 优秀范文明细：添加（弹窗）/ 移除 / 恢复默认（两种学科各一个模块，操作后局部刷新名单） */
        document.getElementById('rp-main').addEventListener('click', function (e) {
            if (!e.target.closest) return;
            var b = e.target.closest('[data-excel]');
            if (!b) return;
            var op = b.getAttribute('data-excel'), num = b.getAttribute('data-num') || '';
            if (op === 'pick') {
                excelOpenModal();
                return;
            } else if (op === 'add' && num) {
                excelState.del = excelState.del.filter(function (x) { return x !== num; });
                if (excelState.add.indexOf(num) < 0) excelState.add.push(num);
                excelSave();
            } else if (op === 'del' && num) {
                excelState.add = excelState.add.filter(function (x) { return x !== num; });
                if (excelState.del.indexOf(num) < 0) excelState.del.push(num);
                excelSave();
            } else if (op === 'reset') {
                excelState = { add: [], del: [] };
                excelSave();
            } else return;
            refreshExcelMod();
            refreshExcelModal();
        });
        /* 模块 6 学生佳句：维度页签切换（页签按本次实际内容生成，最多三个；
           切换只换面板内容，不重排页面、不跳滚动） */
        document.getElementById('rp-main').addEventListener('click', function (e) {
            var tab = e.target.closest('[data-btab]');
            if (!tab) return;
            var wrap = tab.closest('.es-bt');
            if (!wrap) return;
            var k = tab.getAttribute('data-btab');
            var tabs = wrap.querySelectorAll('[data-btab]'), panes = wrap.querySelectorAll('[data-bpane]'), i;
            for (i = 0; i < tabs.length; i++) {
                var on = tabs[i] === tab;
                tabs[i].classList.toggle('on', on);
                tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
                tabs[i].setAttribute('tabindex', on ? '0' : '-1');
            }
            for (i = 0; i < panes.length; i++) panes[i].hidden = panes[i].getAttribute('data-bpane') !== k;
        });
        /* 页签键盘导航：← / → 在页签间循环，Home / End 跳首尾（roving tabindex） */
        document.getElementById('rp-main').addEventListener('keydown', function (e) {
            var tab = e.target.closest && e.target.closest('[data-btab]');
            if (!tab) return;
            var wrap = tab.closest('.es-bt');
            if (!wrap) return;
            var tabs = Array.prototype.slice.call(wrap.querySelectorAll('[data-btab]'));
            var idx = tabs.indexOf(tab), next = -1;
            if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
            else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
            else if (e.key === 'Home') next = 0;
            else if (e.key === 'End') next = tabs.length - 1;
            if (next < 0) return;
            e.preventDefault();
            tabs[next].focus();
            tabs[next].click();
        });
        /* 分数分段：点饼图扇区 / 图例 → 定位并高亮下方该档位单元格（学生姓名由 [data-act="view"] 委托另开报告） */
        document.getElementById('rp-main').addEventListener('click', function (e) {
            var j = e.target.closest('[data-segjump]');
            if (!j || j.disabled) return;
            var box = j.closest('.es-seg');
            if (!box) return;
            var k = j.getAttribute('data-segjump');
            var lv = box.querySelectorAll('.es-seg-lv'), i;
            for (i = 0; i < lv.length; i++) {
                if (lv[i].getAttribute('data-seg') !== k) continue;
                lv[i].classList.remove('is-flash');
                void lv[i].offsetWidth;
                lv[i].classList.add('is-flash');
                if (lv[i].scrollIntoView) lv[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                break;
            }
        });
        /* KPI 名单浮层：靠右 / 靠边时把浮层拉回可视区内（窄屏双列时右列不再被推出屏幕） */
        function placeKpiTip(k) {
            var tip = k.querySelector('.k-tip');
            if (!tip) return;
            var kr = k.getBoundingClientRect(), vw = document.documentElement.clientWidth;
            /* display:none 时量不到宽度：同步开→量→关，不进渲染帧，不会闪 */
            var tw = tip.offsetWidth;
            if (!tw) { tip.style.display = 'block'; tw = tip.offsetWidth; tip.style.display = ''; }
            var pad = 8, left = 0;
            if (!tw) return;
            if (kr.left + tw > vw - pad) left = vw - pad - tw - kr.left;
            if (kr.left + left < pad) left = pad - kr.left;
            tip.style.left = Math.round(left) + 'px';
        }
        document.getElementById('rp-main').addEventListener('mouseover', function (e) {
            var k = e.target.closest && e.target.closest('.kpi-tipable');
            if (k) placeKpiTip(k);
        });
        document.getElementById('rp-main').addEventListener('focusin', function (e) {
            var k = e.target.closest && e.target.closest('.kpi-tipable');
            if (k) placeKpiTip(k);
        });
        /* ── 类型标签切换（英语 m5 / 语文 m5 问题榜共用）：每次只展开一类，
           面板定高内滚，切换不推下方模块；切换后滚动回顶 ── */
        function ttActivate(wrap, type) {
            if (!wrap) return;
            var chips = wrap.querySelectorAll('.es-tt-chip');
            var panes = wrap.querySelectorAll('.es-tt-pane');
            var i, on;
            for (i = 0; i < chips.length; i++) {
                on = chips[i].getAttribute('data-tt') === type;
                chips[i].classList.toggle('on', on);
                chips[i].setAttribute('aria-selected', on ? 'true' : 'false');
            }
            for (i = 0; i < panes.length; i++) {
                on = panes[i].getAttribute('data-tt-pane') === type;
                panes[i].classList.toggle('on', on);
                if (on) { var sc = panes[i].querySelector('.es-tt-scroll'); if (sc) sc.scrollTop = 0; }
            }
        }
        document.getElementById('rp-main').addEventListener('click', function (e) {
            var chip = e.target.closest && e.target.closest('.es-tt-chip');
            if (chip) ttActivate(chip.closest('.es-tt'), chip.getAttribute('data-tt'));
        });
        /* 标签条键盘导航：左右方向键 / Home / End 在类型间循环切换（焦点随选择走） */
        document.getElementById('rp-main').addEventListener('keydown', function (e) {
            var chip = e.target.closest && e.target.closest('.es-tt-chip');
            if (!chip) return;
            var bar = chip.closest('.es-tt-bar');
            var chips = Array.prototype.slice.call(bar.querySelectorAll('.es-tt-chip'));
            var i = chips.indexOf(chip), n = chips.length, j = -1;
            if (e.key === 'ArrowRight') j = (i + 1) % n;
            else if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
            else if (e.key === 'Home') j = 0;
            else if (e.key === 'End') j = n - 1;
            if (j < 0) return;
            e.preventDefault();
            chips[j].focus();
            ttActivate(chip.closest('.es-tt'), chips[j].getAttribute('data-tt'));
        });
        /* 模块 4 饼图：点扇区 / 图例等价于点对应表格行（切换模块 5 该类型并高亮该行） */
        document.getElementById('rp-main').addEventListener('click', function (e) {
            var j = e.target.closest && e.target.closest('[data-errjump]');
            if (!j || j.disabled) return;
            var box = j.closest('.es-err-viz');
            if (!box) return;
            var k = j.getAttribute('data-errjump');
            var rows = box.querySelectorAll('.es-errrow'), i;
            for (i = 0; i < rows.length; i++) {
                if (rows[i].getAttribute('data-type') === k) { rows[i].click(); break; }
            }
        });
        /* 模块 4 对比表 ←→ 模块 5 类型标签：点某行即切换到该类例句（行选中态与标签选中态同源）；
           模块 5 恒有一类展开，不再设「显示全部」；打印时由 @media print 全量回展（纸质稿要全集） */
        var errFilter = '';
        function applyM5() {
            if (errFilter) ttActivate(document.getElementById('es-err-tt'), errFilter);
        }
        /* 行选中态与标签选中态同源：当前选中的错误类型行底色高亮 */
        function syncErrRows() {
            var gs = document.querySelectorAll('.es-errrow'), i;
            for (i = 0; i < gs.length; i++) {
                gs[i].className = 'es-errrow' + (gs[i].getAttribute('data-type') === errFilter ? ' on' : '');
            }
        }
        document.getElementById('rp-main').addEventListener('click', function (e) {
            if (!e.target.closest) return;
            var g = e.target.closest('.es-errrow');
            if (g) {
                errFilter = g.getAttribute('data-type');
                syncErrRows();
                applyM5();
                /* 窄屏两模块不同屏：切换后例句面板整体在视口下方时才平滑滚过去，大屏不无故跳 */
                var m5 = document.getElementById('m5');
                if (m5 && m5.getBoundingClientRect().top > window.innerHeight * 0.6) {
                    m5.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
        /* 表格行可聚焦（role=button），键盘 Enter / 空格与点击等价 */
        document.getElementById('rp-main').addEventListener('keydown', function (e) {
            if (!e.target.closest) return;
            var g = e.target.closest('.es-errrow');
            if (!g) return;
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
                e.preventDefault();
                g.click();
            }
        });
    };
