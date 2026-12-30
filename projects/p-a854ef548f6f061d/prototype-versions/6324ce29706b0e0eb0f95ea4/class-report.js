/* ════════════════════════════════════════════════════════════════
       class-report.html · 班级报告（R1/R3 共用同一份内容，?role= 控制）
       - teacher → R1 整合班级报告（6 模块：一眼概况 / 讲评清单 / 知识点分析 / 错因结构分析 / 学生名单 / 教学建议）
       - leader  → 与教师完全同构：同一 6 模块、同一名单（可切换班级逐班查看），
                   仅在 KPI 之上多一行管理条（学科组位次 / 督导判定 + 去年级报告入口）；
                   年级整体、班级对比、四象限矩阵统一在年级报告看，本页不再保留第二套管理模块
       - 全部为演示 mock，无真实数据接入；阈值读 RP_CONFIG，不硬编码
       ════════════════════════════════════════════════════════════════ */
window.rpMountClass = function () {
    'use strict';
    /* 可重入挂载：宿主内联切换视图时先销毁上一次挂载注册的 document 级监听，避免累积；
       独立页只挂载一次，行为与旧 IIFE 完全一致 */
    if (window.__rpClassDestroy) window.__rpClassDestroy();
    var __cleanups = [];
    function onDoc(type, fn, opt) {
        document.addEventListener(type, fn, opt);
        __cleanups.push(function () { document.removeEventListener(type, fn, opt); });
    }
    window.__rpClassDestroy = function () {
        __cleanups.forEach(function (f) { f(); });
        __cleanups = [];
        window.__rpClassDestroy = null;
    };
        var LEAD = RP_PARAMS.role === 'leader';
        var CLS = RP_PARAMS.cls;
        var C = RP_CLASSES.find(function (x) { return x.cls === CLS; });
        var M = C && C.status === 'reviewed' ? rpMetrics(CLS) : null;
        var G = rpGroupMetrics();
        var RK = M ? rpRank(CLS) : null;
        var SMALL = !!(M && M.small);

        /* 页面级 UI 状态（重渲染只动对应模块，不清空批注框） */
        var UI = {
            view: 'tbl',                 /* R3 模块 2：表格 ↔ 图形 */
            thr: RP_CONFIG.lecture,      /* 讲评阈值，报告内可调、实时重算 */
            onlyLect: false,             /* 讲评清单：只看需讲评题 */
            lectOnly: !RP_PARAMS.lectall, /* 讲评清单：「仅显示需讲解」复选框，默认勾选；取消勾选后达标题按题号附在需讲评行之后；导出壳页经 ?lectall=1 回传取消态 */
            onlyNeed: true,              /* 模块 5：仅看需关注（预警命中）学生，默认勾选；取消勾选显示全班名单 */
            onlyStar: false,             /* 模块 5：只看已关注学生（关注是教师手动圈的名单，与跟进三项是两套状态） */
            drill: null,                 /* 讲评清单：当前展开明细的题号（同时只展开一题） */
            kpDim: RP_KP_DIM_DEFAULT,    /* 知识点维度（同步 / 复习…）：各维度独立统计，切换只换视图 */
            kpSort: { k: 'v', d: 'asc' },   /* 知识点明细表：表头单列排序 { k: 列键, d: 'asc' | 'desc' }；默认按本班掌握率升序（最弱在上） */
            causeSort: { k: 'cnt', d: 'desc' }, /* 错因对照表：表头单列排序 { k: 列键, d: 'asc' | 'desc' }；默认按人次降序（首要错因在上） */
            m5Open: null,                /* 错因视图：展开的题卡索引（null = 初始化为失分最大的两题） */
            m5Stu: '',                   /* 学生下钻：抽屉里选中的学生学号 */
            m5Cause: '',                 /* 学生下钻：错因筛选（空 = 全部） */
            lectOrder: [],               /* 讲评清单：手动拖动后的题号顺序（整单写入，sessionStorage 持久化）——只改先后，不改「需讲评」来源 */
            lectSort: null,              /* 讲评清单：表头单列排序 { k: 列键, d: 'asc' | 'desc' }；null = 默认（本班得分率升序）；与 lectOrder 互斥 */
            lectStu: []                  /* 讲评清单：展开了「学生标记名单」的题目索引（可多题同时展开） */
        };
        try {
            var lo = sessionStorage.getItem('rp-lectorder-' + RP_PARAMS.hw);
            if (lo) UI.lectOrder = JSON.parse(lo) || [];
        } catch (e) { }

        /* 导出附加参数：把当前「仅显示需讲解」筛选状态带给导出壳页（rpOpenExport 统一调用），
           壳页以隐藏 iframe 重新加载源报告，靠 ?lectall=1 恢复取消勾选态，纸面与屏幕所见一致 */
        window.rpExportExtra = function () { return UI.lectOnly ? '' : 'lectall=1'; };

        /* ── 小工具 ── */
        function diffCls(v, invert) {
            if (v == null) return '';
            var good = invert ? v < 0 : v > 0;
            return v === 0 ? '' : (good ? 'up' : 'dn');
        }
        function pp(v) {
            if (v == null) return '—';
            return '<span class="' + diffCls(v) + '">' + rpPp(v) + '</span>';
        }
        function num(v, unit) { return v == null ? '<span class="na">样本不足</span>' : v + (unit || ''); }
        function mod(id, no, title, aside, body, opt) {
            opt = opt || {};
            /* 教师版不再套模块卡：卡面结论与明细结论同源，折叠只多一次点击。
               模块头直接带操作区（aside），正文始终可见 */
            var head = '<div class="mod-h"><span class="mod-no">' + no + '</span>'
                + '<span class="mod-title">' + rpEsc(title) + '</span>'
                /* 模块标题旁「?」口径说明已按需求取消显示：opt.help 不再注入（调用处传参保留，便于后续恢复） */
                + (aside ? '<div class="mod-aside">' + aside + '</div>' : '')
                + '</div>';
            var bodyHtml = '<div class="mod-b' + (opt.tight ? ' tight' : '') + '">' + body + '</div>';
            return '<section class="mod" id="' + id + '">'
                + (opt.prd ? '<span class="prd-badge" data-prd="' + opt.prd + '" title="查看 PRD ' + opt.prd + '：' + rpEsc(title) + '">' + opt.prd + '</span>' : '')
                + head + bodyHtml + '</section>';
        }
        function smallNote() {
            return '<div class="rp-note"><b>小样本：</b>本班有效样本 ' + M.valid + ' 人，位次 / 分位 / 显著性不可用，各档率显示为「样本不足」。</div>';
        }
        /* ── 知识点维度：切换控件 + 依存模块的维度说明 ──
           维度是并列的（同步 / 复习…），没有能力 / 素养维度；切换只改变视图，不改变任何比率口径 */
        function dimName() { return rpDim(UI.kpDim).n; }
        /* 知识点分析与教学建议共用模块头的维度切换 */
        function kpDimSeg() {
            return '<span class="seg" role="tablist" aria-label="知识点维度切换">'
                + RP_KP_DIMS.map(function (d) {
                    return '<button type="button" class="' + (UI.kpDim === d.id ? 'on' : '') + '" data-kpdim="' + d.id
                        + '" role="tab" aria-selected="' + (UI.kpDim === d.id) + '" title="' + rpEsc(d.n + '：' + d.desc + '（独立统计）') + '">'
                        + rpEsc(d.n) + '</button>';
                }).join('') + '</span>';
        }
        function kpDimAside() {
            return '<span class="kp-dim"><span class="kp-dim-lb">知识点维度</span>' + kpDimSeg()
                + '<span class="kp-dim-cur">' + rpEsc(dimName()) + '</span></span>';
        }
        function dimLine(extra) {
            return '<div class="dim-line">知识点维度：<b>' + rpEsc(dimName()) + '</b>'
                + '<span class="dim-why">' + rpEsc(rpKpsOfDim(UI.kpDim).length + ' 个知识点，各维度独立统计、不跨维度合并')
                + (extra ? '；' + rpEsc(extra) : '') + '</span></div>';
        }
        /* ══════════ 下钻：客观题得分点命中统计 / 主观题得分分组 ══════════
           客观题：唯一得分点＝选对，按 A/B/C/D 给人数、占比与命中标注；
           主观题：按本题得分率分档（满分 / 优秀 / 良好 / 及格 / 低分 / 零分），不再给得分点命中统计。
           全部为演示 mock：接入真实逐题得分后，替换 subBands / optStats 的分配逻辑即可 */
        function shuffleBy(list, seed) {
            var r = rpRand(seed), arr = list.slice();
            for (var i = arr.length - 1; i > 0; i--) {
                var j = Math.floor(r() * (i + 1));
                var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
            }
            return arr;
        }
        function chipsOf(list, readonly, limit) {
            if (readonly) return '<div class="pt-perm">领导视角不下钻学生个人明细（权限矩阵：仅人数规模），逐人名单见任课教师版</div>';
            if (!list || !list.length) return '<div class="pt-perm">无</div>';
            var lim = limit || 12;
            return '<div class="stu-chips">'
                + list.slice(0, lim).map(function (s) { return '<span class="stu-chip plain">' + rpEsc(s.name) + '</span>'; }).join('')
                + (list.length > lim ? '<span class="stu-chip plain more">+' + (list.length - lim) + ' 人</span>' : '')
                + '</div>';
        }
        /* 主观题：得分分组（按本题得分率分档）—— 按需求不带得分点命中统计
           每人本题得分由「整卷得分率相对班均的位置」派生，再整体平移到题目得分率，保证班均 ≈ 本题得分率；
           分档沿用「设置等级」口径（优秀 ≥90 / 良好 ≥80 / 及格 ≥60）+ 满分 / 低分 / 零分 */
        function subBands(i) {
            var q = RP_QUESTIONS[i], full = q.score, rate = C.qRates[i] / 100;
            var stus = rpValidStudents(CLS);
            var n = stus.length;
            var mean = n ? stus.reduce(function (a, s) { return a + s.scoreRate; }, 0) / n / 100 : rate;
            var rel = stus.map(function (s) { return rpClamp(rate + (s.scoreRate / 100 - mean) * 1.8, 0, 1); });
            for (var k = 0; k < 8; k++) {
                var m2 = n ? rel.reduce(function (a, v) { return a + v; }, 0) / n : rate;
                if (Math.abs(rate - m2) < 0.002) break;
                rel = rel.map(function (v) { return rpClamp(v + (rate - m2), 0, 1); });
            }
            var rows = stus.map(function (s, idx) {
                var sc = Math.round(full * rel[idx] * 2) / 2;      /* 半分颗粒，避免大量并列满分 */
                return { s: s, sc: sc, pct: full ? sc / full * 100 : 0 };
            });
            var G = RP_CONFIG.grade;
            var defs = [
                { k: 'full', n: '满分（' + full + ' 分）', hit: function (p) { return p >= 100; } },
                { k: 'ex', n: '优秀 [' + G.ex + '–100%)', hit: function (p) { return p >= G.ex && p < 100; } },
                { k: 'good', n: '良好 [' + G.good + '–' + G.ex + '%)', hit: function (p) { return p >= G.good && p < G.ex; } },
                { k: 'pass', n: '及格 [' + G.pass + '–' + G.good + '%)', hit: function (p) { return p >= G.pass && p < G.good; } },
                { k: 'low', n: '低分 (0–' + G.pass + '%)', hit: function (p) { return p > 0 && p < G.pass; } },
                { k: 'zero', n: '零分（0 分）', hit: function (p) { return p <= 0; } }
            ];
            return {
                full: full, rate: C.qRates[i], mean: Math.round(full * rate * 10) / 10, n: n,
                rows: defs.map(function (b) {
                    var list = rows.filter(function (r) { return b.hit(r.pct); });
                    return { k: b.k, n: b.n, cnt: list.length, pct: n ? Math.round(list.length / n * 1000) / 10 : 0, list: list };
                })
            };
        }
        /* 客观题：唯一得分点 = 选对；错项人数按原选项分布权重用最大余数法重分配，Σ 错项人数 = 未命中人数 */
        function optStats(i) {
            var q = RP_QUESTIONS[i];
            var stus = rpValidStudents(CLS).slice().sort(function (a, b) { return b.scoreRate - a.scoreRate; });
            var hitN = rpClamp(Math.round(stus.length * (C.qRates[i] || 0) / 100), 0, stus.length);
            var okList = stus.slice(0, hitN);
            var wrongList = shuffleBy(stus.slice(hitN), (C.seed || 0) * 613 + i * 29);
            var base = (rpOptionDist(CLS, i) || []).filter(function (o) { return !o.correct; });
            var wsum = base.reduce(function (s, o) { return s + o.v; }, 0) || 1;
            var alloc = rpAllocate(wrongList.length, base.map(function (o) {
                return { id: o.k, raw: wrongList.length * o.v / wsum };
            }));
            var at = 0, rows = [];
            ['A', 'B', 'C', 'D'].forEach(function (k) {
                if (k === q.correct) { rows.push({ k: k, n: hitN, correct: true, list: okList }); return; }
                var n = alloc[k] || 0, list = wrongList.slice(at, at + n);
                at += n;
                rows.push({ k: k, n: n, correct: false, list: list });
            });
            return { rows: rows, hitN: hitN, valid: stus.length };
        }
        /* 主观题：得分分组（满分 / 优秀 / 良好 / 及格 / 低分 / 零分）
           左列一档一行（人数 / 占比 / 进度条），右列给该档名单——名单区占满剩余宽度；
           点左列档位切换右列名单，默认选中人数最多的档（全为 0 则停右列提示） */
        function subBandBlock(bd, readonly) {
            var all = bd.rows;
            var on = null;
            all.forEach(function (b) { if (b.cnt > 0 && (!on || b.cnt > on.cnt)) on = b; });   /* 默认选中人数最多的档 */
            function chips(b) {
                if (readonly) return '<div class="pt-perm">领导视角不下钻学生个人明细（权限矩阵：仅人数规模），逐人名单见任课教师版</div>';
                if (!b.cnt) return '<div class="pt-perm">该档无人</div>';
                return '<div class="stu-chips">' + b.list.map(function (r) {
                    return '<span class="stu-chip plain">' + rpEsc(r.s.name) + '<em class="band-sc">' + r.sc + '</em></span>';
                }).join('') + '</div>';
            }
            var rows = all.map(function (b) {
                return '<button type="button" class="band-row ' + b.k + (b === on ? ' on' : '') + '" data-act="band-pick" data-band="' + b.k + '">'
                    + '<span class="band-mk"></span>'
                    + '<span class="band-nm">' + rpEsc(b.n) + '</span>'
                    + '<span class="bar"><i style="width:' + b.pct + '%"></i></span>'
                    + '<span class="band-cnt"><b>' + b.cnt + '</b> 人（' + b.pct + '%）</span>'
                    + '</button>';
            }).join('');
            var panes = all.map(function (b) {
                return '<div class="band-pane' + (b === on ? ' on' : '') + '" data-pane="' + b.k + '">'
                    + '<div class="band-pane-h"><b>' + rpEsc(b.n) + '</b><span>' + b.cnt + ' 人 · '
                    + '占有效样本 ' + b.pct + '%</span></div>'
                    + chips(b) + '</div>';
            }).join('');
            return '<div class="band-head"><h5>得分分组 <span class="drill-hint">左列档位 · 右列名单</span></h5>'
                + '<button type="button" class="band-collapse" data-act="bands-close">收起名单</button></div>'
                + '<div class="band-sum">本题 ' + bd.full + ' 分 · 本班均分 <b>' + bd.mean + '</b> 分（' + bd.rate + '%）· 有效样本 <b>' + bd.n + '</b> 人（各档之和）</div>'
                + '<div class="band-wrap"><div class="band-list">' + rows + '</div>'
                + '<div class="band-stu">' + panes
                + '<div class="band-empty' + (on ? '' : ' on') + '">点左侧档位，查看该档学生名单</div></div></div>';
        }
        /* 客观题：左侧 A/B/C/D（人数 / 占比 / 命中标注），右侧选该项的学生名单；默认选中人数最多的选项 */
        function optStatBlock(i, st, readonly) {
            var q = RP_QUESTIONS[i];
            var on = null;
            st.rows.forEach(function (o) { if (o.n > 0 && (!on || o.n > on.n)) on = o; });   /* 默认选中人数最多的选项 */
            function pctOf(o) { return st.valid ? Math.round(o.n / st.valid * 1000) / 10 : 0; }
            var rows = st.rows.map(function (o) {
                var pct = pctOf(o);
                return '<button type="button" class="pt-row' + (o.correct ? ' ok' : '') + (o === on ? ' on' : '') + '" data-act="pt-pick" data-opt="' + o.k + '">'
                    + '<b class="opt-k">' + o.k + '</b>'
                    + '<span class="bar"><i style="width:' + (o.n ? Math.max(pct, 1) : 0) + '%"></i></span>'
                    + '<span class="pc"><b>' + o.n + '</b> 人</span>'
                    + '<span class="pt-rate">' + pct + '%</span>'
                    + '<span class="pt-more">' + (o.correct ? '命中（选对）' : '未命中（选错）') + '</span>'
                    + '</button>';
            }).join('');
            var panes = st.rows.map(function (o) {
                return '<div class="pt-pane' + (o === on ? ' on' : '') + '" data-pane="' + o.k + '">'
                    + '<div class="pt-pane-h"><b>选 ' + o.k + '</b><span>' + (o.correct ? '命中（选对）' : '未命中（选错）')
                    + ' · ' + o.n + ' 人 · ' + pctOf(o) + '%</span></div>'
                    + chipsOf(o.list, readonly, 40) + '</div>';
            }).join('');
            return '<h5>得分点命中统计 <span class="drill-hint">唯一得分点＝选对 ' + q.correct
                + ' · 命中 ' + st.hitN + ' / ' + st.valid + ' 人</span></h5>'
                + '<div class="pt-wrap"><div class="pt-list">' + rows + '</div>'
                + '<div class="pt-stu">' + panes
                + '<div class="pt-empty' + (on ? '' : ' on') + '">点左侧选项，查看选该选项的学生名单</div></div></div>';
        }
        function qLost(i) {
            return Math.round(C.valid * RP_QUESTIONS[i].score * (1 - C.qRates[i] / 100));
        }
        /* 清单行题号旁只显示题型：数据层只有 obj / sub 两态，不再展示题干与知识点副标题 */
        function kindOf(q) { return q.type === 'obj' ? '客观题' : '主观题'; }
        /* 规则化「建议讲法」文案（方案 R1 模块 6）——需讲评来源不同，讲法不同：阈值题靠得分率定动作，标记题靠标记人定入口
           注：原「分组讲评」（把学生拆成做错组 / 其余组）已下线——报告不提供分组名单与分组动作，
           50%–阈值的题改为全班统一的错因短讲（3 分钟主错因 + 1 题变式），不再出现任何分组语义
           现状（2026-12）：逐题错因卡尾的【建议讲法】已下线，本函数当前无渲染出口；
           规则留作讲评清单 / 教学建议后续接入，不要在页面里重新挂上去（口径见 PRD CR-06 / CR-09） */
        function suggestHow(i) {
            var q = RP_QUESTIONS[i], rate = C.qRates[i];
            var kp = kpOf(q.kps[0]);
            var cs = (RP_CAUSES.find(function (x) { return x.id === q.cause; }) || {}).n;
            var gap = rate - RP_GROUP.qRates[i];
            var src = rpMarkSource(rate, i, UI.thr);
            if (rate < 50) return '全班重讲：回到「' + kp + '」规则起点重建判据，用最高错误项暴露误判路径，当堂变式 2 题检测（主错因：' + cs + '）。';
            if (rate < UI.thr) return '错因短讲：得分率 ' + rate + '% 未到重讲线，全班统一把「' + cs + '」讲 3 分钟，讲后 1 题同知识点变式当堂检测。';
            if (src && src.k === 'stu') return '学生主动标记：得分率 ' + rate + '% 不代表真没问题——先请标记学生说出卡在哪一步，再针对「' + cs + '」补 1 题变式。';
            if (src && src.k === 'tea') return '教师标记题：得分率 ' + rate + '% 尚可，但批改中有典型问题——只讲你标记的那一类错误（' + cs + '），不铺开全题。';
            if (gap < -8) return '本班独有短板：学科组 ' + RP_GROUP.qRates[i] + '% 而本班 ' + rate + '%，差 ' + Math.abs(Math.round(gap * 10) / 10) + 'pp，优先排查讲练是否到位。';
            return '点到即止：得分率已达 ' + rate + '%，只讲典型错误 1 例，课堂时间让给更低分题。';
        }

        /* ══════════════════════ 页面操作（挂在锚点导航右侧，替代原报告头） ══════════════════════
           导出不再直接 window.print()：打开 export-class.html 导出壳页（可调版的 HTML），由壳页再另存为 PDF */
        function headActions() {
            /* 教师版不再有折叠卡，「全部展开 / 收起」随之取消；导出保留。
               班级切换器只给组长：切换等于换一组名单看，教师身份只对自己所带班，
               多给一个下拉就开出跨班看名单的口子。
               整合版（内联挂载）已将班级切换合并进讲评页顶栏第二行 select#wb-cls-select，
               报告页头不再渲染第二个下拉；仅独立打开 class-report.html 时保留页头切换器 */
            var printBtn = '<button class="rp-btn primary" data-act="print">导出 / 打印</button>';
            if (!LEAD || window.__RP_INLINE) return printBtn;
            var opts = RP_CLASSES.map(function (c) {
                var ok = c.status === 'reviewed';
                return '<option value="' + rpEsc(c.cls) + '"' + (c.cls === CLS ? ' selected' : '') + (ok ? '' : ' disabled') + '>'
                    + rpEsc(c.cls) + ' 班' + (ok ? '' : '（未批阅）') + '</option>';
            }).join('');
            return '<label class="rp-clssel"><span>班级</span><select data-act="switch-cls" aria-label="切换班级">'
                + opts + '</select></label>'
                + printBtn;
        }
        /* 班级切换（仅组长侧有入口）：内联态走宿主 __rpInlineNav（同文档 postMessage 会被父页 source 校验拦掉）；
           iframe 态走父页 rp-nav；独立打开退化为整页跳转 */
        function goCls(next) {
            if (!next || next === CLS) return;
            if (window.__RP_INLINE && typeof window.__rpInlineNav === 'function') {
                window.__rpInlineNav({ cls: next });
                return;
            }
            if (window.parent && window.parent !== window) {
                try { window.parent.postMessage({ type: 'rp-nav', to: 'class', cls: next, role: RP_PARAMS.role }, '*'); } catch (e) { }
                return;
            }
            var q = new URLSearchParams(location.search);
            q.set('cls', next);
            location.href = 'class-report.html?' + q.toString();
        }
        /* 未交名单：按需弹右侧抽屉（不计 0 分，不进任何均值与档位） */
        function openUnsub() {
            var list = rpUnsubmitted(CLS);
            if (!list.length) { rpToast('本次全部提交，无未交名单'); return; }
            var rows = list.map(function (s, i) {
                return '<tr><td>' + (i + 1) + '</td><td><b>' + rpEsc(s.name) + '</b></td><td>' + rpEsc(s.examNum) + '</td>'
                    + '<td><span class="tag-lv none">' + s.status + '</span></td></tr>';
            }).join('');
            rpDrawer('未交名单 · ' + CLS + ' 班',
                '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>#</th><th>学生</th><th>学号</th><th>状态</th></tr></thead><tbody>'
                + rows + '</tbody></table></div>'
                + '<div class="rp-note">未提交学生不计入平均分与档位，只影响提交率。</div>',
                '应交 ' + M.total + ' · 实交 ' + M.submitted + ' · 未交 ' + list.length);
        }

        /* ══════════════════════ T1 / L1 · KPI 概况 ══════════════════════
           5 卡固定顺序：班级平均分 → 班级得分率 → 优秀率 → 及格率 → 低分率；
           平均分与得分率是同一水平的两套单位（分 / %），故并列前两卡，主卡落在平均分上；
           每卡都带学科组同口径值与差值（平均分给「分」，率差界面给「%」）；
           提交率与有效样本是次级信息，降级为卡下小注行（.kpi-foot），未交名单等交互保留 */
        function kpiCards() {
            var mSc = rpScoreOf(M.mean), gSc = rpScoreOf(G.mean);
            var dSc = Math.round((mSc - gSc) * 10) / 10;
            function card(lb, val, ref, cls2) {
                return '<div class="kpi' + (cls2 ? ' ' + cls2 : '') + '"><div class="k-lb">' + lb + '</div>'
                    + '<div class="k-v">' + val + '</div><div class="k-ref">' + ref + '</div></div>';
            }
            function rateVal(v) {
                if (SMALL) return '<span class="na">样本不足</span>';
                return v + '<small>%</small>';
            }
            function rateRef(v, gv, invert) {
                if (SMALL) return '有效样本 &lt; ' + RP_CONFIG.smallSample + '，不参与比较';
                var d = Math.round((v - gv) * 10) / 10;
                return '学科组 ' + gv + '% · <span class="' + diffCls(d, invert) + '">' + rpPp(d) + '</span>';
            }
            var cards = [];
            /* ① 平均分（主卡）：得分率换算成分值，满分与分值同行并列（斜杠分割，字号/字色沿用原尾注口径）；差值同样按分值给，不用 pp */
            cards.push(card('班级平均分', mSc.toFixed(1) + '<small> 分</small><span class="k-v-note"> / 满分 ' + rpFullScore() + '</span>',
                '学科组 ' + gSc.toFixed(1) + ' 分 · <span class="' + diffCls(dSc) + '">' + rpScoreDiff(dSc) + '</span>',
                'hero' + (dSc < 0 ? ' warn' : '')));
            /* ② 得分率：与学科组同口径（%）；均分差属位置信息（非率类比率），小样本也给差值，
               与平均分卡保持同一判断；组长版追加学科组位次徽标（位次按得分率排） */
            var dRate = Math.round((M.mean - G.mean) * 10) / 10;
            cards.push(card('班级得分率', M.mean + '<small>%</small>',
                '学科组 ' + G.mean + '% · <span class="' + diffCls(dRate) + '">' + rpPp(dRate) + '</span>'
                + (LEAD && !SMALL ? ' <span class="rank-bdg">学科组第 ' + RK.rank + ' / ' + RK.total + ' 班</span>' : '')));
            cards.push(card('优秀率', rateVal(M.exRate), rateRef(M.exRate, G.exRate), M.exRate < G.exRate && !SMALL ? 'warn' : ''));
            cards.push(card('及格率', rateVal(M.passRate), rateRef(M.passRate, G.passRate), M.passRate < G.passRate && !SMALL ? 'warn' : ''));
            cards.push(card('低分率', rateVal(M.lowRate), rateRef(M.lowRate, G.lowRate, true), M.lowRate > G.lowRate && !SMALL ? 'bad' : ''));
            /* 提交率 / 有效样本 / 学科组位次小注：不进 KPI 卡，不另设模块（原 m8 位次表并入此处） */
            var rankTxt = (LEAD || SMALL) ? ''   /* 组长版位次已进管理条，KPI 小注不再重复报位次 */
                : '<span>学科组位次 <b>第 ' + RK.rank + ' / ' + RK.total + '</b> 班（前 ' + Math.round(RK.rank / RK.total * 100) + '%）· 与最优班 '
                    + pp(Math.round((M.mean - RP_BEST.mean) * 10) / 10) + '</span>';
            var foot = '<span>提交率 <b' + (M.subRate < 90 ? ' class="warn"' : '') + '>' + M.subRate + '%</b>（学科组 ' + G.subRate + '% · '
                + rpPp(Math.round((M.subRate - G.subRate) * 10) / 10) + '）'
                + (M.submitted < M.total ? ' <a href="#" data-act="unsub">未交名单</a>' : '') + '</span>'
                + '<span>有效样本 <b' + (SMALL ? ' class="warn"' : '') + '>' + M.valid + ' 人</b>（应交 ' + M.total + ' · 异常 ' + M.abnormal + '）</span>'
                + rankTxt;
            return '<div class="kpi-grid five m1-kpi">' + cards.join('') + '</div><div class="kpi-foot">' + foot + '</div>';
        }
        /* ══════════════════════ M1 · 概览汇总结论（总结性文本：① 水平与结构 ② 讲评安排 ③ 数据可信度） ══════════════════════
           概览不只要数字，还要直接给教师 / 领导可执行的结论；阈值全部读 RP_CONFIG，不写死文案
           每条结论独立一段、行首序号圆自动编号（report.css），判定项与阈值全部收进标题旁「?」，两处读同一份 CONCL 数据 */
        function r1(v) { return Math.round(v * 10) / 10; }
        function kpOf(id) { var k = rpKpOf(id); return k ? k.n : id; }
        /* 带维度前缀的知识点名称（如「同步·Unit1 语法·定语从句」）：用到单知识点结论时，避免读者误以为跨维度汇总 */
        function kpLabel(id) { var d = rpKpDimOf(id); return (d ? d.short + '·' : '') + kpOf(id); }
        function qList() {
            return RP_QUESTIONS.map(function (q, i) { return { i: i, no: q.no, rate: C.qRates[i], kps: q.kps }; })
                .sort(function (a, b) { return a.rate - b.rate; });
        }
        var CONCL = null;   /* 结论数据缓存：正文结论条与标题「?」共用同一份，避免两套口径 */
        function conclData() { return CONCL || (CONCL = buildConcl()); }
        function conclBody() {
            var d = conclData();
            return rpConclProse({ tag: d.tag, paras: d.paras });
        }
        /* 标题旁「?」：把判定规则、档位口径、阈值来源统一收到一处，正文只留结论 */
        function conclHelp() {
            var d = conclData();
            var rows = d.rules.map(function (x) {
                return [x.n, x.n === '档位结构'
                    ? x.rule + '（读生产「设置等级」同一份配置，报告不自设第二套档位）'
                    : x.rule];
            });
            rows.push(['阈值口径', '阈值统一读 RP_CONFIG（与讲评阈值、等级设置同一份配置），结论随本次数据自动重算，不是写死文案。'
                + ' 讲评顺序与名单见模块 2、4。']);
            rows.push(['样本口径', '有效样本 = 实交 − 异常卷，本页有效 ' + M.valid + ' 人（应交 ' + M.total + ' / 实交 ' + M.submitted + '）。']);
            rows.push(['等级四档', RP_TIERS.map(function (t) { return t.n + ' ' + t.rule(); }).join(' · ') + '（累计口径，读生产「设置等级」同一份配置）。']);
            rows.push(['学科组聚合', '按有效人数加权（方案 8.1），非班级简单平均。']);
            rows.push(['讲评数据来源', '三源取并集——① 学生端标记 ② 教师端标记 ③ 得分率 &lt; 讲评阈值（默认 ' + RP_CONFIG.lecture + '%，报告内可调）；每条讲评条目标注来源徽标。']);
            rows.push(['错因数据范围', '仅「大模型智批」的题目有错因数据；只判分、未接入大模型智批的题目不计入错因统计。']);
            rows.push(['小样本保护', '有效样本 &lt; ' + RP_CONFIG.smallSample + ' 时隐藏排名 / 分位 / 显著性，率显示「样本不足」' + (SMALL ? '——本班已触发。' : '——本班未触发。')]);
            rows.push(['范围声明', '本报告只呈现本次作业数据，不含跨次对比、趋势与历史预警。']);
            rows.push(['演示声明', '本页全部数据为 mock，无真实数据接入；答题时长、班级分组、知识点映射、资源库均未接入。']);
            return rpHelp('统计口径与判定规则', rows);
        }
        function buildConcl() {
            var all = qList();
            var lect = all.filter(function (x) { return rpNeedLect(x.rate, x.i, UI.thr); });
            var worst = lect[0] || all[0];
            var dMean = SMALL ? null : r1(M.mean - G.mean);

            /* 正文只给文字强调：bad 红 / warn 橙 / '' 不着色——胶囊徽标是清单式排版的产物，已随表格一并取消 */
            function em(lvl, txt) { return lvl ? '<b class="cp-t ' + lvl + '">' + txt + '</b>' : txt; }
            var tierRule = '四档累计口径：' + RP_TIERS.map(function (t) { return t.n + ' ' + t.rule(); }).join(' · ');
            var sampleRule = '有效样本 &lt; ' + RP_CONFIG.smallSample + ' 人 → 隐藏排名 / 分位 / 显著性，各档率显示「样本不足」';
            var rules = [], paras = [];

            /* 两版共用：档位结构判定与讲评安排事实，差异只在角色收尾 */
            var tierLvl = '', tierTxt;
            if (M.lowRate > G.lowRate) {
                tierLvl = 'warn';
                tierTxt = '低分率高于学科组 ' + r1(M.lowRate - G.lowRate) + 'pp，尾部规模偏大';
            } else if (M.passRate < G.passRate) {
                tierLvl = 'warn';
                tierTxt = '及格率低于学科组 ' + r1(G.passRate - M.passRate) + 'pp，卡线学生是主要失分群体';
            } else {
                tierTxt = '低分率不高于学科组、及格率不低于学科组，档位结构无明显问题';
            }
            var lectTxt = '本次需讲评 <b>' + lect.length + ' 题</b>（共 ' + RP_QUESTIONS.length + ' 题；学生端标记 / 教师端标记 / 得分率低于 ' + UI.thr + '% 三源取并集），最低是第 <b>' + worst.no + ' 题</b>「' + kpLabel(worst.kps[0]) + '」<b>' + worst.rate + '%</b>，';

            /* 班级页两个角色共用同一套教学结论：组长在班级页做的是教学判断，
               管理结论（位次 / 分化 / 共性归责）统一由年级报告给出，不在本页写第二份 */
            {
                /* ── R1 教师版：① 相对学科组的位置 ② 档位结构 ③ 讲评安排（分布形态归下方形态判定行） ── */
                /* 位置判断只判「相对学科组的位置」；讲评动作归下方「形态判定」行，
                   避免同一句「定顺序 / 分段 / 全体重讲」在结论与图上各说一遍 */
                var lvLvl = '', lvTxt;
                if (dMean < -RP_CONFIG.meanGap) {
                    lvLvl = 'bad';
                    lvTxt = '整体低于学科组 ' + Math.abs(dMean) + 'pp，属普遍性问题';
                } else if (dMean > RP_CONFIG.meanGap) {
                    lvTxt = '整体高于学科组 ' + dMean + 'pp，讲评以个别错题为主';
                } else {
                    lvTxt = '与学科组基本持平（±' + RP_CONFIG.meanGap + 'pp 内）';
                }

                if (SMALL) {
                    paras.push('本班有效样本 <b>' + M.valid + '</b> 人（应交 ' + M.total + ' / 实交 ' + M.submitted + '），低于 <b>' + RP_CONFIG.smallSample + '</b> 人的小样本线：位次、分位与显著性均已隐藏，各档率显示「样本不足」，本次不给整体水平、档位结构与分布形态结论。');
                    paras.push(lectTxt + '但得分率受样本量影响大，建议先逐生面批、再定讲评顺序。');
                } else {
                    /* 三段各管一件事：①位置 ②档位结构 ③讲评安排。分布形态与「分段 / 全体重讲」的判断
                       归下一块「形态判定」，此处不再复述（原先两处措辞几乎逐字相同） */
                    /* ①位置：整体均差判定 + 与最优班的题级差距指引（逐题数值在模块 2 的整合表里，不在此重列）
                       小样本不给最优班对标，与模块 2 图上不画最优班线同一口径 */
                    var gap3 = SMALL ? [] : t8Gap();
                    paras.push('本班平均得分率 <b>' + M.mean + '%</b>（学科组 ' + G.mean + '%），' + em(lvLvl, lvTxt) + '。'
                        + (gap3.length
                            ? '与学科组最优班差距最大的是第 ' + gap3.map(function (x) { return x.no + ' 题（−' + Math.abs(x.d) + 'pp）'; }).join('、')
                                + '，逐题对比见模块 2。'
                            : ''));
                    paras.push(em(tierLvl, tierTxt) + '。');
                    paras.push(lectTxt + (lect.length
                        ? '按讲评清单顺序推进、第 ' + lect[0].no + ' 题排第一；低于 50% 的题全班重讲、重建判据，其余题只做错因短讲并当堂 1 题变式。'
                        : '全部达标，课堂时间转给拓展与补练。'));
                }
                rules.push(
                    { n: '整体水平', rule: '班均 − 学科组均：低于 −' + RP_CONFIG.meanGap + 'pp 判整体偏低；高于 +' + RP_CONFIG.meanGap + 'pp 判领先；其余判持平' },
                    { n: '档位结构', rule: tierRule },
                    { n: '分布形态', rule: '标准差 ≥ ' + RP_CONFIG.sdPp + 'pp 判两极分化（判定按得分率口径，界面按满分 ' + rpFullScore() + ' 折算显示为「分」）' },
                    { n: '讲评重点', rule: '三种来源取并集：学生端标记 / 教师端标记 / 班级得分率 &lt; 讲评阈值 ' + UI.thr + '%（阈值报告内可调，调完整表重算）' },
                    { n: '样本可信度', rule: sampleRule }
                );
            }
            return {
                tag: '汇总结论 · 教学视角',
                paras: paras,
                rules: rules
            };
        }

        function t1Body() {
            /* 一眼概况 = 位置（KPI + 位次小注）+ 结构（直方图）
               汇总结论与组长管理条（管理视角快速导航）已按需求取消，正文不再输出结论行 */
            var h = kpiCards();
            if (SMALL) h += smallNote();
            return h + distBlock();
        }

        /* ══════════════════════ 得分分布（原 m2，现并入 m1） ══════════════════════
           位置与档位由上方结论段判（每事只说一次）；本块独占「分布形态 → 讲评设计」：
           一行形态判定紧贴直方图，下方不再另起一行重复 */
        function shapeVerdict() {
            if (SMALL) return { v: '有效样本 <b>' + M.valid + '</b> 人，分布形态不具统计意义', a: '逐生面批更可靠，不据此定课堂策略' };
            var dMean = Math.round((M.mean - G.mean) * 10) / 10;
            var low = dMean < -RP_CONFIG.meanGap;
            var split = M.sd >= RP_CONFIG.sdPp;
            /* 判定用 pp（RP_CONFIG.sdPp 是得分率口径），展示统一换成得分，与小注行同一单位 */
            var sdSc = rpScoreSpread(M.sd);
            var v = split ? '标准差 <b>' + sdSc + ' 分</b>，两极分化明显'
                : '分布集中（标准差 <b>' + sdSc + ' 分</b>），与学科组基本同形';
            var a = low ? (split ? '共性错先全体重讲，课堂再分两段：低分段补起点、高分段做拓展'
                : '全体重讲：先把共性错讲透，本次不按分段设计')
                : split ? '分段讲评：课堂分两段设计，低分段补起点、高分段做拓展'
                : '按逐题得分率定讲评顺序，无需分段';
            return { v: v, a: a };
        }
        function distBlock() {
            /* 形态判定行与右栏成绩分段分布表已按需求取消，概览只保留分布对比图；
               小注三项统一按得分（＝得分率 × 满分），不在这里重复得分率，避开同一行两种单位 */
            var maxSc = M.max == null ? null : rpScoreOf(M.max);
            var minSc = M.min == null ? null : rpScoreOf(M.min);
            var sdSc = rpScoreSpread(M.sd);
            /* 图表：同学科组各班同档占比的柱形对比：本班固定首位、主色；
               组长版显示真实班名，教师版他班只给匿名序号（权限红线：不爆他班班名与教师名） */
            var cmp = rpHistCmp(CLS), anon = 0;
            cmp.series.forEach(function (se) {
                se.name = se.own ? '本班' : (LEAD ? se.cls + ' 班' : '班 ' + String.fromCharCode(65 + (anon++)));
            });
            var legend = cmp.series.map(function (se) {
                return '<span><i style="background:' + se.color + '"></i>' + rpEsc(se.name) + '</span>';
            }).join('');
            return '<h5 class="sub-h">各班成绩分段分布对比</h5>'
                + '<div class="chart-legend lg-top">' + legend + '</div>'
                + '<div class="chart-box">' + rpSvgHistCmp({ labels: cmp.labels, series: cmp.series, w: 1000, h: 190 }) + '</div>'
                + '<div class="chart-alt">移动端已隐藏各班成绩分段分布图。本班平均 ' + rpScoreOf(M.mean).toFixed(1) + ' 分、标准差 ' + sdSc
                + ' 分、最高 ' + (maxSc == null ? '—' : maxSc.toFixed(1)) + ' 分、最低 ' + (minSc == null ? '—' : minSc.toFixed(1)) + ' 分。</div>';
        }

        /* ══════════════════════ T3 · 逐题得分率 ⭐ ══════════════════════ */
        function drillHtml(i, readonly) {
            var q = RP_QUESTIONS[i];
            var cs = RP_CAUSES.find(function (x) { return x.id === q.cause; });
            /* 客观题：得分点命中统计（＝选项分布，命中项高亮）；主观题：得分分组（按得分率分档，不含得分点命中） */
            var stat = '<div>' + (q.type === 'obj'
                ? optStatBlock(i, optStats(i), readonly)
                : subBandBlock(subBands(i), readonly)) + '</div>';
            return '<div class="drill" id="drill-' + i + '">'
                + '<div class="drill-h"><span>第 ' + q.no + ' 题下钻</span>'
                + '<span class="tag-lv ' + rpKpLevel(C.qRates[i]) + '">本班 ' + C.qRates[i] + '%</span>'
                + '<span class="tag-flag">' + rpEsc(cs ? cs.n : '—') + '</span>'
                + '<span class="mod-sub">' + rpEsc(rpKpNames(q.kps)) + ' · ' + q.score + ' 分 · ' + (q.type === 'obj' ? '客观题' : '主观题') + '</span>'
                + '<span class="mod-aside no-print">'
                + '<button class="rp-btn sm" data-act="close-drill">收起</button></span></div>'
                + '<div class="drill-grid one">' + stat + '</div>'
                + '</div>';
        }
        function t3Body(readonly) {
            var idxs = RP_QUESTIONS.map(function (q, i) { return i; });
            if (UI.onlyLect) idxs = idxs.filter(function (i) { return rpNeedLect(C.qRates[i], i, UI.thr); });
            /* ⭐ 核心模块：题数多、明细表 8 列，保留纵向图→表（左右结构会把表挤出横滚），只降 H 210→170 */
            var chart = rpSvgBarLine({
                labels: RP_QUESTIONS.map(function (q) { return q.no; }),
                bars: C.qRates, line: RP_GROUP.qRates, threshold: UI.thr, h: 170,
                aria: '逐题得分率：本班柱状与学科组折线对比'
            });
            var rows = idxs.map(function (i) {
                var q = RP_QUESTIONS[i], rate = C.qRates[i], gr = RP_GROUP.qRates[i];
                var d = Math.round((rate - gr) * 10) / 10;
                var need = rpNeedLect(rate, i, UI.thr);
                var avg = Math.round(q.score * rate) / 100;
                return '<tr class="' + (UI.drill === i ? 'hl' : '') + '" data-q="' + i + '" style="cursor:pointer">'
                    + '<td><b>' + q.no + '</b></td>'
                    + '<td>' + (q.type === 'obj' ? '客观' : '主观') + ' · ' + q.score + ' 分</td>'
                    + '<td class="num">' + (need ? '<span class="neg">' + rate + '%</span>' : rate + '%')
                    + '<div class="mod-sub">均 ' + avg + ' / ' + q.score + ' 分</div></td>'
                    + '<td class="num">' + gr + '%</td>'
                    + '<td class="num"><span class="' + (d < 0 ? 'neg' : (d > 0 ? 'pos' : '')) + '">' + rpPp(d) + '</span></td>'
                    + '<td class="num">' + rpWrongStudents(CLS, i).length + '</td>'
                    + '<td class="num">' + qLost(i) + '</td>'
                    + '<td>' + q.kps.map(function (id) { return rpKpChip(id); }).join('') + '</td>'
                    + '<td>' + srcChips(i, rate, true) + '</td></tr>'
                    /* 行内下钻：紧跟被点击行，整行 colspan 占满表格（不再落到模块底部）；
                       单题互斥由 UI.drill 单值保证，教师 m3 与组长 m7 折叠块共用此渲染 */
                    + (UI.drill === i ? '<tr class="drill-row no-print"><td colspan="9">' + drillHtml(i, readonly) + '</td></tr>' : '');
            }).join('');
            return '<div class="chart-box">' + chart + '</div>'
                + '<div class="chart-legend"><span><i style="background:#2468f2"></i>本班得分率</span>'
                + '<span><i style="background:#cf1322"></i>低于讲评阈值（' + UI.thr + '%）</span>'
                + '<span><i class="line"></i>学科组得分率</span>'
                + '<span class="legend-act">' + onlySwitch() + '</span></div>'
                + '<div class="chart-alt">移动端已隐藏图表，请查看下方逐题明细表。</div>'
                + '<div class="tbl-wrap rp-mt"><table class="tbl"><thead><tr>'
                + '<th>题号</th><th>题型 · 分值</th><th class="num">本班得分率</th><th class="num">学科组得分率</th>'
                + '<th class="num">差值</th><th class="num">做错人数</th><th class="num">全班失分</th><th>知识点</th><th>讲评判定</th></tr></thead><tbody>'
                + (rows || '<tr class="dim"><td colspan="9">当前阈值下无需讲评的题目</td></tr>')
                + '</tbody></table></div>';
        }

        /* ══════════════════════ 讲评清单（原 m3 逐题得分率 + m6 清单，教师版 m2） ══════════════════════
           同一件事的两个面（哪些题没讲透、按什么顺序讲）合成一个模块：顶部图给全题走势与阈值线，
           主体是一张整合表——原「全部题三线明细」折叠与需讲评清单并入同一张表：
           「仅显示需讲解」默认勾选只列需讲评行，取消勾选后达标题与需讲评行同按得分率升序排列（灰显）；
           需讲评行默认按本班得分率升序排课堂顺序，不做行内下钻——
           逐题错因与学生名单统一在模块 4「错因结构分析」的逐题错因卡内展开 */
        /* ── 清单行的三段语义（分开表达，避开「标记」与「排序」混为一谈）──
           ① 来源徽标——为什么进清单：学生标记（蓝，可点开名单）/ 教师标记（紫）/ 得分率低于阈值（灰虚线，算法判定）；
             三种来源并行列出（同一题可能既被教师标记又低于阈值），不再只取一条而掩盖另一条；
           ② 学生标记名单——只有学生标记题才有，展开后只列姓名：做对但仍标记的用暖黄底色标出（靠猜、最该点名），
              不写汇总说明行、也不在人名旁贴「做对 / 做错」标签，语义只留在气泡里；
              姓名可点：打开「作答图片 + 评分理由（做对）/ 错因分析（做错）」弹窗，同一题名单成组、弹窗内可上一人 / 下一人；
           ③ 拖动排序——这节课先讲谁：左侧手柄上下拖即改课堂顺序，序号随之变；不做「置顶」按钮，
             因为顺序本来就该整单可调，而不是只有一题能跳到最前 */
        var GRIP_ICO = '<svg class="li-grip" viewBox="0 0 10 16" width="10" height="16" aria-hidden="true" fill="currentColor">'
            + '<circle cx="3" cy="3.2" r="1.15"/><circle cx="7" cy="3.2" r="1.15"/>'
            + '<circle cx="3" cy="8" r="1.15"/><circle cx="7" cy="8" r="1.15"/>'
            + '<circle cx="3" cy="12.8" r="1.15"/><circle cx="7" cy="12.8" r="1.15"/></svg>';
        function srcChips(i, rate, readonly) {
            var need = rpStuNeed(CLS, i), open = UI.lectStu.indexOf(i) > -1;
            var srcs = rpMarkSources(rate, i, UI.thr);
            /* 判定只有三类：学生标记 / 教师标记 / 低于讲评阈值，三类并行列出（同一题可同时命中多条）；
               三类都未命中的题判定列留空，不再贴「达标」等通用标签 */
            return srcs.map(function (s) {
                if (s.k === 'stu') {
                    var body = '<i class="src-dot" aria-hidden="true"></i>学生标记'
                        + (need.n ? ' <b>' + need.n + '</b> 人' : '');
                    /* 领导视角只给人数，不下钻姓名（权限红线）；教师可点开名单 */
                    if (readonly || !need.n) return '<span class="src-chip stu" title="学生端自己点的「没懂 / 需讲评」">' + body + '</span>';
                    return '<button type="button" class="src-chip stu act" data-act="lect-stu" data-qi="' + i + '"'
                        + ' aria-expanded="' + open + '" aria-controls="lect-stu-' + i + '"'
                        + ' title="' + (open ? '收起名单' : '展开本题标记「没懂 / 需讲评」的学生名单') + '">'
                        + body + '<i class="src-cv" aria-hidden="true"></i></button>';
                }
                if (s.k === 'tea') return '<span class="src-chip tea"><i class="src-dot" aria-hidden="true"></i>教师标记</span>';
                return '<span class="src-chip rate" title="得分率 ' + rate + '% 低于讲评阈值 ' + s.thr + '%（算法判定，随阈值实时重算）">'
                    + '低于讲评阈值</span>';
            }).join('');
        }
        function stuNeedPanel(i, readonly) {
            var need = rpStuNeed(CLS, i);
            if (!need.n || readonly) return '';
            var open = UI.lectStu.indexOf(i) > -1;
            /* 名单只给姓名：不写「几人对错」汇总、不逐人贴标签；两类人靠底色区分（做对＝暖黄，优先点名），
               含义挂在 title 气泡里；姓名可点开弹窗（report-data.js 的 data-qa-open 委托）：
               做对看「作答图片 + 评分理由」，做错看「作答图片 + 错因分析」，同一题名单成组、弹窗内可上一人 / 下一人 */
            var chips = need.list.map(function (s) {
                return '<button type="button" class="stu-chip plain ' + (s.ok ? 'need-ok' : 'need-ng') + '"'
                    + ' data-qa-open="1" data-qa-cls="' + rpEsc(CLS) + '" data-qa-q="' + i
                    + '" data-qa-exam="' + rpEsc(s.examNum) + '"'
                    + ' title="学号 ' + rpEsc(s.examNum) + ' · ' + (s.ok ? '本题做对但仍标记（靠猜 / 没把握）' : '本题做错')
                    + ' · 点击查看作答图片与' + (s.ok ? '评分理由' : '错因分析') + '">'
                    + rpEsc(s.name) + '</button>';
            }).join('');
            return '<div class="li-need' + (open ? ' on' : '') + '" id="lect-stu-' + i + '">'
                + '<div class="stu-chips" data-qa-group="lect-stu-' + i + '">' + chips + '</div></div>';
        }
        /* 三线明细 × 讲评清单整合表：原「展开全部 N 题三线明细」折叠不再单独存在，
           全部题的本班 / 最优班 / 学科组三线数值与讲评判定、来源、顺序同表给出；
           取消筛选后需讲评行与达标题（pass=true）共用同一顺序，所有可见行均带拖动把手与连续序号，
           达标题只保留灰底与判定留空，不再被排除在排序之外。
           小样本班不给最优班对标：顶部图不画最优班线，表隐藏「最优班 / 与最优班」两列 */
        function lectRow(i, ix, lostAll, pass) {
            var q = RP_QUESTIONS[i], rate = C.qRates[i], gr = RP_GROUP.qRates[i];
            var bv = SMALL ? 0 : RP_BEST.qRates[i];
            var db = Math.round((rate - bv) * 10) / 10, dg = Math.round((rate - gr) * 10) / 10;
            var avg = Math.round(q.score * rate) / 100;
            return '<div class="lect-item' + (pass ? ' pass' : '') + (!SMALL && db <= -RP_CONFIG.bestGap ? ' hl' : '') + '" data-qi="' + i + '" data-no="' + q.no + '" draggable="false">'
                + '<span class="li-ord">'
                + '<button type="button" class="li-drag no-print" aria-label="第 ' + q.no + ' 题：按住手柄拖动调整讲评顺序；聚焦后按方向键 ↑ ↓ 移动">' + GRIP_ICO + '</button>'
                + '<span class="li-ix" title="本节讲评顺序（拖动左侧手柄可改）">' + (ix + 1) + '</span></span>'
                + '<span class="qno">第 ' + q.no + ' 题</span>'
                + '<span class="li-type"><span class="q-type">' + kindOf(q) + '</span></span>'
                + aiErrCell(q, i) + aiSolCell(q, i)
                + '<span class="li-c num">' + avg + ' / ' + q.score + ' 分</span>'
                + '<span class="li-c num"><b' + (rate < UI.thr ? ' class="low"' : '') + '>' + rate + '%</b></span>'
                + (SMALL ? '' : '<span class="li-c num">' + bv + '%</span>')
                + '<span class="li-c num">' + gr + '%</span>'
                + (SMALL ? '' : '<span class="li-c num"><span class="' + (db < 0 ? 'neg' : (db > 0 ? 'pos' : '')) + '">' + rpPp(db) + '</span></span>')
                + '<span class="li-c num"><span class="' + (dg < 0 ? 'neg' : (dg > 0 ? 'pos' : '')) + '">' + rpPp(dg) + '</span></span>'
                + '<span class="li-c num">' + rpWrongStudents(CLS, i).length + '</span>'
                + '<span class="li-verdict">' + srcChips(i, rate, false) + '</span>'
                + (pass ? '' : stuNeedPanel(i, false))
                + '</div>';
        }
        /* ── 讲评清单新增两列：AI 汇总的「典型错误」与「优秀作答」──
           数据源 RP_QAI[q.no]；仅主观题输出（客观题无作答过程可归因，占位「—」）；两列均为长文本阅读列，
           不参与表头排序，全文挂在 title 气泡里：
           ① 典型错误：按占本题错答人次比例降序，只展示前两条（pct + 错误点），超出给「另有 N 类」；
              每条下附对应做错学生名单（最多 4 人，超出折叠为 +N），点姓名弹窗看作答图片与错因分析；
           ② 优秀作答：逐行列出不同解法（解法标签 + 作答要点 + 做对学生名单，最多 2 种，超出给「另有 N 种」）；
              学生取本班做对且非异常卷的高分段学生（rpQaiGoodStudents），点姓名弹窗看作答图片与评分理由；
              做错 / 做对名单均与「学生名单」「错因分析」同一份花名册，不写死名单外的名字 */
        function qaiOf(no) { return (typeof RP_QAI !== 'undefined' && RP_QAI[no]) || { err: [], sol: [] }; }
        function aiTip(s) { return rpEsc(s).replace(/"/g, '&quot;'); }
        /* 学生名单按钮：data-qa-group 包住同组姓名，弹窗内可上一人 / 下一人（report-data.js 的 click 委托） */
        var AI_STU_MAX = 4;
        function aiStuBtns(qi, gkey, list) {
            if (!list || !list.length) return '';
            var shown = list.slice(0, AI_STU_MAX);
            var html = shown.map(function (s) {
                return '<button type="button" class="ai-stu" data-qa-open="1" data-qa-cls="' + rpEsc(CLS)
                    + '" data-qa-q="' + qi + '" data-qa-exam="' + rpEsc(s.examNum) + '"'
                    + ' title="' + rpEsc(s.name) + ' · 点击查看作答图片与评分理由">' + rpEsc(s.name) + '</button>';
            }).join('');
            if (list.length > shown.length) {
                html += '<span class="ai-stu-more" title="全部名单：' + aiTip(list.map(function (s) { return s.name; }).join('、'))
                    + '">+' + (list.length - shown.length) + '</span>';
            }
            return '<span class="ai-stus" data-qa-group="' + gkey + '">' + html + '</span>';
        }
        function aiErrCell(q, qi) {
            if (q.type === 'obj') return '<span class="li-ai li-ai-err"><span class="ai-empty">—</span></span>';
            var errs = qaiOf(q.no).err || [];
            if (!errs.length) return '<span class="li-ai li-ai-err"><span class="ai-empty">—</span></span>';
            var groups = (typeof rpQaiWrongGroups === 'function') ? rpQaiWrongGroups(CLS, qi, errs) : [];
            var tip = 'AI 汇总本题错答：' + errs.map(function (e) { return e.pct + '% ' + e.t; }).join('；');
            var rows = errs.slice(0, 2).map(function (e, k) {
                return '<span class="ai-err"><span class="ai-row"><b class="ai-pct">' + e.pct + '%</b><span class="ai-t">' + rpEsc(e.t) + '</span></span>'
                    + aiStuBtns(qi, 'qai-err-' + qi + '-' + k, groups[k] || []) + '</span>';
            });
            if (errs.length > 2) rows.push('<span class="ai-more">另有 ' + (errs.length - 2) + ' 类错误</span>');
            return '<span class="li-ai li-ai-err" title="' + aiTip(tip) + '">' + rows.join('') + '</span>';
        }
        function aiSolCell(q, qi) {
            if (q.type === 'obj') return '<span class="li-ai li-ai-sol"><span class="ai-empty">—</span></span>';
            var sols = qaiOf(q.no).sol || [];
            if (!sols.length) return '<span class="li-ai li-ai-sol"><span class="ai-empty">—</span></span>';
            var goods = (typeof rpQaiGoodStudents === 'function') ? rpQaiGoodStudents(CLS, qi) : [];
            function pick(k) {
                var out = [];
                [k * 2, k * 2 + 1].forEach(function (ix) { if (goods[ix]) out.push(goods[ix]); });
                if (!out.length && goods.length) out.push(goods[0]);
                return out;
            }
            var tip = 'AI 汇总本班优秀作答（不同解法）：' + sols.map(function (s, k) {
                var names = pick(k).map(function (x) { return x.name; });
                return s.k + (names.length ? '（' + names.join('、') + '）' : '') + '：' + s.t;
            }).join('；');
            var rows = sols.slice(0, 2).map(function (s, k) {
                return '<span class="ai-sol"><span class="ai-sol-hd"><span class="ai-k' + (k ? ' k2' : '') + '">' + rpEsc(s.k) + '</span>'
                    + '<span class="ai-t">' + rpEsc(s.t) + '</span></span>'
                    + aiStuBtns(qi, 'qai-sol-' + qi + '-' + k, pick(k)) + '</span>';
            });
            if (sols.length > 2) rows.push('<span class="ai-more">另有 ' + (sols.length - 2) + ' 种解法</span>');
            return '<span class="li-ai li-ai-sol" title="' + aiTip(tip) + '">' + rows.join('') + '</span>';
        }
        /* 表头单元格：可排序列输出 <button data-act="lect-sort">，当前排序列高亮并显 ▲ / ▼，其余列显 ⇅；
           「顺序」列不参与排序（顺序本身就是排序结果），点它回到默认顺序（得分率升序）；
           两列 AI 汇总列（典型错误 / 优秀作答）不参与排序（长文本阅读列只做阅读，输出纯文本表头，无按钮与排序图标） */
        function lectTh(key, label, cls) {
            if (!key) {
                return '<span class="' + (cls ? cls + ' ' : '') + 'lect-th reset-pos">'
                    + '<button type="button" data-act="lect-reset" title="回到默认顺序（本班得分率升序）">' + label
                    + '<i class="sort-icon" aria-hidden="true">↺</i></button></span>';
            }
            if (key === 'err' || key === 'sol') {
                return '<span role="columnheader" class="' + (cls ? cls + ' ' : '') + 'lect-th ai-col">' + label + '</span>';
            }
            var s = UI.lectSort, on = !!s && s.k === key;
            var dir = on ? s.d : lectSortDefaultDir(key);
            return '<span role="columnheader" aria-sort="' + (on ? (s.d === 'asc' ? 'ascending' : 'descending') : 'none')
                + '" class="' + (cls ? cls + ' ' : '') + 'lect-th sortable' + (on ? ' sort-on' : '') + '">'
                + '<button type="button" data-act="lect-sort" data-k="' + key + '"'
                + ' title="按「' + label + '」排序（当前：' + (dir === 'asc' ? '升序' : '降序') + '）；同列再点切换升 / 降序">'
                + label + '<i class="sort-icon" aria-hidden="true">' + (on ? (s.d === 'asc' ? '▲' : '▼') : '⇅') + '</i></button></span>';
        }
        function lectBody() {
            var lostAll = RP_QUESTIONS.map(function (q, i) { return qLost(i); }).reduce(function (a, b) { return a + b; }, 0) || 1;
            var hits = lectureHits();
            var ordered = lectureAllOrder(hits), inLect = {};
            hits.forEach(function (i) { inLect[i] = 1; });
            var visible = UI.lectOnly ? ordered.filter(function (i) { return inLect[i]; }) : ordered;
            /* 逐题对标图：本班柱 + 学科组虚线 + 最优班实线（选题时同步看到与最优班的差距）；
               小样本不画最优班线，与结论段不给题级差距、整合表隐藏最优班两列同一口径 */
            var chart = rpSvgBarLine({
                labels: RP_QUESTIONS.map(function (q) { return q.no; }),
                bars: C.qRates, line: RP_GROUP.qRates, best: SMALL ? null : RP_BEST.qRates,
                threshold: UI.thr, h: 170,
                aria: '逐题得分率：本班柱状与学科组折线、学科组最优班参考线对比，低于讲评阈值的柱标红'
            });
            var head = '<div class="chart-box">' + chart + '</div>'
                + '<div class="chart-legend"><span><i style="background:#2468f2"></i>本班得分率</span>'
                + '<span><i style="background:#cf1322"></i>低于讲评阈值（' + UI.thr + '%）</span>'
                + '<span><i class="line"></i>学科组得分率</span>'
                + (SMALL ? '' : '<span><i class="line" style="border-top:2px solid #16a34a"></i>学科组最优班（匿名）</span>') + '</div>'
                + '<div class="chart-alt">移动端已隐藏图表，直接看下方讲评清单整合表。</div>';
            /* 口径条：「仅显示需讲解」复选框居首（默认勾选）；「清单 N / M 题」与「覆盖全班失分」两项已按需求取消；
               取消勾选时追加「显示全部 N 题」 */
            var bar = '<div class="stat-row lect-bar">'
                + '<label class="lect-only no-print" title="勾选：只列需讲评行；取消勾选：全部题按同一顺序显示并可排序">'
                + '<input type="checkbox" data-act="lect-only"' + (UI.lectOnly ? ' checked' : '') + ' aria-label="仅显示需讲解">仅显示需讲解（' + hits.length + '/' + RP_QUESTIONS.length + '）</label>'
                + (visible.length ? '<span>先讲第 <b>' + visible.slice(0, 3).map(function (i) { return RP_QUESTIONS[i].no; }).join('、') + '</b> 题</span>' : '')
                + (UI.lectOnly ? '' : '<span>显示全部 <b>' + RP_QUESTIONS.length + '</b> 题</span>')
                + '<span class="lect-ai-note" title="典型错误与优秀作答仅主观题输出（AI 汇总本班作答）；点学生姓名弹窗查看作答图片与评分理由">典型错误 / 优秀作答为 AI 汇总（仅主观题）</span>'
                + '</div>';
            if (!hits.length && UI.lectOnly) {
                return head + bar + '<div class="gray-off">当前阈值 ' + UI.thr + '% 下无需讲评：全部题目达标，转拓展与补练。取消勾选「仅显示需讲解」可查看全部题目。</div>';
            }
            /* 全部可见行共用连续序号；达标题仅在取消筛选后出现，但可与需讲评行交叉排序 */
            var rows = visible.map(function (i, ix) { return lectRow(i, ix, lostAll, !inLect[i]); });
            var hdr = '<div class="lect-head">'
                + lectTh(null, '顺序') + lectTh('no', '题号') + lectTh('type', '题型')
                + lectTh('err', '典型错误<span class="ai-mark" aria-hidden="true">AI</span>')
                + lectTh('sol', '优秀作答<span class="ai-mark" aria-hidden="true">AI</span>')
                + lectTh('avg', '本班均分', 'num') + lectTh('rate', '得分率', 'num')
                + (SMALL ? '' : lectTh('best', '最优班', 'num')) + lectTh('group', '学科组', 'num')
                + (SMALL ? '' : lectTh('db', '与最优班', 'num')) + lectTh('dg', '与学科组', 'num')
                + lectTh('wrong', '做错人数', 'num') + lectTh('verdict', '判定') + '</div>';
            return head + bar
                + '<div class="tbl-wrap lect-wrap"><div class="lect-tbl' + (SMALL ? ' no-best' : '') + '" role="group" aria-label="讲评清单整合表：全部题三线对标与讲评判定">'
                + hdr + rows.join('') + '</div></div>';
        }

        /* ══════════════════════ 知识点分析 + 错因结构分析（m3 / m4） ══════════════════════
           两个独立模块分别回答「哪些知识点弱」与「错误由哪些原因构成」，通过关联题号互相定位。 */
        /* 归因行：弱题是本班独有还是学科组共性——诊断时同步给结论，不另开模块。
           判定：学科组不弱（≥ 掌握线）而本班落后 ≥ bestGap 的题属本班独有短板；其余短板均为学科组共性。
           小样本不给对标（与模块 2 不画最优班线同一口径） */
        function ownWeakLine() {
            if (SMALL) return '';
            var own = RP_QUESTIONS.map(function (q, i) {
                return { no: q.no, d: Math.round((C.qRates[i] - RP_GROUP.qRates[i]) * 10) / 10, gv: RP_GROUP.qRates[i], mv: C.qRates[i] };
            }).filter(function (x) { return x.d < -RP_CONFIG.bestGap && x.gv >= RP_CONFIG.kp.master; }).slice(0, 3);
            if (!own.length) {
                return '<div class="rp-note"><b>归因：</b>本班无「学科组不弱而本班明显弱」的题目，短板均为学科组共性，跟随学科组统一动作即可。</div>';
            }
            return '<div class="rp-note"><b>归因：</b>'
                + own.map(function (x) { return '第 ' + x.no + ' 题（学科组 ' + x.gv + '% 不弱，本班仅 ' + x.mv + '%，差 ' + Math.abs(x.d) + 'pp）'; }).join('；')
                + '——非学科组共性，需班内自查讲练到位程度。</div>';
        }
        /* ── 知识点明细表：表头单列排序 ──
           本班 / 学科组 / 差值 / 未掌握人数四列表头可点做单列排序（同列再点切升 / 降序）：
           本班 / 学科组 / 差值首次点击升序（最弱 / 落后最多在前），未掌握人数首次点击降序（人多在前）；
           默认按本班掌握率升序（最弱在上）；排序只改明细表的行顺序，条形图与「最弱知识点」结论仍按本班掌握率升序；
           表头固定显示「知识点」，不再把当前维度名与排序方向写进表头 */
        var KP_SORT_LB = { v: '本班', gv: '学科组', d: '差值', wn: '未掌握人数' };
        var KP_SORT_ASC = { v: 1, gv: 1, d: 1 };
        /* 错因对照表：表头单列排序的列名（事件提示用；排序逻辑在 t5QBody） */
        var CAUSE_SORT_LB = { my: '本班人次占比', gp: '学科组人次占比', d: '差值', cnt: '人次', stu: '人数', qn: '涉及题数' };
        function kpSortDir(k) { return KP_SORT_ASC[k] ? 'asc' : 'desc'; }
        function kpTh(key, label) {
            var s = UI.kpSort, on = !!s && s.k === key;
            var dir = on ? s.d : kpSortDir(key);
            return '<th class="num sortable' + (on ? ' sort-on' : '') + '" data-kpsort="' + key
                + '" aria-sort="' + (on ? (s.d === 'asc' ? 'ascending' : 'descending') : 'none')
                + '" title="点击按「' + label + '」排序（' + (dir === 'asc' ? '升序' : '降序') + '）；同列再点切换升 / 降序">'
                + label + '<span class="sort-icon" aria-hidden="true">' + (on ? (s.d === 'asc' ? '▲' : '▼') : '⇅') + '</span></th>';
        }
        /* 知识点分析：掌握率条形图直接可见，明细表降级为证据（展开才看） */
        function kpBody() {
            var kps = rpKpsOfDim(UI.kpDim);
            var list = kps.map(function (k) {
                var v = C.kpRates[k.id], gv = RP_GROUP.kpRates[k.id];
                return { id: k.id, n: k.n, v: v, gv: gv, d: Math.round((v - gv) * 10) / 10, lv: rpKpLevel(v), wn: rpKpWeakN(CLS, k.id) };
            }).sort(function (a, b) { return a.v - b.v; });   /* 升序：最弱在最上（图表口径） */
            var chart = rpSvgHBars({ items: list.map(function (x) { return { n: x.n, v: x.v, ref: x.gv }; }) });
            /* 学科组共性：只取当前维度（与明细表同一口径），命中的知识点在表内打标，
               跨班覆盖数据作行内小字；不再另开一张全维度并列表 */
            var common = rpCommonWeak(UI.kpDim);
            /* 明细表行顺序：表头排序（缺省 = 本班掌握率升序），同值按本班掌握率升序保证稳定 */
            var kpS = UI.kpSort || { k: 'v', d: 'asc' };
            var tlist = list.slice().sort(function (a, b) {
                var r = a[kpS.k] - b[kpS.k];
                return (kpS.d === 'asc' ? r : -r) || (a.v - b.v);
            });
            var rows = tlist.map(function (x) {
                var qs = RP_QUESTIONS.map(function (q, i) { return q.kps.indexOf(x.id) >= 0 ? i : -1; }).filter(function (i) { return i >= 0; });
                var w = common.find(function (o) { return o.id === x.id; });
                return '<tr><td><b>' + rpEsc(x.n) + '</b></td>'
                    + '<td class="num">' + x.v + '%</td><td class="num">' + x.gv + '%</td>'
                    + '<td class="num"><span class="' + (x.d < 0 ? 'neg' : (x.d > 0 ? 'pos' : '')) + '">' + rpPp(x.d) + '</span></td>'
                    + '<td class="num">' + x.wn + '</td>'
                    + '<td><span class="tag-lv ' + x.lv + '">' + RP_KP_LEVEL_NAME[x.lv] + '</span></td>'
                    + '<td>' + (w && w.hit
                        ? '<span class="kp-common"><span class="tag-lv weak" title="' + rpEsc(w.reason) + '">共性薄弱</span>'
                            + '<span class="mod-sub">未达掌握线 ' + w.weakCnt + ' / ' + w.poolCnt + ' 班</span></span>'
                        : '<span class="na">—</span>') + '</td>'
                    + '<td>' + qs.map(function (i) {
                        return '<a href="#m4-q-' + i + '" class="kp-q-link" data-m5jump="' + i + '" title="查看第 ' + RP_QUESTIONS[i].no + ' 题错因分析" aria-label="查看第 ' + RP_QUESTIONS[i].no + ' 题错因分析">第' + RP_QUESTIONS[i].no + '题</a>';
                    }).join('、') + '</td></tr>';
            }).join('');
            /* 不再在图上方 / 图下方写维度汇总：维度已由顶部切换控件表达，知识点数与四档分级看明细表，
               屏幕与纸面都不重复同一句口径 */
            return '<div class="chart-box">' + chart + '</div>'
                + '<div class="chart-legend"><span><i style="background:' + RP_KP_LEVEL_COLOR.excellent + '"></i>优秀 ≥ ' + RP_CONFIG.kp.excellent + '%</span>'
                + '<span><i style="background:' + RP_KP_LEVEL_COLOR.master + '"></i>掌握 ' + RP_CONFIG.kp.master + '–' + RP_CONFIG.kp.excellent + '%</span>'
                + '<span><i style="background:' + RP_KP_LEVEL_COLOR.general + '"></i>一般 ' + RP_CONFIG.kp.weak + '–' + RP_CONFIG.kp.master + '%</span>'
                + '<span><i style="background:' + RP_KP_LEVEL_COLOR.none + '"></i>未掌握 &lt; ' + RP_CONFIG.kp.weak + '%</span>'
                + '<span><i class="line"></i>学科组掌握率</span></div>'
                + '<div class="chart-alt">移动端已隐藏条形图，最弱知识点：' + list[0].n + '（' + list[0].v + '%）。</div>'
                + '<details class="rp-fold rp-mt"><summary>展开知识点明细</summary>'
                + '<div class="fold-b"><div class="tbl-wrap"><table class="tbl"><thead><tr>'
                + '<th>知识点</th>' + kpTh('v', '本班') + kpTh('gv', '学科组') + kpTh('d', '差值') + kpTh('wn', '未掌握人数')
                + '<th>掌握程度</th><th>学科组共性</th><th>关联题号</th>'
                + '</tr></thead><tbody>' + rows + '</tbody></table></div></div></details>';
        }

        /* ══════════════════════ T5 · 错因分析（按题目汇总 / 按学生下钻） ══════════════════════
           两个视图共用同一份「逐题 × 逐生错因归属」（report-data.js 的 rpQCauseMap）：
             · 按题目：某题上本班的错因构成（人次 / 占比 / 学科组对照）+ 做错学生按错因分组
             · 按学生：某个学生各小题的错因 + 与该题班级主错因的对照（共性错因 / 个别错因）
           人次口径唯一：Σ 各生错题数 = Σ 各题做错人次 = 班级错因人次（模块内可直接对账）；
           学科组口径同模型（各已批阅班逐生归属叠加），供「本班 × 学科组」对照 */
        function rpAlpha(hex, a) {
            var h = String(hex || '#c0c4cc').replace('#', '');
            if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
            var n = parseInt(h, 16) || 0;
            return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
        }
        /* 错因视图初始状态：默认展开失分最大的两道题、默认选中错题最多的学生（供个人下钻抽屉） */
        function m5Init() {
            if (UI.m5Open) return;
            UI.m5Open = RP_QUESTIONS.map(function (q, i) { return i; })
                .sort(function (a, b) { return qLost(b) - qLost(a); }).slice(0, 2);
            var map = rpQCauseMap(CLS), best = null;
            if (map) rpStudents(CLS).forEach(function (s) {
                var n = Object.keys(map.byStu[s.examNum] || {}).length;
                if (!best || n > best.n) best = { n: n, id: s.examNum };
            });
            UI.m5Stu = best ? best.id : '';
        }
        /* 某错因涉及哪些题（含人次）：供表格内做可点跳转到题卡 */
        function m5CauseQs(map, causeId) {
            var out = [];
            map.byQ.forEach(function (r) {
                var n = r.counts[causeId] || 0;
                if (n) out.push({ i: r.i, no: r.q.no, n: n });
            });
            return out;
        }
        /* 组长版明细：只有按题目一张视图（个人下钻属教师权限，不给组长） */
        function t5Body(readonly) {
            var map = rpQCauseMap(CLS);
            if (!map) return '<div class="gray-off">本次作业无错因数据：本次题目未接入大模型智批，不产生错因标注。</div>';
            m5Init();
            return t5QBody(readonly);
        }
        /* ── T5-① 按题目：班级汇总错因（结构 × 学科组 → 错因×题目矩阵 → 逐题错因卡） ── */
        function t5QBody(readonly) {
            var map = rpQCauseMap(CLS);
            var cs = rpCauseStats(CLS), gs = rpGroupCauseStats();
            var cntAll = cs.reduce(function (a, x) { return a + x.cnt; }, 0) || 1;
            var gCntAll = gs.reduce(function (a, x) { return a + x.cnt; }, 0) || 1;
            var head = '<div class="stat-row">'
                + '<span>题目 <b>' + RP_QUESTIONS.length + '</b> 道</span>'
                + '<span>有效样本 <b>' + M.valid + '</b> 人</span>'
                + '<span>错因类别 <b>' + cs.length + '</b> 类</span>'
                + '<span>错因人次 <b>' + cntAll + '</b> 人次</span>'
                + '<span>首要错因 <b>' + rpEsc(cs[0] ? cs[0].n : '—') + '</b>（' + (cs[0] ? cs[0].cnt : 0) + ' 人次）</span>'
                + '</div>';
            /* ① 班级错因结构 × 学科组对照 */
            var donut = rpSvgDonut({ segs: cs.map(function (x) { return { n: x.n, v: x.cnt, color: x.color }; }) });
            /* ① 表的行模型：先算好每错因的数值再做表头单列排序（本班人次占比 / 学科组人次占比 / 差值 / 人次 / 人数 / 涉及题数
               六列数值表头可点，首次点击一律降序（占比高、本班更突出、规模大在前），同列再点切升 / 降序；
               默认按人次降序（首要错因在上）；同值按原错因顺序保证稳定 */
            function causeTh(key, label) {
                var s = UI.causeSort, on = !!s && s.k === key;
                return '<th class="num sortable' + (on ? ' sort-on' : '') + '" data-casort="' + key
                    + '" aria-sort="' + (on ? (s.d === 'asc' ? 'ascending' : 'descending') : 'none')
                    + '" title="点击按「' + label + '」排序：升序 / 降序切换">'
                    + label + '<span class="sort-icon" aria-hidden="true">' + (on ? (s.d === 'asc' ? '▲' : '▼') : '⇅') + '</span></th>';
            }
            var cItems = cs.map(function (x, ix) {
                var g = gs.find(function (o) { return o.id === x.id; }) || { cnt: 0 };
                var my = Math.round(x.cnt / cntAll * 100), gp = Math.round(g.cnt / gCntAll * 100), d = my - gp;
                var qs = m5CauseQs(map, x.id);
                return { ix: ix, x: x, my: my, gp: gp, d: d, qs: qs,
                    val: { my: my, gp: gp, d: d, cnt: x.cnt, stu: x.stu, qn: qs.length } };
            });
            var ck = UI.causeSort ? UI.causeSort.k : 'cnt', cdir = UI.causeSort ? UI.causeSort.d : 'desc';
            cItems.sort(function (a, b) {
                var r = a.val[ck] - b.val[ck];
                return (cdir === 'asc' ? r : -r) || (a.ix - b.ix);
            });
            var rows = cItems.map(function (it) {
                var x = it.x, my = it.my, gp = it.gp, d = it.d, qs = it.qs;
                return '<tr><td><span class="m5-dot" style="background:' + x.color + '"></span><b>' + rpEsc(x.n) + '</b></td>'
                    + '<td class="num"><b>' + my + '%</b></td>'
                    + '<td class="num">' + gp + '%</td>'
                    + '<td class="num">' + (d ? '<span class="' + diffCls(d, true) + '">' + rpPp(d) + '</span>' : '0%') + '</td>'
                    + '<td class="num">' + x.cnt + '</td>'
                    + '<td class="num">' + x.stu + '</td>'
                    + '<td class="num">' + qs.length + ' 题<div class="mod-sub">'
                    + qs.map(function (o) { return '<a href="#m4-q-' + o.i + '" data-m5jump="' + o.i + '">第' + o.no + '题</a>'; }).join('、')
                    + '</div></td></tr>';
            }).join('');
            /* 学科组共性错因：只留一句判定结果（首要错因 + 人次占比 + 涉及知识点），
               逐错因的本班 × 学科组对照已在下方①表逐行给出，不再另开一张跨班汇总表 */
            var gmx = rpCauseKpMatrix(), gTotal = gmx.reduce(function (s, x) { return s + x.total; }, 0) || 1, gTop = gmx[0];
            var mineTop = gTop ? cs.find(function (x) { return x.id === gTop.id; }) : null;
            var commonCause = gTop
                ? '<div class="rp-note"><b>学科组共性错因：</b>首要「' + rpEsc(gTop.n) + '」' + gTop.total + ' 人次（占学科组错因人次 '
                    + Math.round(gTop.total / gTotal * 100) + '%），涉及知识点 '
                    + Object.keys(gTop.cells).filter(function (k) { return gTop.cells[k] > 0; }).map(function (k) { return rpEsc(kpOf(k)); }).join('、')
                    + (mineTop ? '；本班同错因 ' + mineTop.cnt + ' 人次。' : '；本班未出现该错因。') + '</div>'
                : '';
            var struct = '<h5 class="sub-h">① 班级错因结构 × 学科组对照</h5>'
                + '<div class="rp-cols side"><div>'
                + '<div class="chart-box center">' + donut + '</div>'
                + '<div class="chart-legend">' + cs.map(function (x) {
                    return '<span><i style="background:' + x.color + '"></i>' + rpEsc(x.n) + '</span>';
                }).join('') + '</div></div>'
                + '<div class="tbl-wrap"><table class="tbl"><thead><tr>'
                + '<th>错因</th>' + causeTh('my', '本班人次占比') + causeTh('gp', '学科组人次占比') + causeTh('d', '差值')
                + causeTh('cnt', '人次') + causeTh('stu', '人数') + causeTh('qn', '涉及题数')
                + '</tr></thead><tbody>' + rows + '</tbody></table></div></div>';
            /* ② 错因 × 题目矩阵：单元格 = 该题该错因人次（底色 = 行错因配色 × 人次深浅，每列按本题最高人次归一），点数字直达题卡；
               矩阵是 ① 表的交叉验证，属证据级，默认收起，不占首屏高度 */
            var mxMax = map.byQ.map(function (r) {
                var m = 0;
                Object.keys(r.counts).forEach(function (k) { if (r.counts[k] > m) m = r.counts[k]; });
                return m;
            });
            /* 矩阵只保留人次：人次占比 / 学科组占比 / 差值已在 ① 表逐错因给过，同一事实不重复（去重） */
            var mtxRows = cs.map(function (x) {
                return '<tr><td><span class="m5-dot" style="background:' + x.color + '"></span>' + rpEsc(x.n) + '</td>'
                    + RP_QUESTIONS.map(function (q, i) {
                        var n = map.byQ[i].counts[x.id] || 0;
                        if (!n) return '<td class="num m5-cell is-zero">·</td>';
                        var a = 0.07 + 0.33 * (n / (mxMax[i] || 1));
                        return '<td class="num m5-cell" style="background:' + rpAlpha(x.color, a) + '" title="第 ' + q.no + ' 题 · ' + rpEsc(x.n) + '：' + n + ' 人次">'
                            + '<button type="button" class="m5-cellb" data-m5jump="' + i + '" aria-label="展开第 ' + q.no + ' 题错因">' + n + '</button></td>';
                    }).join('')
                    + '<td class="num"><b>' + x.cnt + '</b></td></tr>';
            }).join('');
            /* 错因 × 题目矩阵图例：色相 = 行错因配色，深浅 = 本题该错因人次（每列按本题最高人次归一，跨列不直接比）；
               与年级报告同一口径，两页的 mtxLegend() 文案逐字一致 */
            function mtxLegend() {
                return '<div class="m5-mtx-lg">'
                    + '<span class="m5-ramp" aria-hidden="true"><i></i><i></i><i></i><i></i></span>'
                    + '<span>底色 = 该行错因配色 × 深浅：同列越深 = 本题该错因人次越多（每列按本题最高人次归一，跨列不直接比）；「·」= 0 人次</span>'
                    + '</div>';
            }
            var mtx = '<details class="rp-fold rp-mt"><summary>错因 × 题目分布矩阵</summary><div class="fold-b">'
                + mtxLegend()
                + '<div class="tbl-wrap"><table class="tbl m5-mtx"><thead><tr><th>错因 \\ 题目</th>'
                + RP_QUESTIONS.map(function (q) { return '<th class="num">第' + q.no + '题</th>'; }).join('')
                + '<th class="num">人次</th>'
                + '</tr></thead><tbody>' + mtxRows
                + '<tr class="dim"><td>该题做错人数</td>'
                + map.byQ.map(function (r) { return '<td class="num">' + r.wrong + '</td>'; }).join('')
                + '<td class="num">' + cntAll + '</td></tr>'
                + '</tbody></table></div></div></details>';
            /* ③ 逐题错因卡：题干 → 得分率 → 错因构成表（做错学生名单并到错因行内，不再表下重复分组） */
            var cards = RP_QUESTIONS.map(function (q, i) { return t5QCard(i, map, readonly); }).join('');
            var qblock = '<h5 class="sub-h">③ 逐题错因</h5>' + cards;
            return head + commonCause + struct + mtx + qblock;
        }
        /* 单题错因卡（按题目视图） */
        function t5QCard(i, map, readonly) {
            var q = RP_QUESTIONS[i], rate = C.qRates[i], gr = RP_GROUP.qRates[i];
            var d = Math.round((rate - gr) * 10) / 10;
            /* 本班错因行（myRows）用于卡体构成条；表格行（rows）额外补上「本班未出现、学科组内其他班出现」的错因，
               否则这些错因的学科组其他班做错学生在本表无处挂载；othAll = 学科组其他班做错学生（匿名，按本题） */
            var myRows = rpQCauseRows(CLS, i);
            var rows = rpQCauseRowsAll(CLS, i), grows = rpGroupQCauseRows(i);
            var othAll = rpOthWrongList(i, CLS);
            var gTotal = grows.reduce(function (a, o) { return a + o.cnt; }, 0) || 1;
            var open = UI.m5Open.indexOf(i) > -1;
            var need = rpNeedLect(rate, i, UI.thr);
            var bar = myRows.length ? '<div class="m5-bar">' + myRows.map(function (r) {
                return '<i style="width:' + r.pct + '%;background:' + r.color + '" title="' + rpEsc(r.n) + '：' + r.cnt + ' 人次 / ' + r.pct + '%"></i>';
            }).join('') + '</div>' : '';
            /* 做错学生名单并进错因行：一行错因 = 该错因的人数/占比/年级对照 + 具体做错学生，
               读一行即完成「什么错、几个人错、谁错」，不再在表下按错因重复列一遍名单 */
            /* 教师已标记「典型错误」的学生（弹窗内标记或讲评课件标记，同一份本机存储）：
               标签姓名旁加一枚红色警示小图标，未标记的不加任何标记 */
            var stuCell = function (r) {
                var list = map.byQ[i].rows.filter(function (x) { return x.cause === r.id; });
                if (!list.length) return '<span class="m5-none">—</span>';
                return '<div class="stu-chips m5-stu-chips">' + list.map(function (x) {
                    var typ = typeof rpTypicalHas === 'function' && rpTypicalHas(q, x.stu.name);
                    return '<button type="button" class="stu-chip m5-chip' + (typ ? ' is-typical' : '') + '" data-qa-open="1" data-qa-cls="' + rpEsc(CLS) + '" data-qa-q="' + i + '" data-qa-exam="' + rpEsc(x.stu.examNum) + '" title="' + (typ ? '教师已标记为典型错误 · ' : '') + '查看该生本题作答与错因">'
                        + rpEsc(x.stu.name)
                        + (typ ? '<span class="m5-chip-typ" title="教师已标记为典型错误" aria-label="典型错误">' + (typeof RP_TYP_ICO === 'string' ? RP_TYP_ICO : '') + '</span>' : '')
                        + '<span class="m5-chip-r">' + x.stu.scoreRate + '%</span></button>';
                }).join('') + '</div>';
            };
            /* 学科组其他班做错学生（匿名）：按错因行挂对应学生标签，标签只给「他班 N + 得分率」，
               不出现姓名、学号、班级；点击走独立切换序列（data-qa-set），不混入本班名单 */
            var othCell = function (r) {
                var list = [];
                othAll.forEach(function (x, k) { if (x.causeId === r.id) list.push({ x: x, k: k }); });
                if (!list.length) return '<span class="m5-none">—</span>';
                return '<div class="stu-chips m5-stu-chips">' + list.map(function (o) {
                    return '<button type="button" class="stu-chip m5-chip m5-chip-oth" data-qa-open="1" data-qa-q="' + i
                        + '" data-qa-oth="' + o.k + '" data-qa-set="q-' + i + '-oth" title="学科组其他班学生（匿名） · 查看本题作答与错因">'
                        + '他班 ' + (o.k + 1) + '<span class="m5-chip-r">' + o.x.scoreRate + '%</span></button>';
                }).join('') + '</div>';
            };
            var trs = rows.map(function (r) {
                var g = grows.find(function (o) { return o.id === r.id; });
                var gp = g ? Math.round(g.cnt / gTotal * 100) : 0, dd = r.pct - gp;
                return '<tr' + (r.groupOnly ? ' class="m5-oth-row"' : '') + '><td><span class="m5-dot" style="background:' + r.color + '"></span><b>' + rpEsc(r.n) + '</b>'
                    + (r.main ? ' <span class="tag-flag">本题主错因</span>' : '')
                    + (r.groupOnly ? ' <span class="tag-flag gray">本班未出现</span>' : '') + '</td>'
                    + '<td class="num">' + r.cnt + '</td>'
                    + '<td class="num">' + r.pct + '%</td>'
                    + '<td class="num">' + (g ? g.cnt : 0) + '</td>'
                    + '<td class="num">' + gp + '%</td>'
                    + '<td class="num">' + (dd ? '<span class="' + diffCls(dd, true) + '">' + rpPp(dd) + '</span>' : '0%') + '</td>'
                    + (readonly ? '' : '<td class="m5-stu-td">' + stuCell(r) + '</td>')
                    + (readonly ? '' : '<td class="m5-stu-td m5-oth-td">' + othCell(r) + '</td>')
                    + '</tr>';
            }).join('');
            var body = bar
                + '<div class="tbl-wrap rp-mt"><table class="tbl m5-qtab"><thead><tr><th>错因</th><th class="num">人次</th>'
                + '<th class="num">占比</th><th class="num">学科组人次</th>'
                + '<th class="num">学科组占比</th><th class="num">差值</th>'
                + (readonly ? '' : '<th class="m5-stu-th">本班错误名单</th><th class="m5-stu-th m5-oth-th">他班错误名单<span class="m5-th-sub">匿名 · 不显示班级与姓名</span></th>')
                + '</tr></thead><tbody>' + trs + '</tbody></table></div>';
            /* 卡头一行读完：题号 / 题干 / 本班得分率 / 本题规模与学科组对照。
               原来卡头下的统计条整条并入卡头，卡体直接从错因构成条开始，少一层横条；
               得分率仍按需讲评阈值着色，知识点 chip 与主错因标签不再占卡头（判定依据看卡体内错因表） */
            var headStat = '<span class="m5-tag">做错 <b>' + map.byQ[i].wrong + '</b> 人</span>'
                + '<span class="m5-tag">学科组 <b>' + gTotal + '</b> 人次</span>'
                + '<span class="m5-tag">学科组得分率 <b>' + gr + '%</b> · <span class="' + diffCls(d, true) + '">' + rpPp(d) + '</span></span>';
            return '<div id="m4-q-' + i + '" class="m5-qcard' + (open ? ' on' : '') + '" data-qi="' + i + '">'
                + '<button type="button" class="m5-qcard-h" data-m5q="' + i + '" aria-expanded="' + open + '">'
                + '<span class="m5-qno">第 ' + q.no + ' 题</span>'
                + '<span class="m5-qstem">' + rpEsc(q.stem) + '</span>'
                + '<span class="m5-qtags"><span class="tag-lv ' + (need ? 'none' : 'master') + '">本班 ' + rate + '%</span>' + headStat + '</span>'
                + '<span class="m5-qtog">' + (open ? '收起 ▲' : '展开 ▼') + '</span>'
                + '</button>'
                /* 卡体常驻 DOM：屏幕靠 .m5-qcard-b 的 display 控制收起 / 展开，
                   打印时由 report.css 统一强制展开（纸面要看到全部 12 题的错因明细）；
                   data-qa-group 供学生作答弹窗收集本题全部学生按钮做题序切换 */
                + '<div class="m5-qcard-b" data-qa-group="q-' + i + '">' + body + '</div>'
                + '</div>';
        }
        /* ── T5-② 某学生的逐题错因明细（教师版不再占据模块正文，改由「需关注学生」点姓名弹抽屉） ── */
        function m5StuDetail(map, cs) {
            var stu = rpStudents(CLS).find(function (s) { return s.examNum === UI.m5Stu; });
            if (!stu) return '<div class="gray-off">从「学生名单」点学生姓名或【学生分析】，查看其各小题的错因。</div>';
            var m = map.byStu[stu.examNum] || {};
            var wrong = Object.keys(m).map(Number).sort(function (a, b) { return a - b; });
            var causes = {};
            wrong.forEach(function (i) { causes[m[i]] = (causes[m[i]] || 0) + 1; });
            /* 该生错题中「班级共性错因」与「个别错因」的题数：与本题班级主错因比对得出 */
            var common = 0, personal = 0;
            wrong.forEach(function (i) {
                var rows = rpQCauseRows(CLS, i);
                var main = rows.filter(function (r) { return r.main; })[0] || rows[0];
                if (main && m[i] === main.id) common++; else personal++;
            });
            var clsTotal = cs.reduce(function (a, x) { return a + x.cnt; }, 0) || 1;
            var cmpRows = cs.filter(function (x) { return causes[x.id]; }).map(function (x) {
                var mine = causes[x.id];
                var myPct = Math.round(mine / (wrong.length || 1) * 100);
                var clsPct = Math.round(x.cnt / clsTotal * 100);
                var dd = myPct - clsPct;
                return '<tr><td><span class="m5-dot" style="background:' + x.color + '"></span>' + rpEsc(x.n) + '</td>'
                    + '<td class="num">' + mine + ' 题</td>'
                    + '<td class="num">' + myPct + '%</td>'
                    + '<td class="num">' + clsPct + '%</td>'
                    + '<td class="num">' + (dd ? '<span class="' + diffCls(dd, true) + '">' + rpPp(dd) + '</span>' : '0%') + '</td>'
                    + '<td>' + (myPct > clsPct + 10 ? '<span class="tag-lv none">个人特征错因</span>' : '<span class="tag-lv master">班级共性错因</span>') + '</td></tr>';
            }).join('');
            var qRows = RP_QUESTIONS.map(function (q, i) {
                var cid = m[i], isWrong = !!cid;
                var rows = rpQCauseRows(CLS, i);
                var main = rows.filter(function (r) { return r.main; })[0] || rows[0];
                var mine = cid ? rows.filter(function (r) { return r.id === cid; })[0] : null;
                var cs2 = cid ? RP_CAUSES.find(function (x) { return x.id === cid; }) : null;
                var same = isWrong && main && cid === main.id;
                var judge = !isWrong ? '<span class="mod-sub">—</span>'
                    : (same ? '<span class="tag-lv weak">共性错因</span>' : '<span class="tag-lv none">个别错因</span>');
                var how = !isWrong ? '—'
                    : (same ? '随班讲评：本题班级共性错误（同因 ' + (mine ? mine.cnt : 0) + ' 人），课堂讲评即可覆盖'
                        : '个别辅导：该生错因与本题班级主错因不同，需单独订正');
                return '<tr' + (UI.m5Cause && cid === UI.m5Cause ? ' class="hl"' : '') + '>'
                    + '<td><b>' + q.no + '</b></td>'
                    + '<td>' + (q.type === 'obj' ? '客观' : '主观') + ' · ' + q.score + ' 分</td>'
                    + '<td>' + q.kps.map(function (id) { return rpKpChip(id); }).join('') + '</td>'
                    + '<td>' + (isWrong ? '<span class="tag-lv none">错</span>' : '<span class="tag-lv master">对</span>') + '</td>'
                    + '<td class="num">' + C.qRates[i] + '%</td>'
                    + '<td>' + (cs2 ? '<span class="m5-dot" style="background:' + cs2.color + '"></span>' + rpEsc(cs2.n) : '—') + '</td>'
                    + '<td>' + (main ? '<span class="m5-dot" style="background:' + main.color + '"></span>' + rpEsc(main.n) : '—') + '</td>'
                    + '<td>' + judge + '</td>'
                    + '<td class="m5-how">' + rpEsc(how) + '</td></tr>';
            }).join('');
            var adv = wrong.length
                ? '<div class="rp-note"><b>讲评建议：</b>该生 ' + wrong.length + ' 道错题中，<b>' + common + '</b> 道为班级共性错因（随班讲评即可覆盖），'
                + '<b>' + personal + '</b> 道为个别错因（需单独订正）；优先补第 ' + wrong.map(function (i) { return RP_QUESTIONS[i].no; }).join('、') + ' 题。</div>'
                : '<div class="rp-note">该生本次无错题记录。</div>';
            var head = '<div class="m5-stu-head">'
                + '<div class="m5-sh-nm">' + rpEsc(stu.name) + '</div>'
                /* 不显示班内 / 学科组排名：分与得分率已在名单表对账过，抽屉里再贴名次只会把“补哪个点”挤到第二屏 */
                + '<div class="m5-sh-sub">学号 ' + rpEsc(stu.examNum) + ' · 得分率 <b>' + stu.scoreRate + '%</b>'
                + ' · 错 <b>' + wrong.length + '</b> / ' + RP_QUESTIONS.length + ' 题' + '</div>'
                + '</div>';
            /* 学生视图自带口径条：不依赖切回「按题目」视图就能看到本班错因人次 */
            var stat = '<div class="stat-row">'
                + '<span>该生错题 <b>' + wrong.length + '</b> / ' + RP_QUESTIONS.length + ' 题</span>'
                + '<span>涉及错因 <b>' + Object.keys(causes).length + '</b> 类</span>'
                + '<span>班级共性错因 <b>' + common + '</b> 题</span>'
                + '<span>个别错因 <b>' + personal + '</b> 题</span>'
                + '<span>本班错因人次 <b>' + clsTotal + '</b> 人次</span>'
                + '</div>';
            return head
                + stuFollowBar(stu)
                + stat
                + '<h5 class="sub-h">错因结构：该生 vs 本班</h5>'
                + '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>错因</th><th class="num">该生错题</th>'
                + '<th class="num">该生占比</th><th class="num">本班占比</th><th class="num">差值</th><th>判定</th>'
                + '</tr></thead><tbody>' + (cmpRows || '<tr class="dim"><td colspan="6">该生本次无错题</td></tr>') + '</tbody></table></div>'
                + '<h5 class="sub-h">各小题错因（逐题对照班级主错因）</h5>'
                + '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>题号</th><th>题型 · 分值</th><th>知识点</th><th>结果</th>'
                + '<th class="num">本班得分率</th><th>该生错因</th><th>本题班级主错因</th><th>判定</th><th>建议动作</th>'
                + '</tr></thead><tbody>' + qRows + '</tbody></table></div>'
                + adv;
        }

        /* ══════════════════════ T6 · 讲评清单 ⭐ ══════════════════════ */
        function lectPos(no) { return UI.lectOrder.indexOf(no); }
        /* 默认排序口径：本班得分率升序（低 → 高），最弱题在最上；同率按题号升序，保证结果稳定可复现 */
        function lectRateAsc(a, b) {
            var d = C.qRates[a] - C.qRates[b];
            return d || (a - b);
        }
        /* ── 表头单列排序 ──
           除「顺序」与两列 AI 汇总列（典型错误 / 优秀作答）外每列均可点表头排序（同列再点切升 / 降序）；各列首次点击的默认方向：
           题号 / 题型 / 得分率升序（最弱题在前，与默认口径一致），其余指标列降序（从高到低）；
           小样本不渲染的「最优班 / 与最优班」两列自动不参与 */
        var LECT_SORT_LB = { no: '题号', type: '题型', avg: '本班均分', rate: '得分率', best: '最优班', group: '学科组', db: '与最优班', dg: '与学科组', wrong: '做错人数', verdict: '判定' };
        var LECT_SORT_ASC = { no: 1, type: 1, rate: 1 };
        function lectSortDefaultDir(k) { return LECT_SORT_ASC[k] ? 'asc' : 'desc'; }
        /* 每列的排序标量：数值列直接给数，文本列给字符串；无该列（小样本）返回 null 沉底 */
        function lectSortVal(i, key) {
            var q = RP_QUESTIONS[i], rate = C.qRates[i], gr = RP_GROUP.qRates[i];
            var bv = SMALL ? 0 : RP_BEST.qRates[i];
            if (key === 'no') return Number(q.no);
            if (key === 'type') return kindOf(q);
            if (key === 'avg') return Math.round(q.score * rate) / 100;
            if (key === 'rate') return rate;
            if (key === 'best') return SMALL ? null : bv;
            if (key === 'group') return gr;
            if (key === 'db') return SMALL ? null : Math.round((rate - bv) * 10) / 10;
            if (key === 'dg') return Math.round((rate - gr) * 10) / 10;
            if (key === 'wrong') return rpWrongStudents(CLS, i).length;
            if (key === 'verdict') return rpMarkSources(rate, i, UI.thr).length;
            return null;
        }
        function lectSortCmp(key, dir) {
            var desc = dir === 'desc';
            var val = {};
            RP_QUESTIONS.forEach(function (q, i) { val[i] = lectSortVal(i, key); });
            return function (a, b) {
                var va = val[a], vb = val[b];
                var na = va == null || va === '', nb = vb == null || vb === '';
                if (na || nb) {                       /* 缺失值不随升降序翻转，恒定沉底 */
                    if (na !== nb) return na ? 1 : -1;
                    return a - b;
                }
                var r;
                if (typeof va === 'number' && typeof vb === 'number') r = va - vb;
                else r = String(va).localeCompare(String(vb), 'zh-Hans-CN', { numeric: true });
                return (desc ? -r : r) || (a - b);    /* 同值按题号，保证顺序稳定 */
            };
        }
        /* 讲评清单排序优先级：表头显式排序 > 手动拖动顺序 > 默认（本班得分率升序）；
           表头排序与手动顺序互斥：点表头会清掉手动顺序，拖动会清掉表头排序 */
        function sortLectRows(list) {
            if (UI.lectSort) return list.slice().sort(lectSortCmp(UI.lectSort.k, UI.lectSort.d));
            return list.slice().sort(function (a, b) {
                var pa = lectPos(RP_QUESTIONS[a].no), pb = lectPos(RP_QUESTIONS[b].no);
                if (pa > -1 && pb > -1) return pa - pb;
                if (pa > -1) return -1;
                if (pb > -1) return 1;
                return lectRateAsc(a, b);
            });
        }
        function lectureHits() {
            return sortLectRows(RP_QUESTIONS.map(function (q, i) { return i; })
                .filter(function (i) { return rpNeedLect(C.qRates[i], i, UI.thr); }));
        }
        /* 全题顺序：默认全部题（需讲评行与达标题）统一按当前排序（表头排序 / 手动顺序 / 本班得分率升序）；
           有手动顺序时全部题统一按位置重排，不再把达标题固定追加到末尾 */
        function lectureAllOrder() {
            var all = RP_QUESTIONS.map(function (q, i) { return i; });
            if (UI.lectSort || !UI.lectOrder.length) return sortLectRows(all);
            var defaults = all.slice().sort(lectRateAsc);
            var basePos = {};
            defaults.forEach(function (i, ix) { basePos[i] = ix; });
            return defaults.slice().sort(function (a, b) {
                var pa = lectPos(RP_QUESTIONS[a].no), pb = lectPos(RP_QUESTIONS[b].no);
                if (pa > -1 && pb > -1) return pa - pb;
                if (pa > -1) return -1;
                if (pb > -1) return 1;
                return basePos[a] - basePos[b];
            });
        }
        function t6Body(readonly) {
            var lostAll = RP_QUESTIONS.map(function (q, i) { return qLost(i); }).reduce(function (a, b) { return a + b; }, 0) || 1;
            var hits = lectureHits();
            if (!hits.length) return '<div class="gray-off">当前阈值 ' + UI.thr + '% 下无需讲评的题目。可适当上调阈值。</div>';
            var cov = hits.reduce(function (a, i) { return a + qLost(i); }, 0);
            return '<div class="stat-row"><span>清单 <b>' + hits.length + '</b> 题</span>'
                + '<span>覆盖全班失分 <b>' + cov + ' / ' + lostAll + ' 分</b></span>'
                + '<span>占比 <b>' + Math.round(cov / lostAll * 100) + '%</b></span></div>'
                + hits.map(function (i, ix) {
                var q = RP_QUESTIONS[i], rate = C.qRates[i], gr = RP_GROUP.qRates[i];
                var wrongN = rpWrongStudents(CLS, i).length;
                var chips = srcChips(i, rate, true);
                /* 组长版只能看文字与人数：来源徽标不可点、无学生姓名、不可拖动排序 */
                return '<div class="lect-item" data-no="' + q.no + '">'
                    + '<span class="li-ix">' + (ix + 1) + '</span>'
                    + '<span class="qno">第 ' + q.no + ' 题<span class="q-type">' + kindOf(q) + '</span></span>'
                    + '<div class="li-body"><div class="li-meta">'
                    + (chips ? '<div class="li-src">' + chips + '</div>' : '')
                    + '<span class="li-rate">本班 <b' + (rate < UI.thr ? ' class="low"' : '') + '>' + rate + '%</b> · 学科组 ' + gr + '% · ' + rpPp(Math.round((rate - gr) * 10) / 10)
                    + ' · ' + q.score + ' 分 · 做错 ' + wrongN + ' 人 · 失分 ' + qLost(i) + ' 分（占 ' + Math.round(qLost(i) / lostAll * 100) + '%）</span></div></div>'
                    + '</div>';
            }).join('');
        }
        function t6Aside(readonly) {
            if (readonly) return '';
            /* 阈值输入框与提示只在屏幕上出现；纸面由图表图例回显阈值 */
            return '<span class="thr-ctl no-print">讲评阈值 <input type="number" id="thr" value="' + UI.thr + '" min="20" max="95" step="5" aria-label="讲评阈值"> %'
                + '<span class="mod-sub">改完实时重算</span></span>'
                + (UI.lectOrder.length || UI.lectSort
                    ? '<span class="tag-lv weak">' + (UI.lectOrder.length ? '顺序：手动调整' : '顺序：按' + LECT_SORT_LB[UI.lectSort.k] + (UI.lectSort.d === 'asc' ? '升序' : '降序')) + '</span>'
                    + '<button class="rp-btn sm no-print" data-act="lect-reset" title="回到按本班得分率升序的默认顺序">恢复默认排序</button>'
                    : '<span class="tag-flag gray" title="默认：按本班得分率升序（低 → 高）">顺序：得分率升序</span>')
                + '<button class="rp-btn sm primary no-print" data-act="lect-export">导出讲评清单</button>';
        }

        /* ══════════════════════ T7 · 需关注学生名单 ══════════════════════ */
        var UI_FOLLOW = {};
        try {
            var fs = sessionStorage.getItem('rp-follow-' + RP_PARAMS.hw + '-' + CLS);
            if (fs) UI_FOLLOW = JSON.parse(fs) || {};
        } catch (e) { }
        /* 关注标记（姓名前 ☆ / 🌟）：教师手动圈定的重点名单，与「跟进三项」刻意分成两套状态——
           关注是跨次作业持续的个人标记（本次作业里也要看），跟进是本次作业的闭环动作（谈没谈、补没补）；
           混成一套会让「已关注但未跟进」无处安放。键与跟进同构（作业 + 班级），仅存浏览器【演示】 */
        var UI_STAR = {};
        try {
            var starRaw = sessionStorage.getItem('rp-star-' + RP_PARAMS.hw + '-' + CLS);
            if (starRaw) UI_STAR = JSON.parse(starRaw) || {};
        } catch (e) { }
        function saveStar() { try { sessionStorage.setItem('rp-star-' + RP_PARAMS.hw + '-' + CLS, JSON.stringify(UI_STAR)); } catch (e) { } }
        /* 星标是独立 button，不嵌在姓名 <a> 里：点星只切关注，点名字仍开个人抽屉，两者互不串 */
        function starBtn(id) {
            var on = !!UI_STAR[id];
            return '<button type="button" class="stu-star' + (on ? ' on' : '') + '" data-act="star" data-id="' + rpEsc(id) + '"'
                + ' aria-pressed="' + on + '" title="' + (on ? '取消关注' : '设为关注') + '"'
                + ' aria-label="' + (on ? '取消关注' : '设为关注') + '">' + (on ? '🌟' : '☆') + '</button>';
        }
        function followState(f) {
            var n = ['talk', 'prac', 'parent'].filter(function (k) { return f && f[k]; }).length;
            if (n === 3) return '<span class="tag-lv master">已闭环</span>';
            if (n > 0) return '<span class="tag-lv weak">跟进中 ' + n + '/3</span>';
            return '<span class="tag-flag gray">未跟进</span>';
        }
        /* 跟进三项随「名单表压成 5 列」迁到个人下钻抽屉：勾选本就面向单个学生，抽屉里语义更准，
           数据仍是 UI_FOLLOW + sessionStorage，模块头「已跟进 x / y 人」照旧实时推导 */
        function stuFollowBar(stu) {
            var f = UI_FOLLOW[stu.examNum] || {};
            var marks = [['talk', '已谈话'], ['prac', '已补练'], ['parent', '已联系家长']].map(function (p) {
                return '<button type="button" class="rp-btn sm' + (f[p[0]] ? ' primary' : '') + '" data-act="follow" data-k="' + p[0]
                    + '" data-id="' + rpEsc(stu.examNum) + '" aria-pressed="' + (!!f[p[0]]) + '">' + (f[p[0]] ? '✓ ' : '') + p[1] + '</button>';
            }).join(' ');
            return '<div class="dr-follow"><span class="dr-follow-h">跟进闭环</span>' + followState(f)
                + '<span class="dr-follow-b no-print">' + marks + '</span></div>';
        }
        /* 需关注学生侧栏：跟进率一眼可见，不靠逐行数按钮 */
        function t7Aside() {
            var hit = rpStudents(CLS).filter(function (s) { return s.tags.length; });
            function cnt(fn) {
                return hit.filter(function (s) { var f = UI_FOLLOW[s.examNum] || {}; return fn(f); }).length;
            }
            var done = cnt(function (f) { return f.talk || f.prac || f.parent; });
            var close = cnt(function (f) { return f.talk && f.prac && f.parent; });
            var starN = hit.filter(function (s) { return UI_STAR[s.examNum]; }).length;
            return '<span class="tag-lv ' + (hit.length && done === hit.length ? 'master' : 'weak') + '">已跟进 ' + done + ' / ' + hit.length + ' 人</span>'
                + '<span class="tag-flag gray">已闭环 ' + close + ' 人</span>'
                /* 「仅看已关注」是筛选控件（与「只看需讲评题」开关同级），纸面不打印：打印前若已勾选，输出的就是筛后的名单 */
                + '<label class="stu-only no-print"><input type="checkbox" data-act="only-star"' + (UI.onlyStar ? ' checked' : '')
                + ' aria-label="仅看已关注学生">仅看已关注（' + starN + '）</label>';
        }
        /* ══════════════════════ 学生名单（原需关注学生 · 教师版 m4） ══════════════════════
           名单只有一张表（不再拆成首屏 8 人 + 折叠剩余两张表）：列结构 姓名 / 学号 / 得分 / 得分率 / 未掌握知识点 / 操作；
           表顶「仅看需关注」复选框默认勾选，只列命中预警规则的学生，取消勾选后显示全班名单（均按得分率升序）；
           操作列两按钮：【查看原卷】开大弹窗看该生整卷答题卡，【学生分析】同点姓名，开右侧个人下钻抽屉 */
        function stuBody() {
            var stus = rpStudents(CLS).slice().sort(function (a, b) {
                return (a.scoreRate || 0) - (b.scoreRate || 0) || b.tags.length - a.tags.length;
            });
            var needN = stus.filter(function (s) { return s.tags.length; }).length;
            var list = UI.onlyNeed ? stus.filter(function (s) { return s.tags.length; }) : stus;
            /* 「仅看已关注」只筛名单，不改排序规则 */
            if (UI.onlyStar) list = list.filter(function (s) { return UI_STAR[s.examNum]; });
            var bar = '<div class="stu-bar no-print">'
                + '<label class="stu-only"><input type="checkbox" data-act="only-need"' + (UI.onlyNeed ? ' checked' : '')
                + ' aria-label="仅看需关注学生">仅看需关注（' + needN + '）</label>'
                + '<span class="mod-sub">' + (UI.onlyNeed
                    ? '已隐藏未命中预警的 ' + (stus.length - needN) + ' 名学生，取消勾选显示全班 ' + stus.length + ' 人'
                    : '显示全班 ' + stus.length + ' 人（其中需关注 ' + needN + ' 人）') + '</span>'
                + '</div>';
            if (!list.length) {
                var empty = UI.onlyStar
                    ? '已关注名单为空：点学生姓名前的 ☆ 设为关注，再勾选模块头「仅看已关注」。'
                    : (UI.onlyNeed ? '本次无命中预警规则的学生（低分 / 答题异常均未触发）。' : '本班暂无可展示的学生。');
                return bar + '<div class="gray-off">' + empty + '</div>';
            }
            /* 未掌握知识点：数据层按维度各取一个、前缀为「维度简称·」（同步 / 复习）；
               表格只回答「这生要补哪些点」，因此只剥掉开头那一段维度简称、跨维度合并去重。
               不能按『·』取末段——知识点名本身就带『·』（如「Unit1 语法·定语从句」「完形与语法填空·句法」），
               取末段会截成「句法」这种改名的错值。维度归属看个人抽屉与模块 3 */
            /* 同一点会同时出现在「同步」与「复习」两个维度（如 Unit1 语法·虚拟语气 / 虚拟语气），
               按名字末段做签名去重、保留先出现的完整名：同一格不再写出「虚拟语气、虚拟语气」 */
            function weakNames(s) {
                var pre = RP_KP_DIMS.map(function (d) { return d.short + '·'; });
                var seen = {}, out = [];
                (s.weak || []).forEach(function (w) {
                    var n = String(w);
                    pre.forEach(function (p) { if (n.indexOf(p) === 0) n = n.slice(p.length); });
                    var key = n.split('·').pop();
                    if (!n || seen[key]) return;
                    seen[key] = 1; out.push(n);
                });
                return out;
            }
            function rowHtml(s) {
                var wn = weakNames(s);
                var id = rpEsc(s.examNum);
                return '<tr><td class="stu-name">' + starBtn(s.examNum) + '<a href="#m5" data-act="stu" data-id="' + id + '" title="查看该生逐题得分、错因与跟进">' + rpEsc(s.name) + '</a></td>'
                    + '<td class="mono">' + id + '</td>'
                    + '<td class="num">' + rpScoreOf(s.scoreRate) + '</td>'
                    + '<td class="num">' + s.scoreRate + '%</td>'
                    + '<td>' + (wn.length ? wn.map(function (w) { return rpEsc(w); }).join('、') : '<span class="mod-sub">—</span>') + '</td>'
                    + '<td class="stu-ops"><button type="button" class="rp-btn sm" data-act="paper" data-id="' + id + '" title="查看该生整卷答题卡">查看原卷</button>'
                    + '<button type="button" class="rp-btn sm" data-act="stu" data-id="' + id + '" title="查看该生逐题得分、错因与跟进">学生分析</button></td></tr>';
            }
            function table(rows) {
                return '<div class="tbl-wrap"><table class="tbl"><thead><tr>'
                    + '<th>姓名</th><th>学号</th><th class="num">得分<span class="th-sub">满分 ' + rpFullScore() + '</span></th>'
                    + '<th class="num">得分率</th><th>未掌握知识点</th><th class="stu-ops-h">操作</th>'
                    + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
            }
            return bar + table(list.map(rowHtml).join('')) + (SMALL ? smallNote() : '');
        }

        /* 只重画 m4（点星 / 勾「仅看已关注」/ 切「仅看需关注」专用）：整页 paint() 会把模块 2 / 3 里已展开的证据级 details
           （三线明细、知识点明细表、错因矩阵）全部弹回去，与「名单筛选」这个动作无关的界面状态不该被牵连 */
        function paintStu() {
            setHtml('#m5 .mod-aside', t7Aside());
            setHtml('#m5 .mod-b', stuBody());
        }

        /* ══════════════════════ T8 · 学科组对标与共性（模块已拆解，仅留共用取数） ══════════════════════ */
        function t8Gap() {
            return RP_QUESTIONS.map(function (q, i) {
                return { i: i, no: q.no, d: Math.round((RP_BEST.qRates[i] - C.qRates[i]) * 10) / 10 };
            }).filter(function (x) { return x.d > 0; }).sort(function (a, b) { return b.d - a.d; }).slice(0, 3);
        }
        /* 原「学科组对标与共性」模块已拆解，内容按使用时机归位：
             ① 逐题三线图 → 讲评清单顶部图叠加最优班参考线（rpSvgBarLine 的 o.best）
             ② 全部题三线明细 → bestDetailFold()（讲评清单内，证据级折叠）
             ③ 差距最大 3 题 → 一眼概况结论段的题级差距指引（buildConcl）
             ④ 我班独有问题 → ownWeakLine()（保留的诊断归因函数）
             ⑤ 学科组共性薄弱知识点 → kpBody() 明细表「学科组共性」列
             ⑥ 学科组共性错因 → t5QBody() 的「学科组共性错因」判定句
             ⑦ 向最优班学什么 → adviceBody()（教学建议）
           t8BenchmarkBody / t8BestBody 已删除；t8Gap 保留供结论段与教学建议共用 */
        /* t8CommonBody / t8CauseBody / gradeBody 已删除：共性薄弱与共性错因不再单开跨班汇总表，
           分别归入 kpBody() 明细表的「学科组共性」列与 t5QBody() 的共性错因判定句 */

        /* ══════════════════════ 教学建议（原 m9 去重，教师版 m5） ══════════════════════
           ①「优先讲评题」与 m2 清单完全同源（同一份排序、同一组失分），已删除；
           只留 ②知识点补强 ③向最优班学什么（讲法对齐） 与 教师批注——前两者是课堂外的动作，后者是教师自己的一句话 */
        /* ══════════════════════ 向最优班学什么：固定规则生成（系统无生成式模型） ══════════════════════
           学科组只暴露匿名聚合数，系统既不抓取最优班的原始讲评稿、也没有生成能力，
           因此本节不写「调取最优班讲评范例」这类界面做不到的动作，改为四个确定性输入查表拼句：
             ① 本题主错因（rpQCauseRows 首位）                     → 讲评落点（BEST_FOCUS，错因字典 6 条）
             ② 题型 q.type（obj 客观 / sub 主观）                 → 动作载体（按选项讲 / 按评分点讲）
             ③ g = 本班本题得分率 − 学科组本题得分率（行）          → 讲法取向（BEST_LV）
                g < 0                    判据层：连学科组都没跟上，问题在判据怎么讲
                0 ≤ g < meanGap(3pp)     执行层：判据对得上，问题在课堂落实
                g ≥ meanGap(3pp)         熟练层：已高于学科组，问题在速度与稳定
             ④ 本题得分率绝对值（列，与讲评清单同一套分档）          → 课堂用量（BEST_ACT 的列）
                &lt; 50%                    低于半数：整题重讲 10 分钟
                50% – 讲评线 UI.thr      半题短讲 5 分钟（讲评线默认 70%，随讲评线控件联动）
                ≥ 讲评线                  只讲错项 3 分钟 / 换限时训练
           输出逐题一卡、逐条分行：标题行（题号 + 档位标签 + 题型载体）+ 主错因 / 讲评落点 / 课堂动作（含当堂检测）各占一行，
           全部取自下表，无自由生成文本；不再用「；」把四条数据拼成一段长句。
           入选门槛：d = 最优班 − 本班 ≥ RP_CONFIG.bestGap(8pp)，按 d 降序最多 3 题；
           不足 3 题按实际条数给、0 题给空态，不凑数、不降门槛（8pp 与 QT-01 同一阈值）；
           不重列 pp 差——数值已在模块 2 的图与模块 1 的结论句里给过，这里再贴一遍就是第三份同值数据 */
        /* 错因 → 讲评落点：字典本体在 report-data.js（RP_BEST_FOCUS），本页（错因结构分析 / 向最优班学什么）
           引用同一份——同一错因必须是同一句判据，否则组长进班听的课与教师手上的清单对不上；
           年级报告按需求只呈数据与结论、不出教学建议，不再引用该字典 */
        var BEST_FOCUS = RP_BEST_FOCUS;
        /* 动作表：行 = 与学科组的关系（judge / run / fluent），列 = 本班本题得分率档（low / mid / high）
           low = &lt; 50%（与讲评清单「低于 50% 全班重讲」同一口径）
           mid = 50% – 讲评线 UI.thr；high = ≥ 讲评线（默认 70%，随讲评线控件联动）
           每格一句「课堂动作 + 当堂检测」，不区分题型（载体由渲染时按 q.type 加前缀） */
        var BEST_ACT = {
            judge: {
                low: '整题重讲 10 分钟：按落点重建判据 → 用本题最高错误项演示误判 → 同知识点变式当堂做；检测：2 题同类变式，追平最优班本题得分率才算过关',
                mid: '半题重讲 5 分钟：把判据讲到能被复述 → 再放最高错误项让学生自己指出漏了哪一步；检测：当堂 1 题变式，次日抽查 5 人',
                high: '判据已不是问题：3 分钟只讲本题最高错误项，问清哪一步被判据之外的因素跳过；检测：课后同类 3 题，下次课前报正确率'
            },
            run: {
                low: '整题重讲 10 分钟：判据不换，把本题拆成三步让学生逐句复述（落实问题，不是讲法问题）；检测：2 题变式，追平最优班本题得分率才算过关',
                mid: '半题短讲 5 分钟：判据复述一次 → 最高错误项当堂订正；检测：当堂 1 题 + 课后 3 题',
                high: '3 分钟只讲最高错误项：让学生说清漏掉的那一步；检测：课后 3 题，次日抽查 5 人'
            },
            fluent: {
                low: '得分率偏低却已高于学科组（本班特有问题）：整题重讲 10 分钟，只针对本班独有的误判路径，不铺开全题；检测：2 题变式，看本班进阶人数',
                mid: '半题短讲 5 分钟：只点本班独有的错法，其余不展开；检测：当堂 1 题 + 课后 3 题',
                high: '讲法不改，换限时训练：同类题 6 题 / 8 分钟，只报正确率；检测：下次课前 5 分钟对账'
            }
        };
        var BEST_LV = { judge: '判据未建立', run: '执行率不足', fluent: '熟练度不足' };
        function bestLearnGap() {
            return RP_QUESTIONS.map(function (q, i) {
                return { i: i, no: q.no, d: Math.round((RP_BEST.qRates[i] - C.qRates[i]) * 10) / 10 };
            }).filter(function (x) { return x.d >= RP_CONFIG.bestGap; })
                .sort(function (a, b) { return b.d - a.d; }).slice(0, 3);
        }
        function bestLearnLevel(g) {
            if (g < 0) return 'judge';
            if (g < RP_CONFIG.meanGap) return 'run';
            return 'fluent';
        }
        /* 列：本题得分率绝对档，与讲评清单同一套阈值（50% / 讲评线），不另立一套 */
        function bestLearnDose(rate) {
            if (rate < 50) return 'low';
            if (rate < UI.thr) return 'mid';
            return 'high';
        }
        function bestLearnHtml() {
            if (SMALL) return '';
            var gap = bestLearnGap();
            if (!gap.length) {
                return '<h5 class="sub-h rp-mt">向最优班学什么（讲法对齐 · 按题，不分维度）</h5>'
                    + '<div class="gray-off">本次没有单题落后最优班 ≥ ' + RP_CONFIG.bestGap
                    + 'pp 的题，不需要按题对齐讲法；逐题差距仍可在模块 2 的三线明细里核对。</div>';
            }
            var li = gap.map(function (x) {
                var rows = rpQCauseRows(CLS, x.i), main = rows[0];
                var g = Math.round((C.qRates[x.i] - RP_GROUP.qRates[x.i]) * 10) / 10;
                var lv = bestLearnLevel(g);
                var dose = bestLearnDose(C.qRates[x.i]);
                var q = RP_QUESTIONS[x.i];
                var focus = (main && BEST_FOCUS[main.id]) || '先定位误判的那一步，再把正确顺序完整走一遍';
                /* 每条数据独立成行：标题行放题号 + 档位 + 题型载体，主错因 / 讲评落点 / 课堂动作各一行（标签 + 值） */
                return '<li class="bl-item">'
                    + '<div class="bl-hd"><b>第 ' + x.no + ' 题</b>'
                    + '<span class="tag-flag gray">' + BEST_LV[lv] + '</span>'
                    + '<span class="tag-flag">' + (q.type === 'obj' ? '客观题·按选项' : '主观题·按评分点') + '</span></div>'
                    + (main ? '<div class="bl-line"><span class="bl-k">主错因</span><span class="bl-v">' + rpEsc(main.n) + ' <b>' + main.cnt + '</b> 人</span></div>' : '')
                    + '<div class="bl-line"><span class="bl-k">讲评落点</span><span class="bl-v">' + focus + '</span></div>'
                    + '<div class="bl-line"><span class="bl-k">课堂动作</span><span class="bl-v">' + BEST_ACT[lv][dose] + '。</span></div>'
                    + '</li>';
            }).join('');
            return '<h5 class="sub-h rp-mt">向最优班学什么（讲法对齐 · 按题，不分维度）</h5><ol class="rp-ol bl-ol">' + li + '</ol>'
                + '<div class="mod-sub rp-mt">命中 ' + gap.length + ' 题（门槛 ≥ ' + RP_CONFIG.bestGap
                + 'pp，按差距降序最多 3 题，不足不凑数）；每条均由固定规则表拼出——主错因定落点、题型定讲法载体、本班与学科组的关系定档位、本题得分率定课堂用量，不抓取最优班讲评稿。</div>';
        }
        function adviceBody() {
            var D = rpDim(UI.kpDim);
            var weak = rpKpsOfDim(UI.kpDim).map(function (k) { return { n: k.n, v: C.kpRates[k.id], gv: RP_GROUP.kpRates[k.id] }; })
                .sort(function (a, b) { return a.v - b.v; }).slice(0, 2);
            var seg2 = weak.map(function (w) {
                var common = rpCommonWeak(UI.kpDim).some(function (x) { return x.n === w.n && x.hit; });
                return '<li><b>' + rpEsc(w.n) + '</b>（本班 ' + w.v + '% / 学科组 ' + w.gv + '%）：'
                    + (rpKpLevel(w.v) === 'none'
                        ? '未掌握（&lt; ' + RP_CONFIG.kp.weak + '%），先用 2 课时重建判据（规则归纳 → 对比错例 → 变式检测），不要直接刷题。'
                        : (rpKpLevel(w.v) === 'general'
                            ? '处于一般带（' + RP_CONFIG.kp.weak + '–' + RP_CONFIG.kp.master + '%），随堂 5 分钟专项 + 课后 6 题巩固即可。'
                            : '已在掌握线（≥ ' + RP_CONFIG.kp.master + '%）之上，不必再占课时，可留作对照。'))
                    + (common ? ' <span class="tag-flag gray">学科组共性薄弱，可等学科组统一补强，不必单独加码</span>' : '')
                    + '</li>';
            }).join('');
            var saved = '';
            try { saved = sessionStorage.getItem('rp-note-' + RP_PARAMS.hw + '-' + CLS) || ''; } catch (e) { }
            /* dim-line（知识点维度提示说明）已按需求取消，教学建议直接从两栏开始 */
            return '<div class="rp-cols eq"><div>'
                + '<h5 class="sub-h">知识点补强建议（' + rpEsc(D.n) + '）</h5><ol class="rp-ol">' + seg2 + '</ol>'
                + bestLearnHtml() + '</div><div>'
                + '<h5 class="sub-h">教师批注（随导出一起输出）</h5>'
                + '<textarea class="rp-ta no-print" id="rp-note" placeholder="例：本次讲评先做第 6、11 题，低分段名单周一面批…">' + rpEsc(saved) + '</textarea>'
                + '<div class="rp-row rp-mt no-print"><button class="rp-btn primary" data-act="save-note">保存批注</button>'
                + '<button class="rp-btn" data-act="print">导出报告</button></div></div></div>';
        }

        /* ══════════════════════ 页面装配 ══════════════════════ */
        /* ══════════════════════ 页面装配 ══════════════════════ */
        /* ══════════════════════ 页面装配 ══════════════════════ */
        /* 「只看需讲评题」开关：与图表下方图例同行（置于图例行右侧、明细表上方），不再占模块标题栏 */
        function onlySwitch() {
            return '<span class="switch' + (UI.onlyLect ? ' on' : '') + '" data-act="only" role="switch" aria-checked="' + UI.onlyLect + '" tabindex="0">'
                + '<span class="track"></span>只看需讲评题</span>';
        }
        /* 教师版 6 模块装配（模块 1 为位置与分布，模块 6 为课后动作） */
        function teacherHtml() {
            /* 教师版 6 个模块＝教师的工作顺序（课前 → 课中 → 课后）：
               ①这次什么水平 ②讲哪几题 ③哪些知识点弱 ④错因结构如何 ⑤谁要跟进 ⑥课后动作
               原「学科组对标与共性」已拆解归位：对标图 → 模块 2，共性判定 → 模块 3 / 4，向最优班学 → 模块 6
               模块不再套折叠卡：同一结论只在一处出现，重复的整块删除或并入上游 */
            return mod('m1', '1', '一眼概况', '', t1Body(), {
                prd: 'CR-01', help: conclHelp()
            })
                + mod('m2', '2', '讲评清单', t6Aside(false), lectBody(), {
                    prd: 'CR-06', help: rpHelp('讲评清单来源与口径', [
                        ['一块模块两件事', '顶部图给全题得分率与阈值线（看走势），下方一张整合表把全部题三线对标与讲评清单合并（看动作）：所有可见题共用连续顺序，需讲评行另有来源与学生名单；取消勾选「仅显示需讲解」后达标题也进入同一顺序并可排序；两者同一套数据，不另设逐题明细页签与三线明细折叠'],
                        ['整合表列', '顺序（拖动把手 + 讲评序号）/ 题号 / 题型（独立列，位于题号后）/ 典型错误（AI 汇总，仅主观题）/ 优秀作答（AI 汇总，仅主观题）/ 本班均分（均分 / 满分 分）/ 得分率（本班）/ 最优班 / 学科组 / 与最优班 / 与学科组 / 做错人数 / 判定（仅学生标记 / 教师标记 / 低于讲评阈值三类标签，其余留空）；原「题干摘要」列已取消；原「展开全部 N 题三线明细」折叠已并入本表，不再单独存在；失分（占比）列已取消'],
                        ['AI 汇总两列', '仅主观题输出，客观题两列显示占位「—」：①【典型错误】按占本题错答人次比例降序展示前 2 条（红百分比 + 错误点），超出显「另有 N 类错误」；每条下附对应做错学生名单（最多 4 人，超出显「+N」，全文挂 title）；②【优秀作答】本题不同解法逐行列出（解法标签绿=解法一 / 蓝=解法二 + 作答要点），最多 2 种，超出显「另有 N 种解法」；每个解法附做对的学生名单（做对且非异常卷的高分段学生，与「学生名单」同一份花名册）；正文每条限两行省略、悬停看完整汇总；两列均为阅读列，不参与表头排序，纸面展开全文'],
                        ['作答与评分理由弹窗', '典型错误与优秀作答里的学生姓名可点：打开弹窗左侧为作答图片（确定性演示样张），右侧为智批结论与依据——做错学生看「学生作答与错因」（得分判定 + 错因 + 错因判据 + 分析要点），做对学生看「学生作答与评分理由」（满分判定 + 评分依据 + 得分要点）；同一组名单内支持上一人 / 下一人切换，弹窗内名单与正文使用同一份花名册，不出现名单外的名字'],
                        ['仅显示需讲解', '表顶部复选框，默认勾选：只列需讲评行；取消勾选后全部题可见，需讲评行与达标题按同一顺序排列，所有题都有连续序号与拖动把手；达标题仍保留灰底、判定列留空，筛选状态随打印 / 导出输出'],
                        ['讲评来源（三源并行）', '① 学生端标记（学生自己点「没懂 / 需讲评」）② 教师端标记（批改时标记）③ 班级得分率 &lt; 讲评阈值（默认 ' + RP_CONFIG.lecture + '%）；三种来源取并集，且逐条并行显示——同一题可以既低于阈值又被教师标记，不再只留优先级最高那一条。人工标记为实线色块（学生蓝 / 教师紫），算法判定为灰色虚线块，一眼可区分是谁的判断'],
                        ['学生标记名单', '学生标记是逐人行为，题级标记只是汇总；点「学生标记 N 人」展开本题名单，只列姓名、不附任何文字说明——本题做错为浅底，做对但仍标记为暖黄（靠猜 / 没把握，最该点名），含义见气泡；点姓名打开弹窗看该生本题作答图片与评分理由（做对）/ 错因分析（做错），同题名单内可上一人 / 下一人切换；领导视角只给人数、不下钻姓名'],
                        ['讲评顺序', '默认按本班得分率升序（低 → 高）排列，最弱题在最上，同率按题号升序；点表头可排序列（两列 AI 汇总列不参与排序）可按该列排序（同列再点切升 / 降序），当前排序列高亮并显 ▲ / ▼；点「顺序」列回到默认；底部整合表的顺序号即当前讲评顺序'],
                        ['拖动排序', '全部可见题（含无需讲答题）都可按住左侧把手上下拖，行随指针换位、顺序号实时跟着重编，松手落定（鼠标、笔、手指同一套；不可拖的区域只有把手，不影响行内选字与名单点击）。键盘等价：聚焦把手后按 ↑ ↓ 逐位移动。手动顺序只改先后，不改任何来源徽标与需讲评判定；整单存本浏览器（sessionStorage），刷新后仍生效，右上「恢复默认排序」一键回默认'],
                        ['不下钻', '清单行不做行内下钻（「看明细」已取消）：本模块只回答讲哪几题、按什么顺序；逐题错因与做错学生名单在模块 4「错因结构分析」的逐题错因卡内查看'],
                        ['阈值可调', '模块右上讲评阈值 20–95 步长 5，改完图表、清单与「一眼概况」的讲评结论实时重算'],
                        ['最优班参考线', '顶部图在本班柱、学科组均线与阈值线之外，叠加学科组最优班（匿名）得分率实线：选题时直接看到与最优班的差距，不再另开对标模块。整合表中落后学科组最优班 ≥ ' + RP_CONFIG.bestGap + 'pp 的行高亮；最优班匿名，不展示班名与教师名，全部题的三线数值并入下方整合表'],
                        ['权限红线', '只给本班、学科组聚合与匿名最优班，不列其他班的班名、教师名与明细数据'],
                        ['小样本', '有效样本 &lt; ' + RP_CONFIG.smallSample + ' 时不画最优班线、不给与最优班的差距结论，整合表隐藏「最优班 / 与最优班」两列']
                    ])
                })
                + mod('m3', '3', '知识点分析', kpDimAside(), kpBody(), {
                    prd: 'CR-04', help: rpHelp('知识点分析口径', [
                        ['知识点维度', '一个学科的知识点分多个维度（同步 / 复习），维度并列、各维度独立统计，不跨维度合并、不跨维度排名；切换维度只换视图，不改变任何比率口径，教学建议同步重算'],
                        ['掌握分级', '四档：优秀 ≥ ' + RP_CONFIG.kp.excellent + '% · 掌握 ' + RP_CONFIG.kp.master + '–' + RP_CONFIG.kp.excellent + '% · 一般 ' + RP_CONFIG.kp.weak + '–' + RP_CONFIG.kp.master + '% · 未掌握 &lt; ' + RP_CONFIG.kp.weak + '%（边界值归上档）；未掌握人数取关联题中得分率最低一题的做错人数（题目级近似）'],
                        ['知识点明细表', '图表下方折叠（标题「展开知识点明细」）：知识点（表头固定显示「知识点」）/ 本班 / 学科组 / 差值 / 未掌握人数 / 掌握程度 / 学科组共性 / 关联题号（末列）。默认收起；点关联题号会在模块 4 展开并定位到对应题目的错因卡'],
                        ['表头排序', '本班 / 学科组 / 差值 / 未掌握人数四列表头可点做单列排序：本班 / 学科组 / 差值首次点击升序（最弱 / 落后最多在前），未掌握人数首次点击降序（人多在前）；同列再点切升 / 降序；当前排序列高亮并显 ▲ / ▼，其余列显 ⇅；默认按本班掌握率升序；排序只改明细表行顺序，条形图与「最弱知识点」结论仍按本班掌握率升序'],
                        ['学科组共性列', '命中学科组共性薄弱的知识点打「共性薄弱」，并在其右侧并排给「未达掌握线 N / M 班」行内小字（标签与小字同一行水平居中对齐）'],
                        ['未达掌握线班数 N', '该知识点上学科组内掌握率 &lt; 掌握线 ' + RP_CONFIG.kp.master + '% 的班级数——「一般」（' + RP_CONFIG.kp.weak + '–' + RP_CONFIG.kp.master + '%）与「未掌握」（&lt; ' + RP_CONFIG.kp.weak + '%）两档都计入，不是只数「未掌握」档'],
                        ['参与班数 M 与覆盖率', 'M 为已批阅且非小样本的班级数（有效样本 &lt; ' + RP_CONFIG.smallSample + ' 的班不计入），覆盖率 = N / M；命中条件为学科组掌握率 &lt; ' + RP_CONFIG.kp.master + '% <b>或</b> 覆盖率 ≥ ' + Math.round(RP_CONFIG.commonWeakCover * 100) + '%，具体命中哪一条见标签气泡'],
                        ['动作层级', '共性问题跟随学科组统一补强，不归责到班'],
                        ['小样本', '有效样本 &lt; ' + RP_CONFIG.smallSample + ' 时不参与班际薄弱覆盖统计；本班知识点掌握率与学科组共性列仍照常输出']
                    ])
                })
                + mod('m4', '4', '错因结构分析', '', t5Body(false), {
                    prd: 'CR-05', help: rpHelp('错因结构分析口径', [
                        ['模块结构', '① 班级错因结构 × 学科组对照（人次占比、人次、人数、涉及题数）；② 错因 × 题目分布矩阵（默认折叠，单元格 = 该题该错因人次，行合计 = 该错因总人次，点数字展开该题）；③ 逐题错因卡（错因构成堆叠条 + 做错学生按错因分组）；错因按题目聚合，不设知识点维度'],
                        ['表头排序', '① 错因对照表除「错因」外六列（本班人次占比 / 学科组人次占比 / 差值 / 人次 / 人数 / 涉及题数）表头可点做单列排序：首次点击降序，同列再点切升 / 降序；当前排序列高亮并显 ▲ / ▼，其余列显 ⇅；默认按人次降序（首要错因在上）；排序只改①表行顺序，环形图、矩阵与逐题错因卡不变'],
                        ['题号联动', '模块 3 知识点明细表中的关联题号、本模块错因对照表中的涉及题号与矩阵人次数字，都会展开并定位到对应题目的错因卡'],
                        ['错因归属', '错因先落到题（每题一组错因权重），再落到做错该题的学生；人次 = 学生 × 题目；只统计人次与占比，不做错因失分拆分'],
                        ['学生作答与错因', '逐题错因卡「本班错误名单」列点学生姓名，打开学生作答与错因弹窗：左侧为该生本题作答样张图，右侧为智批判定、错因、判据与分析要点，可上一人 / 下一人切换；弹窗右上「典型错误」可标记 / 取消该生（按「题号 + 学生」记在本机，与讲评课件的典型错误标记同一份存储），已标记学生的做错学生标签在姓名旁显示红色警示小图标；作答图为演示样张（确定性生成），非真实扫描件'],
                        ['对账', '错因归属同一份结果：Σ 各生错题数 = Σ 各题做错人次 = 班级错因人次；人次占比 = 该错因人次 ÷ 全部错因人次（本班、学科组各自归一）'],
                        ['学科组口径', '学科组为各已批阅班同一模型叠加；人数 = 做错该题且归为该错因的学生数；人次与人数为演示派生值【演示】'],
                        ['按学生视图', '在学生维度看错因已移入模块 5：点「学生名单」里的姓名或【学生分析】，右侧抽屉给该生逐题错因与「共性 / 个别」判定'],
                        ['数据范围', '错因只对「大模型智批」的题目有数据；仅判分、未接入大模型智批的题目不计入错因统计【演示】'],
                        ['共性错因', '模块顶部对照学科组首要错因的人次、占比与涉及知识点，并列出本班同错因人次；只做事实对照，不给补强指令'],
                        ['小样本', '有效样本 &lt; ' + RP_CONFIG.smallSample + ' 时错因结构、学科组对照与共性错因判定照常输出（不依赖位次与显著性）']
                    ])
                })
                + mod('m5', '5', '学生名单', t7Aside(), stuBody(), {
                    prd: 'CR-07', help: rpHelp('预警规则与个人下钻', [
                        ['本次低分', '本次得分率 ≤ 60%（单次作业口径，不看历史）—— 已启用'],
                        ['本次答题异常', '未答 ≥ 2 题 —— 已启用'],
                        ['名单六列', '姓名 / 学号 / 得分（= 得分率 × 卷面满分，表头小字标满分）/ 得分率 / 未掌握知识点 / 操作；名单只有一张表，不再拆分首屏与折叠块'],
                        ['仅看需关注', '表顶复选框，默认勾选：只列命中预警规则的学生；取消勾选后显示全班名单（按得分率升序）；纸面不打印复选框，纸面按当前勾选态输出'],
                        ['操作列', '【查看原卷】开大弹窗看该生整卷答题卡（逐题作答样张：错题标错因、对题标满分），【学生分析】同点姓名，开右侧个人下钻抽屉'],
                        ['个人下钻', '点姓名弹右侧抽屉：该生错因结构 vs 本班（个人特征错因 / 班级共性错因）+ 逐题复因与「随班讲评 / 单独订正」判定；不下钻到其他学生'],
                        ['跟进状态', '未跟进 / 跟进中（三项中已勾 1~2 项）/ 已闭环（三项全部勾选）；状态由按钮实时推导并保存于浏览器【演示】'],
                        ['关注标记', '姓名前的 ☆ / 🌟 由教师手动圈定，与「跟进三项」是两套状态：关注跨次作业持续，跟进只对本次作业；点星切换，仅本浏览器保存【演示】'],
                        ['仅看已关注', '模块头复选框（纸面不打印）：勾选后名单只留已关注的学生，括号内为已关注人数；只筛名单，不改排序；无人被关注时给空态提示'],
                        ['排名', '小样本时班级 / 学科组排名统一显示「—」']
                    ])
                })
                + mod('m6', '6', '教学建议', kpDimAside(), adviceBody(), {
                    prd: 'CR-09', help: rpHelp('建议范围与批注', [
                        ['为什么没有「优先讲评题」', '该列表与模块 2 讲评清单同源（同一份得分率升序排序），已在模块 2 直接给出，此处不重复'],
                        ['知识点补强', '当前维度内掌握率最低 2 个：未掌握（&lt; ' + RP_CONFIG.kp.weak + '%）建议 2 课时重建判据（规则归纳 → 对比错例 → 变式检测）；一般带（' + RP_CONFIG.kp.weak + '–' + RP_CONFIG.kp.master + '%）随堂 5 分钟专项 + 课后 6 题；已在掌握线（≥ ' + RP_CONFIG.kp.master + '%）之上不占课时；命中学科组共性时提示可等学科组统一补强'],
                        ['向最优班学什么', '固定规则生成，不做生成式文本：入选门槛 d = 最优班 − 本班 ≥ ' + RP_CONFIG.bestGap + 'pp，按 d 降序最多 3 题，不足不凑数、0 题给空态；每条由四个输入查表拼成、逐条分行——① 主错因（错因字典 6 条）定讲评落点；② 题型定载体（客观题按选项讲 / 主观题按评分点讲）；③ 本班与学科组的关系定档位（落后学科组 → 判据未建立 / 持平 0–' + RP_CONFIG.meanGap + 'pp → 执行率不足 / 高于学科组 → 熟练度不足）；④ 本题得分率定课堂用量（&lt; 50% 整题重讲 10 分钟 / 50%–讲评线 ' + UI.thr + '% 半题短讲 5 分钟 / ≥ 讲评线 只讲错项或改限时）；不调取最优班讲评稿（学科组只暴露匿名聚合数），不重列 pp 差'],
                        ['小样本', '有效样本 &lt; ' + RP_CONFIG.smallSample + ' 时不输出「向最优班学什么」'],
                        ['教师批注', '保存在浏览器 sessionStorage，随导出一起输出【演示】']
                    ])
                });
        }
        /* ══════════════════════ 组长管理条（班级页两个角色的唯一差异） ══════════════════════
           组长在班级页做的是教学判断，与教师完全同构；管理侧只留一行上下文：
           本班在学科组的位次、与学科组均差、是否列入重点督导，外加去年级报告的入口。
           督导判定与年级报告 m2 排名表同一规则（末两位 → 重点督导），不另立第二套阈值；
           年级整体、班级对比、四象限矩阵统一在年级报告看，本页不再展开第二套管理模块 */
        function leadBar() {
            var dMean = SMALL ? null : r1(M.mean - G.mean);
            var watch = !SMALL && RK.rank >= RK.total - 1;
            return '<div class="lead-brief one"><div class="lb-row">'
                + '<span class="lb-k">管理视角</span>'
                + '<span class="lb-v">'
                + (SMALL
                    ? '有效样本 <b>' + M.valid + '</b> 人，低于小样本线，位次与督导判定不可用'
                    : '学科组第 <b>' + RK.rank + ' / ' + RK.total + '</b> 班 · 与学科组均差 <b>' + rpPp(dMean) + '</b> · '
                        + (watch ? '<span class="lb-warn">列入重点督导</span>' : '<span class="lb-ok">无需专项督导</span>'))
                + '</span>'
                + '<a class="lb-go no-print" href="grade-report.html?role=leader" data-act="to-grade">看年级整体与班级对比 →</a>'
                + '</div></div>';
        }
        /* 锚点：两个角色同一份 6 模块，编号与模块头一致（组长不再有第二套编号） */
        function anchors() {
            return [
                { id: 'm1', no: '1', name: '一眼概况' },
                { id: 'm2', no: '2', name: '讲评清单' },
                { id: 'm3', no: '3', name: '知识点分析' },
                { id: 'm4', no: '4', name: '错因结构分析' },
                { id: 'm5', no: '5', name: '学生名单' },
                { id: 'm6', no: '6', name: '教学建议' }
            ];
        }
        function setHtml(sel, html) {
            var el = document.querySelector(sel);
            if (el) el.innerHTML = html;
        }
        /* 模组重绘时保留折叠区（知识点明细 / 错因×题目矩阵）的展开态：先记住当前打开哪些 details，重绘后恢复，
           表头排序、切维度、改阈值等重绘不再把已展开的证据明细收起 */
        function setHtmlKeepFold(sel, html) {
            var el = document.querySelector(sel);
            if (!el) return;
            var open = Array.prototype.map.call(el.querySelectorAll('details.rp-fold'), function (d) { return d.open; });
            el.innerHTML = html;
            Array.prototype.forEach.call(el.querySelectorAll('details.rp-fold'), function (d, i) { if (open[i]) d.open = true; });
        }
        /* ── 模块重绘：教师版 6 个模块均常驻可见，不再有模块卡展开态 ──
           重绘只改对应模块的 .mod-b / .mod-aside，不清空其他模块的滚动位置与教师批注 */
        function saveLectOrder() { try { sessionStorage.setItem('rp-lectorder-' + RP_PARAMS.hw, JSON.stringify(UI.lectOrder)); } catch (e) { } }
        /* ── 讲评顺序拖动 ──
           不用 HTML5 dragstart：它在触摸端不触发；pointer 事件一套代码同时覆盖鼠标、笔与手指。
           只认左侧手柄（行内还要选文字、点名单，整行可拖会抢事件），拖动时直接移动节点并实时改写序号，
           松手才把整单题号写入 UI.lectOrder（只改先后，不改来源徽标与需讲评判定）。 */
        var LECT_DRAG = null;
        function lectRows(box) {
            /* 所有可见题都参与排序与重编号，包含取消筛选后出现的达标题 */
            return Array.prototype.filter.call(box.children, function (x) {
                return x.nodeType === 1 && x.classList.contains('lect-item');
            });
        }
        function renumberLect(box) {
            lectRows(box).forEach(function (el, ix) {
                var n = el.querySelector('.li-ix');
                if (n) n.textContent = ix + 1;
            });
        }
        function commitLectOrder(box, keepNo) {
            var visibleOrder = lectRows(box).map(function (el) { return el.dataset.no; });
            if (visibleOrder.length === RP_QUESTIONS.length) {
                UI.lectOrder = visibleOrder;
            } else {
                /* 筛选态只调整可见题相对顺序，隐藏的达标题保留在原位置，重新全显后不丢失 */
                var fullOrder = lectureAllOrder().map(function (i) { return RP_QUESTIONS[i].no; });
                var visibleSet = {}, at = 0;
                visibleOrder.forEach(function (no) { visibleSet[no] = 1; });
                UI.lectOrder = fullOrder.map(function (no) {
                    return visibleSet[no] ? visibleOrder[at++] : no;
                });
            }
            UI.lectSort = null;          /* 手动拖动覆盖表头排序 */
            saveLectOrder();
            paint();
            /* 键盘调序后重绘会把焦点抽走：把焦点还给同一题的手柄，可连按继续调 */
            if (keepNo) {
                var h = document.querySelector('#m2 .lect-item[data-no="' + keepNo + '"] .li-drag');
                if (h) h.focus();
            }
            rpToast('讲评顺序已更新（序号从 1 起）；只改先后，不改来源徽标与需讲评判定');
        }
        function saveFollow() { try { sessionStorage.setItem('rp-follow-' + RP_PARAMS.hw + '-' + CLS, JSON.stringify(UI_FOLLOW)); } catch (e) { } }
        function jumpToDrill() {
            var el = document.querySelector('#m2 .drill');
            if (!el) return;
            /* 条件定位：只有下钻顶部被 sticky 顶栏 + 锚点导航遮住、或还在视口之下时才滚动，
               避免每次点击都跳动；行内展开后大多数情况下不需要滚动 */
            var topOffset = 96;
            var r = el.getBoundingClientRect();
            if (r.top < topOffset || r.top > window.innerHeight - 60) {
                window.scrollTo({ top: window.pageYOffset + r.top - topOffset, behavior: 'smooth' });
            }
        }
        function paint() {
            setHtml('#m1 .mod-b', t1Body());
            setHtml('#m2 .mod-aside', t6Aside(false));
            setHtml('#m2 .mod-b', lectBody());
            setHtmlKeepFold('#m3 .mod-b', kpBody());
            setHtmlKeepFold('#m4 .mod-b', t5Body(false));
            setHtml('#m5 .mod-aside', t7Aside());
            setHtml('#m5 .mod-b', stuBody());
            setHtml('#m6 .mod-b', adviceBody());
        }
        /* 错因结构分析单独重绘（展开题卡不重绘其他模块，避免整页跳动与滚动位置丢失） */
        function paintM5() {
            setHtmlKeepFold('#m4 .mod-b', t5Body(false));
        }
        /* 学生个人下钻（原 m5 按学生视图）：右侧抽屉，不再占一个双视图模块 */
        function openStu(id) {
            var map = rpQCauseMap(CLS);
            if (!map) { rpToast('本次作业无错因数据，无法查看个人错因明细', true); return; }
            UI.m5Stu = id;
            rpDrawer('学生个人分析', m5StuDetail(map, rpCauseStats(CLS)), '逐题得分 + 错因与班级主错因对照', { export: true });
        }
        /* 抽屉里的跟进勾选：只重绘抽屉内容，保留滚动位置（面板宽度由 RP_DR_W 自维持） */
        function refreshStuDrawer(id) {
            var drawer = document.getElementById('rp-drawer');
            if (!drawer || UI.m5Stu !== id) return;
            var map = rpQCauseMap(CLS);
            if (!map) return;
            var old = drawer.querySelector('.dr-b'), top = old ? old.scrollTop : 0;
            rpDrawer('学生个人分析', m5StuDetail(map, rpCauseStats(CLS)), '逐题得分 + 错因与班级主错因对照', { export: true });
            var now = document.querySelector('#rp-drawer .dr-b');
            if (now) now.scrollTop = top;
        }
        /* ── 查看原卷：学生整卷答题卡大弹窗 ──
           整卷 = 本次作业全部题目逐题作答样张：错题取智批作答样张（rpStuQDetail），
           对题给满分作答样张（paperFullSvg，与错题样张同一套卷面语言）；
           与【学生分析】抽屉职责分开：大弹窗只看整卷卷面，不重复错因表格 */
        var PAPER_STU = '';
        function paperFullSvg(stu, q) {
            var w = 560, h = 420;
            var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">';
            s += '<rect width="' + w + '" height="' + h + '" fill="#fffdf8"/>';
            s += '<rect x="8" y="8" width="' + (w - 16) + '" height="' + (h - 16) + '" fill="none" stroke="#d9d2c3" stroke-width="1.5"/>';
            var subj = (typeof RP_HW !== 'undefined' && RP_HW && RP_HW.subject) ? rpEsc(RP_HW.subject) + ' ' : '';
            s += '<text x="24" y="36" font-size="14" font-weight="700" fill="#334155" font-family="Microsoft YaHei, sans-serif">进步中学 ' + subj + '单元检测答题卡</text>';
            s += '<text x="24" y="56" font-size="11.5" fill="#64748b" font-family="Microsoft YaHei, sans-serif">' + rpEsc(CLS) + ' 班　姓名：' + rpEsc(stu.name) + '　学号：' + rpEsc(stu.examNum) + '</text>';
            s += '<line x1="20" y1="66" x2="' + (w - 20) + '" y2="66" stroke="#e2dccf" stroke-width="1"/>';
            s += '<text x="' + (w - 24) + '" y="34" font-size="10" fill="#c4b8a5" text-anchor="end" font-family="Microsoft YaHei, sans-serif">演示样张</text>';
            s += '<text x="24" y="88" font-size="12" font-weight="700" fill="#1e293b" font-family="Microsoft YaHei, sans-serif">第 ' + q.no + ' 题 · ' + (q.type === 'obj' ? '客观题' : '主观题') + ' · ' + q.score + ' 分</text>';
            if (q.type === 'obj') {
                s += '<text x="24" y="106" font-size="11" fill="#475569" font-family="Microsoft YaHei, sans-serif">' + rpEsc(q.stem.slice(0, 34) + (q.stem.length > 34 ? '…' : '')) + '</text>';
                ['A', 'B', 'C', 'D'].forEach(function (k, ix) {
                    var x = 40 + ix * 120, y = 150;
                    var chosen = q.correct === k;
                    s += '<rect x="' + x + '" y="' + y + '" width="92" height="30" rx="4" fill="' + (chosen ? '#dcfce7' : '#ffffff') + '" stroke="' + (chosen ? '#16a34a' : '#cbd5e1') + '" stroke-width="1.4"/>';
                    s += '<text x="' + (x + 18) + '" y="' + (y + 20) + '" font-size="13" font-weight="700" fill="' + (chosen ? '#15803d' : '#475569') + '" font-family="Arial, sans-serif">' + k + '</text>';
                    s += '<circle cx="' + (x + 52) + '" cy="' + (y + 15) + '" r="5" fill="' + (chosen ? '#16a34a' : 'none') + '" stroke="' + (chosen ? '#16a34a' : '#94a3b8') + '" stroke-width="1.3"/>';
                    if (chosen) s += '<text x="' + (x + 70) + '" y="' + (y + 20) + '" font-size="11" fill="#16a34a" font-family="Arial, sans-serif">✓</text>';
                });
                s += '<text x="' + (w - 34) + '" y="158" font-size="26" fill="#16a34a" text-anchor="end" font-family="Arial, sans-serif">✓</text>';
                s += '<line x1="40" y1="190" x2="' + (w - 40) + '" y2="190" stroke="#e5e7eb" stroke-width="1"/>';
                s += '<text x="40" y="214" font-size="11" fill="#64748b" font-family="Microsoft YaHei, sans-serif">批改批注：作答正确，选 ' + q.correct + '，满分</text>';
                s += '<text x="' + (w - 40) + '" y="248" font-size="22" font-weight="700" fill="#16a34a" text-anchor="end" font-family="Arial, sans-serif">' + q.score + ' / ' + q.score + '</text>';
            } else {
                var lines = RP_MOCK_SUB[q.no] || ['（作答内容略）'];
                var y0 = 128;
                for (var i = 0; i < 7; i++) {
                    var ly = y0 + i * 30;
                    s += '<line x1="34" y1="' + ly + '" x2="' + (w - 34) + '" y2="' + ly + '" stroke="#d8d2c6" stroke-width="1"/>';
                    if (i < lines.length) {
                        var txt = lines[i].length > 46 ? lines[i].slice(0, 46) + '…' : lines[i];
                        s += '<text x="42" y="' + (ly - 7) + '" font-size="16" fill="#1e3a5f" font-family="KaiTi, STKaiti, Microsoft YaHei, cursive">' + rpEsc(txt) + '</text>';
                    }
                }
                s += '<text x="' + (w - 34) + '" y="' + (y0 + 244) + '" font-size="20" font-weight="700" fill="#16a34a" text-anchor="end" font-family="Arial, sans-serif">' + q.score + ' / ' + q.score + '</text>';
                s += '<text x="34" y="' + (h - 34) + '" font-size="11" fill="#16a34a" font-family="Microsoft YaHei, sans-serif">批改：作答完整，得分点全部命中</text>';
            }
            s += '<text x="24" y="' + (h - 14) + '" font-size="9.5" fill="#cbd5e1" font-family="Microsoft YaHei, sans-serif">智能批改演示样张 · 非真实扫描件</text>';
            return s + '</svg>';
        }
        function paperClose() {
            var box = document.getElementById('rp-paper');
            if (!box) return false;
            if (box.parentNode) box.parentNode.removeChild(box);
            PAPER_STU = '';
            if (!document.getElementById('rp-drawer') && !document.getElementById('rp-qa') && !document.getElementById('rp-expset')) {
                document.documentElement.classList.remove('rp-noscroll');
            }
            if (typeof rpMaskSync === 'function') rpMaskSync();
            return true;
        }
        function openPaper(id) {
            var stu = rpStudents(CLS).find(function (s) { return s.examNum === id; });
            if (!stu) { rpToast('未找到该学生记录', true); return; }
            if (!rpQCauseMap(CLS)) { rpToast('本次作业无作答数据，无法查看原卷', true); return; }
            paperClose();
            PAPER_STU = id;
            var cards = RP_QUESTIONS.map(function (q, i) {
                var d = rpStuQDetail(CLS, i, id);
                var img, tag, lv, cls2;
                if (d) {
                    img = d.imageUrl || ('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(d.imageSvg || rpAnswerSheetSvg(d)));
                    tag = '错 · ' + rpEsc(d.cause.n);
                    lv = 'none';
                    cls2 = ' is-wrong';
                } else {
                    img = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(paperFullSvg(stu, q));
                    tag = '正确 · 满分';
                    lv = 'master';
                    cls2 = ' is-right';
                }
                return '<div class="pa-card' + cls2 + '">'
                    + '<div class="pa-card-h"><b>第 ' + q.no + ' 题</b><span>' + (q.type === 'obj' ? '客观题' : '主观题') + ' · ' + q.score + ' 分</span>'
                    + '<span class="tag-lv ' + lv + '">' + tag + '</span></div>'
                    + '<div class="pa-card-img"><img alt="' + rpEsc(stu.name + ' 第' + q.no + '题作答样张') + '" src="' + img + '"></div>'
                    + '</div>';
            }).join('');
            var box = document.createElement('div');
            box.id = 'rp-paper';
            box.className = 'pa-mask rp-scope';
            box.innerHTML = '<div class="pa-panel rp-scope" role="dialog" aria-modal="true" aria-label="学生整卷答题卡">'
                + '<div class="pa-h"><b>学生整卷答题卡</b>'
                + '<span class="pa-sub">' + rpEsc(CLS) + ' 班 · ' + rpEsc(stu.name) + ' · ' + rpEsc(stu.examNum)
                + ' · 总分 ' + rpScoreOf(stu.scoreRate) + ' / ' + rpFullScore() + '（得分率 ' + stu.scoreRate + '%）</span>'
                + '<span class="pa-legend"><span class="pa-lg"><i class="pa-dot bad"></i>错题</span>'
                + '<span class="pa-lg"><i class="pa-dot good"></i>满分</span></span>'
                + '<button type="button" class="pa-x" data-paper="close" aria-label="关闭">×</button></div>'
                + '<div class="pa-b"><div class="pa-grid">' + cards + '</div></div></div>';
            document.body.appendChild(box);
            document.documentElement.classList.add('rp-noscroll');
            if (typeof rpMaskSync === 'function') rpMaskSync();
        }
        /* 展开某题后定位到该题卡，并短暂高亮目标（与模块 2 下钻同一套偏移量） */
        function jumpToM5(i) {
            var el = document.querySelector('#m4 .m5-qcard[data-qi="' + i + '"]');
            if (!el) return;
            var old = document.querySelector('#m4 .m5-qcard.jump-hit');
            if (old) old.classList.remove('jump-hit');
            el.classList.add('jump-hit');
            setTimeout(function () { el.classList.remove('jump-hit'); }, 1400);
            var head = el.querySelector('.m5-qcard-h');
            if (head) { try { head.focus({ preventScroll: true }); } catch (e) { head.focus(); } }
            var topOffset = 96;
            var r = el.getBoundingClientRect();
            if (r.top < topOffset || r.top > window.innerHeight - 60) {
                window.scrollTo({ top: window.pageYOffset + r.top - topOffset, behavior: 'smooth' });
            }
        }
        /* 知识点维度切换：只重绘依赖维度的模块（其余模块不动，避免页面跳动）；
           教师批注 textarea 会被重绘冲掉，先暂存再回填 */
        function paintKp() {
            var ta = document.getElementById('rp-note');
            var taVal = ta ? ta.value : null;
            setHtml('#m3 .mod-aside', kpDimAside());
            setHtmlKeepFold('#m3 .mod-b', kpBody());
            setHtml('#m6 .mod-aside', kpDimAside());
            setHtml('#m6 .mod-b', adviceBody());
            var ta2 = document.getElementById('rp-note');
            if (ta2 && taVal != null) ta2.value = taVal;
        }
        function bindEvents() {
            onDoc('click', function (e) {
                if (e.target && e.target.id === 'rp-paper') { paperClose(); return; }
                var t = e.target.closest('[data-act],[data-paper],[data-view],[data-kpdim],[data-kpsort],[data-casort],[data-m5q],[data-m5jump],[data-m5stu],tr[data-q]');
                if (!t) return;
                /* 知识点明细表 / 错因对照表：表头单列排序（同列再点切升 / 降序），只重绘对应模块且保留折叠区展开态 */
                if (t.hasAttribute('data-kpsort')) {
                    var kk = t.dataset.kpsort, kps = UI.kpSort;
                    if (kps && kps.k === kk) kps.d = kps.d === 'asc' ? 'desc' : 'asc';
                    else UI.kpSort = { k: kk, d: kpSortDir(kk) };
                    setHtmlKeepFold('#m3 .mod-b', kpBody());
                    rpToast('知识点明细已按「' + KP_SORT_LB[kk] + '」' + (UI.kpSort.d === 'asc' ? '升序' : '降序') + '排序');
                    return;
                }
                if (t.hasAttribute('data-casort')) {
                    var ckk = t.dataset.casort, csort = UI.causeSort;
                    if (csort && csort.k === ckk) csort.d = csort.d === 'asc' ? 'desc' : 'asc';
                    else UI.causeSort = { k: ckk, d: 'desc' };
                    setHtmlKeepFold('#m4 .mod-b', t5Body(false));
                    rpToast('错因对照表已按「' + CAUSE_SORT_LB[ckk] + '」' + (UI.causeSort.d === 'asc' ? '升序' : '降序') + '排序');
                    return;
                }
                if (t.hasAttribute('data-paper')) {
                    if (t.dataset.paper === 'close') paperClose();
                    return;
                }
                if (t.hasAttribute('data-kpdim')) {
                    var dim = t.dataset.kpdim;
                    if (dim === UI.kpDim) return;
                    UI.kpDim = dim;
                    paintKp();
                    rpToast('知识点维度已切为「' + rpDim(dim).n + '」，各维度独立统计，其余模块不受影响');
                    return;
                }
                /* 错因结构分析：展开题卡 / 跨模块跳转题卡 / 学生下钻 */
                if (t.hasAttribute('data-m5stu')) {
                    openStu(t.dataset.m5stu);
                    return;
                }
                if (t.hasAttribute('data-m5q')) {
                    var qi = parseInt(t.dataset.m5q, 10);
                    var kq = UI.m5Open.indexOf(qi);
                    if (kq > -1) UI.m5Open.splice(kq, 1); else UI.m5Open.push(qi);
                    paintM5();
                    return;
                }
                if (t.hasAttribute('data-m5jump')) {
                    e.preventDefault();
                    var qj = parseInt(t.dataset.m5jump, 10);
                    if (!rpQCauseMap(CLS)) { rpToast('本次作业无错因数据，无法查看对应题卡', true); return; }
                    m5Init();
                    if (UI.m5Open.indexOf(qj) < 0) UI.m5Open.push(qj);
                    paintM5();
                    jumpToM5(qj);
                    return;
                }
                if (t.matches && t.matches('tr[data-q]')) {
                    var i2 = parseInt(t.dataset.q, 10);
                    UI.drill = UI.drill === i2 ? null : i2;
                    paint();
                    if (UI.drill != null) jumpToDrill();
                    return;
                }
                if (t.hasAttribute('data-view')) { UI.view = t.dataset.view; paint(); return; }
                var act = t.dataset.act;
                if (act === 'to-grade') {
                    if (window.__RP_INLINE && typeof window.__wbGo === 'function') { e.preventDefault(); window.__wbGo('grade'); }
                    return;
                }
                if (act === 'print') {
                    /* 导出壳页在新标签页重载本页、从 sessionStorage 取批注：先落一次再进导出设置，避免未手动保存的输入丢失 */
                    var taNote = document.getElementById('rp-note');
                    if (taNote) { try { sessionStorage.setItem('rp-note-' + RP_PARAMS.hw + '-' + CLS, taNote.value); } catch (e3) { } }
                    rpExportSettings('export-class.html');
                }
                else if (act === 'unsub') { e.preventDefault(); openUnsub(); }
                else if (act === 'close-drill') { UI.drill = null; paint(); }
                else if (act === 'lect-stu') {
                    /* 学生标记名单：只切行内面板，不整模块重绘（否则清单高度突变、滚动位置丢失） */
                    var lqi = parseInt(t.dataset.qi, 10);
                    var lbox = document.getElementById('lect-stu-' + lqi);
                    var lwas = UI.lectStu.indexOf(lqi) > -1;
                    if (lwas) UI.lectStu.splice(UI.lectStu.indexOf(lqi), 1); else UI.lectStu.push(lqi);
                    if (lbox) lbox.classList.toggle('on', !lwas);
                    t.setAttribute('aria-expanded', String(!lwas));
                    t.setAttribute('title', lwas ? '展开本题标记「没懂 / 需讲评」的学生名单' : '收起名单');
                }
                else if (act === 'lect-sort') {
                    var lk = t.dataset.k, ls = UI.lectSort;
                    /* 仅允许 LECT_SORT_LB 内的列排序（两列 AI 汇总列不输出排序按钮，此处兜底） */
                    if (!LECT_SORT_LB[lk]) return;
                    if (ls && ls.k === lk) ls.d = ls.d === 'asc' ? 'desc' : 'asc';
                    else UI.lectSort = { k: lk, d: lectSortDefaultDir(lk) };
                    /* 表头排序与手动拖动顺序互斥：显式排序覆盖手动顺序 */
                    if (UI.lectOrder.length) { UI.lectOrder = []; saveLectOrder(); }
                    paint();
                    /* 重绘会销毁被点的按钮，键盘用户会掉焦点：把焦点接回同一列表头 */
                    var lbtn = document.querySelector('#m2 .lect-head [data-act="lect-sort"][data-k="' + lk + '"]');
                    if (lbtn) lbtn.focus();
                    rpToast('已按「' + LECT_SORT_LB[lk] + '」' + (UI.lectSort.d === 'asc' ? '升序' : '降序') + '排序');
                }
                else if (act === 'lect-reset') {
                    UI.lectOrder = [];
                    UI.lectSort = null;
                    saveLectOrder();
                    paint();
                    rpToast('已恢复默认顺序：按本班得分率升序');
                }
                else if (act === 'lect-export') rpExportSettings('export-class.html', 'm2');
                else if (act === 'band-pick' || act === 'pt-pick') {
                    /* 下钻：左列档位 / 选项被点中，右列同步换成该档名单（同一 .drill 内互斥） */
                    var dr = t.closest('.drill');
                    if (dr) {
                        var key = t.dataset.band || t.dataset.opt;
                        var rowCls = act === 'band-pick' ? '.band-row' : '.pt-row';
                        var paneCls = act === 'band-pick' ? '.band-pane' : '.pt-pane';
                        Array.prototype.slice.call(dr.querySelectorAll(rowCls)).forEach(function (x) { x.classList.toggle('on', x === t); });
                        Array.prototype.slice.call(dr.querySelectorAll(paneCls)).forEach(function (p) {
                            p.classList.toggle('on', p.getAttribute('data-pane') === key);
                        });
                        var emp = dr.querySelector(act === 'band-pick' ? '.band-empty' : '.pt-empty');
                        if (emp) emp.classList.remove('on');
                    }
                }
                else if (act === 'bands-close') {
                    /* 收起名单：取消右列选中，回到「点左侧查看」提示 */
                    var dr2 = t.closest('.drill');
                    if (dr2) {
                        Array.prototype.slice.call(dr2.querySelectorAll('.band-row.on, .pt-row.on')).forEach(function (x) { x.classList.remove('on'); });
                        Array.prototype.slice.call(dr2.querySelectorAll('.band-pane.on, .pt-pane.on')).forEach(function (p) { p.classList.remove('on'); });
                        Array.prototype.slice.call(dr2.querySelectorAll('.band-empty, .pt-empty')).forEach(function (x) { x.classList.add('on'); });
                    }
                }
                else if (act === 'follow') {
                    var id = t.dataset.id, fk = t.dataset.k;
                    var f = UI_FOLLOW[id] || (UI_FOLLOW[id] = {});
                    f[fk] = !f[fk];
                    saveFollow();
                    paint();
                    refreshStuDrawer(id);
                    rpToast('跟进标记已更新（演示：仅存于浏览器，不落库）');
                }
                else if (act === 'star') {
                    var starId = t.dataset.id;
                    if (UI_STAR[starId]) delete UI_STAR[starId]; else UI_STAR[starId] = true;
                    saveStar();
                    paintStu();
                    /* 重绘会销毁被点的那个 button，键盘用户会掉焦点：按学号把焦点接回去 */
                    var sb = document.querySelector('#m5 .stu-star[data-id="' + starId + '"]');
                    if (sb) sb.focus();
                    rpToast(UI_STAR[starId] ? '已关注该生（演示：仅存于浏览器，不落库）' : '已取消关注');
                }
                else if (act === 'only-star') { UI.onlyStar = !UI.onlyStar; paintStu(); }
                else if (act === 'only-need') { UI.onlyNeed = !!t.checked; paintStu(); }
                else if (act === 'paper') openPaper(t.dataset.id);
                else if (act === 'stu') { e.preventDefault(); openStu(t.dataset.id); }
                else if (act === 'save-note') {
                    var ta = document.getElementById('rp-note');
                    try { sessionStorage.setItem('rp-note-' + RP_PARAMS.hw + '-' + CLS, ta ? ta.value : ''); } catch (e2) { }
                    rpToast('教师批注已保存（演示：仅存于浏览器）');
                }
                else if (act === 'only') { UI.onlyLect = !UI.onlyLect; paint(); }
            });
            onDoc('keydown', function (e) {
                if (e.key === 'Escape' && document.getElementById('rp-paper')) paperClose();
            });
            /* 弹窗内「典型错误」标记变化（report-data.js 派发）：只重绘 m4，做错学生标签的红图标即时同步 */
            onDoc('rp-typical-change', function () { paintM5(); });
            onDoc('keydown', function (e) {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                var sw = e.target.closest && e.target.closest('[role=switch][data-act]');
                if (!sw) return;
                e.preventDefault();
                sw.click();
            });
            /* ── 讲评顺序：手柄拖动（鼠标 / 笔 / 手指同一套） ── */
            onDoc('pointerdown', function (e) {
                var h = e.target.closest && e.target.closest('.li-drag');
                if (!h || (e.button != null && e.button > 0)) return;
                var row = h.closest('.lect-item'), box = row && row.parentNode;
                if (!row || !box || !(box.classList.contains('mod-b') || box.classList.contains('lect-tbl'))) return;
                e.preventDefault();
                if (h.focus) h.focus();
                try { h.setPointerCapture(e.pointerId); } catch (err) { }
                row.classList.add('dragging');
                LECT_DRAG = { row: row, box: box, id: e.pointerId, moved: false };
            });
            onDoc('pointermove', function (e) {
                if (!LECT_DRAG || e.pointerId !== LECT_DRAG.id) return;
                var row = LECT_DRAG.row, box = LECT_DRAG.box;
                var sibs = lectRows(box).filter(function (x) { return x !== row; });
                if (!sibs.length) return;
                /* 插入点：第一个中点位于指针下方的兄弟行之前；都在上方则落到最后一个行之后 */
                var before = null;
                for (var i = 0; i < sibs.length && !before; i++) {
                    var rc = sibs[i].getBoundingClientRect();
                    if (e.clientY < rc.top + rc.height / 2) before = sibs[i];
                }
                if (before) {
                    if (row.nextElementSibling !== before) box.insertBefore(row, before);
                } else {
                    var last = sibs[sibs.length - 1];
                    if (row.previousElementSibling !== last) box.insertBefore(row, last.nextSibling);
                }
                LECT_DRAG.moved = true;
                renumberLect(box);
            });
            function lectDragEnd(e) {
                if (!LECT_DRAG) return;
                if (e && e.pointerId != null && e.pointerId !== LECT_DRAG.id) return;
                var d = LECT_DRAG;
                LECT_DRAG = null;
                d.row.classList.remove('dragging');
                if (!d.moved) return;   /* 只点了一下手柄：不算改动，不落盘也不重绘 */
                commitLectOrder(d.box, null);
            }
            onDoc('pointerup', lectDragEnd);
            onDoc('pointercancel', lectDragEnd);
            /* 键盘等价操作：手柄聚焦后 ↑ ↓ 逐位移动（不能只给鼠标能力） */
            onDoc('keydown', function (e) {
                var h = e.target.closest && e.target.closest('.li-drag');
                if (!h || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
                var row = h.closest('.lect-item'), box = row && row.parentNode;
                if (!row || !box) return;
                e.preventDefault();
                var list = lectRows(box), at = list.indexOf(row);
                var to = e.key === 'ArrowUp' ? at - 1 : at + 1;
                if (to < 0 || to >= list.length) {
                    rpToast('已经是清单' + (to < 0 ? '第一' : '最后') + '题');
                    return;
                }
                /* 向上：插到目标行之前；向下：插到目标行之后 */
                if (to < at) box.insertBefore(row, list[to]);
                else box.insertBefore(row, list[to].nextSibling);
                commitLectOrder(box, row.dataset.no);
            });
            onDoc('change', function (e) {
                if (e.target && e.target.dataset && e.target.dataset.act === 'switch-cls') { goCls(e.target.value); return; }
                /* 「仅显示需讲解」：勾选只列需讲评行，取消后全部题按同一手动顺序显示并可排序 */
                if (e.target && e.target.dataset && e.target.dataset.act === 'lect-only') {
                    UI.lectOnly = e.target.checked;
                    paint();
                    return;
                }
                if (e.target && e.target.id === 'thr') {
                    var v = parseInt(e.target.value, 10);
                    if (isNaN(v)) return;
                    UI.thr = Math.max(20, Math.min(95, v));
                    paint();
                    rpToast('讲评阈值已调至 ' + UI.thr + '%，清单与图表已实时重算');
                }
            });
        }

        /* ── 启动 ── */
        if (!C || C.status !== 'reviewed') {
            document.getElementById('rp-anchor').style.display = 'none';
            document.getElementById('rp-main').innerHTML = '<div class="mod"><div class="mod-b"><div class="gray-off">'
                + '<div style="font-size:15px;font-weight:600;color:var(--rp-text);margin-bottom:6px">班级报告不可用</div>'
                + (C ? '该班级尚未批阅，报告在批阅完成后生成' : '未找到该班级（cls=' + rpEsc(CLS) + '）') + '<br><br>'
                + '<a class="rp-btn" href="list.html' + (LEAD ? '?role=leader' : '') + '">返回作业列表</a></div></div></div>';
            rpInitShell([]);
            return;
        }
        document.getElementById('rp-main').innerHTML = teacherHtml();
        rpInitShell(anchors(), headActions());
        bindEvents();
        /* 深链接：独立打开用 #m3，嵌入宿主用 anchor=m3（两个角色同一套 6 模块编号） */
        var initialAnchor = RP_PARAMS.anchor || (!window.__RP_INLINE && location.hash ? location.hash.slice(1) : '');
        if (initialAnchor && document.getElementById(initialAnchor)) {
            setTimeout(function () {
                var target = document.getElementById(initialAnchor);
                if (target) target.scrollIntoView({ block: 'start' });
            }, 0);
        }
    };
