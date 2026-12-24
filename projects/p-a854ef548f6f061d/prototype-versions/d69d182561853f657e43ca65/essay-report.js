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
        /* 挂 body 下的候选弹窗随挂载一起销毁，避免切视图后残留遮罩 */
        var xm = document.getElementById('esExcelMask');
        if (xm && xm.parentNode) xm.parentNode.removeChild(xm);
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
/* 英语「亮点」总数 = 高级词汇 + 高分句式 + 生动描写（三类维度合计） */
function enHiN(s) {
    return s.vocab.length + s.syntax.length + ((s.descriptions && s.descriptions.length) || 0);
}
        /* 与 class/grade 同构：opt.prd / star / help / tight，序号用纯数字（1–8），与班级 / 年级报告一致 */
        function mod(id, no, title, sub, aside, body, opt) {
            opt = opt || {};
            return '<section class="mod" id="' + id + '">'
                + (opt.prd ? '<span class="prd-badge" data-prd="' + opt.prd + '" title="查看 PRD ' + opt.prd + '：' + esc(title) + '">' + opt.prd + '</span>' : '')
                + '<div class="mod-h"><span class="mod-no">' + no + '</span>'
                + '<span class="mod-title">' + esc(title) + (opt.star ? ' <span class="star">' + rpStar() + '</span>' : '') + '</span>'
                + (sub ? '<span class="mod-sub">' + esc(sub) + '</span>' : '')
                + (opt.help ? opt.help : '')
                + (aside ? '<div class="mod-aside">' + aside + '</div>' : '')
                + '</div><div class="mod-b' + (opt.tight ? ' tight' : '') + '">' + body + '</div></section>';
        }
        /* KPI 卡：tip 非空时整卡可悬停 / 可聚焦，下方浮出名单明细（详见 .k-tip） */
        function kpi(lb, val, ref, cls2, tip) {
            return '<div class="kpi' + (cls2 ? ' ' + cls2 : '') + (tip ? ' kpi-tipable' : '') + '"'
                + (tip ? ' tabindex="0"' : '') + '><div class="k-lb">' + lb + '</div>'
                + '<div class="k-v">' + val + '</div><div class="k-ref">' + (ref || '') + '</div>'
                + (tip ? '<div class="k-tip">' + tip + '</div>' : '') + '</div>';
        }
        /* 名单块：sub 可选（无报告名单要标异常卷），空名单给一行说明不给空白 */
        function tipBlock(title, arr, emptyMsg, sub) {
            return '<div class="kt-b"><b class="kt-h">' + title + '（' + arr.length + ' 人）</b>'
                + '<span class="kt-l">' + (arr.length
                    ? arr.map(function (s) { return esc(s.name) + (sub ? '<i>' + sub(s) + '</i>' : ''); }).join('、')
                    : '<i class="na">' + emptyMsg + '</i>') + '</span></div>';
        }
        /* 已批/已交：副标与悬停浮层都只讲未交；无报告人数与名单不再上卡，异常卷只在明细表（m7）逐人标注 */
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
           段数据自带学生名单（按得分降序），点击条块或段标签只切换本块名单与选中态，不重排整页 */
        var SEG_EN = [
            { k: '第五档', c: '#95de64' }, { k: '第四档', c: '#8fb5fa' }, { k: '第三档', c: '#ffbf00' },
            { k: '第二档', c: '#fa8c16' }, { k: '第一档', c: '#cf1322' }, { k: '零分', c: '#c0c4cc' }
        ];
        var SEG = [];
        function segData(subject, grades) {
            var meta = subject === 'en' ? SEG_EN : (grades || []).map(function (g) { return { k: g.g, c: g.color }; });
            return meta.map(function (m) {
                var stus = VALID.filter(function (s) { return s.level === m.k; })
                    .sort(function (a, b) { return b.score - a.score; });
                return { k: m.k, c: m.c, v: stus.length, stus: stus };
            });
        }
        function segStuHtml(stus) {
            if (!stus.length) return '<div class="es-empty">该段暂无学生</div>';
            /* 一格一人的卡片：姓名与分数同块并用进度条示意得分率，避免横向并排时姓名与分数错配 */
            return '<div class="es-seg-list">' + stus.map(function (s) {
                return '<button type="button" class="es-seg-stu" data-act="view" data-name="' + esc(s.name) + '" data-num="' + esc(s.examNum) + '" data-lv="' + esc(stus[0].level) + '"'
                    + ' title="查看 ' + esc(s.name) + ' 的个人智批报告">'
                    + '<span class="nm">' + esc(s.name) + '</span>'
                    + '<span class="sc">' + s.score + '<small>分</small><em class="rt">' + s.rate + '%</em></span>'
                    + '<span class="pg"><i style="width:' + Math.max(2, Math.min(100, s.rate)) + '%"></i></span>'
                    + '</button>';
            }).join('') + '</div>';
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
                return '<div class="es-stu-item"><div class="t"><span class="es-tag">表达升级</span></div>'
                    + '<span class="orig">' + esc(p.original) + '</span>'
                    + '<span class="corr"><ins>' + esc(p.improved) + '</ins></span></div>';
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
            if (excelModalEl()) { excelCloseModal(); return; }
            if (!stuMask.hidden) closeStuModal();
        });
        function segBlock(segs, opt) {
            SEG = segs;
            var total = segs.reduce(function (a, s) { return a + s.v; }, 0) || 1;
            var act = segs.slice().sort(function (a, b) { return b.v - a.v; })[0];
            var bar = segs.filter(function (s) { return s.v > 0; }).map(function (s) {
                var pct = Math.round(s.v / total * 100);
                return '<button type="button" class="es-seg-part' + (s.k === act.k ? ' on' : '') + '" data-seg="' + esc(s.k) + '"'
                    + ' style="flex:' + s.v + ' 1 0;background:' + s.c + '"'
                    + ' aria-label="' + esc(s.k) + ' ' + s.v + ' 人" title="' + esc(s.k) + ' · ' + s.v + ' 人 · ' + pct + '%">'
                    + (s.v / total >= 0.08 ? s.v : '') + '</button>';
            }).join('');
            var tags = segs.map(function (s) {
                var on = s.k === act.k;
                return '<button type="button" class="es-seg-tag' + (on ? ' on' : '') + (s.v ? '' : ' off') + '" data-seg="' + esc(s.k) + '"'
                    + ' aria-pressed="' + (on ? 'true' : 'false') + '"' + (s.v ? '' : ' disabled')
                    + '><i style="background:' + s.c + '"></i>' + esc(s.k)
                    + '<b>' + s.v + '</b><small>' + (s.v ? Math.round(s.v / total * 100) + '%' : '') + '</small></button>';
            }).join('');
            /* .es-seg 包住条 + 标签 + 名单：点击后在块内按 data-seg 定位，不跨块 */
            return '<div class="es-cell">'
                + '<div class="es-cell-t">得分分段 <small>' + opt.unit + '</small></div>'
                + '<div class="es-seg">'
                + '<div class="es-seg-bar">' + bar + '</div>'
                + '<div class="es-seg-tags">' + tags + '</div>'
                + '<div class="es-cell-t rp-mt"><span class="es-seg-now">' + esc(act.k) + '</span> 学生名单 <small class="es-seg-cnt">' + act.v + ' 人</small></div>'
                + '<div class="es-seg-body">' + segStuHtml(act.stus) + '</div>'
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
            /* 类序跟随 errTypes（已按人次降序），保证模块 4 柱形与模块 5 分组的类序一致 */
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
            /* 成语：纯文本词条（兼容对象形态 {text}/{idiom}） */
            var idioms = matCollect('idioms', function (x) {
                var t = typeof x === 'string' ? x : (x && (x.text || x.idiom)) || '';
                t = String(t).trim();
                return t ? { text: t } : null;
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
            return {
                dims: dims, items: items, grades: grades, deds: deds,
                annos: annoRows(annoMap), highlights: hlRows(hlMap),
                idioms: idioms, quotes: quotes, materials: materials
            };
        }

        /* ════════ 语文 m5·AI 共性问题分析汇总 ════════
           与问题榜同源聚合（A.annos 已按条数降序）：
           ① 整体研判——问题总量、涉及人数 / 覆盖率、前 3 类集中度；
           ② 重点问题 Top 3——条数 / 人数 / 涉及全班比例 + 同类文案出现频次最高者（高频表现）+ 按类型取改进建议；
           ③ 讲评优先级——按条数降序串起前 3 类。
           全部数字由学生级智批报告现算，与问题榜逐一对齐；建议文案按批注类型取字典，不含数字 */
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
        function cnAiSummary(A, B) {
            var groups = A.annos || [];
            if (!groups.length || !B.n) return '';
            var total = 0, stuSet = {};
            groups.forEach(function (g) {
                total += g.cnt;
                (g.items || []).forEach(function (it) { stuSet[it.examNum] = 1; });
            });
            var stuN = Object.keys(stuSet).length;
            var cov = total ? Math.round(stuN / B.n * 1000) / 10 : 0;
            var tops = groups.slice(0, 3);
            var topSum = tops.reduce(function (a, g) { return a + g.cnt; }, 0);
            var topPct = total ? Math.round(topSum / total * 100) : 0;
            var spread = topPct >= 60 ? '问题分布较为集中' : (topPct >= 45 ? '问题分布相对集中' : '问题分布较为分散');
            /* 问题类型显示名同问题榜标签同源（聚合行只带 type，label 在这里取） */
            var lbl = function (g) { return RP_CN_ANNO_LABEL[g.type] || g.type; };
            var lead = '本次作文共批出 <b>' + total + '</b> 条旁批问题，覆盖 <b>' + stuN + '</b> / ' + B.n
                + ' 名已智批学生（<b>' + cov + '%</b>）。其中「' + esc(lbl(tops[0])) + '」最突出（' + tops[0].cnt + ' 条 / ' + tops[0].stuN + ' 人）'
                + (tops.length > 1 ? '，其次为' + tops.slice(1).map(function (g) { return '「' + esc(lbl(g)) + '」'; }).join('、') : '')
                + '；前 ' + tops.length + ' 类合计占问题条数的 <b>' + topPct + '%</b>，' + spread + '。';
            var cards = tops.map(function (g, i) {
                var pct = Math.round(g.stuN / B.n * 1000) / 10;
                /* 高频表现：同类批注文案按出现人次计数，取前 2 条（去掉「类型：」前缀） */
                var tc = {}, order = [];
                (g.items || []).forEach(function (it) {
                    var t = String(it.text || '').replace(/^[^：:]{1,10}[：:]\s*/, '').trim();
                    if (!t) return;
                    if (!tc[t]) { tc[t] = 0; order.push(t); }
                    tc[t]++;
                });
                var reps = order.map(function (t) { return { t: t, n: tc[t] }; })
                    .sort(function (a, b) { return b.n - a.n; }).slice(0, 2);
                var repHtml = reps.length
                    ? reps.map(function (r) { return esc(r.t) + (r.n > 1 ? '（' + r.n + ' 人次）' : ''); }).join('；')
                    : '—';
                var repLb = reps.length && reps[0].n > 1 ? '高频表现' : '典型表现';
                var adv = RP_CN_ANNO_ADVICE[g.type] || '对照本类批注逐条回看学生原稿，归类共性问题后在讲评课集中订正。';
                return '<section class="es-ai-card">'
                    + '<div class="es-ai-h"><span class="es-ai-no">' + (i + 1) + '</span>'
                    + '<span class="es-tag err">' + esc(lbl(g)) + '</span>'
                    + '<span class="es-ai-cnt"><b>' + g.cnt + '</b> 条 · <b>' + g.stuN + '</b> 人</span>'
                    + '<span class="es-ai-pct">涉及全班 ' + pct + '%</span></div>'
                    + '<div class="es-ai-bar"><i style="width:' + Math.max(2, Math.min(100, pct)) + '%"></i></div>'
                    + '<p class="es-ai-txt"><b>' + repLb + '</b>：' + repHtml + '</p>'
                    + '<p class="es-ai-txt"><b>改进建议</b>：' + esc(adv) + '</p>'
                    + '</section>';
            }).join('');
            return '<div class="es-aisum" id="cn-aisum">'
                + '<div class="es-aisum-h"><span class="es-aisum-badge">✦ AI 分析</span>'
                + '<span class="es-aisum-t">共性问题分析汇总</span>'
                + '<span class="es-aisum-meta">基于 ' + B.n + ' 份学生智批报告 · ' + total + ' 条旁批问题生成</span></div>'
                + '<div class="es-aisum-bd">'
                + '<p class="es-aisum-lead"><b>整体研判</b>' + lead + '</p>'
                + '<div class="es-aisum-grid">' + cards + '</div>'
                + '<div class="es-aisum-focus"><b>讲评优先级</b><span>'
                + tops.map(function (g) { return esc(lbl(g)); }).join(' → ')
                + '（前 ' + tops.length + ' 类合计 ' + topSum + ' 条，占全部问题的 ' + topPct + '%）</span></div>'
                + '</div></div>';
        }

        /* ════════ 英语 m5·AI 共性问题分析汇总 ════════
           与典型错误例句同源（A.errGroups 已按人次降序）：
           整体研判 / 重点问题 Top 3（人次 / 人数 / 涉及全班比例 + 典型错例 + 改进建议）/ 讲评优先级；
           人次与 m4 柱形、m5 类型标签同口径（同一学生同类多句计多次），覆盖人数按考号去重现算 */
        var RP_EN_ERR_ADVICE = {
            '时态错误': '先定全文基准时态，再查主从呼应（宾语从句、时间状语从句、间接引语）与完成时的时间标志词。',
            '主谓一致': '圈出每句真正的主语（of 短语、together with 等不影响单复数），再定时态与单复数。',
            '拼写错误': '整理个人易错词表（-ible/-able、双写字母、不发音字母），成稿后专查高频词拼写。',
            '搭配错误': '成套背记「动词 + 介词 + doing」固定搭配，介词 to 后一律接动名词。',
            '介词错误': '按「时间（in / on / at）+ 固定搭配」两类整理错题，介词与形容词、动词成套背记。',
            '冠词错误': '专查三处：三餐 / 球类 / 固定短语不加冠词，乐器与特指加 the，元音音素开头用 an。',
            '单复数错误': '标出不可数名词与不规则复数，one of / pair of 后接复数名词，谓语随之调整。',
            '句式结构': '查 because 与 so、although 与 but 是否连用，only / not only 置句首是否部分倒装，强调句是否用 that。',
            '词性误用': '先定词性再选词形：修饰名词用形容词，修饰动词用副词，人的感受用 -ed，事物用 -ing。',
            '非谓语错误': '按动词用法分类记（suggest / avoid / finish + doing，不定式否定 not 置 to 前），分词状语先判断主动被动。'
        };
        function enAiSummary(A, B) {
            var groups = A.errGroups || [];
            if (!groups.length || !B.n) return '';
            var total = 0, inSet = {}, stuSet = {};
            groups.forEach(function (g) { total += g.cnt; inSet[g.type] = 1; });
            VALID.forEach(function (s) {
                (s.errors || []).forEach(function (e) { if (inSet[e.type]) stuSet[s.examNum] = 1; });
            });
            var stuN = Object.keys(stuSet).length;
            var cov = total ? Math.round(stuN / B.n * 1000) / 10 : 0;
            var tops = groups.slice(0, 3);
            var topSum = tops.reduce(function (a, g) { return a + g.cnt; }, 0);
            var topPct = total ? Math.round(topSum / total * 100) : 0;
            var spread = topPct >= 60 ? '问题分布较为集中' : (topPct >= 45 ? '问题分布相对集中' : '问题分布较为分散');
            var lead = '本次作文共批出 <b>' + total + '</b> 人次语法错误，覆盖 <b>' + stuN + '</b> / ' + B.n
                + ' 名已智批学生（<b>' + cov + '%</b>）。其中「' + esc(tops[0].type) + '」最突出（' + tops[0].cnt + ' 人次 / ' + tops[0].stuN + ' 人）'
                + (tops.length > 1 ? '，其次为' + tops.slice(1).map(function (g) { return '「' + esc(g.type) + '」'; }).join('、') : '')
                + '；前 ' + tops.length + ' 类合计占错误人次的 <b>' + topPct + '%</b>，' + spread + '。';
            var cards = tops.map(function (g, i) {
                var pct = Math.round(g.stuN / B.n * 1000) / 10;
                /* 典型错例：取该类首条例句（类内按学生出现顺序收录），原句删除线 → 修订 + 考点说明 */
                var ex = (g.sents || [])[0];
                var exHtml = ex
                    ? '<span class="es-ai-del">' + esc(ex.original) + '</span> → ' + esc(ex.correction)
                        + (ex.note ? '（' + esc(ex.note) + '）' : '')
                    : '—';
                var adv = RP_EN_ERR_ADVICE[g.type] || '对照本类错例逐句讲评，让学生先归因再重写一句正确句。';
                return '<section class="es-ai-card">'
                    + '<div class="es-ai-h"><span class="es-ai-no">' + (i + 1) + '</span>'
                    + '<span class="es-tag err">' + esc(g.type) + '</span>'
                    + '<span class="es-ai-cnt"><b>' + g.cnt + '</b> 人次 · <b>' + g.stuN + '</b> 人</span>'
                    + '<span class="es-ai-pct">涉及全班 ' + pct + '%</span></div>'
                    + '<div class="es-ai-bar"><i style="width:' + Math.max(2, Math.min(100, pct)) + '%"></i></div>'
                    + '<p class="es-ai-txt"><b>典型错例</b>：' + exHtml + '</p>'
                    + '<p class="es-ai-txt"><b>改进建议</b>：' + esc(adv) + '</p>'
                    + '</section>';
            }).join('');
            return '<div class="es-aisum" id="en-aisum">'
                + '<div class="es-aisum-h"><span class="es-aisum-badge">✦ AI 分析</span>'
                + '<span class="es-aisum-t">共性问题分析汇总</span>'
                + '<span class="es-aisum-meta">基于 ' + B.n + ' 份学生智批报告 · ' + total + ' 人次语法错误生成</span></div>'
                + '<div class="es-aisum-bd">'
                + '<p class="es-aisum-lead"><b>整体研判</b>' + lead + '</p>'
                + '<div class="es-aisum-grid">' + cards + '</div>'
                + '<div class="es-aisum-focus"><b>讲评优先级</b><span>'
                + tops.map(function (g) { return esc(g.type); }).join(' → ')
                + '（前 ' + tops.length + ' 类合计 ' + topSum + ' 人次，占全部错误人次的 ' + topPct + '%）</span></div>'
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
            return '<div class="es-qcard" id="es-qbar">'
                + '<span class="prd-badge" data-prd="ES-01" title="查看 PRD ES-01：作文报告准入与多题切换">ES-01</span>'
                /* 标题行只留标题与题目切换；题目信息区只保留题干（默认折叠一行） */
                + '<div class="es-q-head"><span class="es-q-title">班级作文报告</span>' + pills + '</div>'
                + '<div class="es-q-info collapsed" id="esQInfo">'
                + '<div class="es-q-text" id="esQText">' + esc(QU.title) + '</div>'
                + '<button type="button" class="es-q-toggle" id="esQToggle" aria-expanded="false" aria-controls="esQText">展开<i>▾</i></button>'
                + '</div></div>';
        }

        /* ════════ 优秀范文明细（英语、语文模块 7 共用） ════════
           取代原「学生得分明细」：默认只列得分率 ≥ 75% 的已智批学生（按得分降序），
           教师可从其余已智批学生中手动添加、也可把个别学生移出名单；
           增删结果按「作业 / 题目 / 班级」存 sessionStorage，切题或刷新后保留，
           「恢复默认」一键回到得分率 ≥ 75% 的初始名单；
           「添加学生」开居中弹窗选人（点学生即加入并留在弹窗内继续选）；
           名单行「查看报告」复用 [data-act="view"] 委托打开该生个人智批报告 */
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
               不设「分层等级」列，末列为该生类文（作文档位）；行尾挂「查看报告」与「移除」操作 */
            if (!en) {
                return '<div class="tbl-wrap"><table class="tbl es-xl-tbl es-xl-cn"><colgroup>'
                    + '<col style="width:6.5%"><col style="width:12%"><col style="width:5.5%"><col style="width:5%">'
                    + '<col style="width:14.5%"><col style="width:9.5%"><col style="width:14.5%"><col style="width:14.5%">'
                    + '<col style="width:7%"><col style="width:11%">'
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
                        + '<button type="button" class="rp-btn sm" data-act="view" data-name="' + esc(s.name) + '" data-num="' + esc(s.examNum) + '">查看报告</button>'
                        + '<button type="button" class="es-xl-del" data-excel="del" data-num="' + esc(s.examNum) + '" title="将 ' + esc(s.name) + ' 移出名单">移除</button>'
                        + '</span></td></tr>';
                }).join('') + '</tbody></table></div>';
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

        /* ════════ 英语模块集 ════════ */
        var DIM_NAME_EN = { content: '内容', language: '语言', structure: '结构' };
        function enHtml() {
            var B = aggBase(VALID, QU.full), A = aggEn(VALID), out = '';
            /* m1 概览（卡片底色与班级 / 年级报告概览一致：统一浅蓝底） */
            var cards = '<div class="kpi-grid m1-kpi es-kpi">'
                + kpiSubmit(B)
                + kpi('班级均分', B.mean == null ? '<span class="na">—</span>' : B.mean + '<small> / ' + QU.full + '</small>', '中位数 ' + (B.median == null ? '—' : B.median))
                + kpi('平均得分率', B.rateMean == null ? '<span class="na">—</span>' : B.rateMean + '<small>%</small>', '标准差 ' + B.sd + 'pp', B.rateMean != null && B.rateMean < RP_CONFIG.lecture ? 'warn' : '')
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
            /* 维度星级分层：与语文模块 3 共用 dimStarRows（星级口径与分层名单格式两科一致） */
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
                    + '<div class="cn-stars">' + dimStarRows(d.k) + '</div></div>';
            }).join('');
            out += mod('m3', '3', '维度得分', '', '',
                '<div class="cn-dims">' + enCards + '</div>',
                { prd: 'ES-04' });
            /* m4 高频语法错误：班级 × 学科组分组柱形。类序按班级人次降序（与模块 5 分组同序）；
               柱高两系列共用同一把绝对尺度（班级与学科组的最大人次），可直接跨系列比高，
               柱顶标实际人次、柱下注「班 N · 级 M」；整组可点，兼作模块 5 的筛选器 */
            var groupErr = {};
            GROUP_STU.forEach(function (s) {
                (s.errors || []).forEach(function (e) { groupErr[e.type] = (groupErr[e.type] || 0) + 1; });
            });
            var clsMax = A.errTypes.length ? A.errTypes[0].cnt : 1;
            var groupMax = 1;
            Object.keys(groupErr).forEach(function (k) { if (groupErr[k] > groupMax) groupMax = groupErr[k]; });
            /* 统一绝对定标：两系列同除以全班与学科组的最大人次，柱高可直接跨系列比较 */
            var absMax = Math.max(clsMax, groupMax);
            var errBars = A.errTypes.map(function (t) {
                var gv = groupErr[t.type] || 0;
                return '<div class="es-cbar-g" data-type="' + esc(t.type) + '" role="button" tabindex="0"'
                    + ' title="' + esc(t.type) + '：班级 ' + t.cnt + ' 人次 / ' + t.stuN + ' 人；学科组 ' + gv + ' 人次">'
                    + '<span class="es-cbar-pair">'
                    + '<span class="es-cbar is-cls" style="height:' + Math.max(2, Math.round(t.cnt / absMax * 100)) + '%"><i>' + t.cnt + '</i></span>'
                    + '<span class="es-cbar is-grade" style="height:' + Math.max(2, Math.round(gv / absMax * 100)) + '%"><i>' + gv + '</i></span>'
                    + '</span>'
                    + '<span class="es-cbar-lab">' + esc(t.type) + '</span>'
                    + '<span class="es-cbar-sub">班 ' + t.cnt + ' · 级 ' + gv + '</span></div>';
            }).join('');
            var errLegend = '<div class="es-cbar-legend"><span><i style="background:var(--rp-primary)"></i>班级人次</span>'
                + '<span><i style="background:#b5d0fb"></i>学科组人次</span></div>';
            out += mod('m4', '4', '高频语法错误', '', '',
                errLegend + '<div class="es-cbars">' + errBars + '</div>',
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
                        + '<td class="au">' + esc(p.author) + '</td></tr>';
                }).join('');
                return {
                    type: g.type, label: g.type, cnt: g.cnt, stuN: g.stuN,
                    metaHtml: ttMeta(g.cnt, g.stuN, g.stuNames || [], ' · <b>' + g.sents.length + '</b> 条例句'),
                    bodyHtml: '<table class="tbl es-err-tbl">'
                        + '<colgroup><col class="c-num"><col class="c-diff"><col class="c-note"><col class="c-pair"><col class="c-author"></colgroup>'
                        + '<thead><tr><th class="num">#</th><th>纠错详情</th><th>说明 / 知识点</th><th>原句 / 修订</th><th>姓名</th></tr></thead>'
                        + '<tbody>' + rows + '</tbody></table>'
                };
            }), '例句') : '';
            /* AI 共性问题分析汇总：通栏卡置于类型标签条上方，结论由典型错误例句同源数据生成 */
            out += mod('m5', '5', '典型错误例句', '', '',
                enAiSummary(A, B) + (errTT || '<div class="es-empty">本次无句子级错误</div>'));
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
            /* 维度块：标题栏（维度名 + 口径说明 + 汇总数）+ 内容区 */
            function esDim(dim, name, memo, groups, inner) {
                var stu = {};
                groups.forEach(function (g) { g.items.forEach(function (it) { stu[it.examNum] = 1; }); });
                var head = '<div class="es-bd-h"><span class="es-bd-n"><i></i>' + esc(name) + '</span>'
                    + '<span class="es-bd-m">' + esc(memo) + '</span>'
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
                { k: 'syn', name: '高级句式', memo: '语法类型归一化后分组', groups: B6.syn, body: synBody },
                { k: 'voc', name: '高级词汇', memo: '词条归一化去重，一词一组', groups: B6.voc, body: vocBody },
                { k: 'des', name: '生动描写', memo: '按描写类型分组', groups: B6.des, body: desBody }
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
                            + esDim(d.k, d.name, d.memo, d.groups, d.body) + '</div>';
                    }).join('')
                    + '</div>';
            }
            out += mod('m6', '6', '学生佳句', '', '',
                m6Html, { prd: 'ES-05' });
            /* m7 优秀范文明细（取代原「学生得分明细」；原「优秀范文」模块已按需求取消，
               英语模块集由 8 个缩为 7 个，本模块由模块 8 顺延为模块 7，与语文一致） */
            out += mod('m7', '7', '优秀范文明细', '', '',
                '<div class="es-xl" id="esExcel">' + excelBodyHtml() + '</div>', { prd: 'ES-07' });
            return out;
        }

        /* ════════ 语文模块集 ════════ */
        var DIM_NAME_CN = { content: '内容', expression: '表达', development: '发展' };
        function cnHtml() {
            var B = aggBase(VALID, QU.full), A = aggCn(VALID), out = '';
            var cards = '<div class="kpi-grid m1-kpi es-kpi">'
                + kpiSubmit(B)
                + kpi('班级均分', B.mean == null ? '<span class="na">—</span>' : B.mean + '<small> / ' + QU.full + '</small>', '中位数 ' + (B.median == null ? '—' : B.median))
                + kpi('平均得分率', B.rateMean == null ? '<span class="na">—</span>' : B.rateMean + '<small>%</small>', '标准差 ' + B.sd + 'pp', B.rateMean != null && B.rateMean < 60 ? 'warn' : '')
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
            /* AI 共性问题分析汇总：通栏卡片置于问题榜上方，结论由问题榜同源数据生成；
               不进 es-grid2w、不用 es-cell，保持两栏等高与既有列结构不变 */
            out += mod('m5', '5', '旁批问题与共性亮点', '', '', cnAiSummary(A, B) + '<div class="es-grid2w">'
                + '<div class="es-cell"><div class="es-cell-t">问题榜</div>' + (annoTT || '<div class="es-empty">本次无旁批问题</div>') + '</div>'
                + '<div class="es-cell"><div class="es-cell-t">共性亮点</div>' + (hlTT || '<div class="es-empty">本次无亮点批注</div>') + '</div></div>');
            /* m6 作文素材推荐：原「润色精选」下线，改为汇总各生个人报告「写作素材库」，
               按成语 / 名言 / 素材三类分栏展示，各类内部条目去重合并 */
            var matCnt = function (x) {
                return '<span class="es-mat-c" title="' + esc(x.names.join('、')) + '"><b>' + x.cnt + '</b> 人推荐</span>';
            };
            var matCol = function (name, arr, inner) {
                return '<section class="es-mcol"><div class="es-mcol-t">' + name
                    + '<small>' + arr.length + ' 条 · 去重合并</small></div>'
                    + (arr.length ? inner : '<div class="es-empty">本次无' + name + '推荐</div>') + '</section>';
            };
            var idiomHtml = matCol('成语', A.idioms, '<div class="es-idioms">' + A.idioms.map(function (x) {
                return '<span class="es-idiom" title="' + esc(x.names.join('、')) + '">' + esc(x.item.text) + '<b>' + x.cnt + '</b></span>';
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
                '<div class="es-mats3">' + idiomHtml + quoteHtml + matsHtml + '</div>');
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
                { id: 'm7', no: '7', name: '优秀范文明细' }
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

        /* 题目切换（button 非 a[href]，embed 拦截器放行） */
        document.getElementById('es-qbar').addEventListener('click', function (e) {
            var p = e.target.closest('.es-pill');
            if (p && p.dataset.q !== QID) rpGo({ q: p.dataset.q });
        });
        /* 题目信息折叠：默认一行（题干首行），展开后显示学科 / 题号 / 文体 / 满分 / 字数 / 智批与完整题干；
           打印时由 @media print 强制展开，不依赖本交互 */
        document.getElementById('esQToggle').addEventListener('click', function () {
            var qi = document.getElementById('esQInfo');
            var open = qi.className.indexOf('collapsed') < 0;
            qi.className = open ? 'es-q-info collapsed' : 'es-q-info';
            this.innerHTML = open ? '展开<i>▾</i>' : '收起<i>▴</i>';
            this.setAttribute('aria-expanded', open ? 'false' : 'true');
        });
        /* 查看学生个人智批报告：档位名单 / 优秀范文明细共用同一入口，弹窗内按该生结构化字段还原 */
        document.getElementById('rp-main').addEventListener('click', function (e) {
            var b = e.target.closest('[data-act="view"]');
            if (b) { e.preventDefault(); openStuModal(b.dataset.name, b.dataset.lv || '', b.dataset.num || ''); }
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
        /* 分数分段：点击段块 / 段标签 → 只切本块选中态与该段学生名单（列表内学生可再点开报告） */
        document.getElementById('rp-main').addEventListener('click', function (e) {
            var btn = e.target.closest('[data-seg]');
            if (!btn || btn.disabled) return;
            var box = btn.closest('.es-seg'), k = btn.getAttribute('data-seg');
            var seg = SEG.filter(function (s) { return s.k === k && s.v; })[0];
            if (!box || !seg) return;
            var btns = box.querySelectorAll('[data-seg]'), i;
            for (i = 0; i < btns.length; i++) {
                var on = btns[i].getAttribute('data-seg') === k;
                if (on) btns[i].classList.add('on'); else btns[i].classList.remove('on');
                if (btns[i].className.indexOf('es-seg-tag') >= 0) btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
            }
            box.querySelector('.es-seg-now').textContent = seg.k;
            box.querySelector('.es-seg-cnt').textContent = seg.v + ' 人';
            box.querySelector('.es-seg-body').innerHTML = segStuHtml(seg.stus);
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
        /* 模块 4 柱形 ←→ 模块 5 类型标签：点某类即切换到该类例句（柱选中态与标签选中态同源）；
           模块 5 恒有一类展开，不再设「显示全部」；打印时由 @media print 全量回展（纸质稿要全集） */
        var errFilter = '';
        function applyM5() {
            if (errFilter) ttActivate(document.getElementById('es-err-tt'), errFilter);
        }
        /* 柱形选中态与标签选中态同源：当前选中的错误类型柱底色高亮 */
        function syncErrBars() {
            var gs = document.querySelectorAll('.es-cbar-g'), i;
            for (i = 0; i < gs.length; i++) {
                gs[i].className = 'es-cbar-g' + (gs[i].getAttribute('data-type') === errFilter ? ' on' : '');
            }
        }
        document.getElementById('rp-main').addEventListener('click', function (e) {
            if (!e.target.closest) return;
            var g = e.target.closest('.es-cbar-g');
            if (g) {
                errFilter = g.getAttribute('data-type');
                syncErrBars();
                applyM5();
                /* 窄屏两模块不同屏：切换后例句面板整体在视口下方时才平滑滚过去，大屏不无故跳 */
                var m5 = document.getElementById('m5');
                if (m5 && m5.getBoundingClientRect().top > window.innerHeight * 0.6) {
                    m5.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
        /* 柱组可聚焦（role=button），键盘 Enter / 空格与点击等价 */
        document.getElementById('rp-main').addEventListener('keydown', function (e) {
            if (!e.target.closest) return;
            var g = e.target.closest('.es-cbar-g');
            if (!g) return;
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
                e.preventDefault();
                g.click();
            }
        });
    };
