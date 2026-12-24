/* ════════════════════════════════════════════════════════════════
   grade-report.html · 年级报告（仅 R4 组长视角；教师 R2 已退役且教师版实现已清除）
   - teacher → 重定向 class-report.html#m3「知识点分析与共性归因」
   - leader  → R4 组长年级报告（6 模块：年级概览 / 班级成绩对比（含档位分布列） / 小题成绩对比 /
               知识点分析 / 错因结构分析 / 结论汇总；m3、m4、m5 只呈数据、不出教学建议，
               知识点与错因各自独立分析不做交叉；结论统一由 m6 承担）
   - 内联挂载（index.html 同页直挂，无 iframe，元素可直接选中调整）；
     独立页由 grade-report.html 直接调用 rpMountGrade()
   ════════════════════════════════════════════════════════════════ */
window.rpMountGrade = function () {
    'use strict';
    /* 可重入挂载：宿主内联切换视图时先销毁上一次挂载注册的 document 级监听，避免累积；
       独立页只挂载一次，行为与旧 IIFE 完全一致 */
    if (window.__rpGradeDestroy) window.__rpGradeDestroy();
    var __cleanups = [];
    function onDoc(type, fn, opt) {
        document.addEventListener(type, fn, opt);
        __cleanups.push(function () { document.removeEventListener(type, fn, opt); });
    }
    window.__rpGradeDestroy = function () {
        __cleanups.forEach(function (f) { f(); });
        __cleanups = [];
        window.__rpGradeDestroy = null;
    };
    var LEAD = RP_PARAMS.role === 'leader';
    /* 教师不再渲染独立 R2：独立链接、旧收藏与导出源链接统一回到整合班级报告 m3（知识点分析与共性归因）。
       srcdoc 嵌入态不能改写 about:srcdoc，改通知宿主切换班级视图并携带锚点。
       教师视角的年级定位 / 三线对标 / 我的班排名等内容全部由班级报告承担，本页不再保留第二套实现。 */
    if (!LEAD) {
        if (window.__RP_INLINE && typeof window.__wbGo === 'function') { window.__wbGo('class'); return; }
        if (typeof window.__RPQ === 'string' && window.__RPQ) {
            try { window.parent.postMessage({ type: 'rp-nav', to: 'class', hw: RP_PARAMS.hw, cls: RP_PARAMS.cls, role: 'teacher', anchor: 'm3' }, '*'); } catch (e) { }
        } else {
            var rq = new URLSearchParams(location.search);
            rq.delete('role');
            rq.set('cls', RP_PARAMS.cls);
            rq.set('anchor', 'm3');
            if (rq.has('page')) rq.set('page', 'class-report.html');
            location.replace('class-report.html?' + rq.toString() + '#m3');
        }
        return;
    }
    var G = rpGradeMetrics();
    /* 本页只渲染 R4 组长视角，不再解析「我的班」：MY / MM / RK / BEST 原为教师 R2 服务的变量，
       随 R2 退役一并删除；年级聚合统一走 rpGradeMetrics() 与 rpReviewedClasses() */
    /* 页面级 UI 状态：知识点维度（同步 / 复习…，各维度独立统计；切维度只重绘依赖维度的模块）；
       m4 不再有「知识点 / 错因」页签（两者各自独立成模块，不做交互切换）；
       注：data-m4q / data-m4jump / UI.m4Open 等属性名为错因模块（现 m5）沿用的旧编号，仅作内部键名，与模块序号无关 */
    var UI = { kpDim: RP_KP_DIM_DEFAULT, kpTab: 'table', wl: { q: -1, cause: 'all' }, m4Open: null,
        m2Sort: { key: 'rank', dir: 'asc' } };

    function mod(id, no, title, aside, body, opt) {
        opt = opt || {};
        return '<section class="mod" id="' + id + '">'
            + (opt.prd ? '<span class="prd-badge" data-prd="' + opt.prd + '" title="查看 PRD ' + opt.prd + '：' + rpEsc(title) + '">' + opt.prd + '</span>' : '')
            + '<div class="mod-h"><span class="mod-no">' + no + '</span>'
            + '<span class="mod-title">' + rpEsc(title) + '</span>'
            + (opt.help ? opt.help : '')
            + (aside ? '<div class="mod-aside">' + aside + '</div>' : '')
            + '</div><div class="mod-b' + (opt.tight ? ' tight' : '') + '">' + body + '</div></section>';
    }
    /* pp 仍被 H5「班级对比」的「与年级均差」列复用，保留；diffCls / kpName 只服务于教师 R2 模块
       （知识点差距 / 共性错因），随 R2 退役删除 */
    function pp(v) {
        if (v == null) return '—';
        return '<span class="' + (v > 0 ? 'up' : (v < 0 ? 'dn' : '')) + '">' + rpPp(v) + '</span>';
    }
    /* 错因色 × 透明度：与班级报告同一口径（底色 = 行错因配色 × 人次深浅）；
       年级报告原先把矩阵底色写死为单色蓝，与行首错因圆点颜色对不上 */
    function hexA(hex, a) {
        var h = String(hex || '#c0c4cc').replace('#', '');
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        var n = parseInt(h, 16) || 0;
        return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
    }
    /* 错因 × 题目矩阵图例：色相 = 行错因配色，深浅 = 本题该错因人次（每列按本题最高人次归一，跨列不直接比） */
    function mtxLegend() {
        return '<div class="m5-mtx-lg">'
            + '<span class="m5-ramp" aria-hidden="true"><i></i><i></i><i></i><i></i></span>'
            + '<span>底色 = 该行错因配色 × 深浅：同列越深 = 本题该错因人次越多（每列按本题最高人次归一，跨列不直接比）；「·」= 0 人次</span>'
            + '</div>';
    }

    /* ── 知识点维度：切换控件（与班级报告同构，两页观感一致；口径说明统一进标题旁「?」） ── */
    function dimName() { return rpDim(UI.kpDim).n; }
    function kpDimAside() {
        return '<span class="kp-dim"><span class="kp-dim-lb">知识点维度</span>'
            + '<span class="seg" role="tablist" aria-label="知识点维度切换">'
            + RP_KP_DIMS.map(function (d) {
                return '<button type="button" class="' + (UI.kpDim === d.id ? 'on' : '') + '" data-kpdim="' + d.id
                    + '" role="tab" aria-selected="' + (UI.kpDim === d.id) + '" title="' + rpEsc(d.n + '：' + d.desc + '（独立统计）') + '">'
                    + rpEsc(d.n) + '</button>';
            }).join('') + '</span>'
            + '<span class="kp-dim-cur">' + rpEsc(dimName()) + '</span></span>';
    }

    /* ══════════════════════ 页面操作（挂在锚点导航右侧，替代原报告头） ══════════════════════ */
    /* 页面操作：导出不再直接 window.print()，打开 export-grade.html 导出壳页（可调版的 HTML），由壳页再另存为 PDF */
    function headActions() {
        return '<button class="rp-btn primary" data-act="print">导出 / 打印</button>';
    }

    /* 原 leadBrief（组长三问要点带）已随 GR-01 取消：模块 1 只留 KPI，结论统一在模块 6「结论汇总」、
       口径说明由模块头「?」（conclHelp）承担，不再渲染三行要点带与旧锚点快速导航 */

    /* ══════════════════════ G1 / H1 · 年级概览 ══════════════════════
       5 卡固定顺序：年级平均分 → 年级得分率 → 优秀率 → 及格率 → 低分率；
       平均分与得分率是同一水平的两套单位（分 / %），并列前两卡，主卡落在平均分上；
       年级页没有「年级 vs 年级」的比法，副标改用可核对的基准（满分 / 标准差 / 档位线），
       不虚构对比对象；提交率与有效样本仍降级为卡下小注行（.kpi-foot） */
    function gradeKpi() {
        var gSc = rpScoreOf(G.mean);
        function card(lb, val, ref, cls2) {
            return '<div class="kpi' + (cls2 ? ' ' + cls2 : '') + '"><div class="k-lb">' + lb + '</div>'
                + '<div class="k-v">' + val + '</div><div class="k-ref">' + ref + '</div></div>';
        }
        return '<div class="kpi-grid five m1-kpi">'
            + card('年级平均分', gSc.toFixed(1) + '<small> 分</small><span class="k-v-note"> / 满分 ' + rpFullScore() + '</span>', '折算自得分率 ' + G.mean + '%', 'hero')
            + card('年级得分率', G.mean + '<small>%</small>', '标准差 ' + rpScoreSpread(G.sd) + ' 分')
            + card('优秀率', G.exRate + '<small>%</small>', RP_TIERS[0].rule())
            + card('及格率', G.passRate + '<small>%</small>', RP_TIERS[2].rule())
            + card('低分率', G.lowRate + '<small>%</small>', RP_TIERS[3].rule(), G.lowRate > RP_CONFIG.lowWarn ? 'warn' : '')
            + '</div>'
            + '<div class="kpi-foot"><span>提交率 <b>' + G.subRate + '%</b>（应交 ' + G.total + ' / 实交 ' + G.submitted + '）</span>'
            + '<span>有效样本 <b>' + G.valid + ' 人</b>（已批阅 ' + G.reviewedCount + ' / ' + G.clsCount + ' 班）</span></div>';
    }
    /* ══════════════════════ M1 口径帮助（conclHelp：阈值与判定规则） ══════════════════════
       模块 1 汇总结论已取消（只留 KPI）；buildConcl() 仍为模块头「?」提供规则清单（rules）与口径注释，
       阈值全部读 RP_CONFIG，不写死文案 */
    var CONCL = null;
    function conclData() { return CONCL || (CONCL = buildConcl()); }
    function conclHelp() {
        var d = conclData();
        var rows = d.rules.map(function (x) {
            return [x.n, x.n === '档位结构'
                ? x.rule + '（读生产「设置等级」同一份配置，报告不自设第二套档位）'
                : x.rule];
        });
        rows.push(['标准差口径', '界面按满分折算为「分」（得分率标准差 × 满分 ÷ 100），与平均分同一把尺子；分化判定线仍是 ' + RP_CONFIG.sdPp + 'pp（得分率口径），只在展示层换算，不回写比率。']);
        rows.push(['阈值口径', '阈值统一读 RP_CONFIG（与讲评阈值、等级设置同一份配置），结论随本次数据自动重算，不是写死文案。'
            + ' 每条结论的完整依据可在对应模块核对。']);
        return rpHelp('统计口径与判定规则', rows);
    }
    function buildConcl() {
        /* 年级口径结论：只比较年级聚合与班际结构，不再计算「我的班 vs 年级」均差（属教师 R2） */
        /* 共性薄弱按维度独立统计：两个维度各算一份、并列展示，不跨维度合并也不加权折算 */
        var weakByDim = RP_KP_DIMS.map(function (d) {
            var l = rpCommonWeak(d.id);
            var hs = l.filter(function (w) { return w.hit; });
            hs.forEach(function (w) { w.dim = d; });
            return { d: d, list: l, hits: hs, weakest: l[0] };
        });
        var hits = weakByDim.reduce(function (a, x) { return a.concat(x.hits); }, []);
        function weakBrief() {
            return weakByDim.map(function (x) { return x.d.short + ' ' + x.hits.length + ' / ' + rpKpsOfDim(x.d.id).length; }).join(' · ');
        }
        var pool = rpReviewedClasses(true);
        var bestC = pool.slice().sort(function (a, b) { return b.mean - a.mean; })[0];
        var worstC = pool.slice().sort(function (a, b) { return a.mean - b.mean; })[0];
        var range = Math.round((bestC.mean - worstC.mean) * 10) / 10;
        var pending = RP_CLASSES.filter(function (c) { return c.status !== 'reviewed'; });
        var smallCls = RP_CLASSES.filter(function (c) { return c.status === 'reviewed' && rpSmall(c); });
        var reviewed = rpReviewedClasses().length;
        var pendTxt = pending.map(function (c) { return c.cls + ' 班'; }).join('、');
        var smallTxt = smallCls.map(function (c) { return c.cls + ' 班（' + c.valid + ' 人）'; }).join('、');

        /* 正文只给文字强调：bad 红 / warn 橙 / '' 不着色——胶囊徽标已随表格一并取消 */
        function em(lvl, txt) { return lvl ? '<b class="cp-t ' + lvl + '">' + txt + '</b>' : txt; }
        var tierRule = '四档累计口径：' + RP_TIERS.map(function (t) { return t.n + ' ' + t.rule(); }).join(' · ');
        var gradeRule = '年级得分率低于及格线 ' + RP_CONFIG.grade.pass + '% → 整体补强；低分率 &gt; ' + RP_CONFIG.lowWarn + '% → 尾部预警';
        var weakRule = '年级掌握率 &lt; ' + RP_CONFIG.kp.master + '% 或 薄弱班覆盖 ≥ ' + Math.round(RP_CONFIG.commonWeakCover * 100) + '%（各维度独立统计，不跨维度合并）';
        var coverRule = '未批阅班级不计入聚合；有效样本 &lt; ' + RP_CONFIG.smallSample + ' 的班级标灰，不参与覆盖计算';
        var rules = [], paras = [];

        /* 两版共用：年级整体水平 / 年级共性薄弱 / 数据覆盖——同一份事实，供两角色分头成段 */
        var glLvl = '', glTxt;
        if (G.mean < RP_CONFIG.grade.pass) {
            glLvl = 'bad';
            glTxt = '已低于及格线，问题不在个别班，需年级层面统一补强';
        } else if (G.lowRate > RP_CONFIG.lowWarn) {
            glLvl = 'warn';
            glTxt = '高于及格线，但低分率 ' + G.lowRate + '% 超过预警线 ' + RP_CONFIG.lowWarn + '%';
        } else {
            glTxt = '高于及格线，低分率 ' + G.lowRate + '% 在预警线 ' + RP_CONFIG.lowWarn + '% 以内';
        }
        var weakHitTxt = weakBrief() + ' 个知识点命中（' + weakByDim.map(function (x) { return x.d.short + '最弱「' + rpEsc(x.weakest.n) + '」' + x.weakest.gradeRate + '%'; }).join('、') + '）';
        /* 覆盖口径拆成两截：班数 / 样本数由正文各自领走，未批阅与小样本状态只说一次，不在领导版里重提已批班数 */
        var scopeTxt = pendTxt ? pendTxt + '尚未批阅，结论只代表已批阅班级' : '全部班级已批阅，结论可直接用于年级教研';
        var smallNoteTxt = smallTxt ? smallTxt + '有效样本不足 ' + RP_CONFIG.smallSample + ' 人，不计入覆盖与聚合' : '';

        /* R4 组长结论：只给年级层事实（水平 / 结构 / 分化 / 共性薄弱 / 覆盖），不输出建议动作 */
        /* R4 组长结论压到 3 段：①水平与档位 ②分化与覆盖 ③共性薄弱。
           原 6 段里「已批阅几班」与「未批阅声明」各说一次，同一屏读三遍等于没有结论 */
        paras.push('年级平均得分率 <b>' + G.mean + '%</b>（及格线 ' + RP_CONFIG.grade.pass + '%），' + em(glLvl, glTxt)
            + '；档位结构为优秀 <b>' + G.exRate + '%</b>、及格 <b>' + G.passRate + '%</b>、低分 <b>' + G.lowRate + '%</b>。');
        paras.push('已批阅 <b>' + reviewed + ' / ' + RP_CLASSES.length + '</b> 班、有效样本 <b>' + G.valid + '</b> 人，'
            + '班际极差 <b>' + range + 'pp</b>（最高 ' + bestC.cls + ' 班 ' + bestC.mean + '%、最低 ' + worstC.cls + ' 班 ' + worstC.mean + '%）→ '
            + (range >= RP_CONFIG.sdPp ? em('bad', '分化明显，需分层教研') : '差距可控，按常规教研推进') + '。');
        paras.push('共性薄弱 ' + weakHitTxt + '，'
            + (hits.length ? '属全年级短板、不归责到班，备课优先聚焦最集中的 3 个' : '本次无需年级统一补强')
            + '；' + scopeTxt + (smallNoteTxt ? '，' + smallNoteTxt : '') + '。');
        rules.push(
            { n: '年级整体水平', rule: gradeRule },
            { n: '班级分化', rule: '班际极差（最高班均 − 最低班均）≥ ' + RP_CONFIG.sdPp + 'pp 判分化明显；小样本班不计入极差' },
            { n: '档位结构', rule: tierRule },
            { n: '年级共性薄弱', rule: weakRule },
            { n: '数据覆盖', rule: coverRule }
        );
        return {
            tag: '汇总结论 · 管理视角',
            paras: paras,
            rules: rules
        };
    }
    function g1Body() {
        /* 概览只留 KPI；汇总结论与组长三问要点带（管理视角快速导航）已按需求取消。
           档位表已并入班级对比整合表的「档位分布」列（原独立模块 3 已取消），与班级报告「一眼概况」的分布段同位。 */
        return gradeKpi();
    }

    /* ══════════════════════ 档位分布段（已并入模块 2 班级对比「档位分布」列，PRD GR-10 / GR-14） ══════════════════════
       原独立模块 3 已按需求取消：100% 堆叠图改为班级对比整合表内每班一行的迷你占比条（悬停给整班账本），
       图例行保留在表下；累计四档（读生产「设置等级」同一份配置）拆互斥五段：
       优秀 ≥ex / 良好 good–ex / 及格 pass–good / 待及格 low–pass / 低分 <low，占比 = 段人数 ÷ 有效样本 */
    function tierSegs(m) {
        var v = m.valid || 1;
        return [
            { n: '优秀', cnt: m.ex, color: '#389e0d' },
            { n: '良好', cnt: m.good - m.ex, color: '#2468f2' },
            { n: '及格', cnt: m.pass - m.good, color: '#8fb5fa' },
            { n: '待及格', cnt: m.valid - m.pass - m.low, color: '#fa8c16' },
            { n: '低分', cnt: m.low, color: '#cf1322' }
        ].map(function (s) { s.pct = Math.round(s.cnt / v * 1000) / 10; return s; });
    }
    function tierTip(name, m, small) {
        if (small) return name + '：样本不足（有效样本 ' + m.valid + ' 人），不展示档位占比';
        return name + '（有效样本 ' + m.valid + ' 人）\n'
            + tierSegs(m).map(function (s) { return s.n + '：' + s.cnt + ' 人 · ' + s.pct + '%'; }).join('\n');
    }
    /* 迷你堆叠条：同班各段共用同一份 data-tip（浮层给整班五档账本），由 report-data.js 全局浮层委托渲染 */
    function tierMiniHtml(name, m, small) {
        var tip = rpEsc(tierTip(name, m, small));
        if (small) {
            return '<div class="tier-mini dim" data-tip="' + tip + '"><span class="tier-mini-na">样本不足</span></div>';
        }
        var v = m.valid || 1;
        return '<div class="tier-mini" data-tip="' + tip + '">'
            + tierSegs(m).map(function (s) {
                return s.cnt ? '<i style="width:' + Math.round(s.cnt / v * 1000) / 10 + '%;background:' + s.color + '"></i>' : '';
            }).join('') + '</div>';
    }
    function tierLegendHtml() {
        return '<div class="chart-legend tier-legend">'
            + '<span><i style="background:#389e0d"></i>优秀 ≥' + RP_CONFIG.grade.ex + '%</span>'
            + '<span><i style="background:#2468f2"></i>良好 ' + RP_CONFIG.grade.good + '–' + RP_CONFIG.grade.ex + '%</span>'
            + '<span><i style="background:#8fb5fa"></i>及格 ' + RP_CONFIG.grade.pass + '–' + RP_CONFIG.grade.good + '%</span>'
            + '<span><i style="background:#fa8c16"></i>待及格 ' + RP_CONFIG.grade.low + '–' + RP_CONFIG.grade.pass + '%</span>'
            + '<span><i style="background:#cf1322"></i>低分 &lt;' + RP_CONFIG.grade.low + '%</span></div>';
    }

    /* 原教师 R2 模块 G2~G7（三线对比 / 我的班排名 / 知识点差距 / 年级共性薄弱 / 共性错因 / 对标建议）
       已随 R2 退役整体删除；对应的「我的班 vs 年级 / 最优班」视图由班级报告 m1（对标图）与 m2（讲评清单）承担，
       年级共性部分由本页 H2~H8 承担，不在本页保留第二套实现 */




    /* ══════════════════════ H2 · 知识点分析（模块 4，PRD GR-08） ══════════════════════
       表格为主视图、条形图为切换视图，下方通栏展示班 × 知识点掌握率热力图；数据只在本维度内统计；
       点「查看详情」在右侧抽屉看该知识点的判定依据、关联题与各班掌握率；
       不给教学建议、不生成文字结论（结论统一由模块 6 承担），也不与错因做页签切换或交叉分析；
       计算口径、阈值与排序规则全部收进标题旁「?」（rpHelp），正文不输出说明行 */
    function kpQs(kpId) {
        var out = [];
        RP_QUESTIONS.forEach(function (q, i) { if (q.kps.indexOf(kpId) > -1) out.push(i); });
        return out;
    }
    function kpDetailHtml(kpId) {
        var D = rpDim(UI.kpDim);
        var list = rpCommonWeak(UI.kpDim);
        var w = list.filter(function (x) { return x.id === kpId; })[0];
        if (!w) return '<div class="gray-off">未找到该知识点</div>';
        var pool = rpReviewedClasses(true);
        var qs = kpQs(kpId), lv = rpKpLevel(w.gradeRate);
        var qRows = qs.map(function (i) {
            var q = RP_QUESTIONS[i];
            return '<tr><td><b>第 ' + q.no + ' 题</b></td><td>' + rpEsc(q.stem) + '</td>'
                + '<td class="num">' + (q.type === 'obj' ? '客观' : '主观') + ' · ' + q.score + ' 分</td>'
                + '<td class="num">' + RP_GRADE.qRates[i] + '%</td></tr>';
        }).join('');
        var cRows = pool.slice().sort(function (a, b) { return a.kpRates[kpId] - b.kpRates[kpId]; }).map(function (c) {
            var v = c.kpRates[kpId], l2 = rpKpLevel(v), weak = v < RP_CONFIG.kp.master;
            return '<tr' + (weak ? ' class="hl"' : '') + '><td><b>' + c.cls + ' 班</b></td>'
                + '<td>' + rpEsc(c.teacher) + '</td>'
                + '<td class="num">' + v + '%</td>'
                + '<td><span class="tag-lv ' + l2 + '">' + RP_KP_LEVEL_NAME[l2] + '</span></td></tr>';
        }).join('');
        return '<div class="kd-hero"><b>' + rpEsc(w.n) + '</b>'
            + '<div>' + rpEsc(D.n) + ' · 年级掌握率 ' + w.gradeRate + '% · 薄弱班覆盖 ' + w.weakCnt + ' / ' + w.poolCnt + ' 班</div></div>'
            + '<div class="stat-row"><span>掌握程度 <b>' + RP_KP_LEVEL_NAME[lv] + '</b></span>'
            + '<span>共性薄弱 <b>' + (w.hit ? '命中' : '未命中') + '</b></span>'
            + '<span>关联题 <b>' + qs.length + '</b> 道</span></div>'
            + (w.hit ? '<div class="kd-hit"><b>命中依据：</b>' + rpEsc(w.reason.replace(/学科组/g, '年级')) + '</div>' : '')
            + '<h5 class="sub-h rp-mt">关联题（' + qs.length + ' 道）</h5>'
            + (qs.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>题目</th><th>题干</th><th class="num">题型 · 分值</th><th class="num">年级得分率</th></tr></thead><tbody>'
                + qRows + '</tbody></table></div>' : '<div class="gray-off">该知识点本次无关联题</div>')
            + '<h5 class="sub-h rp-mt">各班掌握率（升序）</h5>'
            + '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>班级</th><th>任课教师</th><th class="num">掌握率</th><th>掌握程度</th></tr></thead><tbody>'
            + cRows + '</tbody></table></div>';
    }
    function openKpDetail(kpId) {
        var list = rpCommonWeak(UI.kpDim);
        var w = list.filter(function (x) { return x.id === kpId; })[0];
        if (!w) return;
        rpDrawer(w.n, kpDetailHtml(kpId), rpDim(UI.kpDim).n + ' · 年级掌握率 ' + w.gradeRate + '%');
    }
    function h2Body() {
        var list = rpCommonWeak(UI.kpDim);  /* 已按年级掌握率升序（仅本维度内） */
        /* 视图切换：默认「表格」，可切「条形图」；两 pane 同渲染由 .on 控显隐，
           打印时 report.css @media print 把 .tab-pane 全部展开（图与表同出纸面） */
        var tab = UI.kpTab === 'chart' ? 'chart' : 'table';
        var chart = rpSvgHBars({
            items: list.map(function (w) { return { n: w.n, v: w.gradeRate }; }),
            w: 900, pl: 176, refLine: RP_CONFIG.kp.master, refTitle: '掌握线 ' + RP_CONFIG.kp.master + '%'
        });
        var legend = '<div class="chart-legend">'
            + ['excellent', 'master', 'general', 'none'].map(function (lv) {
                return '<span><i style="background:' + RP_KP_LEVEL_COLOR[lv] + '"></i>' + RP_KP_LEVEL_NAME[lv] + '</span>';
            }).join('') + '</div>';
        /* 表格 6 列：知识点（+共性薄弱标）/ 关联题 / 年级掌握率（按等级着色）/ 薄弱班覆盖 / 掌握程度（单标签）/ 操作 */
        var rows = list.map(function (w) {
            var lv = rpKpLevel(w.gradeRate), qs = kpQs(w.id);
            return '<tr' + (w.hit ? ' class="hl"' : '') + '><td><b>' + rpEsc(w.n) + '</b>' + (w.hit ? ' <span class="tag-lv weak">共性薄弱</span>' : '') + '</td>'
                + '<td>' + (qs.length ? qs.map(function (i) { return '第' + RP_QUESTIONS[i].no + '题'; }).join('、') : '<span class="na">—</span>') + '</td>'
                + '<td class="num"><span class="rate-lv" style="color:' + RP_KP_LEVEL_COLOR[lv] + '">' + w.gradeRate + '%</span></td>'
                + '<td class="num">' + w.weakCnt + ' / ' + w.poolCnt + '</td>'
                + '<td><span class="tag-lv ' + lv + '">' + RP_KP_LEVEL_NAME[lv] + '</span></td>'
                + '<td><button type="button" class="rp-btn sm no-print" data-kpdetail="' + rpEsc(w.id) + '">查看详情</button></td></tr>';
        }).join('');
        var ctl = '<div class="diag-ctl tier-ctl">'
            + '<span class="seg" role="tablist" aria-label="知识点视图切换">'
            + '<button type="button" class="' + (tab === 'table' ? 'on' : '') + '" data-kptab="table" role="tab" aria-selected="' + (tab === 'table') + '">表格</button>'
            + '<button type="button" class="' + (tab === 'chart' ? 'on' : '') + '" data-kptab="chart" role="tab" aria-selected="' + (tab === 'chart') + '">条形图</button>'
            + '</span></div>';
        return ctl
            + '<div class="tab-pane' + (tab === 'table' ? ' on' : '') + '">'
            + '<div class="tbl-wrap"><table class="tbl tbl-kp"><thead><tr>'
            + '<th>知识点</th><th>关联题</th><th class="num">年级掌握率</th>'
            + '<th class="num">薄弱班覆盖</th><th>掌握程度</th><th class="no-print">操作</th>'
            + '</tr></thead><tbody>' + rows + '</tbody></table></div></div>'
            + '<div class="tab-pane' + (tab === 'chart' ? ' on' : '') + '">'
            + '<div class="chart-box">' + chart + '</div>' + legend
            + '<div class="chart-alt">移动端已隐藏条形图，最弱知识点：' + (list[0] ? rpEsc(list[0].n) + '（' + list[0].gradeRate + '%）' : '—') + '。</div></div>'
            + '<div class="rp-charts rp-mt">' + kpHeatBlock() + '</div>';
    }
    function classesByMean() {
        return rpReviewedClasses().slice().sort(function (a, b) { return b.mean - a.mean; });
    }
    function classRowPad(sorted) {
        /* 行标签（班名）宽度随文字估算：中文 11px / 西文 6.5px，避免长班名被裁或占掉图表 */
        var rowLbW = sorted.reduce(function (m, c) {
            var s = c.cls + ' 班', w = 0;
            for (var k = 0; k < s.length; k++) w += s.charCodeAt(k) > 255 ? 11 : 6.5;
            return Math.max(m, w);
        }, 0);
        return Math.max(60, Math.ceil(rowLbW) + 14);
    }
    function kpHeatBlock() {
        var D = rpDim(UI.kpDim), kps = rpKpsOfDim(UI.kpDim), sorted = classesByMean();
        var rowPL = classRowPad(sorted);
        /* 热力图在本模块独占通栏，按可用总宽分配单元格，不再与错因图共享半栏 */
        var cw = Math.max(60, Math.min(120, Math.floor((1180 - rowPL - 8) / Math.max(1, kps.length))));
        var heat = rpSvgHeat({
            rows: sorted.map(function (c) { return c.cls + ' 班'; }),
            cols: kps.map(function (k) { return k.n; }),
            cw: cw, ch: 30, pl: rowPL,
            get: function (i, j) {
                var c = sorted[i], v = c.kpRates[kps[j].id];
                return { v: v, lv: rpKpLevel(v), title: c.cls + ' 班 × ' + kps[j].n + ' ' + v + '%' };
            }
        });
        return '<div class="rp-chart-item"><h5 class="sub-h">班 × 知识点 掌握率热力图（' + rpEsc(D.n) + '）</h5><div class="chart-box">' + heat + '</div></div>';
    }

    /* ══════════════════════ H3 · 错因结构分析（模块 5，PRD GR-09） ══════════════════════
       错因人次结构与班际对比 → 错因 × 题目矩阵 → 逐题错因卡；
       题号与矩阵单元格直达题卡，题卡可打开错误名单抽屉，学生姓名可打开作答样张 + 智批错因弹窗；
       错因按题目聚合，不挂知识点维度，也不与知识点做交叉分析；不出建议、不生成结论；
       口径说明全部收进标题旁「?」 */
    function gWrongN(qIdx) { return rpGroupCauseMap().byQ[qIdx].wrong; }
    /* 年级与各班并入同一张人次结构表，题目矩阵与逐题卡沿用班级报告交互。 */
    function gradeCauseInit() {
        if (UI.m4Open) return;
        UI.m4Open = RP_QUESTIONS.map(function (q, i) {
            var cnt = rpGroupQCauseRows(i).reduce(function (s, r) { return s + r.cnt; }, 0);
            return { i: i, cnt: cnt };
        }).sort(function (a, b) { return b.cnt - a.cnt || a.i - b.i; }).slice(0, 2).map(function (x) { return x.i; });
    }
    function gradeCauseStudentN(causeId) {
        var seen = {};
        rpGroupClasses().forEach(function (c) {
            var map = rpQCauseMap(c.cls);
            if (!map) return;
            Object.keys(map.byStu).forEach(function (examNum) {
                var byQ = map.byStu[examNum];
                for (var qi in byQ) {
                    if (byQ[qi] === causeId) { seen[c.cls + '|' + examNum] = 1; break; }
                }
            });
        });
        return Object.keys(seen).length;
    }
    function gradeCauseDiff(v) {
        if (!v) return '0%';
        /* 错因占比高于年级为风险，正向差用红色；低于年级用绿色 */
        return '<span class="' + (v > 0 ? 'neg' : 'pos') + '">' + rpPp(v) + '</span>';
    }
    function gradeCauseOverview(cs) {
        var sorted = classesByMean();
        var gradeCnt = cs.reduce(function (s, x) { return s + x.cnt; }, 0);
        var gradeDenom = gradeCnt || 1;
        var gradeStu = {};
        cs.forEach(function (x) { gradeStu[x.id] = gradeCauseStudentN(x.id); });
        var donut = rpSvgDonut({ segs: cs.map(function (x) {
            return { n: x.n, v: x.cnt, color: x.color };
        }) });
        var classData = sorted.map(function (c) {
            var list = rpCauseStats(c.cls);
            return { c: c, list: list, cnt: list.reduce(function (s, x) { return s + x.cnt; }, 0) };
        });
        var rows = cs.map(function (x) {
            var gp = Math.round(x.cnt / gradeDenom * 1000) / 10;
            var qs = RP_QUESTIONS.map(function (q, i) { return { q: q, i: i }; })
                .filter(function (o) { return x.qs.indexOf(o.q.no) > -1; });
            return '<tr><td><span class="m5-dot" style="background:' + x.color + '"></span><b>' + rpEsc(x.n) + '</b></td>'
                + '<td class="num gc-grade"><b>' + gp + '%</b><div class="mod-sub">' + x.cnt + ' 人次 · ' + gradeStu[x.id] + ' 人</div></td>'
                + classData.map(function (d) {
                    var y = d.list.find(function (o) { return o.id === x.id; });
                    var pct = y && d.cnt ? Math.round(y.cnt / d.cnt * 1000) / 10 : 0;
                    var diff = Math.round((pct - gp) * 10) / 10;
                    var heat = !y ? ' is-zero' : (diff >= 5 ? ' is-hot' : (diff <= -5 ? ' is-low' : ''));
                    return '<td class="num gc-cmp-cell' + heat + '"><b>' + pct + '%</b>'
                        + '<div class="gc-cmp-d">' + gradeCauseDiff(diff) + '</div>'
                        + '<div class="mod-sub">' + (y ? y.cnt : 0) + ' 人次 · ' + (y ? y.stu : 0) + ' 人</div></td>';
                }).join('')
                + '<td class="num gc-qs">' + qs.length + ' 题<div class="mod-sub">'
                + qs.map(function (o) {
                    return '<a href="#m5" data-m4jump="' + o.i + '">第' + o.q.no + '题</a>';
                }).join('、') + '</div></td></tr>';
        }).join('');
        return '<h5 class="sub-h">① 错因人次结构与班际对比</h5>'
            + '<div class="rp-cols side"><div>'
            + '<div class="chart-box center">' + donut + '</div>'
            + '<div class="chart-legend">' + cs.map(function (x) {
                return '<span><i style="background:' + x.color + '"></i>' + rpEsc(x.n) + '</span>';
            }).join('') + '</div></div>'
            + '<div class="tbl-wrap"><table class="tbl gc-class-cmp"><thead><tr><th>错因</th>'
            + '<th class="num">年级<span class="th-note">人次占比 / 人次 / 人数</span></th>'
            + classData.map(function (d) {
                return '<th class="num">' + d.c.cls + ' 班<span class="th-note">人次占比 / 人次 / 人数</span></th>';
            }).join('') + '<th class="num gc-qs">涉及题目</th></tr></thead><tbody>' + rows + '</tbody>'
            + '<tfoot><tr><td>合计</td><td class="num gc-grade"><b>' + gradeCnt + ' 人次</b></td>'
            + classData.map(function (d) {
                return '<td class="num"><b>' + d.cnt + ' 人次</b></td>';
            }).join('') + '<td class="num gc-qs">' + RP_QUESTIONS.length + ' 题</td></tr></tfoot></table></div></div>';
    }
    function gradeCauseMatrix(cs, map) {
        var mxMax = map.byQ.map(function (r) {
            var m = 0;
            Object.keys(r.counts).forEach(function (k) { if (r.counts[k] > m) m = r.counts[k]; });
            return m;
        });
        var rows = cs.map(function (x) {
            return '<tr><td><span class="m5-dot" style="background:' + x.color + '"></span>' + rpEsc(x.n) + '</td>'
                + RP_QUESTIONS.map(function (q, i) {
                    var n = map.byQ[i].counts[x.id] || 0;
                    if (!n) return '<td class="num m5-cell is-zero">·</td>';
                    var a = 0.07 + 0.33 * n / (mxMax[i] || 1);
                    return '<td class="num m5-cell" style="background:' + hexA(x.color, a) + '"'
                        + ' title="第 ' + q.no + ' 题 · ' + rpEsc(x.n) + '：' + n + ' 人次">'
                        + '<button type="button" class="m5-cellb" data-m4jump="' + i + '" aria-label="展开第 ' + q.no + ' 题错因">' + n + '</button></td>';
                }).join('') + '<td class="num"><b>' + x.cnt + '</b></td></tr>';
        }).join('');
        return '<details class="rp-fold rp-mt"><summary>② 错因 × 题目分布矩阵</summary><div class="fold-b">'
            + mtxLegend()
            + '<div class="tbl-wrap"><table class="tbl m5-mtx"><thead><tr><th>错因 \\ 题目</th>'
            + RP_QUESTIONS.map(function (q) { return '<th class="num">第' + q.no + '题</th>'; }).join('')
            + '<th class="num">人次</th></tr></thead><tbody>' + rows
            + '<tr class="dim"><td>该题做错人数</td>'
            + map.byQ.map(function (r) { return '<td class="num">' + r.wrong + '</td>'; }).join('')
            + '<td class="num">' + cs.reduce(function (s, x) { return s + x.cnt; }, 0) + '</td></tr>'
            + '</tbody></table></div></div></details>';
    }
    /* 某题错误名单：按错因筛选后的学生列表（年级 = 各已批阅班叠加） */
    function wlRows(qIdx, cause) {
        var all = rpGroupWrongStudents(qIdx);
        return cause === 'all' ? all : all.filter(function (x) { return x.causeId === cause; });
    }
    function wrongListBody(qIdx, cause) {
        var q = RP_QUESTIONS[qIdx], all = rpGroupWrongStudents(qIdx);
        var rows = wlRows(qIdx, cause);
        var byCause = {};
        all.forEach(function (x) { byCause[x.causeId] = (byCause[x.causeId] || 0) + 1; });
        var curCause = RP_CAUSES.filter(function (c) { return c.id === cause; })[0];
        var filters = '<div class="wl-filters">'
            + '<button type="button" class="wl-f' + (cause === 'all' ? ' on' : '') + '" data-wlf="all" data-wlq="' + qIdx + '">全部<em>' + all.length + '</em></button>'
            + RP_CAUSES.filter(function (c) { return byCause[c.id]; }).sort(function (a, b) { return byCause[b.id] - byCause[a.id]; }).map(function (c) {
                return '<button type="button" class="wl-f' + (cause === c.id ? ' on' : '') + '" data-wlf="' + c.id + '" data-wlq="' + qIdx + '">'
                    + '<span class="m5-dot" style="background:' + c.color + ';margin-right:0"></span>' + rpEsc(c.n) + '<em>' + byCause[c.id] + '</em></button>';
            }).join('') + '</div>';
        var stat = '<div class="stat-row"><span>做错 <b>' + all.length + '</b> 人</span>'
            + '<span>当前筛选 <b>' + (cause === 'all' ? '全部' : rpEsc(curCause ? curCause.n : cause)) + '</b>（' + rows.length + ' 人）</span></div>';
        if (!rows.length) return stat + filters + '<div class="wl-empty">当前筛选下无做错学生</div>';
        var trs = rows.map(function (x) {
            return '<tr><td><b>' + x.cls + ' 班</b></td>'
                + '<td><button type="button" class="wl-name" data-qa-open="1" data-qa-cls="' + rpEsc(x.cls) + '" data-qa-q="' + qIdx + '" data-qa-exam="' + rpEsc(x.examNum) + '" title="查看作答样张与智批错因分析">' + rpEsc(x.name) + '</button></td>'
                + '<td class="num">' + rpEsc(x.examNum) + '</td>'
                + '<td class="num">' + x.scoreRate + '%</td>'
                + '<td><span class="m5-dot" style="background:' + x.causeColor + '"></span>' + rpEsc(x.causeName) + '</td></tr>';
        }).join('');
        return stat + filters
            + '<div data-qa-group="wl-' + qIdx + '-' + cause + '"><div class="tbl-wrap"><table class="tbl wl-tbl"><thead><tr>'
            + '<th>班级</th><th>姓名</th><th class="num">学号</th><th class="num">得分率</th><th>错因</th>'
            + '</tr></thead><tbody>' + trs + '</tbody></table></div></div>';
    }
    function openWrongList(qIdx, cause) {
        if (qIdx < 0) return;
        UI.wl = { q: qIdx, cause: cause || 'all' };
        var q = RP_QUESTIONS[qIdx];
        rpDrawer('第 ' + q.no + ' 题 · 错误名单', wrongListBody(qIdx, UI.wl.cause), '年级 · ' + q.score + ' 分');
    }
    function refreshWrongList() {
        if (UI.wl.q < 0) return;
        var b = document.querySelector('#rp-drawer .dr-b');
        if (!b) return;
        b.innerHTML = wrongListBody(UI.wl.q, UI.wl.cause);
    }
    function gradeCauseQCard(i, map) {
        var q = RP_QUESTIONS[i], rate = RP_GROUP.qRates[i];
        var rows = rpGroupQCauseRows(i);
        var open = UI.m4Open.indexOf(i) > -1;
        var bar = rows.length ? '<div class="m5-bar">' + rows.map(function (r) {
            return '<i style="width:' + r.pct + '%;background:' + r.color + '" title="' + rpEsc(r.n) + '：' + r.cnt + ' 人次 / ' + r.pct + '%"></i>';
        }).join('') + '</div>' : '';
        var trs = rows.map(function (r) {
            return '<tr><td><span class="m5-dot" style="background:' + r.color + '"></span><b>' + rpEsc(r.n) + '</b></td>'
                + '<td class="num">' + r.cnt + '</td><td class="num">' + r.pct + '%</td>'
                + '<td class="num"><button type="button" class="wl-name" data-wronglist="' + i + '" data-wlcf="' + r.id + '">' + r.cnt + ' 人 ›</button></td></tr>';
        }).join('');
        var body = bar + '<div class="tbl-wrap rp-mt"><table class="tbl m5-qtab"><thead><tr>'
            + '<th>错因</th><th class="num">年级人次</th><th class="num">占本题错因</th><th class="num">错误名单</th>'
            + '</tr></thead><tbody>' + trs + '</tbody></table></div>';
        return '<div class="m5-qcard' + (open ? ' on' : '') + '" data-qi="' + i + '">'
            + '<div class="m5-qcard-h" data-m4q="' + i + '">'
            + '<span class="m5-qno">第 ' + q.no + ' 题</span><span class="m5-qstem">' + rpEsc(q.stem) + '</span>'
            + '<span class="m5-qtags"><span class="tag-lv ' + (rate < RP_CONFIG.lecture ? 'none' : 'master') + '">年级 ' + rate + '%</span>'
            + '<span class="m5-tag">做错 <b>' + map.byQ[i].wrong + '</b> 人</span></span>'
            + '<button type="button" class="rp-btn sm m5-qwrong" data-wronglist="' + i + '" data-wlcf="all" title="查看第 ' + q.no + ' 题全部错误名单">本题错误名单（' + map.byQ[i].wrong + ' 人）</button>'
            + '<button type="button" class="m5-qtog" aria-expanded="' + open + '" aria-label="' + (open ? '收起' : '展开') + '第 ' + q.no + ' 题错因">' + (open ? '收起 ▲' : '展开 ▼') + '</button></div>'
            + '<div class="m5-qcard-b">' + body + '</div></div>';
    }
    function m4Body() {
        var cs = rpGroupCauseStats();
        if (!cs.length) return '<div class="gray-off">本次无错因数据（仅判分、未接入错因标注）</div>';
        gradeCauseInit();
        var map = rpGroupCauseMap();
        var cntAll = cs.reduce(function (s, x) { return s + x.cnt; }, 0);
        var head = '<div class="stat-row"><span>已批阅 <b>' + rpGroupClasses().length + '</b> 班</span>'
            + '<span>题目 <b>' + RP_QUESTIONS.length + '</b> 道</span><span>有效样本 <b>' + G.valid + '</b> 人</span>'
            + '<span>错因类别 <b>' + cs.length + '</b> 类</span><span>错因人次 <b>' + cntAll + '</b> 人次</span>'
            + '<span>首要错因 <b>' + rpEsc(cs[0].n) + '</b>（' + cs[0].cnt + ' 人次）</span></div>';
        var cards = RP_QUESTIONS.map(function (q, i) { return gradeCauseQCard(i, map); }).join('');
        return head + gradeCauseOverview(cs) + gradeCauseMatrix(cs, map)
            + '<h5 class="sub-h rp-mt">③ 逐题错因</h5>' + cards;
    }

    /* ══════════════════════ H4 · 班级对比（R4 模块 2，PRD GR-10） ══════════════════════ */
    /* 一张整合宽表承载全部班级级信息（行 = 班，默认按排名升序，小样本与未批阅行沉底）：
       成绩与达标指标（排名 / 得分率 / 均差 / 及格率 / 低分率 / 优秀率 / 提交率 / 有效样本）+ 档位分布；
       除「档位分布」外列头均可点击做单列排序（同列再点切升 / 降序，缺失值不随方向翻转）；
       原四象限判定 4 列与重点关注规模 2 列已取消；知识点热力图与各班错因结构分别归入 m4 / m5。 */
    /* 各列首次点击的默认方向：班名 / 教师 / 排名升序，指标列降序（从高到低） */
    var M2_ASC_KEYS = { cls: 1, teacher: 1, rank: 1 };
    function m2SortDefaultDir(key) { return M2_ASC_KEYS[key] ? 'asc' : 'desc'; }
    function m2SortVal(it, key) {
        if (key === 'cls') return it.c.cls;
        if (key === 'teacher') return it.c.teacher || '';
        if (it.pending) return null;
        var m = it.m;
        if (key === 'rank') return it.small ? null : rpRank(it.c.cls).rank;
        if (key === 'score') return m.mean;
        if (key === 'diff') return it.small ? null : Math.round((m.mean - RP_GRADE.mean) * 10) / 10;
        if (key === 'pass') return it.small ? null : m.passRate;
        if (key === 'low') return it.small ? null : m.lowRate;
        if (key === 'ex') return it.small ? null : m.exRate;
        if (key === 'sub') return m.subRate;
        if (key === 'valid') return m.valid;
        return null;
    }
    /* 行模型：普通已批阅班 / 小样本班 / 未批阅班，排序与渲染共用同一份数据 */
    function m2Items() {
        return RP_CLASSES.map(function (c, i) {
            if (c.status !== 'reviewed') return { i: i, c: c, pending: true };
            var m = rpMetrics(c.cls);
            return { i: i, c: c, m: m, small: rpSmall(c), pending: false };
        });
    }
    function m2SortedItems() {
        var key = UI.m2Sort.key, dir = UI.m2Sort.dir;
        var items = m2Items();
        items.forEach(function (it) { it.v = m2SortVal(it, key); });
        items.sort(function (a, b) {
            var na = a.v == null || a.v === '', nb = b.v == null || b.v === '';
            /* 缺失值（未批阅 / 小样本隐藏项）不随升降序翻转，恒定沉底：先小样本班（原序）后未批阅班 */
            if (na || nb) {
                if (na !== nb) return na ? 1 : -1;
                return (Number(!!a.pending) - Number(!!b.pending)) || (a.i - b.i);
            }
            var r;
            if (typeof a.v === 'number' && typeof b.v === 'number') r = a.v - b.v;
            else r = String(a.v).localeCompare(String(b.v), 'zh-Hans-CN', { numeric: true });
            return dir === 'asc' ? r : -r;
        });
        return items;
    }
    function m2Th(key, label, cls) {
        var s = UI.m2Sort, on = s.key === key;
        var aria = on ? (s.dir === 'asc' ? 'ascending' : 'descending') : 'none';
        return '<th class="sortable' + (cls ? ' ' + cls : '') + (on ? ' sort-on' : '') + '" data-m2sort="' + key
            + '" aria-sort="' + aria + '" title="点击按「' + label + '」排序：升序 / 降序切换">'
            + label + '<span class="sort-icon">' + (on ? (s.dir === 'asc' ? '▲' : '▼') : '⇅') + '</span></th>';
    }
    function m2RowHtml(it) {
        var c = it.c;
        if (it.pending) {
            return '<tr class="dim"><td><b>' + c.cls + '</b></td><td>' + rpEsc(c.teacher) + '</td>'
                + '<td colspan="9" class="why">未批阅，不参与统计</td></tr>';
        }
        var m = it.m, small = it.small, rank = rpRank(c.cls);
        var d = small ? null : Math.round((m.mean - RP_GRADE.mean) * 10) / 10;
        return '<tr' + (small ? ' class="dim"' : '') + '>'
            + '<td><b><a class="cls-link" href="#" data-jumpcls="' + rpEsc(c.cls) + '" title="打开 ' + rpEsc(c.cls) + ' 班班级报告（与教师同构的教师视图，含逐人名单与跟进）">' + c.cls + ' 班</a></b></td>'
            + '<td>' + rpEsc(c.teacher) + '</td>'
            + '<td class="num">' + (small ? '<span class="na">—</span><div class="why">样本 ' + m.valid + ' 人</div>' : '<span class="rank-bdg">第 ' + rank.rank + ' / ' + rank.total + '</span>') + '</td>'
            + '<td class="num">' + m.mean + '%</td>'
            + '<td class="num">' + (small ? '—' : pp(d)) + '</td>'
            + '<td class="num">' + (small ? '<span class="na">—</span>' : m.passRate + '%') + '</td>'
            + '<td class="num">' + (small ? '<span class="na">—</span>' : m.lowRate + '%') + '</td>'
            + '<td class="num">' + (small ? '<span class="na">—</span>' : m.exRate + '%') + '</td>'
            + '<td class="num">' + m.subRate + '%</td>'
            + '<td class="num">' + m.valid + '</td>'
            + '<td class="tier-col">' + tierMiniHtml(c.cls + ' 班', m, small) + '</td>'
            + '</tr>';
    }
    function m2ToggleSort(key) {
        var s = UI.m2Sort;
        if (s.key === key) s.dir = s.dir === 'asc' ? 'desc' : 'asc';
        else { s.key = key; s.dir = m2SortDefaultDir(key); }
        setHtml('#m2 .mod-b', h4Body());
    }
    function h4Body() {
        var rows = m2SortedItems().map(m2RowHtml).join('');
        /* 年级合计行置顶：原表尾 tfoot 合计行移到表体首行（tr.sum-row），不参与排序，
           列头排序只重排其下的班级行 */
        var sumRow = '<tr class="sum-row"><td colspan="2"><b>年级合计</b>（' + rpReviewedClasses().length + ' 个已批阅班）</td>'
            + '<td class="num">—</td><td class="num">' + G.mean + '%</td><td class="num">—</td>'
            + '<td class="num">' + G.passRate + '%</td><td class="num">' + G.lowRate + '%</td>'
            + '<td class="num">' + G.exRate + '%</td><td class="num">' + G.subRate + '%</td>'
            + '<td class="num">' + G.valid + '</td>'
            + '<td class="tier-col">' + tierMiniHtml('年级', G, false) + '</td>'
            + '</tr>';

        /* 模块顶部「知识点维度」提示条、分组表头第二行、表下口径说明（.chart-note）
           与后六列（四象限判定 4 列 + 重点关注规模 2 列）已按需求取消；原独立模块 3「档位分布」的图表数据
           已整合为整合表最后一列「档位分布」（每班一行迷你五段占比条，悬停给整班账本）；
           表头除「档位分布」外均带 data-m2sort，点击走事件委托做单列排序，默认按排名升序；
           年级合计行置顶于表首、不参与排序 */
        return '<div class="tbl-wrap"><table class="tbl tbl-all">'
            + '<colgroup><col class="c-cls"><col class="c-teacher"><col class="c-rank"><col class="c-score"><col class="c-diff">'
            + '<col class="c-rate" span="4"><col class="c-valid"><col class="c-tier"></colgroup>'
            + '<thead><tr>'
            + m2Th('cls', '班级') + m2Th('teacher', '任课教师')
            + m2Th('rank', '排名', 'num') + m2Th('score', '得分率', 'num') + m2Th('diff', '与年级均差', 'num')
            + m2Th('pass', '及格率', 'num') + m2Th('low', '低分率', 'num') + m2Th('ex', '优秀率', 'num')
            + m2Th('sub', '提交率', 'num') + m2Th('valid', '有效样本', 'num')
            + '<th class="tier-col">档位分布</th>'
            + '</tr></thead><tbody>' + sumRow + rows + '</tbody>'
            + '</table></div>'
            + tierLegendHtml();
    }

    /* ══════════════════════ Q · 各班小题成绩对比（模块 3，PRD GR-15） ══════════════════════
       原讲评工作台「2.班级题目得分」卡片已取消，逐题班际对比整体迁入年级报告模块 3；
       首行固定「年级」合计（tr.sum-row 置顶、不参与排序），其下为已批阅班（按排名升序，小样本与未批阅行沉底）；
       列 = 班级 + 第 1–12 题；
       每格主值 = 本题平均分（得分率 × 本题满分，保留 1 位小数），副值 = 得分率（与年级差 ≥ meanGap 着色）；
       只呈数据：不出教学建议、不生成结论，也不挂知识点维度；口径说明收进标题旁「?」 */
    function qcmpBody() {
        var qs = RP_QUESTIONS, gRates = RP_GROUP.qRates, gap = RP_CONFIG.meanGap;
        function rowList() {
            var rows = rpReviewedClasses().map(function (c) {
                return { c: c, small: rpSmall(c), m: rpMetrics(c.cls), rank: rpRank(c.cls).rank };
            });
            rows.sort(function (a, b) {
                if (a.small !== b.small) return a.small ? 1 : -1;
                if (!a.small && a.rank !== b.rank) return a.rank - b.rank;
                return a.c.cls < b.c.cls ? -1 : 1;
            });
            RP_CLASSES.forEach(function (c) {
                if (c.status !== 'reviewed') rows.push({ c: c, pending: true });
            });
            return rows;
        }
        function qCell(c, i, small) {
            var q = qs[i], rate = c.qRates[i], diff = Math.round((rate - gRates[i]) * 10) / 10;
            var avg = (rate / 100 * q.score).toFixed(1);
            var tone = !small && Math.abs(diff) >= gap ? (diff > 0 ? ' pos' : ' neg') : '';
            var tip = c.cls + ' 班 · 第 ' + q.no + ' 题：平均 ' + avg + ' / 满分 ' + q.score + ' 分 · 得分率 '
                + rate + '%（年级 ' + gRates[i] + '%）';
            return '<td title="' + rpEsc(tip) + '"><b class="q-score">' + avg + '</b>'
                + '<span class="q-rate' + tone + '">' + rate + '%</span></td>';
        }
        var trs = rowList().map(function (it) {
            var c = it.c;
            if (it.pending) {
                return '<tr class="dim"><td><b>' + c.cls + ' 班</b></td>'
                    + '<td colspan="' + qs.length + '" class="why">未批阅，不参与统计</td></tr>';
            }
            return '<tr' + (it.small ? ' class="dim"' : '') + '>'
                + '<td><b><a class="cls-link" href="#" data-jumpcls="' + rpEsc(c.cls) + '" title="打开 ' + rpEsc(c.cls) + ' 班班级报告（与教师同构的教师视图，含逐人名单与跟进）">' + c.cls + ' 班</a></b>'
                + (it.small ? '<div class="why">样本 ' + it.m.valid + ' 人</div>' : '') + '</td>'
                + qs.map(function (q, i) { return qCell(c, i, it.small); }).join('')
                + '</tr>';
        }).join('');
        var foot = qs.map(function (q, i) {
            return '<td><b class="q-score">' + (gRates[i] / 100 * q.score).toFixed(1) + '</b>'
                + '<span class="q-rate">' + gRates[i] + '%</span></td>';
        }).join('');
        /* 年级合计行置顶于表体首行（tr.sum-row），不参与任何排序；班级行顺次排在其下 */
        var sumRow = '<tr class="sum-row"><td><b>年级</b><div class="mod-sub">有效样本 ' + G.valid + ' 人</div></td>' + foot + '</tr>';
        return '<div class="tbl-wrap"><table class="tbl tbl-qcmp">'
            + '<colgroup><col class="c-cls">' + qs.map(function () { return '<col class="c-q">'; }).join('') + '</colgroup>'
            + '<thead><tr><th>班级</th>'
            + qs.map(function (q) {
                return '<th>第 ' + q.no + ' 题<span class="th-sub">满分 ' + q.score + ' 分</span></th>';
            }).join('') + '</tr></thead>'
            + '<tbody>' + sumRow + trs + '</tbody>'
            + '</table></div>';
    }

    /* ══════════════════════ H5 · 结论汇总（模块 6，PRD GR-11） ══════════════════════
       只输出由数据现算的结论，不给教学建议；知识点与错因各自独立成段、不做交叉分析（无归因链）；
       模块 4 / 5 不生成结论，结论统一在本模块呈现 */
    function m5Ins(tone, title, desc) {
        return '<div class="insight-item i-' + tone + '"><div class="insight-t">' + title + '</div>'
            + (desc ? '<div class="insight-d">' + desc + '</div>' : '') + '</div>';
    }
    function m5Body() {
        /* ① 知识点：每维度一张发现卡（维度之间不合并、不加权折算） */
        var kCards = '';
        RP_KP_DIMS.forEach(function (d) {
            var list = rpCommonWeak(d.id), hits = list.filter(function (w) { return w.hit; });
            var rest = list.filter(function (w) { return !w.hit; });
            var mean = rpDimMean(RP_GRADE.kpRates, d.id);
            var topHit = hits[0];
            var tone = !hits.length ? 'green' : (topHit.gradeRate < RP_CONFIG.kp.weak ? 'red' : 'amber');
            var desc = '维度均掌握率 <b>' + mean + '%</b>，共 ' + rpKpsOfDim(d.id).length + ' 个知识点。';
            if (topHit) {
                desc += '最弱「<b>' + rpEsc(topHit.n) + '</b>」年级掌握率 <b>' + topHit.gradeRate + '%</b>，薄弱班覆盖 ' + topHit.weakCnt + ' / ' + topHit.poolCnt
                    + (hits[1] ? '；其次「' + rpEsc(hits[1].n) + '」' + hits[1].gradeRate + '%' : '') + '。';
            } else desc += '本维度无知识点命中薄弱规则。';
            if (rest.length) {
                var rs = rest.map(function (w) { return w.gradeRate; });
                var mn = Math.min.apply(null, rs), mx = Math.max.apply(null, rs);
                desc += '其余 ' + rest.length + ' 个知识点年级掌握率 ' + (mn === mx ? mn + '%' : mn + '%–' + mx + '%') + '。';
            }
            kCards += m5Ins(tone, rpEsc(d.n) + '：共性薄弱 <b>' + hits.length + '</b> 个', desc);
        });
        /* ② 错因结构：只看错因自身人次 / 题目分布，不往知识点上靠（错因失分统计已取消） */
        var cs = rpGroupCauseStats();
        var cCards = '';
        if (!cs.length) {
            cCards = m5Ins('blue', '本次无错因数据', '仅判分、未接入错因标注，不输出错因结构发现。');
        } else {
            var totalCnt = cs.reduce(function (s, x) { return s + x.cnt; }, 0) || 1;
            var top = cs[0];
            var topPct = Math.round(top.cnt / totalCnt * 1000) / 10;
            var qSet = {};
            cs.forEach(function (x) { x.qs.forEach(function (q) { qSet[q] = 1; }); });
            cCards += m5Ins(topPct >= 35 ? 'amber' : 'blue',
                '人次最集中：<b>' + rpEsc(top.n) + '</b> 占 <b>' + topPct + '%</b>',
                '年级错因共 <b>' + cs.length + '</b> 类、合计 <b>' + totalCnt + '</b> 人次，涉及 <b>' + Object.keys(qSet).length + '</b> 道有错因标注的题；「' + rpEsc(top.n) + '」<b>' + top.cnt + '</b> 人次'
                + (cs[1] ? '，其次「' + rpEsc(cs[1].n) + '」' + cs[1].cnt + ' 人次（' + (Math.round(cs[1].cnt / totalCnt * 1000) / 10) + '%）' : '') + '。');
            var tw = rpTopWrong(3);
            if (tw.length) {
                cCards += m5Ins('blue', '得分率最低的题',
                    tw.map(function (x) {
                        return '第 <b>' + x.no + '</b> 题（<b>' + x.rate + '%</b>，主错因「' + rpEsc(x.cause) + '」）';
                    }).join('、') + '。');
            }
        }
        /* ③ 题型得分：客观 / 主观分开取均值 */
        var obj = [], sub = [];
        RP_QUESTIONS.forEach(function (q, i) { (q.type === 'obj' ? obj : sub).push(RP_GRADE.qRates[i]); });
        function avg(a) {
            return a.length ? Math.round(a.reduce(function (s, v) { return s + v; }, 0) / a.length * 10) / 10 : null;
        }
        var objAvg = avg(obj), subAvg = avg(sub);
        var tCards = '';
        if (objAvg == null && subAvg == null) {
            tCards = m5Ins('blue', '本次无可统计的题型得分率', '');
        } else {
            var titleParts = [];
            var descParts = [];
            if (objAvg != null) { titleParts.push('客观题 <b>' + objAvg + '%</b>'); descParts.push('客观题 ' + obj.length + ' 题，年级平均得分率 ' + objAvg + '%'); }
            if (subAvg != null) { titleParts.push('主观题 <b>' + subAvg + '%</b>'); descParts.push('主观题 ' + sub.length + ' 题，年级平均得分率 ' + subAvg + '%'); }
            var tDesc = descParts.join('；') + '。';
            var tTone = 'blue';
            if (objAvg != null && subAvg != null) {
                var d0 = Math.round(Math.abs(objAvg - subAvg) * 10) / 10;
                tDesc += '两者相差 <b>' + d0 + 'pp</b>' + (d0 === 0 ? '（持平）' : (objAvg > subAvg ? '（客观题高于主观题）' : '（主观题高于客观题）')) + '。';
                if (d0 >= 8) tTone = 'amber';
            }
            tCards = m5Ins(tTone, titleParts.join(' · '), tDesc);
        }
        return '<h5 class="sub-h">知识点掌握</h5><div class="insight-list">' + kCards + '</div>'
            + '<h5 class="sub-h rp-mt">错因结构</h5><div class="insight-list">' + cCards + '</div>'
            + '<h5 class="sub-h rp-mt">题型得分</h5><div class="insight-list">' + tCards + '</div>';
    }

    /* 班名跳转班级报告：iframe / srcdoc 嵌入态走宿主 rp-nav（宿主已支持 {to:'class', cls, role}）；
       独立打开退化为整页跳转，不留死链 */
    function jumpCls(cls) {
        if (window.__RP_INLINE && typeof window.__rpInlineNav === 'function') {
            window.__rpInlineNav({ to: 'class', cls: cls, role: 'leader' });
            return;
        }
        if (window.parent && window.parent !== window) {
            try { window.parent.postMessage({ type: 'rp-nav', to: 'class', cls: cls, role: 'leader' }, '*'); } catch (e) { }
            return;
        }
        location.href = 'index.html?wb=class&cls=' + encodeURIComponent(cls) + '&role=leader';
    }

    /* ══════════════════════ 页面装配（6 模块） ══════════════════════ */
    function anchors() {
        return [
            { id: 'm1', no: '1', name: '年级概览' },
            { id: 'm2', no: '2', name: '班级成绩对比' },
            { id: 'm3', no: '3', name: '小题成绩对比' },
            { id: 'm4', no: '4', name: '知识点分析' },
            { id: 'm5', no: '5', name: '错因结构分析' },
            { id: 'm6', no: '6', name: '结论汇总' }
        ];
    }
    function setHtml(sel, html) {
        var el = document.querySelector(sel);
        if (el) el.innerHTML = html;
    }
    /* 知识点维度切换：只重绘 m4 知识点分析（表格 / 条形图 / 班级热力图）；
       m2 班级对比、m3 各班小题成绩对比、m5 错因结构与 m6 结论汇总均不挂维度，不随切换重绘 */
    function paintKp() {
        setHtml('#m4 .mod-aside', kpDimAside());
        setHtml('#m4 .mod-b', h2Body());
    }
    function setGradeCauseCard(qIdx, open) {
        var at = UI.m4Open.indexOf(qIdx);
        if (open && at < 0) UI.m4Open.push(qIdx);
        if (!open && at > -1) UI.m4Open.splice(at, 1);
        var card = document.querySelector('#m5 .m5-qcard[data-qi="' + qIdx + '"]');
        if (!card) return;
        card.classList.toggle('on', open);
        var btn = card.querySelector('.m5-qtog');
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', (open ? '收起' : '展开') + '第 ' + RP_QUESTIONS[qIdx].no + ' 题错因');
        btn.textContent = open ? '收起 ▲' : '展开 ▼';
    }
    function bindEvents() {
        onDoc('click', function (e) {
            var t = e.target.closest('[data-act],[data-kpdim],[data-kptab],[data-m2sort],[data-jumpcls],[data-kpdetail],[data-m4q],[data-m4jump],[data-wronglist],[data-wlf]');
            if (!t) return;
            /* 模块 2 班级对比：点表头单列排序（同列再点切升 / 降序，重绘本模块 .mod-b） */
            if (t.hasAttribute('data-m2sort')) {
                m2ToggleSort(t.getAttribute('data-m2sort'));
                return;
            }
            /* 知识点详情抽屉（模块 4「查看详情」） */
            if (t.hasAttribute('data-kpdetail')) {
                openKpDetail(t.getAttribute('data-kpdetail'));
                return;
            }
            /* 模块 5 与班级报告同构：题卡就地展开，矩阵 / 涉及题号直达对应题卡 */
            if (t.hasAttribute('data-m4q')) {
                var mq = parseInt(t.getAttribute('data-m4q'), 10);
                setGradeCauseCard(mq, UI.m4Open.indexOf(mq) < 0);
                return;
            }
            if (t.hasAttribute('data-m4jump')) {
                e.preventDefault();
                var mj = parseInt(t.getAttribute('data-m4jump'), 10);
                setGradeCauseCard(mj, true);
                var target = document.querySelector('#m5 .m5-qcard[data-qi="' + mj + '"]');
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                return;
            }
            /* 错误名单抽屉（模块 5：逐题错因卡 / 矩阵）与抽屉内错因筛选 */
            if (t.hasAttribute('data-wronglist')) {
                openWrongList(parseInt(t.getAttribute('data-wronglist'), 10), t.getAttribute('data-wlcf') || 'all');
                return;
            }
            if (t.hasAttribute('data-wlf')) {
                UI.wl.cause = t.getAttribute('data-wlf');
                refreshWrongList();
                return;
            }
            /* 知识点分析（模块 4）：条形图 ↔ 表格；只重绘本模块，维度不变 */
            if (t.hasAttribute('data-kptab')) {
                var kt = t.getAttribute('data-kptab');
                if (kt === UI.kpTab) return;
                UI.kpTab = kt;
                setHtml('#m4 .mod-b', h2Body());
                return;
            }
            /* 班名 → 班级报告（教师同构视图，含逐人名单与跟进） */
            if (t.hasAttribute('data-jumpcls')) {
                e.preventDefault();
                jumpCls(t.getAttribute('data-jumpcls'));
                return;
            }
            if (t.hasAttribute('data-kpdim')) {
                var dim = t.getAttribute('data-kpdim');
                if (dim === UI.kpDim) return;
                UI.kpDim = dim;
                paintKp();
                rpToast('知识点维度已切为「' + rpDim(dim).n + '」，各维度独立统计');
                return;
            }
            var act = t.dataset.act;
            if (act === 'print') rpExportSettings('export-grade.html');
        });
    }
    /* teacherHtml() 原为教师 R2 的 8 模块装配，随 R2 退役整体删除；
       本页唯一装配入口为 leaderHtml()（R4，6 模块） */
    function leaderHtml() {
        return mod('m1', '1', '年级概览', '', g1Body(), { prd: 'GR-01', help: conclHelp() })
            + mod('m2', '2', '班级成绩对比', '', h4Body(), {
                prd: 'GR-10', help: rpHelp('整合宽表口径', [
                    ['班名可点', '点班名打开该班班级报告：与任课教师完全同构（同一 6 模块、同一逐人名单、同一跟进），本页不做第二套名单'],
                    ['一张完整信息表', '行 = 班（默认按排名升序，小样本与未批阅行沉底）；列为排名、得分率与达标指标（均差 / 及格率 / 低分率 / 优秀率 / 提交率 / 有效样本）+ 档位分布（每班一行迷你占比条）；排名与得分率分两列展示，原四象限判定 4 列与重点关注规模 2 列已取消显示，表下保留档位图例行；知识点热力图、各班错因结构与逐题班际对比分别归入模块 4 / 5 / 3'],
                    ['单列排序', '表头除「档位分布」外均可点击做单列排序：班级 / 任课教师 / 排名 / 得分率 / 与年级均差 / 及格率 / 低分率 / 优秀率 / 提交率 / 有效样本；首次点击默认方向为班级 / 任课教师 / 排名升序、指标列降序，同列再点切升 / 降序；当前排序列高亮并显 ▲ / ▼，其余列显 ⇅；未批阅与小样本的缺失值（—）不随方向翻转，恒定沉底；「年级合计」行固定置顶、不参与排序'],
                    ['档位分布列', '原独立模块「档位分布」已并入本列：累计四档拆互斥五段：优秀 ≥' + RP_CONFIG.grade.ex + '% / 良好 ' + RP_CONFIG.grade.good + '–' + RP_CONFIG.grade.ex + '% / 及格 ' + RP_CONFIG.grade.pass + '–' + RP_CONFIG.grade.good + '% / 待及格 ' + RP_CONFIG.grade.low + '–' + RP_CONFIG.grade.pass + '% / 低分 &lt;' + RP_CONFIG.grade.low + '%；条宽 = 段人数 ÷ 有效样本，悬停任一段浮层给该班五档人数与占比；合计行为年级档位分布；小样本班灰条标「样本不足」'],
                    ['小样本', '有效样本 &lt; ' + RP_CONFIG.smallSample + ' 的班级标灰、档位率显示「—」、档位分布显示「样本不足」，但仍计入年级加权聚合（方案 8.1）']
                ])
            })
            + mod('m3', '3', '小题成绩对比', '', qcmpBody(), {
                prd: 'GR-15', help: rpHelp('小题成绩对比口径', [
                    ['数据来源', '原讲评工作台「班级对比 · 班级题目得分」模块已取消，逐题班际对比整体移入本模块：行 = 班（已批阅班按排名升序，小样本与未批阅行沉底），列 = 第 1–' + RP_QUESTIONS.length + ' 题（表头小字标该题满分，合计满分 ' + rpFullScore() + ' 分）'],
                    ['每格两值', '主值 = 本题平均分（本题得分率 × 该题满分，保留 1 位小数，按班级有效样本折算）；副值 = 本题得分率（%）'],
                    ['着色', '得分率与年级加权值相差 ≥ ' + RP_CONFIG.meanGap + 'pp 时着色：高于年级标绿、低于年级标红；差距在 ' + RP_CONFIG.meanGap + 'pp 以内保持灰色；小样本班不着色'],
                    ['年级行', '表首「年级」行按有效人数加权（与整份报告同一份学科组聚合），不是各班简单平均；置顶固定、不参与排序'],
                    ['小样本与未批阅', '有效样本 &lt; ' + RP_CONFIG.smallSample + ' 的班级整行标灰并注明样本人数，逐题数值照常展示且仍计入年级加权；未批阅班整行标「未批阅，不参与统计」，不出逐题值'],
                    ['班名可点', '点班名打开该班班级报告（与任课教师完全同构：同一 6 模块、同一逐人名单、同一跟进）'],
                    ['版式与打印', '固定列宽，窄屏在表格容器内横向滚动；打印时解除最小宽度与固定列宽，12 题逐列平铺']
                ])
            })
            + mod('m4', '4', '知识点分析', kpDimAside(), h2Body(), {
                prd: 'GR-08', help: rpHelp('知识点分析口径', [
                    ['只呈数据', '本模块只展示知识点维度内的数据（年级掌握率、关联题、薄弱班覆盖、掌握程度、班 × 知识点掌握率热力图），不给教学建议、不生成结论；结论统一在模块 6「结论汇总」'],
                    ['不与其他分析交互', '知识点与错因各自独立分析：本模块不设错因页签、不与错因做交叉联动，也不做「错因 × 知识点」交叉矩阵'],
                    ['知识点维度', '一个学科的知识点分多个维度（本作业演示同步 / 复习两个维度），维度并列、各自独立统计，不跨维度合并或加权；不设能力 / 核心素养维度'],
                    ['表格与条形图切换', '默认表格视图，可切条形图：条形图按掌握程度四档着色，并带 ' + RP_CONFIG.kp.master + '% 掌握线（红色虚线）；窄屏与打印自动以文字清单兜底；班 × 知识点热力图固定在切换区下方，不随 tab 隐藏'],
                    ['班级热力图', '班 × 知识点掌握率，行按班均得分率降序，独占通栏展示；列头过长时按列宽折行（最多 3 行，全名悬停可见）'],
                    ['薄弱判定', '年级掌握率 < ' + RP_CONFIG.kp.master + '% 或 薄弱班覆盖 ≥ ' + Math.round(RP_CONFIG.commonWeakCover * 100) + '% → 标「共性薄弱」；两条规则均只在本维度内计算'],
                    ['掌握分级', '四档：优秀 ≥ ' + RP_CONFIG.kp.excellent + '% · 掌握 ' + RP_CONFIG.kp.master + '–' + RP_CONFIG.kp.excellent + '% · 一般 ' + RP_CONFIG.kp.weak + '–' + RP_CONFIG.kp.master + '% · 未掌握 &lt; ' + RP_CONFIG.kp.weak + '%（边界值归上档）'],
                    ['掌握率', '知识点掌握率 = 关联题目得分率按分值加权；年级值按有效人数加权（方案 8.1）'],
                    ['关联题', '该知识点下挂的题目（按题序），点「查看详情」抽屉内可看每道关联题的年级得分率'],
                    ['查看详情', '右侧抽屉展示该知识点的薄弱命中依据、关联题明细与各班掌握率（未达掌握线的班级标灰）'],
                    ['小样本', '有效样本 &lt; ' + RP_CONFIG.smallSample + ' 的班级不参与薄弱班覆盖计算']
                ])
            })
            + mod('m5', '5', '错因结构分析', '', m4Body(), {
                prd: 'GR-09', help: rpHelp('错因结构分析口径', [
                    ['只呈数据', '按「错因人次结构与班际对比 → 错因 × 题目分布矩阵 → 逐题错因」阅读；原题目堆叠图、错因排行与典型错题 TOP10 不再重复呈现。本模块不给教学建议、不生成结论，结论统一在模块 6「结论汇总」'],
                    ['不与其他分析交互', '错因按题目聚合，不挂知识点维度，也不与知识点做交叉分析（无归因链、无「错因 × 知识点」矩阵）；模块头不设维度切换器'],
                    ['错因人次结构与班际对比', '环形图与合并表均按人次呈现结构：占比 = 该错因人次 ÷ 对应年级或班级的全部错因人次；年级与各班同时列出人次、去重人数，班级另给较年级占比差值（界面以 % 显示），末列涉及题号可展开并定位到对应题卡'],
                    ['班际提示与合计', '班级人次占比差值 ≥ +5pp 浅红提示，≤ −5pp 浅绿提示；本班未出现该错因显示 0 并标灰；末行核对年级与各班的错因人次合计'],
                    ['错因 × 题目矩阵', '默认折叠；单元格 = 该题该错因的人次，底色随本题内人次加深；点数字展开并定位到对应题卡。末行给该题做错人数，末列给各错因人次合计'],
                    ['逐题错因卡', '默认展开错因人次最高的 2 题，其余可逐卡展开；卡头给年级得分率、做错人数与本题全部错误名单入口；卡体给错因构成条和逐错因人次 / 占比 / 错误名单。打印与导出时全部题卡强制展开'],
                    ['错误名单与作答', '右侧抽屉按错因筛选该题做错学生（班级 / 姓名 / 学号 / 得分率 / 错因）；点姓名打开学生作答与错因弹窗：左侧为该生本题作答样张图，右侧为智批判定、错因、判据与分析要点，可上一人 / 下一人切换；作答图为演示样张（确定性生成），非真实扫描件'],
                    ['人次与人数口径', '人次 = 学生 × 题目，同一学生跨题可重复计人次；人数按班级与学号去重，同一学生多题出现同一错因只计 1 人。与 CR-05 使用同一份错因数集，本次未出现的错因不出行，不补 0 行'],
                    ['空态', '无错因数据（仅判分、未接入错因标注）时，整个模块显示空态提示']
                ])
            })
            + mod('m6', '6', '结论汇总', '', m5Body(), {
                prd: 'GR-11', help: rpHelp('结论汇总口径', [
                    ['只出结论、不出建议', '本模块只输出由数据现算的结论，不给备课主题 / 公开课 / 补题等教学建议；原模块 4 的「建议动作」与模块 5 的「教研落点」均已下线'],
                    ['各自独立', '结论分三块并列：知识点掌握 / 错因结构 / 题型得分，均为发现卡片（无表格）；知识点与错因各自独立，不做交叉推断（无归因链、无交叉矩阵）'],
                    ['发现卡', '每张卡左侧色条区分严重度：红 = 很弱（最弱知识点 &lt; ' + RP_CONFIG.kp.weak + '%）· 橙 = 需关注 · 绿 = 无命中 · 蓝 = 一般信息；完整数据回到模块 4 / 模块 5 查看'],
                    ['知识点结论', '逐维度一张卡（维度均掌握率 / 共性薄弱数 / 最弱知识点与薄弱班覆盖 / 其余知识点掌握率区间）；维度之间不合并、不加权折算'],
                    ['错因结构结论', '两张卡：人次最集中错因及占比（占比 ≥ 35% 标橙）/ 年级得分率最低的三道题与主错因；只看错因自身，不挂知识点维度；错因失分统计已取消'],
                    ['题型得分结论', '一张卡：客观题与主观题分别取年级得分率均值并给差值（pp），差值 ≥ 8pp 标橙'],
                    ['模型依赖', '全部结论由数据 + 固定规则拼出，无自由生成文本']
                ])
            });
    }

    /* ── 启动（页底「数据质量说明」已收进 PRD QT-01，不再渲染）── */
    document.getElementById('rp-main').innerHTML = leaderHtml();
    rpInitShell(anchors(), headActions());
    bindEvents();
};
