/* ════════════════════════════════════════════════════════════════
   report-data.js · 讲评试卷 4.0 单次作业报告（班级 / 年级）共享数据与图表库
   - 无真实数据接入：全部为演示 mock（作业报告设计方案 9.1 的 L1~L6 分层）
   - 口径与阈值集中在 RP_CONFIG（方案第八节），不硬编码
   - 本版为单次作业口径：不接入历史数据，PREV 仅作接口桩；76 班 valid=9 → 触发 8.1 小样本保护
   - 图表纯 SVG（方案 10.3），打印友好
   ════════════════════════════════════════════════════════════════ */
'use strict';

/* ── L6 配置层：阈值集中管理 ── */
var RP_CONFIG = {
    grade: { ex: 90, good: 80, pass: 60, low: 30 },   /* 等级分档：读取生产「设置等级」四档口径 */
    lecture: 70,                                      /* 重点讲评题阈值（报告内可调，调完实时重算） */
    kp: { excellent: 90, master: 80, weak: 60 },        /* 知识点掌握分级四档（左闭右开）：优秀 ≥ 90 / 掌握 80–90 / 一般 60–80 / 未掌握 < 60 */
    commonWeakCover: 0.5,                             /* 学科组共性薄弱：薄弱班覆盖 ≥ 50% */
    meanGap: 3,                                       /* 与学科组均分差判定线：超出 ±3pp 才判「明显高于 / 低于学科组」 */
    bestGap: 8,                                       /* 与学科组最优班逐题差判定线：单题落后 ≥ 8pp 才算需对标题（逐题口径，与 meanGap 的班级整体位置线不是同一件事） */
    sdPp: 15,                                         /* 标准差判定线：≥ 15pp 判两极分化（同时用于班际极差是否分化的判定） */
    lowWarn: 10,                                      /* 低分率预警线：> 10% 标黄并在汇总结论句内提示及格线下占比 */
    sig: { two: 0.01, one: 0.05 },                    /* 显著性水平 */
    smallSample: 10                                   /* 小样本保护线：有效样本 < 10 */
};

/* ── URL 参数：?hw=&cls=&role=&embed=&q= ──
   整合版嵌入 srcdoc iframe 时无地址栏，由宿主在 <head> 注入 window.__RPQ（同格式 query 字符串）；
   独立打开时仍读 location.search（旧契约不变） */
var RP_PARAMS = (function () {
    var q = new URLSearchParams((typeof window.__RPQ === 'string' && window.__RPQ) ? window.__RPQ : location.search);
    return {
        hw: q.get('hw') || 'HW-0910-U1',
        cls: q.get('cls') || '71',
        role: q.get('role') === 'leader' ? 'leader' : 'teacher',
        q: q.get('q') || '',
        anchor: q.get('anchor') || '',
        embed: q.get('embed') === '1',
        /* 导出壳页回传「仅显示需讲解」筛选状态：lectall=1 = 源页取消勾选（导出全部题） */
        lectall: q.get('lectall') === '1',
        /* 本页文件名：srcdoc 无地址栏，宿主注入；独立打开时为空（回退 location.pathname） */
        page: q.get('page') || ''
    };
})();
function rpUrl(patch) {
    /* 嵌入（srcdoc 注入 __RPQ）时以注入参数为基重建：about:srcdoc 下 location.search/pathname 不可用，
       且必须保留 embed=1 与 hw/cls/role，否则页内跳转会丢上下文，甚至在 iframe 内加载出无 embed 的整页（顶栏重复） */
    var embedded = (typeof window.__RPQ === 'string' && window.__RPQ);
    var q = new URLSearchParams(embedded ? window.__RPQ : location.search);
    Object.keys(patch).forEach(function (k) {
        if (patch[k] === null || (k === 'role' && patch[k] === 'teacher')) q.delete(k);
        else q.set(k, patch[k]);
    });
    var base = embedded ? (RP_PARAMS.page || location.pathname) : location.pathname;
    var s = q.toString();
    return base + (s ? '?' + s : '');
}
/* 内联挂载（index.html 同页直挂，无 iframe）：参数热切换只改 RP_PARAMS，由宿主重新 mount；
   rpGo 为页内跳转统一入口——内联态优先走宿主钩子 __rpInlineNav（同页重挂，不导航地址栏），
   独立 / 嵌入态回退 rpUrl 地址栏跳转（旧契约不变） */
function rpSetParams(patch) {
    Object.keys(patch || {}).forEach(function (k) {
        if (k === 'role') RP_PARAMS.role = patch[k] === 'leader' ? 'leader' : 'teacher';
        else if (k === 'embed') RP_PARAMS.embed = !!patch[k];
        else RP_PARAMS[k] = patch[k] == null ? '' : patch[k];
    });
    /* 作业切换 → 学科数据包切换：化学作业（HW-0920-CHE）用化学学科包（题目 / 知识点 / 错因 / 作答样张），
       其余演示作业沿用英语 Unit1 包；报告页每次 rpSetParams 后再 mount，故在此统一换包 */
    if (typeof rpApplyHw === 'function') rpApplyHw(RP_PARAMS.hw);
}
function rpGo(patch) {
    rpSetParams(patch);
    if (window.__RP_INLINE && typeof window.__rpInlineNav === 'function') { window.__rpInlineNav(patch); return; }
    location.href = rpUrl(patch);
}

/* ── 作业元信息（与 list.html HOMEWORK 口径一致的演示值） ── */
var RP_HW = {
    id: 'HW-0910-U1', name: 'unit1 单元检测一', subject: '英语', type: '校本作业',
    /* 满分与 RP_QUESTIONS 分值合计一致（12 题 Σ=105）；不再挂 150，避免表头口径与逐题分值打架 */
    fullScore: 105, reviewedAt: '2026-09-10 16:42'
};

/* ── L1 题目层：groupBase 为学科组目标得分率，班级得分率由偏置+确定性扰动生成后回算 ──
   marked：需讲评的另一种来源——学生端主动标记 / 教师端批改时标记（null = 未标记，只看得分率） */
/* kps：题目 ↔ 知识点为多对多映射，一道题可关联多个知识点，且允许跨维度挂接
   （演示 mock：先列同步知识点、再列复习知识点；生产需知识图谱映射表）
   cw：该题的错因构成权重（演示 mock）——键为错因 id、值为该错因占「本题做错学生」的百分比，
       权重最大者即 q.cause（该题主错因）；一次作业内同一道题可能对应不止一类错因 */
var RP_QUESTIONS = [
    { no: '1',  type: 'obj', score: 5,  kps: ['sy1', 'kp1'], groupBase: 92, cause: 'c1', cw: { c1: 70, c2: 30 }, correct: 'B', stem: '冠词辨析：a / an / the 在泛指与特指中的选择' },
    { no: '2',  type: 'obj', score: 5,  kps: ['sy1', 'kp2'], groupBase: 88, cause: 'c2', cw: { c2: 78, c1: 22 }, correct: 'D', marked: 'stu', stem: '介词固定搭配（depend on / result in）' },
    { no: '3',  type: 'obj', score: 5,  kps: ['sy2', 'kp3'], groupBase: 74, cause: 'c3', cw: { c3: 74, c1: 26 }, correct: 'C', stem: '定语从句关系词选择（which / that / where）' },
    { no: '4',  type: 'obj', score: 5,  kps: ['sy2', 'kp3', 'kp2'], groupBase: 66, cause: 'c3', cw: { c3: 66, c4: 34 }, correct: 'A', stem: '定语从句省略与介词 + 关系代词' },
    { no: '5',  type: 'obj', score: 5,  kps: ['sy3', 'kp4'], groupBase: 81, cause: 'c4', cw: { c4: 62, c3: 38 }, correct: 'B', stem: '非谓语动词 doing / done 作状语' },
    { no: '6',  type: 'obj', score: 5,  kps: ['sy3', 'kp4'], groupBase: 58, cause: 'c4', cw: { c4: 70, c5: 30 }, correct: 'C', stem: '非谓语动词独立主格与逻辑主语一致' },
    { no: '7',  type: 'obj', score: 5,  kps: ['sy4', 'kp5'], groupBase: 69, cause: 'c5', cw: { c5: 76, c1: 24 }, correct: 'D', stem: '虚拟语气条件句（与现在/过去事实相反）' },
    { no: '8',  type: 'obj', score: 5,  kps: ['sy4', 'kp5'], groupBase: 63, cause: 'c5', cw: { c5: 70, c3: 30 }, correct: 'B', stem: '虚拟语气含蓄条件（without / but for）' },
    { no: '9',  type: 'sub', score: 10, kps: ['sy5', 'kp6', 'kp7'], groupBase: 77, cause: 'c1', cw: { c1: 58, c2: 42 }, stem: '完形填空：上下文线索推断（8 空）' },
    { no: '10', type: 'sub', score: 10, kps: ['sy6', 'kp7'], groupBase: 71, cause: 'c2', cw: { c2: 64, c1: 36 }, marked: 'tea', stem: '阅读理解：主旨大意与作者态度' },
    { no: '11', type: 'sub', score: 20, kps: ['sy5', 'kp6', 'kp4'], groupBase: 64, cause: 'c6', cw: { c6: 60, c5: 40 }, stem: '语法填空：词形转换与句法结构' },
    { no: '12', type: 'sub', score: 25, kps: ['sy7', 'kp8'], groupBase: 60, cause: 'c6', cw: { c6: 80, c2: 20 }, stem: '应用文写作：建议信（格式 / 内容 / 语言）' }
];

/* ── AI 汇总分析（演示 mock，讲评清单整合表「典型错误 / 优秀作答」两列的数据源）──
   键 = 题号 no；
   - err：本题典型错误，pct = 占该题错答人次的比例（降序），表格只展示前两条，超出以「另有 N 类」提示；
   - sol：本题优秀作答的不同解法（k 解法标签，t 作答要点 / 原文摘录）；学生姓名不写死，
          渲染时从本班高分段学生（与「学生名单」同一份花名册）里取，不出现名单外的名字 */
var RP_QAI = {
    '1': {
        err: [{ pct: 46, t: '按拼写选 a / an（如 a hour），忽略首音素读音' }, { pct: 27, t: '泛指与特指混用：前文已出现的名词仍用 a / an' }],
        sol: [{ k: '解法一', t: '先读首音素：an hour / a useful book，元音音素用 an' }, { k: '解法二', t: '看语境回指：第二次出现的名词用 the，先排除 a / an' }]
    },
    '2': {
        err: [{ pct: 51, t: 'depend 后误接 in / at，depend on 搭配记错' }, { pct: 24, t: 'result in 与 result from 因果方向混淆' }],
        sol: [{ k: '解法一', t: '按「动词 + 介词」原形复述：depend on / result in' }, { k: '解法二', t: '按因果语义判断：in 指向结果，from 指向原因' }]
    },
    '3': {
        err: [{ pct: 48, t: '见先行词是物就选 which，忽略从句缺状语' }, { pct: 26, t: '先行词与关系词指代关系判断错误' }],
        sol: [{ k: '解法一', t: '还原从句看缺什么：缺状语用 where，缺主宾语用 which' }, { k: '解法二', t: '把先行词代进从句试读：the place in which / where 通顺' }]
    },
    '4': {
        err: [{ pct: 43, t: '介词不看从句动词搭配，凭语感硬选 that' }, { pct: 30, t: '关系代词作宾语时介词漏写或多余' }],
        sol: [{ k: '解法一', t: '先定从句动词搭配，再把介词提前 + which' }, { k: '解法二', t: '把从句还原成完整陈述句，确认介词后再前置' }]
    },
    '5': {
        err: [{ pct: 50, t: '不判逻辑主语，主动 doing 与被动 done 混用' }, { pct: 25, t: '未看主句谓语时态，分词先后关系不匹配' }],
        sol: [{ k: '解法一', t: '先找动作发出者：主动 doing、被动 done' }, { k: '解法二', t: '看先后：先于谓语用 having done，同时用 doing' }]
    },
    '6': {
        err: [{ pct: 47, t: '独立主格里的逻辑主语与主句主语混为一谈' }, { pct: 30, t: 'with 复合结构中宾语与补足语关系判断错' }],
        sol: [{ k: '解法一', t: '主语不同时用「名词 + 分词」独立主格，不加谓语' }, { k: '解法二', t: 'with + 宾语 + doing / done，按宾语主动被动选' }]
    },
    '7': {
        err: [{ pct: 48, t: '与过去事实相反，从句误用一般过去时' }, { pct: 27, t: '主从句时态呼应按现在事实排' }],
        sol: [{ k: '解法一', t: '划时间轴：与过去相反，从句 had done、主句 would have done' }, { k: '解法二', t: '先圈时间状语（yesterday / last year），再定时态' }]
    },
    '8': {
        err: [{ pct: 45, t: '没识别 without / but for 的含蓄虚拟含义' }, { pct: 29, t: 'but for 后误接完整从句，实际只接名词短语' }],
        sol: [{ k: '解法一', t: '把 without 还原为 If there were no...，再定时态' }, { k: '解法二', t: '按现 / 过去相反分两支：would do / would have done' }]
    },
    '9': {
        err: [{ pct: 41, t: '只看空格所在单句，未回看前后文复现线索' }, { pct: 27, t: '近义词辨析脱离上下文，按常见搭配硬填' }],
        sol: [{ k: '解法一', t: '通读首句定主题，再找原词 / 同义复现锁定线索' }, { k: '解法二', t: '按转折、因果、让步逐空校验，代入整段回读' }]
    },
    '10': {
        err: [{ pct: 43, t: '用细节代替主旨，把某段分论点当全文主旨' }, { pct: 30, t: '作者态度按常识立场猜，忽略文中情感词' }],
        sol: [{ k: '解法一', t: '合并首尾段主题句与各段首句，用一句话概括主旨' }, { k: '解法二', t: '圈出评价性形容词、副词，再对应态度选项' }]
    },
    '11': {
        err: [{ pct: 39, t: '词形转换漏变词性（形容词 / 副词 / 名词）' }, { pct: 28, t: '句法结构缺一步：从句引导词与并列连词判断错' }],
        sol: [{ k: '解法一', t: '先定空格在句中的成分，再定词性、词形' }, { k: '解法二', t: '先断句找谓语，再补引导词与并列连词' }]
    },
    '12': {
        err: [{ pct: 37, t: '要点覆盖不全：漏活动安排或未给具体建议' }, { pct: 33, t: '格式失范：称呼 / 结尾 / 分段不合建议信' }, { pct: 18, t: '句式单一，缺衔接词与高级表达' }],
        sol: [{ k: '解法一', t: '三段式：寒暄 + 目的 → 三条建议 First / Besides / Finally → 祝愿' }, { k: '解法二', t: '建议 + 理由：每条后接 because / which 说明依据' }]
    }
};

/* ── L2 知识点层：一个学科的知识点分多个维度（同步 / 复习…），每个知识点只归属一个维度 ──
   - 维度是并列关系，没有「能力 / 核心素养」维度，也不由知识点反推任何能力项；
   - 各维度独立统计：维度内知识点掌握率只由「挂在该知识点上的题」计算，不跨维度合并、不加权折算；
   - 一道题可同时挂接多个维度的知识点（见 q.kps），各维度各算各的，互不抵扣。 */
var RP_KP_DIMS = [
    { id: 'sync',   n: '同步知识点', short: '同步', desc: '随教材单元进度（Unit 1）' },
    { id: 'review', n: '复习知识点', short: '复习', desc: '语法与题型专题复习' }
];
var RP_KP_DIM_DEFAULT = RP_KP_DIMS[0].id;
var RP_KPS = [
    /* 同步知识点：随 Unit 1 教材进度 */
    { id: 'sy1', dim: 'sync', n: 'Unit1 语法·冠词与介词' },
    { id: 'sy2', dim: 'sync', n: 'Unit1 语法·定语从句' },
    { id: 'sy3', dim: 'sync', n: 'Unit1 语法·非谓语动词' },
    { id: 'sy4', dim: 'sync', n: 'Unit1 语法·虚拟语气' },
    { id: 'sy5', dim: 'sync', n: 'Unit1 语篇·完形与语法填空' },
    { id: 'sy6', dim: 'sync', n: 'Unit1 语篇·阅读主旨' },
    { id: 'sy7', dim: 'sync', n: 'Unit1 写作·建议信' },
    /* 复习知识点：语法 / 题型专题（与同步维度同名知识点分属不同维度，各自独立统计） */
    { id: 'kp1', dim: 'review', n: '冠词与名词' },
    { id: 'kp2', dim: 'review', n: '介词与介词短语' },
    { id: 'kp3', dim: 'review', n: '定语从句' },
    { id: 'kp4', dim: 'review', n: '非谓语动词' },
    { id: 'kp5', dim: 'review', n: '虚拟语气' },
    { id: 'kp6', dim: 'review', n: '完形与语法填空·句法' },
    { id: 'kp7', dim: 'review', n: '阅读理解·主旨态度' },
    { id: 'kp8', dim: 'review', n: '应用文写作' }
];

/* ── 班级池：bias 为相对学科组的教学偏置；group 为学科组标识（与作业学科同值，
   报告里所有「对比基准」只在同组班内聚合，跨学科组的班一律不进分母）；
   76 班 valid=9 触发小样本保护；72 班未批阅 ── */
var RP_CLASSES = [
    { cls: '71', teacher: '王晓明', group: '英语', total: 35, submitted: 35, abnormal: 1, bias: 1.6,  sd: 11, seed: 71, status: 'reviewed', timeMed: 33 },
    { cls: '72', teacher: '李婷',   group: '英语', total: 35, submitted: 35, abnormal: 0, bias: 0,    sd: 12, seed: 72, status: 'pending' },
    { cls: '73', teacher: '张伟',   group: '英语', total: 35, submitted: 35, abnormal: 1, bias: 3.4,  sd: 10, seed: 73, status: 'reviewed', timeMed: 31 },
    { cls: '74', teacher: '陈静',   group: '英语', total: 35, submitted: 34, abnormal: 2, bias: 0.2,  sd: 13, seed: 74, status: 'reviewed', timeMed: 35 },
    { cls: '75', teacher: '刘洋',   group: '英语', total: 35, submitted: 33, abnormal: 0, bias: -3.4, sd: 14, seed: 75, status: 'reviewed', timeMed: 37 },
    { cls: '76', teacher: '赵磊',   group: '英语', total: 20, submitted: 15, abnormal: 6, bias: -5.2, sd: 16, seed: 76, status: 'reviewed', timeMed: 40 }
];
RP_CLASSES.forEach(function (c) { c.valid = c.status === 'reviewed' ? c.submitted - c.abnormal : 0; });

/* ── 学科组口径（唯一入口）：本作业学科下的全部教学班 / 已批阅班
   班级报告、作文报告的所有「对比学科组」数据都从这里取分母，页面不再各自 filter ── */
function rpAllClasses() {
    return RP_CLASSES.filter(function (c) { return c.group === RP_HW.subject; });
}
function rpGroupClasses() {
    return rpAllClasses().filter(function (c) { return c.status === 'reviewed'; });
}

/* ── 确定性伪随机（mulberry32）：刷新稳定 ── */
function rpRand(seed) {
    var a = seed >>> 0;
    return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
function rpClamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

/* ── 生成班级题级得分率 → 回算班级均分 / 学科组均分（人数加权，方案 8.1） ──
   切学科包（rpApplyPack）后 RP_QUESTIONS / RP_KPS / RP_CLASSES 整包替换，需重跑本函数回算派生态 */
var RP_GROUP, RP_BEST, RP_GRADE;   /* 学科组聚合 / 学科组最优班 / 年级兼容别名：由 rpRebuildDerived 回算，声明置顶避免 strict 模式未声明赋值 */
function rpRebuildDerived() {
    RP_CLASSES.forEach(function (c) { c.valid = c.status === 'reviewed' ? c.submitted - c.abnormal : 0; });
    var totalScore = RP_QUESTIONS.reduce(function (s, q) { return s + q.score; }, 0);
    RP_CLASSES.forEach(function (c) {
        if (c.status !== 'reviewed') return;
        var r = rpRand(c.seed * 97 + 13);
        c.qRates = RP_QUESTIONS.map(function (q) {
            return Math.round(rpClamp(q.groupBase + c.bias + (r() * 10 - 5), 8, 99) * 10) / 10;
        });
        c.mean = Math.round(RP_QUESTIONS.reduce(function (s, q, i) { return s + c.qRates[i] * q.score; }, 0) / totalScore * 10) / 10;
        /* 知识点得分率 = 该知识点关联题目得分率的题均（一道题关联多个知识点时，同时计入每个关联知识点；再加微小扰动） */
        var r2 = rpRand(c.seed * 31 + 7);
        c.kpRates = {};
        RP_KPS.forEach(function (k) {
            var qs = RP_QUESTIONS.map(function (q, i) { return q.kps.indexOf(k.id) >= 0 ? c.qRates[i] : null; }).filter(function (v) { return v !== null; });
            c.kpRates[k.id] = Math.round((qs.reduce(function (s, v) { return s + v; }, 0) / qs.length + (r2() * 4 - 2)) * 10) / 10;
        });
    });
    var reviewed = rpGroupClasses();
    var wSum = reviewed.reduce(function (s, c) { return s + c.valid; }, 0);
    RP_GROUP = {
        valid: wSum,
        mean: Math.round(reviewed.reduce(function (s, c) { return s + c.mean * c.valid; }, 0) / wSum * 10) / 10,
        qRates: RP_QUESTIONS.map(function (q, i) {
            return Math.round(reviewed.reduce(function (s, c) { return s + c.qRates[i] * c.valid; }, 0) / wSum * 10) / 10;
        }),
        kpRates: (function () {
            var o = {};
            RP_KPS.forEach(function (k) {
                o[k.id] = Math.round(reviewed.reduce(function (s, c) { return s + c.kpRates[k.id] * c.valid; }, 0) / wSum * 10) / 10;
            });
            return o;
        })(),
        timeMed: 34
    };
    /* 学科组最优班（匿名聚合标签，R2 模块 2 用，不暴露班名） */
    RP_BEST = reviewed.slice().sort(function (a, b) { return b.mean - a.mean; })[0];
    RP_GRADE = RP_GROUP;
}
rpRebuildDerived();

/* ── 正态 CDF（Abramowitz-Stegun）→ 档位率 / 显著性 ── */
function rpPhi(z) {
    var t = 1 / (1 + 0.2316419 * Math.abs(z));
    var d = 0.3989423 * Math.exp(-z * z / 2);
    var p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z >= 0 ? 1 - p : p;
}
/* 由均分/标准差近似四档占比（%）——累计口径，仅在拿不到学生明细时兜底 */
function rpTierRates(mean, sd) {
    var g = RP_CONFIG.grade;
    return {
        ex: Math.round((1 - rpPhi((g.ex - mean) / sd)) * 1000) / 10,
        good: Math.round((1 - rpPhi((g.good - mean) / sd)) * 1000) / 10,
        pass: Math.round((1 - rpPhi((g.pass - mean) / sd)) * 1000) / 10,
        low: Math.round(rpPhi((g.low - mean) / sd) * 1000) / 10
    };
}
/* 两比例 z 检验 → 显著性标记（R3/R4 班际差异） */
function rpZTest(x1, n1, x2, n2) {
    if (!n1 || !n2) return { z: 0, p: 1, mark: '' };
    var p1 = x1 / n1, p2 = x2 / n2, p = (x1 + x2) / (n1 + n2);
    if (p <= 0 || p >= 1) return { z: 0, p: 1, mark: '' };
    var se = Math.sqrt(p * (1 - p) * (1 / n1 + 1 / n2));
    if (!se) return { z: 0, p: 1, mark: '' };
    var z = (p1 - p2) / se, pv = 2 * (1 - rpPhi(Math.abs(z)));
    return { z: Math.round(z * 100) / 100, p: pv, mark: pv < RP_CONFIG.sig.two ? '**' : (pv < RP_CONFIG.sig.one ? '*' : '') };
}
function rpSmall(c) { return c.valid < RP_CONFIG.smallSample; }
function rpPp(v) { var s = v > 0 ? '+' : (v < 0 ? '−' : ''); return s + Math.abs(Math.round(v * 10) / 10) + '%'; }
/* ── 得分率（%）↔ 平均分换算：满分取题目分值合计（RP_QUESTIONS Σ = 105），与导出元信息同一口径 ──
   KPI 里「平均分」与「得分率」两卡并列展示，换算只在展示层做，不回写任何比率；
   差值的单位随卡片走：平均分用「分」，得分率 / 各档率差值界面用「%」展示（数值仍按百分点差计算） */
function rpFullScore() { return rpTotalScore(); }
function rpScoreOf(rate) { return Math.round(rate * rpTotalScore() / 100 * 10) / 10; }
/* 得分率差 / 标准差（pp）→ 分值：与 rpScoreOf 同一把尺子线性换算，不回写任何比率 */
function rpScoreSpread(pp) { return Math.round(pp * rpTotalScore() / 100 * 10) / 10; }
function rpScoreDiff(v) { var s = v > 0 ? '+' : (v < 0 ? '−' : ''); return s + Math.abs(v).toFixed(1) + ' 分'; }
/* 掌握率四档（左闭右开）：≥ 优秀线 → 优秀；≥ 掌握线 → 掌握；≥ 未掌握线 → 一般；其余 → 未掌握。
   边界值归上档：90 算优秀、80 算掌握、60 算一般，与「< 60 未掌握」一致 */
function rpKpLevel(rate) {
    if (rate >= RP_CONFIG.kp.excellent) return 'excellent';
    if (rate >= RP_CONFIG.kp.master) return 'master';
    if (rate >= RP_CONFIG.kp.weak) return 'general';
    return 'none';
}
var RP_KP_LEVEL_NAME = { excellent: '优秀', master: '掌握', general: '一般', none: '未掌握' };
/* 档位配色：优秀取主色蓝（与知识图谱模块的掌握程度四档同源），掌握绿 → 一般橙 → 未掌握红；
   图表条、图例、表内标签、热力格同源，不各写一套 */
var RP_KP_LEVEL_COLOR = { excellent: '#2468f2', master: '#16a34a', general: '#f59e0b', none: '#dc2626' };
/* 热力格浅底/深字配套色：优秀与主色同源（--rp-blue-600），不另立一套蓝 */
var RP_KP_LEVEL_HEAT = {
    excellent: { bg: '#dbe7ff', fg: '#1d4fd7' },
    master: { bg: '#dcfce7', fg: '#166534' },
    general: { bg: '#fef9c3', fg: '#854d0e' },
    none: { bg: '#fee2e2', fg: '#991b1b' }
};

/* ── 知识点维度：元信息 / 维度内知识点 / 知识点归属（统一入口，避免各模块自行过滤） ── */
function rpDim(id) {
    var d = RP_KP_DIMS.find(function (x) { return x.id === (id || RP_KP_DIM_DEFAULT); });
    return d || RP_KP_DIMS[0];
}
function rpKpsOfDim(dim) {
    var d = rpDim(dim);
    return RP_KPS.filter(function (k) { return k.dim === d.id; });
}
function rpKpOf(id) { return RP_KPS.find(function (k) { return k.id === id; }); }
function rpKpDimOf(id) { var k = rpKpOf(id); return k ? rpDim(k.dim) : null; }
/* 维度均掌握率：该维度内知识点掌握率的算术平均；维度之间各算各的，不合并、不加权折算 */
function rpDimMean(rates, dim) {
    var ks = rpKpsOfDim(dim), n = ks.length;
    if (!n) return null;
    var s = ks.reduce(function (a, k) { return a + (rates[k.id] == null ? 0 : rates[k.id]); }, 0);
    return Math.round(s / n * 10) / 10;
}
/* 知识点 chip：data-dim 供样式区分维度（同步蓝 / 复习紫），title 标出所属维度 */
function rpKpChip(id) {
    var k = rpKpOf(id);
    if (!k) return '<span class="kp-chip">' + rpEsc(id) + '</span>';
    var d = rpDim(k.dim);
    return '<span class="kp-chip" data-dim="' + d.id + '" title="' + rpEsc(d.n) + '">' + rpEsc(k.n) + '</span>';
}

/* ── L3 学生层：为报告班级生成确定性学生（结构蓝本沿用讲评页 studentData 字段命名） ── */
var RP_SURN = ['李', '王', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴', '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马', '罗'];
var RP_GIVEN = ['浩然', '雨桐', '子轩', '欣怡', '梓豪', '语嫣', '明哲', '思远', '佳琪', '博文', '若曦', '天宇', '梦瑶', '俊杰', '晓雯', '鹏飞', '雅静', '志强', '慧敏', '建国', '诗涵', '宇航', '嘉怡', '泽民', '婉清', '鸿煊', '静怡', '睿渊', '乐瑶', '昊然', '书瑶', '凯瑞', '芷若', '煜城', '曼雯'];
var RP_STU_CACHE = {};   /* 学生花名册确定性生成，缓存后多处调用（题级失分 / 未掌握人数 / 分层）不再重复造人 */
function rpStudents(cls) {
    if (RP_STU_CACHE[cls]) return RP_STU_CACHE[cls];
    var c = RP_CLASSES.find(function (x) { return x.cls === cls; });
    if (!c || c.status !== 'reviewed') return [];
    var r = rpRand(c.seed * 131 + 5), arr = [], i;
    for (i = 0; i < c.submitted; i++) {
        var u = r() + r() + r();                       /* 近似正态 */
        var rate = Math.round(rpClamp(c.mean + (u - 1.5) / 1.5 * c.sd * 1.4, 6, 100) * 10) / 10;
        var unanswered = r() < 0.14 ? 2 + Math.floor(r() * 2) : (r() < 0.2 ? 1 : 0);
        arr.push({
            /* 名池与 7 步长不互质（gcd(7,35)=7），不加 floor(i/20) 偏移时 20 号后的学生与 20 号前同姓同名 */
            name: RP_SURN[i % RP_SURN.length] + RP_GIVEN[(i * 7 + c.seed + Math.floor(i / 20)) % RP_GIVEN.length],
            examNum: '2026' + cls + String(i + 1).padStart(2, '0'),
            scoreRate: rate,
            blankCount: unanswered,
            timeUsed: Math.round(24 + r() * 20),
            status: i < c.abnormal ? 'abnormal' : 'normal'
        });
    }
    arr.sort(function (a, b) { return b.scoreRate - a.scoreRate; });
    /* 学科组排名按「班内名次 × 学科组/本班样本比 + 班均偏置」折算：班内名次越靠前，学科组名次必然越靠前（同增同减，不再有并列倒挂） */
    var gScale = c.valid ? RP_GROUP.valid / c.valid : 1;
    var gOff = Math.round((RP_GROUP.mean - c.mean) * 1.2);
    arr.forEach(function (s, idx) {
        s.classRank = idx + 1;
        s.gradeRank = Math.max(1, Math.round((idx + 0.5) * gScale) + gOff);
        /* 预警规则（单次口径：只用「本次低分」「本次答题异常」两条） */
        s.tags = [];
        if (s.scoreRate <= 60) s.tags.push('本次低分');
        if (s.blankCount >= 2) s.tags.push('本次答题异常');
        /* 薄弱知识点：每个维度各取一个，带维度前缀（维度独立，不跨维度混排）。
           班级掌握率是全班同一份，直接取最弱会让每个学生的「薄弱」完全相同；
           这里用学生种子在维度内按（100 − 班级掌握率）加权抽一个：逐人有差异，
           但仍与该维度全班强弱同向（越弱的知识点越容易被抽中） */
        var wr = rpRand(c.seed * 977 + idx * 13 + 7);
        s.weak = RP_KP_DIMS.map(function (d) {
            var ks = rpKpsOfDim(d.id).slice().sort(function (a, b) { return c.kpRates[a.id] - c.kpRates[b.id]; });
            if (!ks.length) return null;
            var cum = 0, ws = ks.map(function (k) { cum += Math.max(6, 100 - c.kpRates[k.id]); return cum; });
            var rv = wr() * cum, pick = ks[ks.length - 1];
            for (var j = 0; j < ks.length; j++) { if (rv <= ws[j]) { pick = ks[j]; break; } }
            return d.short + '·' + pick.n;
        }).filter(Boolean);
    });
    RP_STU_CACHE[cls] = arr;
    return arr;
}
/* 某题做错的学生名单（客观题按选项分布、主观题按得分率反推） */
function rpWrongStudents(cls, qIdx) {
    var c = RP_CLASSES.find(function (x) { return x.cls === cls; });
    var stus = rpStudents(cls);
    var q = RP_QUESTIONS[qIdx];
    var pWrong = 1 - (c.qRates[qIdx] || 0) / 100;
    return stus.filter(function (s, i) {
        var r = rpRand(c.seed * 1000 + qIdx * 97 + i)();
        return r < pWrong * (s.scoreRate < c.mean ? 1.25 : 0.8);
    });
}
/* 客观题选项分布（人数，正确项占比 = 得分率） */
function rpOptionDist(cls, qIdx) {
    var c = RP_CLASSES.find(function (x) { return x.cls === cls; });
    var q = RP_QUESTIONS[qIdx];
    if (q.type !== 'obj') return null;
    var r = rpRand(c.seed * 500 + qIdx * 31);
    var correct = Math.round(c.valid * (c.qRates[qIdx] || 0) / 100);
    var rest = c.valid - correct, keys = ['A', 'B', 'C', 'D'].filter(function (k) { return k !== q.correct; });
    var w = keys.map(function () { return 0.4 + r(); }), wSum = w.reduce(function (s, v) { return s + v; }, 0);
    var out = [], left = rest;
    keys.forEach(function (k, i) {
        var v = i === keys.length - 1 ? left : Math.round(rest * w[i] / wSum);
        left -= v; out.push({ k: k, v: v, correct: false });
    });
    out.push({ k: q.correct, v: correct, correct: true });
    return out.sort(function (a, b) { return a.k < b.k ? -1 : 1; });
}

/* ════ 未交名单：本次未提交的学生 ════
   未提交不按 0 分计入学业指标，只影响提交率；名单供教师催交（不参与任何均值 / 档位计算） */
function rpUnsubmitted(cls) {
    var c = RP_CLASSES.find(function (x) { return x.cls === cls; });
    if (!c || c.status !== 'reviewed') return [];
    var lack = Math.max(0, c.total - c.submitted), out = [];
    for (var i = 0; i < lack; i++) {
        var k = c.submitted + i;
        out.push({
            name: RP_SURN[k % RP_SURN.length] + RP_GIVEN[(k * 7 + c.seed + 3 + Math.floor(k / 20)) % RP_GIVEN.length],
            examNum: '2026' + cls + String(k + 1).padStart(2, '0'),
            status: '未提交'
        });
    }
    return out;
}

/* 知识点未掌握人数（题目级近似）：取该知识点关联题中得分率最低一题的做错人数。
   生产接入学生 × 知识点明细后应改为真实未掌握人数（方案 9.3 P2 知识图谱映射） */
function rpKpWeakN(cls, kpId) {
    var c = RP_CLASSES.find(function (x) { return x.cls === cls; });
    if (!c || !c.qRates) return 0;
    var idx = -1;
    RP_QUESTIONS.forEach(function (q, i) {
        if (q.kps.indexOf(kpId) < 0) return;
        if (idx < 0 || c.qRates[i] < c.qRates[idx]) idx = i;
    });
    return idx < 0 ? 0 : rpWrongStudents(cls, idx).length;
}

/* ════ 需讲评判定：三种来源取并集（缺一不可） ════
   ① 学生端标记（学生自己点「没懂 / 需讲」） ② 教师端标记（批改时手动标记）
   ③ 得分率默认标记（得分率 < 讲评阈值，默认 RP_CONFIG.lecture = 70%，报告内可调）
   返回 null 表示不需讲评；否则返回 { k, n } 供徽标渲染 */
function rpMarkSource(rate, idx, thr) {
    var q = RP_QUESTIONS[idx];
    if (q && q.marked === 'stu') return { k: 'stu', n: '学生标记' };
    if (q && q.marked === 'tea') return { k: 'tea', n: '教师标记' };
    return rate < (thr == null ? RP_CONFIG.lecture : thr) ? { k: 'rate', n: '得分率默认' } : null;
}
function rpNeedLect(rate, idx, thr) { return !!rpMarkSource(rate, idx, thr); }
function rpMarkTag(rate, idx, thr) {
    var s = rpMarkSource(rate, idx, thr);
    return s ? '<span class="tag-src ' + s.k + '">' + s.n + '</span>' : '';
}
/* 需讲评的「全部来源」：三种来源彼此并行，同一题可能同时命中多条
   （教师标记题往往得分率也偏低），故逐条列出，而不是像 rpMarkSource 那样只取一条。
   口径不变：只要 rpMarkSources 非空即 rpNeedLect 为真；判定与文案仍走 rpMarkSource，只有清单的来源区用本函数 */
function rpMarkSources(rate, idx, thr) {
    var q = RP_QUESTIONS[idx], t = (thr == null ? RP_CONFIG.lecture : thr), out = [];
    if (q && q.marked === 'stu') out.push({ k: 'stu', n: '学生标记' });
    if (q && q.marked === 'tea') out.push({ k: 'tea', n: '教师标记' });
    if (rate < t) out.push({ k: 'rate', n: '得分率默认', thr: t });
    return out;
}
/* 学生端「需讲评」逐生名单：题级 marked='stu' 只是「≥1 人点了没懂」的汇总标志，名单要落到人。
   名单必须区分两种人：本题做错的（知识性缺口）与本题做对但仍标记的（靠猜 / 没把握）——
   后者得分率看得见却最该被点名说出卡在哪一步，这是「学生标记」区别于「得分率默认」的全部价值。
   生产接入学生端标记明细后，直接用真实名单替换此处的确定性派生 */
var RP_STU_NEED_CACHE = {};
function rpStuNeed(cls, qIdx) {
    var ck = cls + '|' + qIdx;
    if (RP_STU_NEED_CACHE[ck]) return RP_STU_NEED_CACHE[ck];
    var q = RP_QUESTIONS[qIdx], c = RP_CLASSES.find(function (x) { return x.cls === cls; });
    var none = { list: [], n: 0, wrong: 0, right: 0 };
    if (!q || q.marked !== 'stu' || !c || c.status !== 'reviewed') { RP_STU_NEED_CACHE[ck] = none; return none; }
    var stus = rpValidStudents(cls), wrongSet = {};
    rpWrongStudents(cls, qIdx).forEach(function (s) { wrongSet[s.examNum] = 1; });
    /* 标记人数按有效样本的 26% 派生（演示值），下限 4 人上限 14 人：太少不像全班行为，太多失去点名价值 */
    var want = rpClamp(Math.round(stus.length * 0.26), 4, 14);
    function scramble(list, seedN) {
        var r = rpRand(c.seed * 733 + qIdx * 131 + seedN), a = list.slice();
        for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
        return a;
    }
    var wrongList = scramble(stus.filter(function (s) { return wrongSet[s.examNum]; }), 1);
    var rightList = scramble(stus.filter(function (s) { return !wrongSet[s.examNum]; }), 2);
    /* 做错者优先入列（全取，做错的人本来也该讲），余量从做对者里补 */
    var picked = wrongList.slice(0, want).concat(rightList.slice(0, Math.max(0, want - wrongList.length)));
    picked.sort(function (a, b) { return (wrongSet[a.examNum] ? 0 : 1) - (wrongSet[b.examNum] ? 0 : 1); });
    var list = picked.map(function (s) { return { name: s.name, examNum: s.examNum, ok: !wrongSet[s.examNum] }; });
    var res = { list: list, n: list.length, wrong: list.filter(function (x) { return !x.ok; }).length };
    res.right = res.n - res.wrong;
    RP_STU_NEED_CACHE[ck] = res;
    return res;
}

/* ── L4 错因层 ── */
/* 错因色板：6 色相彼此可辨（蓝 / 青 / 琥珀 / 紫 / 灰蓝 / 红），与图表渐变柱同一语言 */
var RP_CAUSES = [
    { id: 'c1', n: '语境线索忽略', color: '#2468f2' },
    { id: 'c2', n: '固定搭配记忆混淆', color: '#06b6d4' },
    { id: 'c3', n: '从句结构分析错误', color: '#f59e0b' },
    { id: 'c4', n: '逻辑主语判断失误', color: '#8b5cf6' },
    { id: 'c5', n: '时态参照点错位', color: '#64748b' },
    { id: 'c6', n: '要点覆盖不全·格式失范', color: '#dc2626' }
];
/* ── 学科级「讲评落点」字典（错因 → 一句话判据）──
   班级报告 CR-09「向最优班学什么」（教师版与组长版同一份）引用它：同一个错因必须给同一句判据，
   否则组长听的课与教师手上的清单对不上。
   只给「落到哪条判据」，不产出讲评稿 / 范例 / 讲法文本 —— 原型没有生成式能力，
   学科组也只暴露匿名聚合数，取不到最优班的原始讲评材料。 */
var RP_BEST_FOCUS = {
    c1: '找依据，划出题干中决定答案的那处线索，不含依据的选项一律排除',
    c2: '走搭配清单，按「动词 + 介词 / 冠词 + 名词」原形复述一遍，再放一道干扰对比',
    c3: '划主干，先定主句与先行词，再判关系词在从句里充当什么成分',
    c4: '定主语，先找动作发出者，再判主动 / 被动，最后核时态',
    c5: '定参照点，先标时间状语，再定时间参照点，最后选时态',
    c6: '对要点清单，按要点数 → 覆盖 → 格式逐条对，一条不落再落笔'
};
function rpBestFocus(id) { return RP_BEST_FOCUS[id] || '先定位误判的那一步，再把正确顺序完整走一遍'; }
/* 课堂用量档：按本题得分率绝对值分三档。阈值由调用方传入
   （班级页传讲评线控件 UI.thr，年级页无该控件、传 RP_CONFIG.lecture），不另立第二套分界 */
function rpDoseOf(rate, thr) {
    if (rate < 50) return 'low';
    if (rate < (thr || RP_CONFIG.lecture)) return 'mid';
    return 'high';
}
/* 用量档 → 课堂动作与当堂检测（与教师版动作表同一格口径，年级/组长版只引用不另写） */
function rpDoseLabel(dose) {
    return dose === 'low' ? '整题重讲 10 分钟' : (dose === 'mid' ? '半题短讲 5 分钟' : '只讲错项 3 分钟');
}
function rpDoseCheck(dose) {
    return dose === 'low' ? '当堂 2 题同类变式'
        : (dose === 'mid' ? '当堂 1 题 + 课后 3 题' : '课后 3 题，次日抽查 5 人');
}
/* 知识点在本维度内的代表题：挂该知识点的题里得分率最低的一题。
   一个知识点只给一条题级建议（讲评落点 + 课堂用量都按这一题取），不在同一知识点上并列多题口径 */
function rpKpRepQ(kpId, rates) {
    var idx = -1, low = 101;
    RP_QUESTIONS.forEach(function (q, i) {
        if ((q.kps || []).indexOf(kpId) < 0) return;
        var r = rates ? rates[i] : RP_GRADE.qRates[i];
        if (r == null) return;
        if (r < low) { low = r; idx = i; }
    });
    return idx < 0 ? null : { i: idx, q: RP_QUESTIONS[idx], rate: low };
}
/* ── L4 错因层：逐题 × 逐生错因归属 ──
   错因先落到题（每题一组权重 cw = 各错因承担该题做错学生的比例），再落到人：
   「做错某题的学生」按该题权重确定性地分配到各错因类别。同一份分配同时供给
   ①「按题目看班级汇总错因」②「按学生看各小题错因」两个视图 —— 两边人次逐题可对账，
   不会出现同一份数据两套口径。人次 = 学生 × 题目（演示派生，确定性：刷新稳定） */
var RP_QCAUSE_CACHE = {};
function rpQCauseIds(q) {
    var w = q.cw || {};
    var ids = Object.keys(w).sort(function (a, b) { return (w[b] || 0) - (w[a] || 0); });
    if (!ids.length) ids = [q.cause];
    return ids;
}
/* 某班逐题 × 逐生的错因归属 */
function rpQCauseMap(cls) {
    if (RP_QCAUSE_CACHE[cls] !== undefined) return RP_QCAUSE_CACHE[cls];
    var c = RP_CLASSES.find(function (x) { return x.cls === cls; });
    if (!c || c.status !== 'reviewed') { RP_QCAUSE_CACHE[cls] = null; return null; }
    var byStu = {}, byQ = [];
    RP_QUESTIONS.forEach(function (q, i) {
        var ids = rpQCauseIds(q), acc = [], sum = 0;
        ids.forEach(function (id) { sum += (q.cw[id] || 0); acc.push(sum); });
        var counts = {};
        ids.forEach(function (id) { counts[id] = 0; });
        var rows = [];
        rpWrongStudents(cls, i).forEach(function (s, si) {
            var r = rpRand(c.seed * 613 + i * 977 + si * 31 + 3)();
            var pick = ids[ids.length - 1];
            for (var k = 0; k < ids.length; k++) { if (r * (sum || 1) < acc[k]) { pick = ids[k]; break; } }
            counts[pick]++;
            if (!byStu[s.examNum]) byStu[s.examNum] = {};
            byStu[s.examNum][i] = pick;
            rows.push({ stu: s, cause: pick });
        });
        byQ.push({ i: i, q: q, ids: ids, counts: counts, rows: rows, wrong: rows.length });
    });
    var map = { cls: cls, byQ: byQ, byStu: byStu };
    RP_QCAUSE_CACHE[cls] = map;
    return map;
}
/* 学科组逐题错因归属 = 各已批阅班级的逐生归属叠加（与班级同一套模型，只是跨班合并） */
var RP_GCAUSE_CACHE = null;
function rpGroupCauseMap() {
    if (RP_GCAUSE_CACHE) return RP_GCAUSE_CACHE;
    var maps = [];
    rpGroupClasses().forEach(function (c) {
        var m = rpQCauseMap(c.cls); if (m) maps.push(m);
    });
    var byQ = RP_QUESTIONS.map(function (q, i) {
        var counts = {}, wrong = 0;
        RP_CAUSES.forEach(function (cs) { counts[cs.id] = 0; });
        maps.forEach(function (m) {
            m.byQ[i].ids.forEach(function (id) { counts[id] += m.byQ[i].counts[id] || 0; });
            wrong += m.byQ[i].wrong;
        });
        return { i: i, q: q, ids: rpQCauseIds(q), counts: counts, rows: [], wrong: wrong };
    });
    RP_GCAUSE_CACHE = { byQ: byQ };
    return RP_GCAUSE_CACHE;
}
/* 按最大余数法把一个整数总量分摊到若干份：保证 Σ 各份 = 总量
   （直接各份四舍五入会累加误差，出现「各份之和 ≠ 总量」；现用于错因人次占比的百分分配） */
function rpAllocate(total, parts) {
    var out = {};
    if (!parts || !parts.length) return out;
    var base = parts.map(function (p) {
        var v = Math.floor(p.raw);
        return { id: p.id, v: v, rem: p.raw - v };
    });
    var sum = base.reduce(function (a, b) { return a + b.v; }, 0);
    var diff = Math.round(total) - sum;
    var order = base.slice().sort(function (a, b) { return b.rem - a.rem; });
    var n = order.length, idx = 0;
    while (diff > 0) { order[idx % n].v += 1; diff--; idx++; }
    while (diff < 0) { order[n - 1 - (idx % n)].v -= 1; diff++; idx++; }
    base.forEach(function (b) { out[b.id] = b.v; });
    return out;
}
/* 某题错因构成行：人次 / 占比（错因失分统计已取消，只保留人次与占比；
   占比用最大余数法分配，保证 Σ 占比 = 100%） */
function rpCauseRowsOf(map, i, valid, rate) {
    if (!map || !map.byQ[i]) return [];
    var row = map.byQ[i];
    var parts = row.ids.map(function (id) {
        return { id: id, n: row.counts[id] || 0 };
    }).filter(function (p) { return p.n > 0; });
    var pctMap = rpAllocate(100, parts.map(function (p) {
        return { id: p.id, raw: row.wrong ? p.n / row.wrong * 100 : 0 };
    }));
    return parts.map(function (p) {
        var cs = RP_CAUSES.find(function (x) { return x.id === p.id; }) || { id: p.id, n: p.id, color: '#94a3b8' };
        return {
            id: p.id, n: cs.n, color: cs.color, cnt: p.n,
            pct: pctMap[p.id],
            main: p.id === row.q.cause
        };
    }).sort(function (a, b) { return b.cnt - a.cnt; });
}
function rpQCauseRows(cls, i) {
    var c = RP_CLASSES.find(function (x) { return x.cls === cls; });
    if (!c) return [];
    return rpCauseRowsOf(rpQCauseMap(cls), i, c.valid, c.qRates[i] || 0);
}
function rpGroupQCauseRows(i) {
    return rpCauseRowsOf(rpGroupCauseMap(), i, RP_GROUP.valid, RP_GROUP.qRates[i] || 0);
}
/* 逐题错因行（本班 × 学科组对照）：本班出现的错因在前（按本班人次降序），学科组已出现但本班 0 人次的错因
   补在后面（groupOnly=true，本班列显 0 / —）：否则这些错因的「学科组其他班做错学生」在逐题卡里无处挂载 */
function rpQCauseRowsAll(cls, i) {
    var rows = rpQCauseRows(cls, i);
    rpGroupQCauseRows(i).forEach(function (g) {
        if (!rows.some(function (r) { return r.id === g.id; })) {
            rows = rows.concat([{ id: g.id, n: g.n, color: g.color, cnt: 0, pct: 0, main: false, groupOnly: true }]);
        }
    });
    return rows;
}
/* 某题「学科组其他班级」做错学生（不含本班）：行序 = rpQCauseRowsAll 的错因行序，同行内得分率降序；
   只用于匿名展示与弹窗切换，页面只按下标引用（data-qa-oth），不在 DOM 里出现他班姓名 / 学号 / 班级 */
var RP_OTH_WRONG_CACHE = {};
function rpOthWrongList(qIdx, cls) {
    cls = String(cls);
    var ck = cls + '|' + qIdx;
    if (RP_OTH_WRONG_CACHE[ck]) return RP_OTH_WRONG_CACHE[ck];
    var order = {};
    rpQCauseRowsAll(cls, qIdx).forEach(function (r, k) { order[r.id] = k; });
    var arr = rpGroupWrongStudents(qIdx).filter(function (x) { return String(x.cls) !== cls; })
        .map(function (x, k) { return { x: x, k: k }; })
        .sort(function (a, b) {
            var ra = order[a.x.causeId], rb = order[b.x.causeId];
            if (ra == null) ra = 9999;
            if (rb == null) rb = 9999;
            return ra - rb || b.x.scoreRate - a.x.scoreRate || a.k - b.k;
        })
        .map(function (o) { return o.x; });
    RP_OTH_WRONG_CACHE[ck] = arr;
    return arr;
}
/* 班级错因汇总：= 逐题人次求和（与「按题目」「按学生」两视图同源，人次可对账；错因失分统计已取消） */
function rpCauseStats(cls) {
    var map = rpQCauseMap(cls);
    if (!map) return [];
    var c = RP_CLASSES.find(function (x) { return x.cls === cls; });
    var agg = {};
    RP_CAUSES.forEach(function (cs) { agg[cs.id] = { id: cs.id, n: cs.n, color: cs.color, qs: [], cnt: 0, stu: 0 }; });
    map.byQ.forEach(function (row) {
        rpCauseRowsOf(map, row.i, c.valid, c.qRates[row.i] || 0).forEach(function (r) {
            var a = agg[r.id]; if (!a) return;
            a.cnt += r.cnt; a.qs.push(row.q.no);
        });
    });
    return RP_CAUSES.map(function (cs) {
        var a = agg[cs.id], stu = 0;
        Object.keys(map.byStu).forEach(function (k) {
            var m = map.byStu[k], has = false;
            for (var i in m) { if (m[i] === cs.id) { has = true; break; } }
            if (has) stu++;
        });
        return { id: cs.id, n: cs.n, color: cs.color, qs: a.qs, cnt: a.cnt, stu: stu };
    }).filter(function (x) { return x.cnt > 0; }).sort(function (a, b) { return b.cnt - a.cnt; });
}
/* 学科组错因汇总（按题目聚合，不分知识点维度）：与班级同一套模型（各已批阅班逐生归属叠加），
   供班级报告「本班 × 学科组」错因对照；只保留人次与人数，错因失分统计已取消 */
function rpGroupCauseStats() {
    var map = rpGroupCauseMap();
    var agg = {};
    RP_CAUSES.forEach(function (cs) { agg[cs.id] = { id: cs.id, n: cs.n, color: cs.color, qs: [], cnt: 0 }; });
    map.byQ.forEach(function (row) {
        rpCauseRowsOf(map, row.i, RP_GROUP.valid, RP_GROUP.qRates[row.i] || 0).forEach(function (r) {
            var a = agg[r.id]; if (!a) return;
            a.cnt += r.cnt; a.qs.push(row.q.no);
        });
    });
    return RP_CAUSES.map(function (cs) {
        var a = agg[cs.id];
        return { id: cs.id, n: cs.n, color: cs.color, qs: a.qs, cnt: a.cnt };
    }).filter(function (x) { return x.cnt > 0; }).sort(function (a, b) { return b.cnt - a.cnt; });
}

/* ══════════════════════ 学生单题作答与错因（班级 / 年级错因分析共用） ══════════════════════
   - 作答图片为确定性 SVG 演示样张；接入真实扫描件时在 RP_STU_RECORDS 以「班|学号|题号」覆盖
   - 智批错因分析文案由固定模板 + 题目/错因/得分拼出，无生成式文本 */
var RP_STU_RECORDS = {};
var RP_CAUSE_TPL = {
    c1: { basis: '作答未引用题干中决定答案的线索，凭语感直接判断。', points: ['未划出题干关键线索词，选项脱离上下文依据', '同义替换识别失败，只按表面词义匹配', '需按「找线索 → 对选项」重做并说明依据'] },
    c2: { basis: '固定搭配记忆混淆，介词 / 冠词与词形的组合关系不牢。', points: ['搭配原形记忆不牢，两个相近搭配混用', '未按「动词 + 介词 / 冠词 + 名词」逐段核对', '需整理同类搭配清单对比记忆'] },
    c3: { basis: '从句结构分析错误，未先判主干与关系词成分。', points: ['先行词与关系词的指代关系判断错误', '未先划分主句与从句，成分分析缺一步', '需按「划主干 → 定先行词 → 判成分」顺序重做'] },
    c4: { basis: '逻辑主语判断失误，动作发出者与主被动关系错位。', points: ['未先找动作发出者，逻辑主语与主句主语不一致', '主动 / 被动与语态判断错误', '需先定主语，再判主被动，最后核时态'] },
    c5: { basis: '时态参照点错位，时间状语与谓语时态不匹配。', points: ['未先标时间状语与时间参照点', '主从句时态呼应关系错误', '需按「定参照点 → 定时态 → 回读整句」检查'] },
    c6: { basis: '要点覆盖不全或格式失范，内容与文体要求有缺项。', points: ['要点遗漏：未覆盖题干要求的全部内容要点', '格式或衔接失范：开头结尾与段落衔接不完整', '语言准确性不足：句式单一时态/搭配出现失误'], _: true },
    _: { basis: '作答与题干要求存在偏差，未命中该题核心得分点。', points: ['未准确理解题干要求，作答偏离核心任务', '关键步骤缺失，推理或表达不完整', '需对照评分要点逐项订正并重做同类题'] }
};
var RP_MOCK_SUB = {
    '9': ['1. B   2. A   3. C   4. D   5. B', '6. A   7. C   8. D'],
    '10': ['The passage mainly tells us that ...', 'The author\'s attitude is positive. I think so.'],
    '11': ['1. to solve   2. which   3. was built', '4. carefully   5. that   6. Although'],
    '12': ['Dear Tom,', 'I am sorry to hear that you have trouble in ...', 'First, you should make a plan ...', 'Second, it is a good idea to ...', 'Yours,', 'Li Hua']
};

/* ══════════════════════ 学科数据包（演示） ══════════════════════
   一套学科 = 一份完整包（作业元信息 / 题目 / AI 汇总 / 知识点 / 错因 / 讲评落点 / 错因模板 / 模拟作答 / 班级池）；
   RP_HW_PACK 把作业 id 映射到学科包：化学作业 HW-0920-CHE → 'che'，其余演示作业 → 'en'（英语 Unit1 原包快照）。
   切包 = 整包替换上面这些全局 RP_* 并重算派生态（rpRebuildDerived）+ 清空全部派生缓存，
   保证化学作业里的题目、知识点、错因、AI 典型错误 / 优秀作答、模拟作答图片（含批注）全部为化学内容；
   接入真实数据后由后端按学科下发同一结构的包，本演示快照即可移除 */
var RP_HW_PACK = { 'HW-0920-CHE': 'che' };
var RP_PACK_CHE = {
    hw: { id: 'HW-0920-CHE', name: '2026年09月20日化学作业', subject: '化学', type: '校本作业', fullScore: 105, reviewedAt: '2026-09-20 16:12' },
    /* 12 题 Σ=105：8 道单选 ×5 + 第 9 题 10 + 第 10 题 15 + 第 11 题 15 + 第 12 题 25 */
    questions: [
        { no: '1',  type: 'obj', score: 5,  kps: ['che_sy1', 'che_kp1'], groupBase: 90, cause: 'c1', cw: { c1: 72, c2: 28 }, correct: 'B', stem: '物质的量概念辨析：n = N / N_A 与微粒数的换算' },
        { no: '2',  type: 'obj', score: 5,  kps: ['che_sy1', 'che_sy2', 'che_kp1'], groupBase: 76, cause: 'c2', cw: { c2: 70, c1: 30 }, correct: 'D', marked: 'stu', stem: '阿伏加德罗常数应用（标准状况下气体体积与微粒数）' },
        { no: '3',  type: 'obj', score: 5,  kps: ['che_sy2', 'che_kp2'], groupBase: 80, cause: 'c2', cw: { c2: 64, c6: 36 }, correct: 'C', stem: '物质的量浓度概念与溶液稀释计算' },
        { no: '4',  type: 'obj', score: 5,  kps: ['che_sy3', 'che_kp3'], groupBase: 70, cause: 'c3', cw: { c3: 68, c4: 32 }, correct: 'A', stem: '离子方程式书写正误判断（拆写规则与电荷守恒）' },
        { no: '5',  type: 'obj', score: 5,  kps: ['che_sy3', 'che_kp4'], groupBase: 72, cause: 'c4', cw: { c4: 72, c3: 28 }, correct: 'B', stem: '离子共存判断（无色溶液与隐含条件）' },
        { no: '6',  type: 'obj', score: 5,  kps: ['che_sy4', 'che_kp5'], groupBase: 64, cause: 'c5', cw: { c5: 70, c1: 30 }, correct: 'C', stem: '氧化还原反应判断与转移电子数目计算' },
        { no: '7',  type: 'obj', score: 5,  kps: ['che_sy4', 'che_kp5'], groupBase: 70, cause: 'c5', cw: { c5: 66, c3: 34 }, correct: 'D', stem: '氧化剂 / 还原剂判断与氧化性、还原性强弱比较' },
        { no: '8',  type: 'obj', score: 5,  kps: ['che_sy5', 'che_kp6'], groupBase: 78, cause: 'c1', cw: { c1: 58, c2: 42 }, correct: 'A', stem: '元素周期律：原子半径与金属性、非金属性递变' },
        { no: '9',  type: 'sub', score: 10, kps: ['che_sy1', 'che_sy3', 'che_kp2', 'che_kp3'], groupBase: 75, cause: 'c3', cw: { c3: 56, c2: 44 }, stem: '化学用语与物质的量计算：离子方程式书写与溶液浓度求算' },
        { no: '10', type: 'sub', score: 15, kps: ['che_sy2', 'che_sy6', 'che_kp7'], groupBase: 70, cause: 'c6', cw: { c6: 58, c2: 42 }, marked: 'tea', stem: '实验探究：配制一定物质的量浓度的 NaCl 溶液及误差分析' },
        { no: '11', type: 'sub', score: 15, kps: ['che_sy3', 'che_sy4', 'che_kp4', 'che_kp3'], groupBase: 66, cause: 'c4', cw: { c4: 52, c3: 48 }, stem: '离子推断：结合实验现象确定溶液中离子成分' },
        { no: '12', type: 'sub', score: 25, kps: ['che_sy7', 'che_sy4', 'che_kp8'], groupBase: 60, cause: 'c6', cw: { c6: 60, c5: 40 }, stem: '化工流程与综合计算：碳酸钠、碳酸氢钠混合物测定与产率计算' }
    ],
    qai: {
        '9': {
            err: [{ pct: 44, t: '离子方程式未配平：电荷或原子不守恒' }, { pct: 28, t: '物质的量换算关系混用，公式套错' }],
            sol: [{ k: '解法一', t: '先写离子方程式并查守恒，再由 c = n / V 求浓度' }, { k: '解法二', t: '按题意画物质的量关系图，分步换算并标注单位' }]
        },
        '10': {
            err: [{ pct: 42, t: '配制步骤漏写「洗涤烧杯和玻璃棒并转入容量瓶」' }, { pct: 30, t: '误差分析未按 n 与 V 的变化判断偏高偏低' }],
            sol: [{ k: '解法一', t: '按「计算 → 称量 → 溶解 → 转移 → 洗涤 → 定容 → 摇匀」逐条作答' }, { k: '解法二', t: '误差分析统一用 c = n / V，先判 n、V 变化再下结论' }]
        },
        '11': {
            err: [{ pct: 40, t: '未逐条利用实验现象，漏判隐含的离子排除' }, { pct: 31, t: '把「可能存在的离子」误判为一定存在' }],
            sol: [{ k: '解法一', t: '一现象一结论：先定一定存在 / 一定不存在，最后列可能存在的离子' }, { k: '解法二', t: '按电荷守恒检验组合是否成立，再补焰色试验确认 K⁺' }]
        },
        '12': {
            err: [{ pct: 38, t: '混合物计算未设未知量，化学方程式对应关系错位' }, { pct: 32, t: '产率计算分母代入错误，未区分理论产量与实际产量' }],
            sol: [{ k: '解法一', t: '设 Na₂CO₃、NaHCO₃ 分别为 x、y mol，按固体质量与受热分解差量列二元方程组' }, { k: '解法二', t: '先用差量法求 NaHCO₃ 分解量，再由剩余固体求 Na₂CO₃，最后算产率' }]
        }
    },
    kpDims: [
        { id: 'sync',   n: '同步知识点', short: '同步', desc: '随教材单元进度（物质的量）' },
        { id: 'review', n: '复习知识点', short: '复习', desc: '化学实验与计算专题' }
    ],
    kpDefault: 'sync',
    kps: [
        { id: 'che_sy1', dim: 'sync', n: '物质的量与摩尔质量' },
        { id: 'che_sy2', dim: 'sync', n: '气体摩尔体积与物质的量浓度' },
        { id: 'che_sy3', dim: 'sync', n: '离子反应与离子方程式' },
        { id: 'che_sy4', dim: 'sync', n: '氧化还原反应' },
        { id: 'che_sy5', dim: 'sync', n: '元素周期律与化学键' },
        { id: 'che_sy6', dim: 'sync', n: '化学实验基本操作与溶液配制' },
        { id: 'che_sy7', dim: 'sync', n: '化学计算与工艺流程' },
        { id: 'che_kp1', dim: 'review', n: '阿伏加德罗常数应用' },
        { id: 'che_kp2', dim: 'review', n: '物质的量浓度计算' },
        { id: 'che_kp3', dim: 'review', n: '离子方程式书写与正误判断' },
        { id: 'che_kp4', dim: 'review', n: '离子共存与离子推断' },
        { id: 'che_kp5', dim: 'review', n: '氧化还原反应配平与电子转移' },
        { id: 'che_kp6', dim: 'review', n: '元素周期律推断' },
        { id: 'che_kp7', dim: 'review', n: '化学实验误差分析' },
        { id: 'che_kp8', dim: 'review', n: '化学综合计算' }
    ],
    causes: [
        { id: 'c1', n: '物质的量概念混淆', color: '#2468f2' },
        { id: 'c2', n: '公式套用与单位换算错误', color: '#06b6d4' },
        { id: 'c3', n: '离子方程式书写不规范', color: '#f59e0b' },
        { id: 'c4', n: '离子共存条件漏判', color: '#8b5cf6' },
        { id: 'c5', n: '电子转移数目算错', color: '#64748b' },
        { id: 'c6', n: '实验步骤与计算漏项', color: '#dc2626' }
    ],
    bestFocus: {
        c1: '回归定义：先写清 n = N / N_A = m / M = V / V_m 各量对应关系，再代入数据',
        c2: '先统一单位，按「公式原形 → 代入条件 → 检查单位」三步走，标准状况与常温常压分开记',
        c3: '按「写、拆、删、查」四步核对：强电解质拆写，弱电解质与沉淀保留化学式，查电荷与原子守恒',
        c4: '先列题干限制条件（无色、酸性、碱性、生成沉淀或气体），逐项排除再组合判断',
        c5: '标化合价 → 列升降价数 → 电子得失守恒配平；转移电子数 = n(氧化剂) × 化学计量数 × 单价差',
        c6: '对步骤清单：仪器选择、转移洗涤、定容读数、误差分析逐条核对，计算题分步列式不跳步'
    },
    causeTpl: {
        c1: { basis: '物质的量相关概念混淆，未区分微粒数、质量、体积与物质的量的换算关系。', points: ['未先明确「已知谁、求谁」，n = N / N_A = m / M = V / V_m 套错关系', '摩尔质量与相对分子质量混用，或把气体体积条件当作通用条件', '需按「列公式 → 代数据 → 标单位」重做并说明依据'] },
        c2: { basis: '公式套用与单位换算错误，未统一单位或选错公式适用条件。', points: ['未检查单位是否为 mol/L、L、g/mol 等标准单位', '未识别标准状况（0 ℃、101 kPa），22.4 L/mol 误用到其他条件', '需把公式与适用范围对照记忆，再做同类变式'] },
        c3: { basis: '离子方程式书写不规范，拆写规则或守恒关系出错。', points: ['强电解质与弱电解质、难溶物的拆写规则混淆', '电荷或原子不守恒，未按「写、拆、删、查」逐项核对', '需重写并标明每一步删去与保留的依据'] },
        c4: { basis: '离子共存条件漏判，未考虑题干隐含限制或反应产物。', points: ['忽略无色（Cu²⁺、Fe³⁺ 有色）、酸碱性等隐含条件', '未判断离子间能否生成沉淀、气体或弱电解质', '需先列限制条件，再逐对判断能否共存'] },
        c5: { basis: '氧化还原电子转移数目算错，化合价升降未对应到化学计量数。', points: ['未标出变价元素的化合价升降数', '电子得失守恒未落实到化学计量数，转移电子数算错', '需先找变价元素，再按电子守恒配平并复核'] },
        c6: { basis: '实验步骤或计算过程漏项，操作细节与误差分析不到位。', points: ['配制溶液缺洗涤、转移、定容等步骤，仪器选择不当', '误差分析只看一处，未从 n 或 V 的变化推导偏高偏低', '需按操作流程图逐条核对并按 c = n / V 分析误差'] },
        _: { basis: '作答与题干要求存在偏差，未命中该题核心得分点。', points: ['未准确理解题干要求，作答偏离核心任务', '关键步骤缺失，计算或推断过程不完整', '需对照评分要点逐项订正并重做同类题'] }
    },
    mockSub: {
        '9': ['(1) Na₂CO₃ = 2Na⁺ + CO₃²⁻', '(2) n(Na⁺) = 0.4 mol，c(Na⁺) = 0.8 mol/L', '(3) 混合溶液中 Na₂CO₃ 的物质的量为 0.1 mol'],
        '10': ['(1) 500 mL 容量瓶、胶头滴管、烧杯、玻璃棒', '(2) 洗涤烧杯和玻璃棒 2~3 次，洗涤液转入容量瓶', '(3) 定容时仰视刻度线，所配溶液浓度偏低', '(4) 误差分析：n 偏小，则 c 偏低'],
        '11': ['由实验①可知：一定有 Ba²⁺、Cl⁻，一定没有 SO₄²⁻', '由实验②可知：一定有 Mg²⁺，一定没有 Cu²⁺', '可能存在的离子：Na⁺、NO₃⁻', '结论：K⁺ 是否存在不能确定，需焰色试验确认'],
        '12': ['(1) 混合溶液中 Na₂CO₃ 0.2 mol、NaHCO₃ 0.1 mol', '(2) 加热至恒重后固体质量减少 3.1 g', '(3) 依据质量守恒列式：2NaHCO₃ = Na₂CO₃ + H₂O + CO₂↑', '(4) 产率 = 实际产量 / 理论产量 × 100% = 86.5%']
    },
    /* 化学学科组班级池：与 list.js 化学作业的班级口径一致（72 已批阅 / 75 未批阅；74、76 各有异常卷） */
    classes: [
        { cls: '71', teacher: '周敏', group: '化学', total: 35, submitted: 35, abnormal: 1, bias: 1.6,  sd: 11, seed: 71, status: 'reviewed', timeMed: 33 },
        { cls: '72', teacher: '孙涛', group: '化学', total: 35, submitted: 34, abnormal: 0, bias: 0.4,  sd: 12, seed: 72, status: 'reviewed', timeMed: 34 },
        { cls: '73', teacher: '吴颖', group: '化学', total: 35, submitted: 35, abnormal: 1, bias: 3.2,  sd: 10, seed: 73, status: 'reviewed', timeMed: 31 },
        { cls: '74', teacher: '郑楠', group: '化学', total: 35, submitted: 33, abnormal: 2, bias: 0.2,  sd: 13, seed: 74, status: 'reviewed', timeMed: 35 },
        { cls: '75', teacher: '冯洁', group: '化学', total: 35, submitted: 35, abnormal: 0, bias: -3.4, sd: 14, seed: 75, status: 'pending',  timeMed: 37 },
        { cls: '76', teacher: '韩梅', group: '化学', total: 35, submitted: 31, abnormal: 2, bias: -5.0, sd: 16, seed: 76, status: 'reviewed', timeMed: 40 }
    ]
};
/* 英语原包快照：取上面已定义的英语 Unit1 全局数据（班级只留基础字段，派生字段由 rpRebuildDerived 重算） */
function rpPackSnapshot() {
    var cl = function (o) { return JSON.parse(JSON.stringify(o)); };
    return {
        hw: cl(RP_HW), questions: cl(RP_QUESTIONS), qai: cl(RP_QAI),
        kpDims: cl(RP_KP_DIMS), kpDefault: RP_KP_DIM_DEFAULT, kps: cl(RP_KPS),
        causes: cl(RP_CAUSES), bestFocus: cl(RP_BEST_FOCUS),
        causeTpl: cl(RP_CAUSE_TPL), mockSub: cl(RP_MOCK_SUB),
        classes: RP_CLASSES.map(function (c) {
            return { cls: c.cls, teacher: c.teacher, group: c.group, total: c.total, submitted: c.submitted,
                abnormal: c.abnormal, bias: c.bias, sd: c.sd, seed: c.seed, status: c.status, timeMed: c.timeMed };
        })
    };
}
var RP_PACKS = { en: rpPackSnapshot(), che: RP_PACK_CHE };
var RP_CUR_PACK = 'en';
function rpPackOfHw(hwId) { return RP_HW_PACK[hwId] || 'en'; }
/* 整包切换：替换全部学科数据全局 → 重算派生态 → 清空全部派生缓存（学生 / 需讲评 / 错因归属 / 错误名单 / 单题作答） */
function rpApplyPack(key) {
    if (key !== 'che') key = 'en';
    if (key === RP_CUR_PACK) return;
    var pk = RP_PACKS[key] || RP_PACKS.en;
    var cl = function (o) { return JSON.parse(JSON.stringify(o)); };
    RP_HW = cl(pk.hw);
    RP_QUESTIONS = cl(pk.questions);
    RP_QAI = cl(pk.qai);
    RP_KP_DIMS = cl(pk.kpDims);
    RP_KP_DIM_DEFAULT = pk.kpDefault || RP_KP_DIMS[0].id;
    RP_KPS = cl(pk.kps);
    RP_CAUSES = cl(pk.causes);
    RP_BEST_FOCUS = cl(pk.bestFocus);
    RP_CAUSE_TPL = cl(pk.causeTpl);
    RP_MOCK_SUB = cl(pk.mockSub);
    RP_CLASSES = cl(pk.classes);
    rpRebuildDerived();
    RP_STU_CACHE = {};
    RP_STU_NEED_CACHE = {};
    RP_QCAUSE_CACHE = {};
    RP_GCAUSE_CACHE = null;
    RP_GWRONG_CACHE = {};
    RP_OTH_WRONG_CACHE = {};
    RP_STU_Q_CACHE = {};
    RP_CUR_PACK = key;
}
function rpApplyHw(hwId) { rpApplyPack(rpPackOfHw(hwId)); }
/* 独立报告页 / 导出壳页（?hw=HW-0920-CHE 直开）载入即套用对应学科包；内联态每次 rpSetParams 已同步 */
rpApplyHw(RP_PARAMS.hw);
/* 某题全年级做错学生（各班逐生归属叠加）；含错因与是否本题主错因 */
var RP_GWRONG_CACHE = {};
function rpGroupWrongStudents(qIdx) {
    if (RP_GWRONG_CACHE[qIdx]) return RP_GWRONG_CACHE[qIdx];
    var out = [];
    rpGroupClasses().forEach(function (c) {
        var m = rpQCauseMap(c.cls);
        if (!m || !m.byQ[qIdx]) return;
        var row = m.byQ[qIdx];
        row.rows.forEach(function (r) {
            var cc = RP_CAUSES.find(function (x) { return x.id === r.cause; }) || { id: r.cause, n: r.cause, color: '#94a3b8' };
            out.push({
                cls: c.cls, teacher: c.teacher, examNum: r.stu.examNum, name: r.stu.name,
                scoreRate: r.stu.scoreRate, causeId: r.cause, causeName: cc.n, causeColor: cc.color,
                isMain: r.cause === row.q.cause
            });
        });
    });
    RP_GWRONG_CACHE[qIdx] = out;
    return out;
}
/* 讲评清单 AI 两列的名单（仅主观题）：
   ① 典型错误：按 err 占错答人次比例，把本题做错学生切成与错误类别一一对应的组（每人只归一类；
      做错名单与 rpQCauseMap 同一份，点弹窗不会查无此人）；
   ② 优秀作答：取做对且非异常卷的高分段学生（按得分率降序），每个解法分配不同学生 */
function rpQaiWrongGroups(cls, qIdx, errs) {
    var map = rpQCauseMap(cls), rows = (map && map.byQ[qIdx]) ? map.byQ[qIdx].rows : [];
    errs = errs || [];
    var total = rows.length, acc = 0, out = [];
    errs.forEach(function (e, k) {
        var end = (k === errs.length - 1) ? total : Math.min(total, acc + Math.round(total * (e.pct || 0) / 100));
        out.push(rows.slice(acc, Math.max(acc, end)).map(function (r) { return r.stu; }));
        acc = Math.max(acc, end);
    });
    /* 某条占比过低切出空名单时，从后面有富余的组借 1 人，保证每条错误都有可点姓名 */
    out.forEach(function (g, k) {
        if (g.length) return;
        for (var m = k + 1; m < out.length; m++) {
            if (out[m].length > 1) { g.push(out[m].shift()); break; }
        }
    });
    return out;
}
function rpQaiGoodStudents(cls, qIdx) {
    var map = rpQCauseMap(cls);
    if (!map || !map.byQ[qIdx]) return [];
    var wrong = {};
    map.byQ[qIdx].rows.forEach(function (r) { wrong[r.stu.examNum] = 1; });
    return rpStudents(cls).filter(function (s) {
        return s.status === 'normal' && !wrong[s.examNum];
    }).slice(0, 6);
}
/* 单生单题作答与错因统一结构 */
var RP_STU_Q_CACHE = {};
function rpStuQDetail(cls, qIdx, examNum) {
    var ck = cls + '|' + qIdx + '|' + examNum;
    if (RP_STU_Q_CACHE[ck]) return RP_STU_Q_CACHE[ck];
    var q = RP_QUESTIONS[qIdx], map = rpQCauseMap(cls);
    if (!q || !map || !map.byQ[qIdx]) { RP_STU_Q_CACHE[ck] = null; return null; }
    var stu = rpStudents(cls).find(function (s) { return s.examNum === examNum; });
    if (!stu) { RP_STU_Q_CACHE[ck] = null; return null; }
    var row = map.byQ[qIdx].rows.filter(function (x) { return x.stu.examNum === examNum; })[0];
    if (!row) {
        /* 做对的学生：输出「优秀作答」详情（满分 + 评分理由）——
           主观题来自优秀作答名单，客观题来自讲评清单「学生标记名单」里做对但仍标记的学生；
           两者共用一个弹窗（good=true）：左侧作答图片，右侧「智批评分理由」 */
        var gov = RP_STU_RECORDS[cls + '|' + examNum + '|' + qIdx] || {};
        var gWrong = map.byQ[qIdx].wrong;
        var gTotal = rpStudents(cls).length;
        var gCC = { id: 'excellent', n: '优秀作答', color: '#16a34a' };
        var gAnswer, gDef;
        if (q.type === 'obj') {
            var gOk = q.correct || 'A';
            gAnswer = { kind: 'obj', choice: gOk, correct: gOk, score: q.score, full: q.score, text: gOk };
            gDef = {
                verdict: '本题判定正确，得 ' + q.score + ' / ' + q.score + ' 分（满分，正确选项 ' + gOk + '）',
                basis: '作答选择正确选项 ' + gOk + '，命中本题唯一得分点，无漏选与错选。',
                points: ['选择正确：唯一得分点已命中，判定结果与标准答案一致',
                    '做对但仍自行标记「没懂 / 需讲评」：讲评时重点追问选项判断依据（靠猜 / 没把握）',
                    '本题满分 ' + q.score + ' 分，无失分']
            };
        } else {
            var glines = (gov.lines || RP_MOCK_SUB[q.no] || ['（作答内容略）']).slice();
            gAnswer = { kind: 'sub', score: q.score, full: q.score, lines: glines, text: glines.join('\n') };
            gDef = {
                verdict: '本题判定正确，得 ' + q.score + ' / ' + q.score + ' 分（满分）',
                basis: '作答覆盖本题全部评分要点，过程与结论均符合题目要求。',
                points: ['要点完整：覆盖题干要求的全部采分点，无遗漏', '过程规范：步骤清晰、依据与结论对应，书写规范', '可作为本班优秀作答样例，讲评时投影展示']
            };
        }
        var gAn = {
            verdict: gov.verdict || gDef.verdict,
            basis: gov.basis || gDef.basis,
            points: gov.points || gDef.points,
            tag: '满分',
            sameTxt: '本题做对 ' + Math.max(0, gTotal - gWrong) + ' 人 · 做错 ' + gWrong + ' 人',
            source: gov.source || '大模型智批'
        };
        var gDetail = {
            cls: cls, qIdx: qIdx, q: q, stu: stu, cause: gCC, isMain: false, sameCnt: 0,
            wrong: gWrong, good: true, answer: gAnswer, analysis: gAn,
            imageUrl: gov.imageUrl || '', imageSvg: ''
        };
        if (!gDetail.imageUrl) gDetail.imageSvg = rpAnswerSheetSvg(gDetail);
        RP_STU_Q_CACHE[ck] = gDetail;
        return gDetail;
    }
    var causeId = row.cause;
    var cc = RP_CAUSES.find(function (x) { return x.id === causeId; }) || { id: causeId, n: causeId, color: '#94a3b8' };
    var tpl = RP_CAUSE_TPL[causeId] || RP_CAUSE_TPL._;
    var rows = rpQCauseRows(cls, qIdx);
    var main = rows.filter(function (r) { return r.main; })[0] || rows[0];
    var isMain = !!(main && main.id === causeId);
    var same = rows.filter(function (r) { return r.id === causeId; })[0];
    var sameCnt = same ? same.cnt : 1;
    var seed = parseInt(cls, 10) * 911 + qIdx * 53 + parseInt(String(examNum).slice(-2), 10) * 7 + 1;
    var rnd = rpRand(seed)();
    var ov = RP_STU_RECORDS[cls + '|' + examNum + '|' + qIdx] || {};
    var answer, verdict;
    if (q.type === 'obj') {
        var correct = q.correct || 'A';
        var wrongOpts = ['A', 'B', 'C', 'D'].filter(function (k) { return k !== correct; });
        var pick = wrongOpts[Math.floor(rnd * wrongOpts.length) % wrongOpts.length] || wrongOpts[0];
        answer = { kind: 'obj', choice: pick, correct: correct, score: 0, full: q.score, text: pick };
        verdict = '本题判定错误，得 0 / ' + q.score + ' 分（正确答案 ' + correct + '，该生选 ' + pick + '）';
    } else {
        var sc = Math.max(1, Math.min(q.score - 1, Math.round(q.score * (0.18 + 0.34 * rnd))));
        var lines = (RP_MOCK_SUB[q.no] || ['（作答内容略）']).slice();
        answer = { kind: 'sub', score: sc, full: q.score, lines: lines, text: lines.join('\n') };
        verdict = '本题判定未达满分，得 ' + answer.score + ' / ' + q.score + ' 分';
    }
    if (ov.answerText != null) answer.text = ov.answerText;
    if (ov.lines) answer.lines = ov.lines;
    if (ov.score != null) { answer.score = ov.score; verdict = '本题得分 ' + answer.score + ' / ' + q.score + ' 分'; }
    var analysis = {
        verdict: ov.verdict || verdict,
        basis: ov.basis || tpl.basis,
        points: ov.points || tpl.points.slice(),
        tag: isMain ? '本题主错因' : '个别错因',
        sameTxt: '本班同因 ' + sameCnt + ' 人 · 本题做错 ' + map.byQ[qIdx].wrong + ' 人',
        source: ov.source || '大模型智批'
    };
    var detail = {
        cls: cls, qIdx: qIdx, q: q, stu: stu, cause: cc, isMain: isMain, sameCnt: sameCnt,
        wrong: map.byQ[qIdx].wrong, answer: answer, analysis: analysis,
        imageUrl: ov.imageUrl || '', imageSvg: ''
    };
    if (!detail.imageUrl) detail.imageSvg = rpAnswerSheetSvg(detail);
    RP_STU_Q_CACHE[ck] = detail;
    return detail;
}
/* 学科组其他班做错学生的匿名详情（仅班级报告逐题卡「学科组其他班做错学生」列用）：
   复用 rpStuQDetail 的作答与错因分析，但身份信息（班级 / 姓名 / 学号）全部脱敏，
   同因与做错人数改按学科组口径（不说「本班」），且不参与「典型错误」标记体系 */
function rpStuQDetailAnon(cls, qIdx, examNum) {
    var ck = 'A|' + cls + '|' + qIdx + '|' + examNum;
    if (RP_STU_Q_CACHE[ck]) return RP_STU_Q_CACHE[ck];
    var base = rpStuQDetail(cls, qIdx, examNum);
    if (!base) { RP_STU_Q_CACHE[ck] = null; return null; }
    var grows = rpGroupQCauseRows(qIdx);
    var gMain = grows.filter(function (r) { return r.main; })[0] || grows[0];
    var gSame = grows.filter(function (r) { return r.id === base.cause.id; })[0];
    var gWrong = (rpGroupCauseMap().byQ[qIdx] || {}).wrong || 0;
    var anon = {
        cls: '', qIdx: base.qIdx, q: base.q, anon: true,
        stu: { examNum: '', name: '匿名学生', scoreRate: base.stu.scoreRate },
        cause: base.cause, isMain: !!(gMain && gMain.id === base.cause.id), sameCnt: gSame ? gSame.cnt : 0,
        wrong: gWrong, good: !!base.good, answer: base.answer,
        analysis: {
            verdict: base.analysis.verdict,
            basis: base.analysis.basis,
            points: base.analysis.points,
            tag: base.good ? base.analysis.tag : ((gMain && gMain.id === base.cause.id) ? '学科组主错因' : '个别错因'),
            sameTxt: '学科组同因 ' + (gSame ? gSame.cnt : 0) + ' 人 · 本题学科组做错 ' + gWrong + ' 人',
            source: base.analysis.source
        },
        imageUrl: base.imageUrl || '', imageSvg: ''
    };
    if (!anon.imageUrl) anon.imageSvg = rpAnswerSheetSvg(anon);
    RP_STU_Q_CACHE[ck] = anon;
    return anon;
}
/* 模拟作答样张（确定性 SVG）：客观题为填涂卡，主观题为横线手写作答 + 红笔批改标记 */
function rpAnswerSheetSvg(d) {
    var q = d.q, a = d.answer, w = 560, h = 420;
    var stroke = '#64748b';
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">';
    s += '<rect width="' + w + '" height="' + h + '" fill="#fffdf8"/>';
    s += '<rect x="8" y="8" width="' + (w - 16) + '" height="' + (h - 16) + '" fill="none" stroke="#d9d2c3" stroke-width="1.5"/>';
    var subj = (typeof RP_HW !== 'undefined' && RP_HW && RP_HW.subject) ? rpEsc(RP_HW.subject) + ' ' : '';
    s += '<text x="24" y="36" font-size="14" font-weight="700" fill="#334155" font-family="Microsoft YaHei, sans-serif">进步中学 ' + subj + '单元检测答题卡</text>';
    /* 匿名详情（学科组其他班学生）：抬头不出现班级 / 姓名 / 学号 */
    s += '<text x="24" y="56" font-size="11.5" fill="#64748b" font-family="Microsoft YaHei, sans-serif">' + (d.anon ? '学科组其他班级　姓名：已匿名　学号：已隐藏' : (d.cls + ' 班　姓名：' + rpEsc(d.stu.name) + '　学号：' + rpEsc(d.stu.examNum))) + '</text>';
    s += '<line x1="20" y1="66" x2="' + (w - 20) + '" y2="66" stroke="#e2dccf" stroke-width="1"/>';
    s += '<text x="' + (w - 24) + '" y="34" font-size="10" fill="#c4b8a5" text-anchor="end" font-family="Microsoft YaHei, sans-serif">演示样张</text>';
    s += '<text x="24" y="88" font-size="12" font-weight="700" fill="#1e293b" font-family="Microsoft YaHei, sans-serif">第 ' + q.no + ' 题 · ' + (q.type === 'obj' ? '客观题' : '主观题') + ' · ' + q.score + ' 分</text>';
    if (q.type === 'obj') {
        s += '<text x="24" y="106" font-size="11" fill="#475569" font-family="Microsoft YaHei, sans-serif">' + rpEsc(q.stem.slice(0, 34) + (q.stem.length > 34 ? '…' : '')) + '</text>';
        var opts = ['A', 'B', 'C', 'D'];
        opts.forEach(function (k, ix) {
            var x = 40 + ix * 120, y = 150;
            var chosen = a.choice === k, correct = a.correct === k;
            s += '<rect x="' + x + '" y="' + y + '" width="92" height="30" rx="4" fill="' + (chosen ? '#dbe7ff' : '#ffffff') + '" stroke="' + (chosen ? '#2468f2' : '#cbd5e1') + '" stroke-width="1.4"/>';
            s += '<text x="' + (x + 18) + '" y="' + (y + 20) + '" font-size="13" font-weight="700" fill="' + (chosen ? '#1d4fd7' : '#475569') + '" font-family="Arial, sans-serif">' + k + '</text>';
            s += '<circle cx="' + (x + 52) + '" cy="' + (y + 15) + '" r="5" fill="' + (chosen ? '#2468f2' : 'none') + '" stroke="' + (chosen ? '#2468f2' : '#94a3b8') + '" stroke-width="1.3"/>';
            if (correct) s += '<text x="' + (x + 70) + '" y="' + (y + 20) + '" font-size="11" fill="#16a34a" font-family="Arial, sans-serif">✓</text>';
        });
        s += '<text x="' + (w - 34) + '" y="158" font-size="26" fill="' + (d.good ? '#16a34a' : '#dc2626') + '" text-anchor="end" font-family="Arial, sans-serif">' + (d.good ? '✓' : '✗') + '</text>';
        s += '<line x1="40" y1="190" x2="' + (w - 40) + '" y2="190" stroke="#e5e7eb" stroke-width="1"/>';
        s += '<text x="40" y="214" font-size="11" fill="#64748b" font-family="Microsoft YaHei, sans-serif">批改批注：' + rpEsc(d.cause.n) + '（' + rpEsc(d.analysis.basis.slice(0, 22)) + '…）</text>';
        s += '<text x="' + (w - 40) + '" y="248" font-size="22" font-weight="700" fill="' + (d.good ? '#16a34a' : '#dc2626') + '" text-anchor="end" font-family="Arial, sans-serif">' + a.score + ' / ' + q.score + '</text>';
    } else {
        var lines = a.lines || String(a.text || '').split('\n');
        var ink = d.good ? '#16a34a' : '#dc2626';   /* 优秀作答绿笔，未达标红笔 */
        var y0 = 128;
        for (var i = 0; i < 7; i++) {
            var ly = y0 + i * 30;
            s += '<line x1="34" y1="' + ly + '" x2="' + (w - 34) + '" y2="' + ly + '" stroke="#d8d2c6" stroke-width="1"/>';
            if (i < lines.length) {
                s += '<text x="42" y="' + (ly - 7) + '" font-size="16" fill="#1e3a5f" font-family="KaiTi, STKaiti, Microsoft YaHei, cursive">' + rpEsc(lines[i]) + '</text>';
            }
        }
        var under = Math.min(lines.length, 3);
        for (var k = 0; k < under; k++) {
            var uy = y0 + k * 30 - 4;
            s += '<line x1="44" y1="' + uy + '" x2="' + (230 + (k % 2) * 70) + '" y2="' + uy + '" stroke="' + ink + '" stroke-width="1.6" stroke-dasharray="5 3"/>';
        }
        s += '<text x="' + (w - 34) + '" y="' + (y0 + 244) + '" font-size="20" font-weight="700" fill="' + ink + '" text-anchor="end" font-family="Arial, sans-serif">' + a.score + ' / ' + q.score + '</text>';
        s += '<text x="34" y="' + (h - 34) + '" font-size="11" fill="' + ink + '" font-family="Microsoft YaHei, sans-serif">批改：' + rpEsc(d.cause.n) + '（' + rpEsc(d.analysis.basis.slice(0, 20)) + '…）</text>';
    }
    s += '<text x="24" y="' + (h - 14) + '" font-size="9.5" fill="#cbd5e1" font-family="Microsoft YaHei, sans-serif">智能批改演示样张 · 非真实扫描件</text>';
    return s + '</svg>';
}
/* 教师「典型错误」标记（与讲评课件的「优秀作答 / 典型错误」共用同一份本机标记）：
   localStorage jc4_qsa_marks_v1 = { 第N题: { excellent: [姓名], typical: [姓名] } }，按「题号 + 学生姓名」记；
   班级报告 m4 逐题错因卡的做错学生标签据此在其姓名旁显示红色小图标 */
var RP_TYP_KEY = 'jc4_qsa_marks_v1';
var RP_TYP_ICO = '<svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">'
    + '<circle cx="8" cy="8" r="6.2"/><path d="M8 4.7v4.1"/><path d="M8 11.2h.01"/></svg>';
function rpTypicalAll() {
    try {
        var raw = localStorage.getItem(RP_TYP_KEY);
        var o = raw ? JSON.parse(raw) : {};
        return o && typeof o === 'object' ? o : {};
    } catch (e) { return {}; }
}
function rpTypicalQKey(q) { return '第' + (q && q.no != null ? q.no : '') + '题'; }
function rpTypicalList(q) {
    var rec = rpTypicalAll()[rpTypicalQKey(q)] || {};
    return rec.typical || [];
}
function rpTypicalHas(q, name) { return !!name && rpTypicalList(q).indexOf(name) > -1; }
function rpTypicalToggle(q, name) {
    var all = rpTypicalAll(), k = rpTypicalQKey(q), rec = all[k] || {};
    var arr = (rec.typical || []).slice(), at = arr.indexOf(name);
    if (at > -1) arr.splice(at, 1); else arr.push(name);
    rec.excellent = rec.excellent || [];
    rec.typical = arr;
    all[k] = rec;
    if (!rec.excellent.length && !rec.typical.length) delete all[k];
    try { localStorage.setItem(RP_TYP_KEY, JSON.stringify(all)); } catch (e) { }
    return at < 0;
}

/* 学生作答与错因弹窗（居中；可 prev / next 在本组错题学生间切换） */
var RP_QA = null;
function rpStuQaClose() {
    var box = document.getElementById('rp-qa');
    if (!box) return false;
    if (box.parentNode) box.parentNode.removeChild(box);
    RP_QA = null;
    if (!document.getElementById('rp-drawer') && !document.getElementById('rp-expset')) document.documentElement.classList.remove('rp-noscroll');
    rpMaskSync();
    return true;
}
function rpStuQaRender() {
    if (!RP_QA || !RP_QA.details.length) return;
    var old = document.getElementById('rp-qa');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var d = RP_QA.details[RP_QA.idx], a = d.answer, an = d.analysis, cc = d.cause;
    /* 做对的主观题（优秀作答）与做错的题共用一个弹窗：前者看「作答图片 + 评分理由」，后者看「作答图片 + 错因分析」 */
    var isGood = !!d.good;
    var imgSrc = d.imageUrl || ('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(d.imageSvg || rpAnswerSheetSvg(d)));
    var pts = (an.points || []).map(function (p) { return '<li>' + rpEsc(p) + '</li>'; }).join('');
    var isTyp = !!RP_QA.markable && !isGood && !d.anon && rpTypicalHas(d.q, d.stu.name);
    /* 典型错误标记仅在班级报告（m4 做错学生标签带红标）的上下文显示，年级错误名单与优秀作答不加这项 */
    var nav = '<span class="qa-nav">'
        + (RP_QA.markable && !isGood && !d.anon
            ? '<button type="button" class="qa-typ-btn' + (isTyp ? ' on' : '') + '" data-qa="mark-typical" aria-pressed="' + isTyp
                + '" title="标记 / 取消该生本题为「典型错误」，做错学生名单将显示红色小图标">典型错误</button>'
            : '')
        + '<button type="button" class="rp-btn sm" data-qa="prev"' + (RP_QA.idx <= 0 ? ' disabled' : '') + '>‹ 上一人</button>'
        + '<span class="qa-nav-i">' + (RP_QA.idx + 1) + ' / ' + RP_QA.details.length + '</span>'
        + '<button type="button" class="rp-btn sm" data-qa="next"' + (RP_QA.idx >= RP_QA.details.length - 1 ? ' disabled' : '') + '>下一人 ›</button></span>';
    var box = document.createElement('div');
    box.id = 'rp-qa';
    box.className = 'qa-mask rp-scope';
    box.innerHTML = '<div class="qa-panel rp-scope" role="dialog" aria-modal="true" aria-label="' + (isGood ? '学生作答与评分理由' : '学生作答与错因分析') + '">'
        + '<div class="qa-h"><b>' + (isGood ? '学生作答与评分理由' : '学生作答与错因') + '</b>'
        + '<span class="qa-sub">' + (d.anon ? '学科组其他班级 · 匿名学生' : (d.cls + ' 班 · ' + rpEsc(d.stu.name) + ' · ' + rpEsc(d.stu.examNum))) + ' · 第 ' + d.q.no + ' 题</span>'
        + nav + '<button type="button" class="qa-x" data-qa="close" aria-label="关闭">✕</button></div>'
        + '<div class="qa-b">'
        + '<div class="qa-col qa-img-col"><div class="qa-col-h">作答图片<span class="tag-flag gray">演示样张</span></div>'
        + '<div class="qa-img"><img alt="' + rpEsc((d.anon ? '匿名学生' : d.stu.name) + ' 第' + d.q.no + '题作答样张') + '" src="' + imgSrc + '"></div>'
        + '<div class="qa-img-meta">' + (d.anon ? '姓名、班级与学号已隐藏' : ('学号 ' + rpEsc(d.stu.examNum))) + ' · 得分率 ' + d.stu.scoreRate + '% · 本题满分 ' + d.q.score + ' 分</div></div>'
        + '<div class="qa-col qa-an-col"><div class="qa-col-h">' + (isGood ? '智批评分理由' : '智批错因分析') + '<span class="tag-flag gray">' + rpEsc(an.source) + '</span></div>'
        + '<div class="qa-verdict"><b>' + rpEsc(an.verdict) + '</b></div>'
        + '<div class="qa-cause"><span class="m5-dot" style="background:' + cc.color + '"></span><b>' + rpEsc(cc.n) + '</b>'
        + '<span class="tag-lv ' + (isGood ? 'master' : (d.isMain ? 'weak' : 'none')) + '">' + an.tag + '</span>'
        + '<span class="qa-same">' + rpEsc(an.sameTxt) + '</span></div>'
        + '<div class="qa-k">' + (isGood ? '评分依据' : '错因判据') + '</div><div class="qa-v">' + rpEsc(an.basis) + '</div>'
        + '<div class="qa-k">' + (isGood ? '得分要点' : '分析要点') + '</div><ul class="qa-points">' + pts + '</ul>'
        + '</div></div>'
        + '</div>';
    document.body.appendChild(box);
    document.documentElement.classList.add('rp-noscroll');
    rpMaskSync();
}
function rpStuQaOpen(list, idx, markable) {
    var details = [];
    (list || []).forEach(function (x) {
        var d = x.anon ? rpStuQDetailAnon(x.cls, x.qIdx, x.examNum) : rpStuQDetail(x.cls, x.qIdx, x.examNum);
        if (d) details.push(d);
    });
    if (!details.length) return;
    RP_QA = { details: details, idx: Math.max(0, Math.min(idx || 0, details.length - 1)), markable: !!markable };
    rpStuQaRender();
}

/* ── L5 历史层：接口桩，本版不消费（单次作业口径，报告不做跨次对比） ── */
var RP_PREV = [];
function rpHasHistory() { return RP_PREV.length > 0; }

/* ══════════════════════ 指标层：档位 / KPI / 分布（口径集中，页面不各自计算） ══════════════════════
   档位为「累计口径」：优秀 ≥ ex、良好 ≥ good、及格 ≥ pass、低分 < low。
   阈值全部来自 RP_CONFIG.grade（= 生产「设置等级」同一份配置），报告不自设第二套档位；
   方案模块 1 表格里写的 85% / 40% 与此冲突，统一以配置为准。 */
var RP_TIERS = [
    { k: 'ex', n: '优秀', hit: function (r) { return r >= RP_CONFIG.grade.ex; }, rule: function () { return '得分率 ≥ ' + RP_CONFIG.grade.ex + '%'; } },
    { k: 'good', n: '良好', hit: function (r) { return r >= RP_CONFIG.grade.good; }, rule: function () { return '得分率 ≥ ' + RP_CONFIG.grade.good + '%'; } },
    { k: 'pass', n: '及格', hit: function (r) { return r >= RP_CONFIG.grade.pass; }, rule: function () { return '得分率 ≥ ' + RP_CONFIG.grade.pass + '%'; } },
    { k: 'low', n: '低分', hit: function (r) { return r < RP_CONFIG.grade.low; }, rule: function () { return '得分率 < ' + RP_CONFIG.grade.low + '%'; } }
];
function rpMedian(a) {
    if (!a.length) return null;
    var s = a.slice().sort(function (x, y) { return x - y; }), m = s.length >> 1;
    return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2 * 10) / 10;
}
function rpSd(vals, mean) {
    if (vals.length < 2) return 0;
    var s = vals.reduce(function (a, v) { return a + (v - mean) * (v - mean); }, 0);
    return Math.round(Math.sqrt(s / (vals.length - 1)) * 10) / 10;
}
function rpValidStudents(cls) { return rpStudents(cls).filter(function (s) { return s.status === 'normal'; }); }
function rpTierCounts(stus) {
    var n = stus.length, o = { n: n };
    RP_TIERS.forEach(function (t) {
        var cnt = stus.filter(function (s) { return t.hit(s.scoreRate); }).length;
        o[t.k] = cnt;
        o[t.k + 'Rate'] = n ? Math.round(cnt / n * 1000) / 10 : null;
    });
    return o;
}
function rpTiers(cls) { return rpTierCounts(rpValidStudents(cls)); }
function rpGroupStudents() {
    var arr = [];
    rpGroupClasses().forEach(function (c) { arr = arr.concat(rpValidStudents(c.cls)); });
    return arr;
}
function rpReviewedClasses(excludeSmall) {
    return rpGroupClasses().filter(function (c) { return !excludeSmall || !rpSmall(c); });
}
/* 班级 KPI 集（R1 模块 1 四卡 + 小注 / R3 模块 1 速览共用） */
function rpMetrics(cls) {
    var c = RP_CLASSES.find(function (x) { return x.cls === cls; });
    if (!c || c.status !== 'reviewed') return null;
    var stus = rpValidStudents(cls), m = rpTierCounts(stus);
    var rates = stus.map(function (s) { return s.scoreRate; });
    m.cls = cls; m.teacher = c.teacher; m.total = c.total; m.submitted = c.submitted;
    m.valid = stus.length;
    m.abnormal = c.abnormal;
    m.subRate = Math.round(c.submitted / c.total * 1000) / 10;
    m.mean = c.mean;
    m.sd = rpSd(rates, c.mean);
    m.timeMed = rpMedian(stus.map(function (s) { return s.timeUsed; }));
    m.max = rates.length ? Math.round(Math.max.apply(null, rates) * 10) / 10 : null;
    m.min = rates.length ? Math.round(Math.min.apply(null, rates) * 10) / 10 : null;
    m.small = rpSmall(c);
    return m;
}
/* 学科组 KPI 集：有效人数加权（方案 8.1），非班级简单平均 */
function rpGroupMetrics() {
    var stus = rpGroupStudents(), m = rpTierCounts(stus);
    var rates = stus.map(function (s) { return s.scoreRate; });
    /* 提交率分母取学科组全部教学班（含未批阅班）：未交也要计入工作量，不等同于「已批阅班均分」 */
    var all = rpAllClasses();
    var tSum = all.reduce(function (s, c) { return s + c.total; }, 0);
    var sSum = all.reduce(function (s, c) { return s + c.submitted; }, 0);
    m.valid = stus.length;
    m.mean = RP_GROUP.mean;
    m.sd = rpSd(rates, RP_GROUP.mean);
    m.timeMed = RP_GROUP.timeMed;
    m.subRate = Math.round(sSum / tSum * 1000) / 10;
    m.total = tSum; m.submitted = sSum;
    m.clsCount = all.length;
    m.reviewedCount = rpGroupClasses().length;
    return m;
}
/* ── 兼容别名：年级报告页（grade-report.html）仍用旧名「年级」，与学科组聚合同一份数据；
   RP_GRADE 由 rpRebuildDerived() 维护（每次切学科包同步为当前的 RP_GROUP） ── */
function rpGradeMetrics() { return rpGroupMetrics(); }
/* 成绩分段分布直方图：按成绩（得分率 × 满分，满分取题目分值合计）10 分一档分段计数，
   0–10 分 … 90–100 分、末档 100–满分（105 分时共 11 档）；
   本班人数柱 + 学科组同规模折算曲线 */
function rpHist(cls) {
    var total = rpTotalScore();
    var stus = rpValidStudents(cls), n = stus.length, g = rpGroupStudents(), gn = g.length;
    var cuts = [], lo;
    for (lo = 0; lo < total; lo += 10) cuts.push(lo);
    cuts.push(total);
    var scoreOf = function (s) { return s.scoreRate * total / 100; };
    var bins = [], i;
    for (i = 0; i < cuts.length - 1; i++) {
        var a = cuts[i], b = cuts[i + 1], top = i === cuts.length - 2;
        var inBin = function (s) { var v = scoreOf(s); return v >= a && (top ? v <= b + 1e-9 : v < b); };
        var v = stus.filter(inBin).length;
        var gv = g.filter(inBin).length;
        bins.push({ lb: a + '–' + b, v: v, gv: n && gn ? Math.round(gv / gn * n * 10) / 10 : 0 });
    }
    return bins;
}
/* 各班成绩分段分布对比：同学科组已批阅班级逐档计数（分档区间与 rpHist 同源：左闭右开 [a, b)，末档含满分上限）；
   每个班一列，值为该档占本班有效样本的百分比（pct，保留 1 位小数），counts 为原始人数；
   本班固定列首位（own，主色），其余班按班号升序；小样本班（本班除外）不进对比 */
function rpHistCmp(cls) {
    var total = rpTotalScore(), cuts = [], lo, i;
    for (lo = 0; lo < total; lo += 10) cuts.push(lo);
    cuts.push(total);
    var labels = [];
    for (i = 0; i < cuts.length - 1; i++) labels.push(cuts[i] + '–' + cuts[i + 1]);
    var scoreOf = function (s) { return s.scoreRate * total / 100; };
    function countsOf(stus) {
        return cuts.slice(0, -1).map(function (a, k) {
            var b = cuts[k + 1], top = k === cuts.length - 2;
            return stus.filter(function (s) {
                var v = scoreOf(s);
                return v >= a && (top ? v <= b + 1e-9 : v < b);
            }).length;
        });
    }
    var PALETTE = ['#16a34a', '#7c3aed', '#0ea5e9', '#db2777', '#64748b'];
    function mk(c, own, ci) {
        var stus = rpValidStudents(c.cls), n = stus.length, counts = countsOf(stus);
        return {
            cls: c.cls, own: !!own, valid: n, color: own ? '#2468f2' : PALETTE[ci % PALETTE.length],
            counts: counts,
            pct: counts.map(function (v) { return n ? Math.round(v / n * 1000) / 10 : 0; })
        };
    }
    var all = rpGroupClasses().slice().sort(function (a, b) { return a.cls < b.cls ? -1 : a.cls > b.cls ? 1 : 0; });
    var series = [], ci = 0;
    var ownC = all.find(function (c) { return c.cls === cls; });
    if (ownC) series.push(mk(ownC, true, ci++));
    all.forEach(function (c) {
        if (c.cls === cls || rpSmall(c)) return;
        series.push(mk(c, false, ci - 1));
        ci++;
    });
    return { labels: labels, series: series };
}
/* 班级排名（按平均得分率，仅已批阅班级参与） */
function rpRank(cls) {
    var sorted = rpReviewedClasses().slice().sort(function (a, b) { return b.mean - a.mean; });
    var idx = -1;
    sorted.forEach(function (c, i) { if (c.cls === cls) idx = i; });
    return { rank: idx + 1, total: sorted.length, list: sorted };
}
/* 学科组共性薄弱：学科组掌握率 < 掌握线 或 未达掌握线的班级覆盖 ≥ commonWeakCover（方案 R2 模块 5 / R4 模块 2）
   只看一个维度：各维度知识点独立判定，不做维度合并，也不因为其它维度薄弱而连带命中 */
function rpCommonWeak(dim) {
    var pool = rpReviewedClasses(true);
    return rpKpsOfDim(dim).map(function (k) {
        var weak = pool.filter(function (c) { return c.kpRates[k.id] < RP_CONFIG.kp.master; });
        var cover = pool.length ? weak.length / pool.length : 0;
        var lowGrade = RP_GROUP.kpRates[k.id] < RP_CONFIG.kp.master;
        return {
            id: k.id, n: k.n, gradeRate: RP_GROUP.kpRates[k.id],
            weakCnt: weak.length, poolCnt: pool.length,
            cover: Math.round(cover * 1000) / 10,
            weakCls: weak.map(function (c) { return c.cls; }),
            hit: lowGrade || cover >= RP_CONFIG.commonWeakCover,
            reason: lowGrade && cover >= RP_CONFIG.commonWeakCover ? '学科组掌握率未达掌握线 + 薄弱班覆盖达标'
                : (lowGrade ? '学科组掌握率未达掌握线（< ' + RP_CONFIG.kp.master + '%）' : '薄弱班覆盖 ' + Math.round(cover * 100) + '% ≥ ' + Math.round(RP_CONFIG.commonWeakCover * 100) + '%')
        };
    }).sort(function (a, b) { return a.gradeRate - b.gradeRate; });
}
/* 知识点 id 数组 → 名称串：按维度分组（同步：A / B；复习：C），不把不同维度知识点串成一个整体 */
function rpKpNames(ids) {
    var groups = {};
    (ids || []).forEach(function (id) {
        var k = rpKpOf(id), d = k ? rpDim(k.dim) : null;
        var key = d ? d.id : 'other';
        (groups[key] = groups[key] || { d: d, names: [] }).names.push(k ? k.n : id);
    });
    return RP_KP_DIMS.filter(function (d) { return groups[d.id]; }).map(function (d) {
        return d.short + '：' + groups[d.id].names.join(' / ');
    }).join('；') || '—';
}
/* 学科组错因 × 知识点 人次矩阵（由题级得分率 + 题目映射推算）
   错因按题目聚合，不设知识点维度：列取全量知识点，只有知识点分析类模块才按维度过滤；
   行合计（人次）= 该错因全量人次，与 rpGroupCauseStats 同口径 */
function rpCauseKpMatrix() {
    var ks = RP_KPS, map = rpGroupCauseMap();
    return RP_CAUSES.map(function (cs) {
        var row = { id: cs.id, n: cs.n, color: cs.color, cells: {}, total: 0 };
        ks.forEach(function (k) { row.cells[k.id] = 0; });
        /* 与 m5 错因分析同一套逐生归属（学科组 = 各已批阅班叠加）：行合计 = 该错因全量人次 */
        map.byQ.forEach(function (r) {
            var v = r.counts[cs.id] || 0;
            if (!v) return;
            row.total += v;
            r.q.kps.forEach(function (kid) { if (row.cells[kid] != null) row.cells[kid] += v; });
        });
        return row;
    }).sort(function (a, b) { return b.total - a.total; });
}
/* 学科组典型错题 TOP N（按学科组得分率升序） */
function rpTopWrong(n) {
    return RP_QUESTIONS.map(function (q, i) {
        var cs = RP_CAUSES.find(function (x) { return x.id === q.cause; });
        return {
            idx: i, no: q.no, stem: q.stem, type: q.type, score: q.score, rate: RP_GROUP.qRates[i],
            kp: rpKpNames(q.kps) || '—', cause: cs ? cs.n : '—',
            lost: Math.round(RP_GROUP.valid * q.score * (1 - RP_GROUP.qRates[i] / 100))
        };
    }).sort(function (a, b) { return a.rate - b.rate; }).slice(0, n);
}
/* 学科组选项混淆对（客观题：正确项 vs 最高错误项，人数跨班汇总） */
function rpConfusePairs(dim) {
    var d = dim ? rpDim(dim) : null;
    var out = [];
    RP_QUESTIONS.forEach(function (q, i) {
        if (q.type !== 'obj') return;
        /* 传 dim 时只保留挂了该维度知识点的题，知识点文本也只列该维度内的 */
        var kpIds = d ? q.kps.filter(function (id) { var kd = rpKpDimOf(id); return kd && kd.id === d.id; }) : q.kps;
        if (d && !kpIds.length) return;
        var agg = {};
        rpReviewedClasses(true).forEach(function (c) {
            (rpOptionDist(c.cls, i) || []).forEach(function (o) { agg[o.k] = (agg[o.k] || 0) + o.v; });
        });
        var wrong = Object.keys(agg).filter(function (k) { return k !== q.correct; })
            .sort(function (a, b) { return agg[b] - agg[a]; });
        if (!wrong.length) return;
        var tot = Object.keys(agg).reduce(function (s, k) { return s + agg[k]; }, 0) || 1;
        out.push({
            no: q.no, kp: kpIds.map(function (id) { var k = rpKpOf(id); return k ? k.n : id; }).join(' / ') || '—',
            correct: q.correct, correctPc: Math.round(agg[q.correct] / tot * 1000) / 10,
            wrong: wrong[0], wrongPc: Math.round(agg[wrong[0]] / tot * 1000) / 10
        });
    });
    return out.sort(function (a, b) { return b.wrongPc - a.wrongPc; });
}

/* ══════════════════════ SVG 图表库（纯 SVG，打印友好） ══════════════════════ */
function rpEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
/* 重点模块星标：12px 实心星形（与全站 SVG 图标同一语言，替掉 emoji ⭐，随文字色走 --rp-warn） */
function rpStar() {
    return '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"/></svg>';
}
function rpY(v, H, PT, PB, max) { return PT + (1 - v / max) * (H - PT - PB); }

/* SVG 渐变 defs：柱状图用纵向双停渐变增加体积感；uid 全局递增，保证同页多图的 gradient id 不碰撞 */
var __rpSvgUid = 0;
function rpSvgDefs(pairs) {
    var s = '<defs>';
    pairs.forEach(function (p) {
        s += '<linearGradient id="' + p[0] + '" x1="0" y1="0" x2="0" y2="1">' +
             '<stop offset="0" stop-color="' + p[1] + '"/><stop offset="1" stop-color="' + p[2] + '"/></linearGradient>';
    });
    return s + '</defs>';
}

/* 柱 + 折线（逐题得分率：本班柱 + 学科组线；threshold 以下柱标红）
   v2 密度：W 不动（决定字号缩放比，动了会连带打印字号变差），只降 H —— 图形纵向留白收紧，文字尺寸不变
   v3 左右结构：图进 .rp-cols 左栏（宽约 560–720px）时，1000 宽 viewBox 会被缩到 0.6–0.7 倍、字号掉到 7px；
   因此开放 o.w（建议 640）让渲染比例回到 ≈1，字号回到 10–11px 档；全宽场景不传 w，行为与之前完全一致 */
function rpSvgBarLine(o) {
    var W = o.w || 1000, H = o.h || 210, PL = 40, PR = 12, PT = 16, PB = 30, max = 100;
    var n = o.labels.length, iw = (W - PL - PR) / n, bw = Math.min(34, iw * 0.5);
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + rpEsc(o.aria || '柱状折线图') + '">';
    var uid = 'rpb' + (++__rpSvgUid);
    s += rpSvgDefs([[uid + 'b', '#4c8dff', '#2468f2'], [uid + 'r', '#f87171', '#dc2626']]);
    [0, 25, 50, 75, 100].forEach(function (g) {
        var y = rpY(g, H, PT, PB, max);
        s += '<line x1="' + PL + '" y1="' + y + '" x2="' + (W - PR) + '" y2="' + y + '" stroke="#e8edf5" stroke-width="1"/>' +
             '<text x="' + (PL - 6) + '" y="' + (y + 3.5) + '" font-size="10" fill="#94a3b8" text-anchor="end">' + g + '</text>';
    });
    if (o.threshold != null) {
        var ty = rpY(o.threshold, H, PT, PB, max);
        s += '<line x1="' + PL + '" y1="' + ty + '" x2="' + (W - PR) + '" y2="' + ty + '" stroke="#dc2626" stroke-width="1" stroke-dasharray="5 4"/>' +
             '<text x="' + (W - PR) + '" y="' + (ty - 4) + '" font-size="10" fill="#dc2626" text-anchor="end">讲评阈值 ' + o.threshold + '%</text>';
    }
    var pts = [], bpts = [];
    o.labels.forEach(function (lb, i) {
        var cx = PL + iw * i + iw / 2;
        var v = o.bars[i], y = rpY(v, H, PT, PB, max);
        var fill = (o.threshold != null && v < o.threshold) ? 'url(#' + uid + 'r)' : 'url(#' + uid + 'b)';
        s += '<rect x="' + (cx - bw / 2) + '" y="' + y + '" width="' + bw + '" height="' + (H - PB - y) + '" rx="3" fill="' + fill + '"><title>' + rpEsc(lb) + ' 本班 ' + v + '%</title></rect>';
        if (o.line) {
            pts.push(cx + ',' + rpY(o.line[i], H, PT, PB, max));
            s += '<circle cx="' + cx + '" cy="' + rpY(o.line[i], H, PT, PB, max) + '" r="2.6" fill="#64748b"><title>' + rpEsc(lb) + ' 学科组 ' + o.line[i] + '%</title></circle>';
        }
        /* o.best：学科组最优班（匿名）参考线——逐题对标的唯一图形载体，与学科组虚线同图对照 */
        if (o.best) {
            bpts.push(cx + ',' + rpY(o.best[i], H, PT, PB, max));
            s += '<circle cx="' + cx + '" cy="' + rpY(o.best[i], H, PT, PB, max) + '" r="2.2" fill="#16a34a"><title>' + rpEsc(lb) + ' 学科组最优班 ' + o.best[i] + '%</title></circle>';
        }
        s += '<text x="' + cx + '" y="' + (H - 10) + '" font-size="10.5" fill="#64748b" text-anchor="middle">' + rpEsc(lb) + '</text>';
    });
    if (pts.length) s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 4"/>';
    if (bpts.length) s += '<polyline points="' + bpts.join(' ') + '" fill="none" stroke="#16a34a" stroke-width="1.6"/>';
    return s + '</svg>';
}

/* 三线对标图 rpSvg3Line 已下线：逐题对标改为在讲评清单的 rpSvgBarLine 上叠加最优班参考线（o.best），
   学科组最优班仍匿名、不暴露班名与教师名。 */

/* 各班成绩分段分布对比柱形图：o.labels = 分数段，o.series = rpHistCmp 的 series（已挂 name），
   每组柱 = 同一分数段下各班占比（%）；本班柱取主色，其余班取区分色；
   每根柱铺整列高透明命中区，悬停浮层给班级 · 分数段 · 占比 · 人数 */
function rpSvgHistCmp(o) {
    var W = o.w || 640, H = o.h || 190, PL = 44, PR = 10, PT = 12, PB = 28;
    var ser = o.series || [], n = o.labels.length, ns = ser.length || 1;
    var maxV = 0;
    ser.forEach(function (se) { se.pct.forEach(function (v) { if (v > maxV) maxV = v; }); });
    var raw = maxV * 1.15 || 10, step = 50;
    [1, 2, 5, 10, 20, 25, 50].some(function (cand) { step = cand; return cand * 4 >= raw; });
    var top = step * 4;
    var iw = (W - PL - PR) / n, bw = Math.min(16, Math.max(3, (iw - 8) / ns));
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="各班成绩分段分布对比柱形图">';
    var t;
    for (t = 0; t <= 4; t++) {
        var gv = step * t, gy = rpY(gv, H, PT, PB, top);
        s += '<line x1="' + PL + '" y1="' + gy + '" x2="' + (W - PR) + '" y2="' + gy + '" stroke="#e8edf5"/>'
            + '<text x="' + (PL - 6) + '" y="' + (gy + 3.5) + '" font-size="10" fill="#94a3b8" text-anchor="end">' + gv + '%</text>';
    }
    o.labels.forEach(function (lb, i) {
        var cx = PL + iw * i + iw / 2, x0 = cx - bw * ns / 2;
        ser.forEach(function (se, j) {
            var v = se.pct[i], bh = (H - PB) - rpY(v, H, PT, PB, top);
            var bx = x0 + bw * j, bwD = Math.max(2, bw - 1.5);
            var tip = se.name + ' · ' + lb + ' 分\n占比 ' + v + '% · ' + se.counts[i] + ' 人';
            s += '<rect x="' + bx + '" y="' + PT + '" width="' + bwD + '" height="' + (H - PT - PB) + '" fill="transparent" data-tip="' + rpEsc(tip) + '"/>';
            if (v > 0) {
                s += '<rect x="' + bx + '" y="' + (H - PB - bh) + '" width="' + bwD + '" height="' + bh + '" rx="2" fill="' + se.color + '" data-tip="' + rpEsc(tip) + '"/>';
            }
        });
        s += '<text x="' + cx + '" y="' + (H - 9) + '" font-size="10.5" fill="#64748b" text-anchor="middle">' + rpEsc(lb) + '</text>';
    });
    return s + '</svg>';
}

/* 环形图（错因聚类） */
function rpSvgDonut(o) {
    var S = 210, cx = S / 2, cy = S / 2, R = 82, r0 = 50;
    var total = o.segs.reduce(function (s, x) { return s + x.v; }, 0) || 1;
    var unit = o.unit || '人次', totalLabel = o.totalLabel || '人次合计';
    var a0 = -Math.PI / 2, s = '<svg viewBox="0 0 ' + S + ' ' + S + '" role="img" aria-label="错因占比环形图" style="max-width:230px">';
    o.segs.forEach(function (sg) {
        var a1 = a0 + sg.v / total * Math.PI * 2;
        var large = (a1 - a0) > Math.PI ? 1 : 0;
        var x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0);
        var x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
        var x2 = cx + r0 * Math.cos(a1), y2 = cy + r0 * Math.sin(a1);
        var x3 = cx + r0 * Math.cos(a0), y3 = cy + r0 * Math.sin(a0);
        s += '<path d="M' + x0 + ' ' + y0 + ' A' + R + ' ' + R + ' 0 ' + large + ' 1 ' + x1 + ' ' + y1 +
             ' L' + x2 + ' ' + y2 + ' A' + r0 + ' ' + r0 + ' 0 ' + large + ' 0 ' + x3 + ' ' + y3 + ' Z" fill="' + sg.color + '" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"><title>' + rpEsc(sg.n) + ' ' + sg.v + ' ' + unit + '</title></path>';
        a0 = a1;
    });
    s += '<text x="' + cx + '" y="' + (cy - 2) + '" font-size="20" font-weight="700" fill="#0f172a" text-anchor="middle">' + total + '</text>' +
         '<text x="' + cx + '" y="' + (cy + 15) + '" font-size="10.5" fill="#94a3b8" text-anchor="middle">' + totalLabel + '</text></svg>';
    return s;
}

/* 横向条（知识点掌握率 / 差距），ref 为学科组参照刻度
   rh 行距 26→21、条高 13→11：行距仍是字号（11.5）的 1.8 倍，不拥挤 */
function rpSvgHBars(o) {
    var W = o.w || 1000, rh = o.rh || 21, PL = o.pl || 150, PR = 60, PT = 6;
    var H = PT + o.items.length * rh + 8, max = 100;
    var refLabel = o.refLabel || '学科组';
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="横向条形图">';
    o.items.forEach(function (it, i) {
        var y = PT + i * rh + 3, bh = 11;
        var w = (W - PL - PR) * it.v / max;
        var col = it.color || RP_KP_LEVEL_COLOR[rpKpLevel(it.v)];
        s += '<text x="' + (PL - 8) + '" y="' + (y + bh - 2) + '" font-size="11.5" fill="#475569" text-anchor="end">' + rpEsc(it.n) + '</text>';
        s += '<rect x="' + PL + '" y="' + y + '" width="' + (W - PL - PR) + '" height="' + bh + '" rx="5.5" fill="#eef2f7"/>';
        s += '<rect x="' + PL + '" y="' + y + '" width="' + w + '" height="' + bh + '" rx="5.5" fill="' + col + '"><title>' + rpEsc(it.n) + ' ' + it.v + '%</title></rect>';
        if (it.ref != null) {
            var rx = PL + (W - PL - PR) * it.ref / max;
            s += '<line x1="' + rx + '" y1="' + (y - 2) + '" x2="' + rx + '" y2="' + (y + bh + 2) + '" stroke="#64748b" stroke-width="1.6"><title>' + rpEsc(refLabel) + ' ' + it.ref + '%</title></line>';
        }
        /* 数值标签默认接在条末外侧；但参考刻度常落在条末几个像素内，竖线会从数字中间穿过去，
           看上去像两个数字叠在一起。挨得太近时把标签改到条内右端反白，两者不分输赢、也不挪刻度 */
        var lx = PL + w + 6, anchor = '';
        var collide = it.ref != null && Math.abs((PL + (W - PL - PR) * it.ref / max) - (PL + w + 6)) < 14 && w > 34;
        if (collide) { lx = PL + w - 6; anchor = ' text-anchor="end"'; }
        s += '<text x="' + lx + '" y="' + (y + bh - 2) + '" font-size="11" fill="' + (collide ? '#ffffff' : '#64748b') + '"' + anchor + '>' + it.v + '%</text>';
    });
    if (o.refLine != null) {
        var rx2 = PL + (W - PL - PR) * o.refLine / max;
        s += '<line x1="' + rx2 + '" y1="' + (PT - 1) + '" x2="' + rx2 + '" y2="' + (H - 5) + '" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"><title>' + rpEsc(o.refTitle || ('参考线 ' + o.refLine + '%')) + '</title></line>';
    }
    return s + '</svg>';
}

/* 热力矩阵（班 × 知识点 / 错因 × 知识点），分档着色 + 数值文本（非颜色单一编码）
   W 随列数变化，不锁定：宽屏下 1000 宽图表放大 1.4 倍时字号 ~14px，
   热力图若同样放大到 1.8 倍，字号会飙到 20px，因此给它加 max-width 封顶，与其它图表同一字号档
   列头折行：知识点名（如「Unit1 语法·冠词与介词」）远宽于列宽，单行居中绘制会相互交叠，
   改为按列宽估算折行（中文 10.5px / 西文 6px，最多 3 行，超长末行加省略），表头高度随行数自适应，
   全名挂 data-tip 悬停可看（同时作为窄列省略时的补偿） */
function rpSvgHeat(o) {
    var cw = o.cw || 74, ch = o.ch || 30, PL = o.pl || 120;
    var cols = (o.cols || []).map(function (c) { return c == null ? '' : String(c); });
    var FS = 10.5, LH = 12.5, MAXL = 3;
    function chW(chr) { return chr.charCodeAt(0) > 255 ? FS : 6; }
    function wrap(c, maxW) {
        var ls = [], cur = '', w = 0;
        for (var i = 0; i < c.length; i++) {
            var chr = c.charAt(i), cwid = chW(chr);
            if (cur && w + cwid > maxW) { ls.push(cur); cur = ''; w = 0; }
            cur += chr; w += cwid;
        }
        if (cur) ls.push(cur);
        return ls;
    }
    var lines = cols.map(function (c) {
        var ls = wrap(c, cw - 6);
        if (ls.length > MAXL) {
            ls = ls.slice(0, MAXL);
            ls[MAXL - 1] = ls[MAXL - 1].slice(0, Math.max(1, ls[MAXL - 1].length - 1)) + '…';
        } else if (ls.length > 1 && ls[ls.length - 1].length === 1) {
            /* 末行孤字（如「完形与语法填 / 空」）：从上一行末尾挪一字下来，保持原有断行点不变 */
            var prev = ls[ls.length - 2];
            if (prev.length > 1) {
                ls[ls.length - 2] = prev.slice(0, -1);
                ls[ls.length - 1] = prev.slice(-1) + ls[ls.length - 1];
            }
        }
        return ls;
    });
    var headH = 8 + lines.reduce(function (m, ls) { return Math.max(m, ls.length); }, 1) * LH;
    var W = PL + cols.length * cw + 8, H = headH + o.rows.length * ch + 6;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="热力矩阵" style="max-width:' + Math.round(W * 1.3) + 'px">';
    cols.forEach(function (c, j) {
        var ls = lines[j], cx = PL + j * cw + cw / 2;
        var baseY = headH - 8 - (ls.length - 1) * LH;   /* 末行紧贴热力格上方，向上堆叠 */
        s += '<text x="' + cx + '" y="' + baseY + '" font-size="' + FS + '" fill="#64748b" text-anchor="middle" data-tip="' + rpEsc(c) + '">'
            + ls.map(function (ln, k) {
                return '<tspan x="' + cx + '"' + (k ? ' dy="' + LH + '"' : '') + '>' + rpEsc(ln) + '</tspan>';
            }).join('') + '</text>';
    });
    o.rows.forEach(function (rn, i) {
        s += '<text x="' + (PL - 8) + '" y="' + (headH + i * ch + ch / 2 + 4) + '" font-size="11" fill="#475569" text-anchor="end">' + rpEsc(rn) + '</text>';
        o.cols.forEach(function (c, j) {
            var cell = o.get(i, j), x = PL + j * cw, y = headH + i * ch;
            var bg = '#f1f5f9', fg = '#94a3b8', txt = '—';
            if (cell && cell.v != null) {
                txt = cell.v + (cell.unit === '' ? '' : '%');
                var heat = cell.lv && RP_KP_LEVEL_HEAT[cell.lv];
                if (heat) { bg = heat.bg; fg = heat.fg; }   /* 掌握率热力图：吃四档色，与图例、明细表同源 */
                else if (cell.v >= 80) { bg = '#dcfce7'; fg = '#166534'; }
                else if (cell.v >= 60) { bg = '#fef9c3'; fg = '#854d0e'; }
                else { bg = '#fee2e2'; fg = '#991b1b'; }
            }
            var tip = cell && cell.title ? ' data-tip="' + rpEsc(cell.title) + '"' : '';
            s += '<rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (cw - 2) + '" height="' + (ch - 2) + '" rx="6" fill="' + bg + '"' + tip + '/>' +
                 '<text x="' + (x + cw / 2) + '" y="' + (y + ch / 2 + 4) + '" font-size="11" fill="' + fg + '" text-anchor="middle"' + tip + '>' + txt + '</text>';
        });
    });
    return s + '</svg>';
}

/* 堆叠横条（班级错因结构）：每段 hover 用 data-tip 浮层给出「班名 · 错因名 + 人次」，
   不再靠 <title>（延迟长、样式不可控、窄段上常看不出） */
function rpSvgStack(o) {
    var W = o.w || 1000, rh = o.rh || 20, PL = o.pl || 60, PR = o.pr || 50, PT = 4;
    var H = PT + o.rows.length * rh + 6;
    var pct100 = !!o.pct100;
    var max = Math.max.apply(null, o.rows.map(function (r) { return r.segs.reduce(function (s, x) { return s + x.v; }, 0); })) || 1;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="堆叠条形图">';
    o.rows.forEach(function (r, i) {
        var y = PT + i * rh + 4, x = PL, tot = r.segs.reduce(function (s2, x) { return s2 + x.v; }, 0);
        s += '<text x="' + (PL - 8) + '" y="' + (y + 11) + '" font-size="11" fill="#475569" text-anchor="end"' + (r.act ? ' ' + r.act : '') + (r.lbTip ? ' data-tip="' + rpEsc(r.lbTip) + '"' : '') + '>' + rpEsc(r.n) + '</text>';
        var denom = pct100 ? (tot || 1) : max;
        r.segs.forEach(function (sg) {
            var w = (W - PL - PR) * sg.v / denom;
            var tip = sg.tip || (r.n + ' · ' + sg.n + '\n' + sg.v + ' 人次');
            s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="14" fill="' + sg.color + '" stroke="#ffffff" stroke-width="1" data-tip="'
                + rpEsc(tip) + '"' + (sg.act ? ' ' + sg.act : '') + '/>';
            x += w;
        });
        s += '<text x="' + (x + 6) + '" y="' + (y + 11) + '" font-size="10.5" fill="#64748b">' + rpEsc(r.tail != null ? r.tail : tot) + '</text>';
    });
    return s + '</svg>';
}

/* 图表悬停浮层：统一取 [data-tip]（多行用 \n 分行），body 级 fixed 浮层跟随鼠标；
   热力格 / 堆叠段共用，避免各图重复内联 title */
(function () {
    var tip;
    function node() {
        if (!tip) {
            tip = document.createElement('div');
            tip.className = 'rp-chart-tip';
            tip.setAttribute('role', 'tooltip');
            document.body.appendChild(tip);
        }
        return tip;
    }
    function place(x, y) {
        var d = node(), w = d.offsetWidth, h = d.offsetHeight;
        var left = x + 14, top = y - h - 12;
        if (left + w > window.innerWidth - 8) left = x - w - 12;
        if (top < 8) top = y + 16;
        d.style.left = Math.max(8, left) + 'px';
        d.style.top = top + 'px';
    }
    function target(e) { return e.target && e.target.closest ? e.target.closest('[data-tip]') : null; }
    document.addEventListener('mouseover', function (e) {
        var t = target(e);
        if (!t) { if (tip) tip.classList.remove('on'); return; }
        var d = node();
        d.textContent = t.getAttribute('data-tip');
        d.classList.add('on');
        place(e.clientX, e.clientY);
    });
    document.addEventListener('mousemove', function (e) {
        if (!tip || !tip.classList.contains('on')) return;
        place(e.clientX, e.clientY);
    });
    document.addEventListener('mouseout', function (e) {
        if (!tip) return;
        var t = target(e);
        if (!t) return;
        var to = e.relatedTarget;
        if (to && t.contains && t.contains(to)) return;
        /* 同 data-tip 的相邻图元之间移动（如档位堆叠图同班各段共用一份账本）不隐藏，避免闪烁 */
        var nt = to && to.closest ? to.closest('[data-tip]') : null;
        if (nt && nt.getAttribute('data-tip') === t.getAttribute('data-tip')) return;
        tip.classList.remove('on');
    });
})();

/* ══════════════════════ 通用 UI：概览汇总结论 / 标题问号 / 顶栏 / 锚点 / toast / 打印 ══════════════════════ */
/* 概览「汇总结论」：每条结论独立一段（一个 paras 元素 = 一条结论），不再是清单 / 表格
   o = { tag, paras:[html, ...], foot }
   - 条序固定：① 水平与结构 ② 讲评安排 ③ 数据可信度；每条结论一段，行首序号圆由 report.css 自动编号，数值直接嵌进句子
   - 标签行独立成行（.concl-head），不混入第 1 条结论；序号圆从正文首条起算
   - 不设判定项列、本次取值列、分隔线与列对齐；判定规则 / 统计口径统一进标题旁「?」（rpHelp）
   - 句内强调用 .cp-t 着色文字（bad 红 / warn 橙，配浅色高亮底），不出胶囊徽标；空段落自动跳过 */
function rpConclProse(o) {
    var paras = (o.paras || []).filter(function (p) { return !!p; });
    var head = o.tag ? '<p class="concl-head"><span class="concl-tag">' + rpEsc(o.tag) + '</span></p>' : '';
    var body = paras.map(function (p) {
        return '<p class="cp">' + p + '</p>';
    }).join('');
    return '<div class="concl">' + head + body
        + (o.foot ? '<div class="rp-note">' + o.foot + '</div>' : '')
        + '</div>';
}

/* 标题旁「?」：把统计方法 / 判定规则 / 数据来源从正文收到一处
   rows = [[标签, 说明HTML], ...]；hover / focus / 点击均可打开，点击后常驻 */
function rpHelp(title, rows) {
    var body = (rows || []).map(function (r) {
        /* 口径行必须是 [标签, 说明] 二元组：漏写逗号会让相邻两个数组字面量被解析成下标链，
           整个 rows 不再是二维数组——这里直接跳过非法行，避免一行文档把整页渲染搞空白 */
        if (!r || typeof r.length !== 'number' || r.length < 2) return '';
        return '<span class="mh-row"><span class="mh-k">' + r[0] + '</span><span class="mh-v">' + r[1] + '</span></span>';
    }).join('');
    return '<span class="mod-help">'
        + '<button type="button" class="mh-btn" aria-expanded="false" aria-label="' + rpEsc(title) + '" title="' + rpEsc(title) + '">?</button>'
        + '<span class="mh-pop" role="tooltip"><span class="mh-box"><b class="mh-t">' + rpEsc(title) + '</b>' + body + '</span></span>'
        + '</span>';
}
/* 弹层定住位：默认锚在「?」左侧，靠近右边界时自动左移，避免横向滚动 */
function rpHelpPlace(el) {
    var btn = el.querySelector('.mh-btn'), pop = el.querySelector('.mh-pop');
    if (!btn || !pop) return;
    var clientW = document.documentElement.clientWidth;
    var r = btn.getBoundingClientRect();
    var w = Math.min(430, clientW - 32);
    var left = Math.min(Math.max(12, r.left - 10), clientW - w - 12);
    pop.style.width = w + 'px';
    pop.style.left = (left - r.left) + 'px';
}
function rpHelpCloseAll(except) {
    var list = document.querySelectorAll('.mod-help.open');
    Array.prototype.forEach.call(list, function (el) {
        if (el === except) return;
        el.classList.remove('open');
        var b = el.querySelector('.mh-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
    });
}
document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.mh-btn');
    var inside = e.target.closest && e.target.closest('.mod-help');
    if (!btn) { if (!inside) rpHelpCloseAll(null); return; }
    var wrap = btn.parentNode;
    var on = wrap.classList.toggle('open');
    btn.setAttribute('aria-expanded', on ? 'true' : 'false');
    rpHelpCloseAll(wrap);
    if (on) rpHelpPlace(wrap);
});
document.addEventListener('mouseover', function (e) {
    var el = e.target.closest && e.target.closest('.mod-help');
    if (el) rpHelpPlace(el);
});
document.addEventListener('focusin', function (e) {
    var el = e.target.closest && e.target.closest('.mod-help');
    if (el) rpHelpPlace(el);
});
document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    rpHelpCloseAll(null);
    /* 逐层关闭：学生作答弹窗（最上层）→ 导出设置 → 抽屉 */
    if (typeof rpStuQaClose === 'function' && rpStuQaClose()) return;
    if (typeof rpExpClose === 'function') rpExpClose();
    if (typeof rpDrawerClose === 'function') rpDrawerClose();
});
function rpToast(msg, warn) {
    var box = document.getElementById('rp-toast');
    if (!box) { box = document.createElement('div'); box.id = 'rp-toast'; box.className = 'rp-scope'; document.body.appendChild(box); }
    var t = document.createElement('div');
    t.className = 't' + (warn ? ' warn' : '');
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(function () { t.remove(); }, 2600);
}
function rpTopnavHtml() {
    var role = RP_PARAMS.role;
    return '<header class="topnav">' +
        '<div class="gn-logo"><span class="gn-mark">演示学校</span><span class="gn-name">进步中学</span></div>' +
        '<nav class="gn-menu" id="gn-menu" aria-label="全局主导航">' +
        ['首页', '备课授课', '学情分析', '作业', '错题本', '考试', '校级管理', '试卷库', '教研集备', '班级管理']
            .map(function (m) { return '<div class="gn-item' + (m === '作业' ? ' on' : '') + '">' + m + '</div>'; }).join('') +
        '</nav>' +
        '<div class="gn-right">' +
        '<div class="role-seg" id="gn-role-seg" role="tablist" aria-label="角色视角切换">' +
        '<span data-role="teacher" class="' + (role === 'teacher' ? 'on' : '') + '" role="tab" aria-selected="' + (role === 'teacher') + '">任课教师</span>' +
        '<span data-role="leader" class="' + (role === 'leader' ? 'on' : '') + '" role="tab" aria-selected="' + (role === 'leader') + '">学科组长</span>' +
        '</div>' +
        '<div class="gn-sep"></div>' +
        '<div class="gn-ico" role="button" tabindex="0" title="应用中心" aria-label="应用中心"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></div>' +
        '<div class="gn-sep"></div>' +
        '<div class="gn-user" role="button" tabindex="0" aria-label="账户菜单"><span>jbgz001</span><small>▾</small></div>' +
        '</div></header>';
}
function rpInitShell(anchorItems, anchorActions) {
    /* 幂等挂载：内联宿主（index.html）会在同一文档反复挂载 / 卸载报告，
       先清理上一轮注册的 window / document 监听，避免 scrollspy / 导出回传 / 外链拦截叠加 */
    if (window.__rpShellCleanup) window.__rpShellCleanup();
    var __shellCleanups = [];
    function onWin(type, fn, opt) {
        window.addEventListener(type, fn, opt);
        __shellCleanups.push(function () { window.removeEventListener(type, fn, opt); });
    }
    function onDoc(type, fn, opt) {
        document.addEventListener(type, fn, opt);
        __shellCleanups.push(function () { document.removeEventListener(type, fn, opt); });
    }
    window.__rpShellCleanup = function () {
        __shellCleanups.forEach(function (f) { f(); });
        __shellCleanups = [];
        window.__rpShellCleanup = null;
    };
    var INLINE = !!window.__RP_INLINE;
    var EMB = RP_PARAMS.embed && !INLINE;
    var wrap = document.getElementById('rp-wrap');
    if (!INLINE) {
        var tn = document.getElementById('rp-topnav');
        if (tn) tn.innerHTML = EMB ? '' : rpTopnavHtml();
        document.body.classList.add('rp-body');
        document.body.classList.add('rp-scope');
        if (EMB) document.body.classList.add('rp-embed');
    }
    if (wrap) {
        wrap.classList.remove('role-leader', 'role-teacher');
        wrap.classList.add(RP_PARAMS.role === 'leader' ? 'role-leader' : 'role-teacher');
    }
    if (EMB) {
        /* 嵌入讲评工作台 iframe（年级报告 / 导出壳页隐藏 iframe）：
           页内锚点（#xxx）在 iframe 内正常滚动放行；
           其余外链 → 通知父页面切换视图：「返回作业列表」回列表视图，其余回讲评工作台 */
        onDoc('click', function (e) {
            var a = e.target.closest('a[href]');
            if (!a) return;
            var href = a.getAttribute('href') || '';
            if (href.charAt(0) === '#') return;
            e.preventDefault();
            var to = (href.indexOf('list.html') > -1) ? 'list' : 'workbench';
            try { window.parent.postMessage({ type: 'rp-nav', to: to }, '*'); } catch (e2) { }
        });
    } else if (INLINE) {
        /* 内联挂载：报告与宿主同文档，外链（返回作业列表 / 工作台）直接走宿主同页 tab，不发生页面导航 */
        onDoc('click', function (e) {
            var a = e.target.closest && e.target.closest('a[href]');
            if (!a) return;
            var href = a.getAttribute('href') || '';
            if (href.charAt(0) === '#') return;
            e.preventDefault();
            var to = (href.indexOf('list.html') > -1) ? 'list' : 'workbench';
            if (typeof window.__wbGo === 'function') window.__wbGo(to);
        });
    } else {
        /* 顶栏交互：角色切换 = 带 ?role= 重载（报告内容随角色变化）；作业 → 列表页；其余占位
           （顶栏元素每次挂载重新注入，监听随旧元素销毁，不会累积） */
        var seg = document.getElementById('gn-role-seg');
        seg.addEventListener('click', function (e) {
            var sp = e.target.closest('span[data-role]');
            if (!sp || sp.dataset.role === RP_PARAMS.role) return;
            location.href = rpUrl({ role: sp.dataset.role });
        });
        document.getElementById('gn-menu').addEventListener('click', function (e) {
            var it = e.target.closest('.gn-item');
            if (!it) return;
            if (it.textContent.trim() === '作业') { location.href = 'list.html'; return; }
            rpToast('演示原型：' + it.textContent.trim() + ' 模块未接入，4.0 仅覆盖作业列表 / 讲评 / 报告', true);
        });
        document.querySelector('.gn-ico').addEventListener('click', function () { rpToast('演示原型：应用中心未接入', true); });
        document.querySelector('.gn-user').addEventListener('click', function () { rpToast('演示原型：账户菜单未接入', true); });
    }
    /* 锚点导航（报告头已取消：页面操作按钮挂在导航右侧）
       选中态 .on 与基准「当前 tab 高亮」同语言，默认首项，点击与滚动同步 */
    if (anchorItems && anchorItems.length) {
        var anchorBar = document.getElementById('rp-anchor');
        anchorBar.innerHTML = anchorItems.map(function (it) {
            return '<a href="#' + it.id + '" data-target="' + it.id + '"><span class="no">' + it.no + '</span>' + rpEsc(it.name) + '</a>';
        }).join('') + (anchorActions ? '<div class="rp-anchor-act no-print">' + anchorActions + '</div>' : '');
        var anchorLinks = anchorBar.querySelectorAll('a');
        var setAnchorOn = function (a) {
            anchorLinks.forEach(function (x) { x.classList.toggle('on', x === a); });
        };
        if (anchorLinks.length) setAnchorOn(anchorLinks[0]);
        anchorBar.addEventListener('click', function (e) {
            var a = e.target.closest('a[data-target]');
            if (a) setAnchorOn(a);
        });
        var spy = function () {
            /* 吸顶偏移读版式令牌：独立页默认 120 / 嵌入态 48 / 内联态由宿主按顶栏实测高度注入 */
            var topbar = 120;
            try {
                var v = parseFloat(getComputedStyle(wrap || document.documentElement).getPropertyValue('--rp-scroll-offset'));
                if (v > 0) topbar = v;
            } catch (e) { }
            var cur = anchorLinks[0];
            anchorLinks.forEach(function (a) {
                var el = document.getElementById(a.getAttribute('data-target'));
                /* +4px 容差：锚点落点 scroll-margin 与判定线同值，亚像素余量会让「刚好落位」的模块判不中 */
                if (el && el.getBoundingClientRect().top <= topbar + 4) cur = a;
            });
            setAnchorOn(cur);
        };
        onWin('scroll', spy, { passive: true });
    }
    /* 打印前展开所有折叠区（方案 10.4） */
    onWin('beforeprint', function () {
        document.querySelectorAll('details').forEach(function (d) { d.open = true; });
    });
    /* 导出壳页（export-*.html）以隐藏 iframe + embed=1 加载本页后发来 rp-export-req，
       这里回传 #rp-main 的渲染结果与页内 <style>（file:// 下跨 frame 不能直读 contentDocument，只能走 postMessage）。
       与 index.html 的 rp-nav 消息不冲突（index 仅处理 type==='rp-nav'） */
    onWin('message', function (e) {
        var d = e.data || {};
        /* 宿主切回本视图时询问浮层状态：抽屉 / 弹窗在子页内不会随视图切换销毁，需恢复宿主遮罩 */
        if (d.type === 'rp-mask-ask') { rpMaskSync(); return; }
        if (d.type !== 'rp-export-req' || !e.source) return;
        document.querySelectorAll('details').forEach(function (x) { x.open = true; });
        document.querySelectorAll('textarea').forEach(function (t) {
            t.textContent = t.value;
            /* 教师批注输入框带 no-print（纸面不输出控件本身），导出稿改为只读文本块随报告输出，
               否则「教师批注（随导出一起输出）」一栏在导出页只剩标题；空批注给占位句 */
            if (t.id === 'rp-note' && t.parentNode) {
                var ro = document.createElement('div');
                ro.id = 'rp-note';
                ro.className = 'rp-note-ro' + (t.value.trim() ? '' : ' is-empty');
                ro.textContent = t.value.trim() ? t.value : '（未填写教师批注）';
                t.parentNode.replaceChild(ro, t);
            }
        });
        var main = document.getElementById('rp-main');
        var styles = [].map.call(document.querySelectorAll('head style'), function (s) { return s.textContent; });
        try {
            e.source.postMessage({
                type: 'rp-export-html', html: main ? main.innerHTML : '', styles: styles,
                title: document.title, role: RP_PARAMS.role, hw: RP_PARAMS.hw, cls: RP_PARAMS.cls,
                meta: rpExportMeta(), modules: rpExportItems()
            }, '*');
        } catch (e2) { }
    });
}

/* 导出：不再直接 window.print()，改为打开独立导出壳页（export-class / export-grade / export-essay），
   壳页拉取本页 #rp-main 内容后以 A4 横向版式呈现，可逐处微调后再「另存为 PDF」。
   壳页加载源报告时需带 embed=1（无顶栏）+ hw / cls / role / q：
   独立打开时透传地址栏参数，整合版嵌入时按 RP_PARAMS 重建（两者契约一致） */
function rpOpenExport(page, extra) {
    var qs = new URLSearchParams();
    qs.set('embed', '1');
    if (RP_PARAMS.hw) qs.set('hw', RP_PARAMS.hw);
    if (RP_PARAMS.cls) qs.set('cls', RP_PARAMS.cls);
    if (RP_PARAMS.role === 'leader') qs.set('role', 'leader');
    if (RP_PARAMS.q) qs.set('q', RP_PARAMS.q);
    var q = '?' + qs.toString();
    if (extra) q += '&' + extra;
    /* 页面级导出附加参数（可选实现）：如班级报告把「仅显示需讲解」筛选状态带给导出壳页 */
    if (typeof window.rpExportExtra === 'function') { var px = window.rpExportExtra(); if (px) q += '&' + px; }
    var w = null;
    try { w = window.open(page + q, '_blank'); } catch (e) { }
    if (!w && typeof rpToast === 'function') rpToast('浏览器拦截了新窗口，请允许弹窗后重试', true);
}

/* ══════════════════════ 导出元信息 / 导出设置面板（班级 / 年级 / 作文三页共用） ══════════════════════
   导出前先弹设置面板：列出当前页全部 section.mod，默认全选、支持全选 / 半选，
   确认后仍走 export-*.html（全部勾选不带 only，部分勾选传 only=m1,m3,…），与旧契约完全兼容 */
function rpTotalScore() {
    return RP_QUESTIONS.reduce(function (s, q) { return s + q.score; }, 0);
}
function rpExportMeta() {
    var es = (typeof RP_ESSAY_HW !== 'undefined') ? RP_ESSAY_HW[RP_PARAMS.hw] : null;
    var isHw = RP_HW.id === RP_PARAMS.hw;
    return {
        name: isHw ? RP_HW.name : (es ? es.map(function (q) { return q.genre; }).join(' / ') : RP_HW.name),
        subject: isHw ? RP_HW.subject : '英语',
        full: isHw ? RP_HW.fullScore : (es ? es.reduce(function (s, q) { return s + q.full; }, 0) : RP_HW.fullScore),
        reviewedAt: (isHw || !es) ? RP_HW.reviewedAt : ''
    };
}
/* 当前页可导出模块（按 DOM 顺序；模块号 + 标题直接读页头，不再维护第二份清单）
   nameOpt：模块内有「显示学生姓名」开关（作文报告英语模块 5 / 7）时，导出设置为它增加同名子选项 */
function rpExportItems() {
    return [].map.call(document.querySelectorAll('#rp-main section.mod'), function (sec, i) {
        var noEl = sec.querySelector('.mod-no'), tiEl = sec.querySelector('.mod-title');
        var chk = sec.querySelector('.es-name-chk');
        return {
            id: sec.id,
            no: noEl ? noEl.textContent.trim() : String(i + 1),
            title: tiEl ? tiEl.textContent.replace(/\s+/g, ' ').trim() : (sec.id || ''),
            nameOpt: !!chk,
            nameOn: !!(chk && chk.checked)
        };
    });
}
/* ══════════════════════ 宿主遮罩联动（嵌入态） ══════════════════════
   报告页以 iframe 嵌入宿主时，iframe 内 position:fixed 的遮罩只相对子文档视口，
   宿主顶栏（全局导航 / 作业标题行 / 视图页签）在 iframe 之外，永远压不暗，
   且 z-index 跨不过文档边界。打开 / 关闭页内浮层时同步上报宿主，
   由宿主在文档顶层补一段与子页同色的遮罩补齐整屏。 */
function rpMaskSync() {
    /* 内联挂载时浮层直接挂在宿主 body 下，fixed 已覆盖整屏（含宿主顶栏），无需补遮罩 */
    if (window.__RP_INLINE || !RP_PARAMS.embed) return;
    var el = document.getElementById('rp-qa') || document.getElementById('rp-paper') || document.getElementById('rp-expset') || document.getElementById('rp-drawer');
    if (!el) {
        var es = document.getElementById('esStuMask');   /* 作文页：学生个人智批报告弹窗 */
        if (es && !es.hidden) el = es;
    }
    var color = '';
    if (el) { try { color = getComputedStyle(el).backgroundColor || ''; } catch (e) { } }
    try {
        window.parent.postMessage({ type: 'rp-mask', state: el ? 'open' : 'close', color: color }, '*');
    } catch (e2) { }
}
var RP_EXP_PAGE = null;
/* preset：可选，只预勾选指定模块（如讲评清单的「导出讲评清单」传 'm6'），其余行为与全选一致 */
function rpExportSettings(page, preset) {
    var items = rpExportItems();
    if (!items.length) { rpOpenExport(page); return; }
    RP_EXP_PAGE = page;
    var pre = preset ? String(preset).split(',') : null;
    rpExpClose(true);
    var list = items.map(function (it) {
        var on = !pre || pre.indexOf(it.id) > -1;
        return '<label class="exp-item"><input type="checkbox" data-mod="' + it.id + '"' + (on ? ' checked' : '') + '>'
            + '<span class="exp-no">' + rpEsc(it.no) + '</span><span class="exp-t">' + rpEsc(it.title) + '</span></label>'
            /* 模块子选项（显示学生姓名）：分模块独立设置，默认跟随当前页模块开关（默认不勾选），父模块未勾选时隐藏 */
            + (it.nameOpt ? '<label class="exp-sub" data-name-for="' + it.id + '"><input type="checkbox" data-name-show="' + it.id + '"'
                + (it.nameOn ? ' checked' : '') + '><span>显示学生姓名</span></label>' : '');
    }).join('');
    var box = document.createElement('div');
    box.id = 'rp-expset';
    /* 遮罩自带 rp-scope：内联态挂宿主 body（无 scope 祖先）时，面板及后代的 .rp-scope  descendant 选择器仍命中 */
    box.className = 'exp-mask rp-scope';
    box.innerHTML = '<div class="exp-panel rp-scope" role="dialog" aria-modal="true" aria-label="导出设置">'
        + '<div class="exp-h"><b>导出设置</b><span>勾选要写进导出稿的模块</span>'
        + '<button type="button" class="exp-x" data-exp="close" aria-label="关闭">✕</button></div>'
        + '<label class="exp-all"><input type="checkbox" id="exp-all"><b>全选</b>'
        + '<span class="exp-cnt" id="exp-cnt"></span></label>'
        + '<div class="exp-list">' + list + '</div>'
        + '<div class="exp-f"><span class="exp-tip">导出为 A4 横向 HTML，可再另存为 PDF；未勾选的模块不会出现在导出稿中。</span>'
        + '<button type="button" class="rp-btn" data-exp="close">取消</button>'
        + '<button type="button" class="rp-btn primary" data-exp="ok">继续导出</button></div>'
        + '</div>';
    document.body.appendChild(box);
    document.documentElement.classList.add('rp-noscroll');
    rpExpSync();
    rpMaskSync();
}
function rpExpSync() {
    var box = document.getElementById('rp-expset');
    if (!box) return;
    var all = box.querySelectorAll('input[data-mod]'), on = box.querySelectorAll('input[data-mod]:checked');
    var allBox = document.getElementById('exp-all'), cnt = document.getElementById('exp-cnt');
    if (allBox) { allBox.checked = all.length > 0 && on.length === all.length; allBox.indeterminate = on.length > 0 && on.length < all.length; }
    if (cnt) cnt.textContent = '已选 ' + on.length + ' / ' + all.length + ' 个模块';
    /* 姓名子选项：所属模块勾选时才出现 */
    [].forEach.call(box.querySelectorAll('.exp-sub[data-name-for]'), function (sub) {
        var m = box.querySelector('input[data-mod="' + sub.getAttribute('data-name-for') + '"]');
        sub.hidden = !(m && m.checked);
    });
}
function rpExpClose(silent) {
    var box = document.getElementById('rp-expset');
    if (box && box.parentNode) box.parentNode.removeChild(box);
    if (!document.getElementById('rp-drawer') && !document.getElementById('rp-qa')) document.documentElement.classList.remove('rp-noscroll');
    if (!silent) rpMaskSync();
}
/* 通用右侧抽屉（未交名单 / 失分学生名单等，需查才看，不占正文高度）
   opts.export：头部多一个【导出】按钮（opts.export 为真才出，未交名单等纯查询抽屉不出版本混淆）
   宽度：默认 min(460px, 100%)，拖左边缘在 360–900px（且不超视口 92%）内调，双击把手复位；
   RP_DR_W 只存内存（会话内重开保留），不写 storage，避免班与班之间串宽度 */
var RP_DR_W = 0;
function rpDrClampW(w) {
    var max = Math.min(900, Math.round(window.innerWidth * 0.92));
    return Math.max(360, Math.min(max, Math.round(w)));
}
function rpDrawer(title, bodyHtml, sub, opts) {
    rpDrawerClose(true);
    var box = document.createElement('div');
    box.id = 'rp-drawer';
    box.className = 'dr-mask rp-scope';
    box.innerHTML = '<div class="dr-panel rp-scope" role="dialog" aria-modal="true" aria-label="' + rpEsc(title) + '"'
        + (RP_DR_W ? ' style="width:' + RP_DR_W + 'px"' : '') + '>'
        + '<span class="dr-grip" data-dr="grip" title="拖动调整宽度（双击复位）" aria-hidden="true"></span>'
        + '<div class="dr-h"><b>' + rpEsc(title) + '</b>' + (sub ? '<span>' + rpEsc(sub) + '</span>' : '')
        + (opts && opts.export ? '<button type="button" class="dr-btn" data-dr="export">导出</button>' : '')
        + '<button type="button" class="dr-x" data-dr="close" aria-label="关闭">✕</button></div>'
        + '<div class="dr-b">' + bodyHtml + '</div></div>';
    document.body.appendChild(box);
    document.documentElement.classList.add('rp-noscroll');
    rpMaskSync();
}
function rpDrawerClose(silent) {
    var box = document.getElementById('rp-drawer');
    if (box && box.parentNode) box.parentNode.removeChild(box);
    rpDocFrameClean();
    if (!document.getElementById('rp-expset') && !document.getElementById('rp-qa')) document.documentElement.classList.remove('rp-noscroll');
    if (!silent) rpMaskSync();
}
/* ── 抽屉导出：一套成稿两种落地 ──
   RP_DOC_MODE = 'html'：原型阶段，导出后在新建标签页里直接看到 HTML 页（可另存）；
   RP_DOC_MODE = 'pdf' ：开发接入后改成 'pdf'，同一段代码不再开页面，走隐藏 iframe 直接打印出 PDF；
   两者共用 rpDrawerDocHtml，改形态只改这一个常量，不用动调用方 */
var RP_DOC_MODE = 'html';
var RP_DOC_FRAME_ID = 'rp-doc-frame';
/* 导出稿自带一套精简样式：不依赖 report.css（导出文件可能被拷走 / 新窗口无相对路径基准） */
var RP_DOC_CSS = [
    'body{margin:0;padding:22px 26px 34px;font:14px/1.65 "Microsoft YaHei",system-ui,sans-serif;color:#1e293b;background:#fff}',
    'h1{font-size:18px;margin:0}', '.doc-sub{font-size:12px;color:#94a3b8;margin:2px 0 14px}',
    'h5{font-size:13px;margin:16px 0 6px;color:#334155}',
    '.m5-stu-head{border:1px solid #bfd3fb;background:#f2f7ff;border-radius:8px;padding:7px 10px;margin-bottom:10px}',
    '.m5-sh-nm{font-size:15px;font-weight:700}', '.m5-sh-sub{font-size:12px;color:#475569;margin-top:1px}',
    '.stat-row{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:12px;color:#475569;margin:8px 0;padding:6px 10px;background:#f8fafc;border-radius:6px}',
    '.stat-row b{color:#0f172a}',
    '.tbl{width:100%;border-collapse:collapse;font-size:12.5px}',
    '.tbl th,.tbl td{border-bottom:1px solid #e6ebf2;padding:5px 9px;text-align:left;vertical-align:top}',
    '.tbl th{background:#f1f5f9;font-weight:600;color:#334155;white-space:nowrap}',
    '.tbl td.num,.tbl th.num{text-align:right;font-variant-numeric:tabular-nums}',
    '.tag-lv{display:inline-block;font-size:11px;padding:0 6px;border-radius:4px;border:1px solid #cbd5e1;color:#475569;white-space:nowrap}',
    '.tag-lv.none{color:#b42318;border-color:#fda29b;background:#fef3f2}',
    '.tag-lv.master{color:#067647;border-color:#abefc6;background:#ecfdf3}',
    '.tag-lv.weak{color:#b54708;border-color:#fec84b;background:#fffaeb}',
    '.m5-dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px}',
    '.m5-how{font-size:12px;color:#475569}', '.mod-sub{font-size:11.5px;color:#94a3b8}',
    '.rp-note{font-size:12px;color:#64748b;background:#f8fafc;border-radius:6px;padding:6px 9px;margin-top:8px}',
    '.up,.pos{color:#067647}', '.dn,.neg{color:#b42318}',
    'button,.no-print{display:none!important}',
    '@page{size:A4;margin:12mm}'
].join('\n');
function rpDrawerDocHtml() {
    var panel = document.querySelector('#rp-drawer .dr-panel');
    if (!panel) return '';
    var hb = panel.querySelector('.dr-h b'), hs = panel.querySelector('.dr-h span'), bd = panel.querySelector('.dr-b');
    var title = hb ? hb.textContent.trim() : '导出';
    var sub = hs ? hs.textContent.trim() : '';
    return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>' + rpEsc(title) + '</title>'
        + '<style>' + RP_DOC_CSS + '</style></head><body>'
        + '<h1>' + rpEsc(title) + '</h1>'
        + (sub ? '<div class="doc-sub">' + rpEsc(sub) + '</div>' : '')
        + '<div class="doc-b">' + (bd ? bd.innerHTML : '') + '</div></body></html>';
}
function rpDocFrameClean() {
    var f = document.getElementById(RP_DOC_FRAME_ID);
    if (f && f.parentNode) f.parentNode.removeChild(f);
}
function rpDrawerExport() {
    var html = rpDrawerDocHtml();
    if (!html) return;
    if (RP_DOC_MODE === 'pdf') {
        /* 开发接入：不展示任何页面，直接进打印（浏览器打印对话框选「另存为 PDF」即得文件） */
        rpDocFrameClean();
        var f = document.createElement('iframe');
        f.id = RP_DOC_FRAME_ID;
        f.setAttribute('aria-hidden', 'true');
        f.style.cssText = 'position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none';
        document.body.appendChild(f);
        var d = f.contentDocument || f.contentWindow.document;
        d.open(); d.write(html); d.close();
        setTimeout(function () {
            try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { }
        }, 300);
        return;
    }
    /* 原型阶段：新建标签页显示成稿 HTML，评审可直接看 / 另存 */
    var win = window.open('', '_blank');
    if (!win) { rpToast('新窗口被拦截，请允许弹窗后重试', true); return; }
    win.document.open();
    win.document.write(html);
    win.document.close();
}
/* 拖左边缘调宽：pointerdown 后跟到 window，松手即止；双击复位默认宽度 */
document.addEventListener('pointerdown', function (e) {
    var g = e.target.closest && e.target.closest('[data-dr="grip"]');
    if (!g) return;
    var panel = g.parentNode;
    e.preventDefault();
    var startX = e.clientX, startW = panel.getBoundingClientRect().width;
    g.classList.add('on');
    document.body.classList.add('rp-dragging');
    function mv(ev) {
        RP_DR_W = rpDrClampW(startW + (startX - ev.clientX));
        panel.style.width = RP_DR_W + 'px';
    }
    function up() {
        g.classList.remove('on');
        document.body.classList.remove('rp-dragging');
        document.removeEventListener('pointermove', mv);
        document.removeEventListener('pointerup', up);
    }
    document.addEventListener('pointermove', mv);
    document.addEventListener('pointerup', up);
});
document.addEventListener('dblclick', function (e) {
    var g = e.target.closest && e.target.closest('[data-dr="grip"]');
    if (!g) return;
    RP_DR_W = 0;
    g.parentNode.style.width = '';
});
/* 面板 / 抽屉的事件委托：三个报告页不再各写一份 */
document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-exp]');
    if (t) {
        var act = t.getAttribute('data-exp');
        if (act !== 'ok') { rpExpClose(); return; }
        var box = document.getElementById('rp-expset');
        if (!box) return;
        var all = box.querySelectorAll('input[data-mod]');
        var on = [].filter.call(all, function (x) { return x.checked; }).map(function (x) { return x.getAttribute('data-mod'); });
        if (!on.length) { rpToast('至少勾选一个模块', true); return; }
        var page = RP_EXP_PAGE;
        /* 姓名子选项：仅已勾选模块里勾了「显示学生姓名」的，拼 names=m5,m7（源页未列出的模块默认隐藏姓名） */
        var names = [];
        [].forEach.call(box.querySelectorAll('input[data-name-show]'), function (x) {
            var id = x.getAttribute('data-name-show');
            if (x.checked && on.indexOf(id) > -1) names.push(id);
        });
        var extra = [];
        if (on.length !== all.length) extra.push('only=' + on.join(','));
        if (names.length) extra.push('names=' + names.join(','));
        rpExpClose();
        rpOpenExport(page, extra.join('&'));
        return;
    }
    /* 学生作答与错因弹窗：关闭 / 上一人 / 下一人 / 点遮罩关闭 */
    var qaAct = e.target.closest && e.target.closest('[data-qa]');
    if (qaAct) {
        var qact = qaAct.getAttribute('data-qa');
        if (qact === 'close') { rpStuQaClose(); return; }
        if (qact === 'mark-typical') {
            if (RP_QA && RP_QA.markable) {
                var cur = RP_QA.details[RP_QA.idx];
                /* 匿名（学科组其他班）学生不参与「典型错误」标记：标记按「题号 + 姓名」记，匿名学生不能落名 */
                if (cur && !cur.anon) {
                    var added = rpTypicalToggle(cur.q, cur.stu.name);
                    rpStuQaRender();
                    rpToast(added ? '已标记「典型错误」：做错学生名单同步显示红色小图标' : '已取消「典型错误」标记');
                    try { document.dispatchEvent(new CustomEvent('rp-typical-change')); } catch (e3) { }
                }
            }
            return;
        }
        if (RP_QA) {
            if (qact === 'prev' && RP_QA.idx > 0) { RP_QA.idx--; rpStuQaRender(); }
            else if (qact === 'next' && RP_QA.idx < RP_QA.details.length - 1) { RP_QA.idx++; rpStuQaRender(); }
        }
        return;
    }
    if (e.target.id === 'rp-qa') { rpStuQaClose(); return; }
    /* 学生作答入口：在最近一层 [data-qa-group] 内收集同组按钮，支持上一人 / 下一人 */
    var qaBtn = e.target.closest && e.target.closest('[data-qa-open]');
    if (qaBtn) {
        e.preventDefault();
        /* 学科组其他班做错学生（匿名题卡）：按 data-qa-set 收集本题全部匿名按钮，弹窗内逐人切换；
           按钮只带下标（data-qa-oth），他班班级 / 学号 / 姓名不进 DOM、不进弹窗 */
        var setKey = qaBtn.getAttribute('data-qa-set');
        if (setKey) {
            var qOth = parseInt(qaBtn.getAttribute('data-qa-q'), 10);
            var othAll = rpOthWrongList(qOth, (typeof RP_PARAMS !== 'undefined' && RP_PARAMS.cls) || '');
            var othNodes = [].slice.call(document.querySelectorAll('[data-qa-open][data-qa-set="' + setKey + '"]'));
            var othList = [], othIdx = 0;
            othNodes.forEach(function (n) {
                if (n === qaBtn) othIdx = othList.length;
                var o = othAll[parseInt(n.getAttribute('data-qa-oth'), 10)];
                if (!o) return;
                othList.push({ cls: o.cls, qIdx: qOth, examNum: o.examNum, anon: true });
            });
            rpStuQaOpen(othList, othIdx, false);
            return;
        }
        var grpEl = qaBtn.closest('[data-qa-group]');
        /* 本班按钮组：排除卡片里学科组其他班的匿名按钮（它们走 data-qa-set 自己的切换序列） */
        var nodes = grpEl ? [].slice.call(grpEl.querySelectorAll('[data-qa-open]')).filter(function (n) {
            return !n.getAttribute('data-qa-set');
        }) : [qaBtn];
        var list = [], idx = 0;
        nodes.forEach(function (n) {
            if (n === qaBtn) idx = list.length;
            list.push({
                cls: n.getAttribute('data-qa-cls'),
                qIdx: parseInt(n.getAttribute('data-qa-q'), 10),
                examNum: n.getAttribute('data-qa-exam')
            });
        });
        rpStuQaOpen(list, idx, qaBtn.classList.contains('m5-chip'));
        return;
    }
    if (e.target.id === 'rp-drawer' || (e.target.closest && e.target.closest('[data-dr="close"]'))) { rpDrawerClose(); return; }
    if (e.target.closest && e.target.closest('[data-dr="export"]')) { rpDrawerExport(); return; }
});
document.addEventListener('change', function (e) {
    var t = e.target, box = document.getElementById('rp-expset');
    if (!t || !box || !box.contains(t)) return;
    if (t.id === 'exp-all') {
        [].forEach.call(box.querySelectorAll('input[data-mod]'), function (x) { x.checked = t.checked; });
    }
    rpExpSync();
});

/* ══════════════════════ 作文智批：题目配置 + 学生级报告 mock（L3 学生层扩展） ══════════════════════
   消费方：essay-report.html（班级作文报告）与 index.html「作文报告」入口显隐。
   - RP_ESSAY_HW：作业 → 作文题目列表（支持一份作业多题、语文/英语混排）
   - rpEssayStudents(hwId, qid, cls)：复用 rpStudents 花名册，按确定性种子生成学生级智批报告；
     字段对齐两份学生智批报告 schema 的子集（英语：_scoreResult/errors/highlights/polished_sentences/...；
     语文：total_score/score_detail/paragraph_comments.annotations/deductions/...），
     班级报告的全部汇总数字均由本数组实时聚合，不手写结论
   - 异常卷（abnormal）学生无智批报告：noReport=true，不参与任何聚合 */
var RP_ESSAY_HW = {
    'HW-0910-U1': [
        { qid: 'q12', no: '12', subject: 'en', qtype: 'practical_writing', genre: '应用文写作 · 建议信',
          title: '假定你是李华，英国朋友 Peter 来信说难以适应高中生活，请给他回信提出建议。',
          full: 25, wordReq: '80 词左右', wcBase: 90, baseRate: null /* null → 取 RP_QUESTIONS 第 12 题的班级得分率 */,
          /* 结构化评分标准（参考答题卡「应用文 · 内容要点」：每条要点给分值 + 完整 / 部分 / 缺失三档判定；
             展开题干时与字数要求一并展示，不展开完整分析文本；纯只读，无编辑控件） */
          rubric: {
              rows: [
                  { k: '题型', v: '应用文 · 建议信 · 满分 25 分' },
                  { k: '交际目的', v: '回应英国朋友 Peter 关于难以适应高中生活的来信，给出具体可行的建议并表达关心与鼓励。' },
                  { k: '内容要点', total: 6, points: [
                      { t: '表达理解与关心，点明写信目的', s: 1,
                        full: '写明已收到来信，理解 Peter 的处境并表达关心，点明回信是为了给出建议',
                        partial: '只有问候或安慰，未点明写信目的，或相关表述含糊',
                        none: '未提及 Peter 的来信与写信目的' },
                      { t: '建议一：合理安排学习与作息，并说明理由', s: 1.5,
                        full: '给出具体可操作的学习与作息安排（如制定计划、劳逸结合），并说明这样做的理由或好处',
                        partial: '只给建议未说明理由，或建议过于笼统（如 just study hard）',
                        none: '未提及学习或作息方面的建议' },
                      { t: '建议二：主动参加社团或集体活动，并说明理由', s: 1.5,
                        full: '建议参加社团或集体活动以融入新环境，并说明能结交朋友、缓解压力等理由',
                        partial: '只提建议未说明理由，或只泛泛说多交朋友',
                        none: '未提及社团或集体活动方面的建议' },
                      { t: '建议三：遇到困难及时向老师或同学求助', s: 1,
                        full: '建议遇到困难主动向老师、同学或家长求助，表述明确',
                        partial: '提及求助但对象或时机含糊（如 ask others for help）',
                        none: '未提及求助方面的建议' },
                      { t: '表达祝愿并期待回信', s: 1,
                        full: '结尾表达祝愿（希望建议有用 / 祝尽快适应）并期待对方回信',
                        partial: '只有祝愿或只有期待回信之一',
                        none: '结尾无祝愿与期待' }
                  ] },
                  { k: '文体要素', v: '书信：称呼 Dear Peter、正文分段、结束语 Yours, Li Hua（格式项不计入要点分值）' }
              ]
          } }
    ],
    'HW-0820-EN': [
        { qid: 'q1', no: '第一节', subject: 'en', qtype: 'continuation', genre: '读后续写',
          title: '阅读下面短文，根据所给情节与两段开头语续写，使之构成一篇完整的短文（乐于助人主题）。',
          full: 25, wordReq: '150 词左右', wcBase: 150, baseRate: 62,
          /* 结构化评分标准（参考答题卡「续写 · 续写结构」8 要素：主要人物 / 核心冲突 / 情感基调 /
             关键意象·词汇 / 题材要素 / 因果锚点 / 段首句1 / 段首句2），只读展示 */
          rubric: {
              rows: [
                  { k: '题型', v: '续写 · 满分 25 分' },
                  { sep: '续写结构' },
                  { k: '主要人物', v: 'Mr. Li（学校老师，热心助人），雨中搬重箱的男孩（为村里孩子送书的少年），学校师生（后来加入 "Warm Hands" 活动的学生）' },
                  { k: '核心冲突', v: '男孩独自在雨中搬着沉重书箱、没有雨伞，难以把书按时送到公交站；Mr. Li 是否停下脚步伸出援手，一次小小的善举能否扩散为全校的风尚' },
                  { k: '情感基调', v: '焦急无助 → 温暖感激 → 感动与传递（温情、励志、正能量）' },
                  { k: '关键意象·词汇', v: 'heavy box, pouring rain, no umbrella, river, bridge, bus stop, letter, "Warm Hands", seed' },
                  { k: '题材要素', v: '场景为河边桥头，恰逢大雨；男孩搬着装满书的沉重箱子却没有伞；箱里是送给村里贫困孩子的书；Mr. Li 主动上前帮忙抬箱，两人冒雨把箱子送到公交站' },
                  { k: '因果锚点', v: 'Mr. Li 看见男孩雨中搬箱而主动相助 → 男孩深受感动，几周后写信到学校表扬 Mr. Li → 更多学生加入 "Warm Hands" 活动；善意如种子般生根发芽' },
                  { k: '段首句1', v: 'Mr. Li walked over at once and helped the boy hold the box.' },
                  { k: '段首句2', v: 'A few weeks later the boy wrote a letter to the school and praised Mr. Li for his kindness.' }
              ]
          } },
        { qid: 'q2', no: '第二节', subject: 'en', qtype: 'practical_writing', genre: '应用文写作 · 邀请信',
          title: '假定你是李华，请给外教 Chris 写封邮件，邀请他参加本周五的班级英语角活动。',
          full: 15, wordReq: '80 词左右', wcBase: 85, baseRate: 71,
          rubric: {
              rows: [
                  { k: '题型', v: '应用文 · 邀请信 · 满分 15 分' },
                  { k: '交际目的', v: '给外教 Chris 写邮件，邀请他参加本周五的班级英语角活动并说明活动安排。' },
                  { k: '内容要点', total: 6, points: [
                      { t: '说明活动时间（本周五）与地点', s: 1.5,
                        full: '写明英语角于本周五下午四点在学校阅览室举行，时间与地点完整准确',
                        partial: '只写时间或地点之一，或时间、地点表述含糊',
                        none: '未说明活动时间与地点' },
                      { t: '介绍英语角的活动内容与主题', s: 1.5,
                        full: '写明围绕旅行话题展开交流、分享各自的故事，活动内容具体',
                        partial: '只笼统说 English Corner 活动，未写话题或内容',
                        none: '未介绍活动内容' },
                      { t: '说明邀请原因，表达期待对方参加', s: 1.5,
                        full: '说明邀请 Chris 的原因（如上次他高度评价英语角 / 希望他做 short talk），并明确表达期待他参加或回复',
                        partial: '只发出邀请或只写原因，未明确表达期待',
                        none: '未发出邀请' },
                      { t: '补充参与准备或联系方式等细节', s: 1.5,
                        full: '补充具体细节，如请 Chris 准备简短的英语学习分享（short talk）或回复确认能否参加',
                        partial: '有补充细节但表述含糊或与活动关联不紧',
                        none: '无任何补充细节' }
                  ] },
                  { k: '文体要素', v: '邮件：称呼 Dear Chris、正文分段、结束语 Yours sincerely, Li Hua（格式项不计入要点分值）' }
              ]
          } }
    ],
    'HW-0818-CN': [
        { qid: 'q1', no: '23', subject: 'cn', qtype: 'cn_essay', genre: '材料作文',
          title: '阅读下面的材料，根据要求写作。古人制陶，一坯之成，必经七十二手：揉泥、拉坯、修坯、施釉、入窑……每一道工序都不能省。今天，用 3D 打印制作一件形制相近的瓷器，只需几十分钟。有人说，这是效率的胜利；也有人说，被省略的那些工序里，藏着某种不可替代的东西。以上材料引发了你怎样的联想与思考？请写一篇文章。要求：选准角度，确定立意，明确文体，自拟标题；不要套作，不得抄袭；不得泄露个人信息；不少于 800 字。',
          full: 60, wordReq: '不少于 800 字', wcBase: 850, baseRate: 66,
          /* 结构化评分标准（语文作文，对齐答题卡示例题「制陶材料」：材料核心 / 立意分层 / 亮点方向 / 失误情形 / 论据参考），只读展示；按需求不显示「评分维度」行 */
          rubric: {
              rows: [
                  { k: '题型', v: '材料作文 · 满分 60 分' },
                  { k: '材料核心', v: '核心不是泛谈效率高低或慢工细活，而是辨析：被效率省略的那些工序里，哪些是可替代的重复劳动，哪些是塑造人的不可替代之物，进而回答人在加速时代应当守住什么。' },
                  { k: '立意分层', hint: '分数区间按满分 60 分折算，仅作审题立意参照', bands: [
                      { name: '一类立意', range: '51-60 分', tier: '优秀 · 一类文水平',
                        judge: '能区分「可省略的重复环节」与「不可省略的磨砺过程」，给出判断标准，并回应人在加速时代的位置。',
                        points: [
                            '效率压缩的是冗余环节，不应压缩人与事之间的深度联结',
                            '过程的价值在于塑造人：亲身经历的磨砺不可外包与代劳',
                            '进步的尺度不在快慢，而在是否知道什么必须亲历'
                        ] },
                      { name: '二类立意', range: '42-50 分', tier: '良好 · 二类文水平',
                        judge: '准确围绕「效率与过程」立论，观点成立，但角度较常规、分析深度一般。',
                        points: [
                            '效率与匠心并重，快慢各有其用',
                            '不可一味求快，要珍视过程本身的价值',
                            '技术带来便利，也应保留必要的「慢」'
                        ] },
                      { name: '三类立意', range: '30-41 分', tier: '中等 · 三类文水平',
                        judge: '与材料有实质关联，但只抓局部或只谈一端，未回应效率与过程的关系。',
                        points: [
                            '泛谈「慢工出细活」，效率语境基本退场',
                            '只赞科技便利，未触及「被省略」的代价',
                            '把材料压缩为「坚持」「专注」的励志话题'
                        ] },
                      { name: '四类立意', range: '0-29 分', tier: '较差 · 四类文水平',
                        judge: '主体内容与材料核心无实质关联，仅贴关键词或另起炉灶。',
                        points: [
                            '通篇泛写传统文化传承，与制陶材料脱节',
                            '只叙述某项技术的发明过程',
                            '套作「勤奋铸就成功」一类常规模板'
                        ] }
                  ] },
                  { k: '亮点方向', hint: '向上校准的可观察证据', ul: [
                      '能界定「可省略的重复」与「不可省略的锤炼」，为效率划出边界',
                      '由制陶延伸至技艺、教育、AI 创作，分析省略过程的具体后果',
                      '能落到「人如何在加速中不被取代」，收束人的主体性',
                      '能用对照结构展开论证，并在结尾形成观点呼应'
                  ] },
                  { k: '失误情形', hint: '本题特异性的失分问题', ul: [
                      '只写「慢下来」，把效率当反面素材，未回应材料两面',
                      '把「被省略的过程」偷换为「传统文化 / 匠心」，泛化套作',
                      '例证只述不议，罗列工匠、非遗事例却不论省略的得失',
                      '换角度后另起话题，主体段与制陶材料失去关联'
                  ] },
                  { k: '论据参考', hint: '素材方向及其论证用途', ul: [
                      '3D 打印与手工榫卯、手抄经卷的对照，用于论证省略与不可省略的边界',
                      'AI 一键生成与反复修改写作的对照，用于论证过程对创造者的塑造',
                      '运动员枯燥重复训练、围棋复盘，用于说明「看似冗余」的环节如何内化为能力',
                      '工业化预制菜与家常手工烹饪的对照，用于论证效率之外的情感与人际价值'
                  ] }
              ]
          } }
    ],
    'HW-0822-MIX': [
        { qid: 'q1', no: '21', subject: 'cn', qtype: 'cn_essay', genre: '材料作文',
          title: '阅读下面的材料，根据要求写作。古人制陶，一坯之成，必经七十二手：揉泥、拉坯、修坯、施釉、入窑……每一道工序都不能省。今天，用 3D 打印制作一件形制相近的瓷器，只需几十分钟。有人说，这是效率的胜利；也有人说，被省略的那些工序里，藏着某种不可替代的东西。以上材料引发了你怎样的联想与思考？请写一篇文章。要求：选准角度，确定立意，明确文体，自拟标题；不要套作，不得抄袭；不得泄露个人信息；不少于 800 字。',
          full: 60, wordReq: '不少于 800 字', wcBase: 850, baseRate: 68,
          /* 结构化评分标准（语文作文，对齐答题卡示例题「制陶材料」：材料核心 / 立意分层 / 亮点方向 / 失误情形 / 论据参考），只读展示；按需求不显示「评分维度」行 */
          rubric: {
              rows: [
                  { k: '题型', v: '材料作文 · 满分 60 分' },
                  { k: '材料核心', v: '核心不是泛谈效率高低或慢工细活，而是辨析：被效率省略的那些工序里，哪些是可替代的重复劳动，哪些是塑造人的不可替代之物，进而回答人在加速时代应当守住什么。' },
                  { k: '立意分层', hint: '分数区间按满分 60 分折算，仅作审题立意参照', bands: [
                      { name: '一类立意', range: '51-60 分', tier: '优秀 · 一类文水平',
                        judge: '能区分「可省略的重复环节」与「不可省略的磨砺过程」，给出判断标准，并回应人在加速时代的位置。',
                        points: [
                            '效率压缩的是冗余环节，不应压缩人与事之间的深度联结',
                            '过程的价值在于塑造人：亲身经历的磨砺不可外包与代劳',
                            '进步的尺度不在快慢，而在是否知道什么必须亲历'
                        ] },
                      { name: '二类立意', range: '42-50 分', tier: '良好 · 二类文水平',
                        judge: '准确围绕「效率与过程」立论，观点成立，但角度较常规、分析深度一般。',
                        points: [
                            '效率与匠心并重，快慢各有其用',
                            '不可一味求快，要珍视过程本身的价值',
                            '技术带来便利，也应保留必要的「慢」'
                        ] },
                      { name: '三类立意', range: '30-41 分', tier: '中等 · 三类文水平',
                        judge: '与材料有实质关联，但只抓局部或只谈一端，未回应效率与过程的关系。',
                        points: [
                            '泛谈「慢工出细活」，效率语境基本退场',
                            '只赞科技便利，未触及「被省略」的代价',
                            '把材料压缩为「坚持」「专注」的励志话题'
                        ] },
                      { name: '四类立意', range: '0-29 分', tier: '较差 · 四类文水平',
                        judge: '主体内容与材料核心无实质关联，仅贴关键词或另起炉灶。',
                        points: [
                            '通篇泛写传统文化传承，与制陶材料脱节',
                            '只叙述某项技术的发明过程',
                            '套作「勤奋铸就成功」一类常规模板'
                        ] }
                  ] },
                  { k: '亮点方向', hint: '向上校准的可观察证据', ul: [
                      '能界定「可省略的重复」与「不可省略的锤炼」，为效率划出边界',
                      '由制陶延伸至技艺、教育、AI 创作，分析省略过程的具体后果',
                      '能落到「人如何在加速中不被取代」，收束人的主体性',
                      '能用对照结构展开论证，并在结尾形成观点呼应'
                  ] },
                  { k: '失误情形', hint: '本题特异性的失分问题', ul: [
                      '只写「慢下来」，把效率当反面素材，未回应材料两面',
                      '把「被省略的过程」偷换为「传统文化 / 匠心」，泛化套作',
                      '例证只述不议，罗列工匠、非遗事例却不论省略的得失',
                      '换角度后另起话题，主体段与制陶材料失去关联'
                  ] },
                  { k: '论据参考', hint: '素材方向及其论证用途', ul: [
                      '3D 打印与手工榫卯、手抄经卷的对照，用于论证省略与不可省略的边界',
                      'AI 一键生成与反复修改写作的对照，用于论证过程对创造者的塑造',
                      '运动员枯燥重复训练、围棋复盘，用于说明「看似冗余」的环节如何内化为能力',
                      '工业化预制菜与家常手工烹饪的对照，用于论证效率之外的情感与人际价值'
                  ] }
              ]
          } },
        { qid: 'q2', no: '22', subject: 'en', qtype: 'practical_writing', genre: '应用文写作 · 通知',
          title: '假定你是学生会主席李华，请写一则英语通知，邀请留学生代表参加中秋节文化体验活动。',
          full: 15, wordReq: '80 词左右', wcBase: 85, baseRate: 69,
          rubric: {
              rows: [
                  { k: '题型', v: '应用文 · 通知 · 满分 15 分' },
                  { k: '交际目的', v: '以学生会主席身份写一则英语通知，邀请留学生代表参加中秋节文化体验活动。' },
                  { k: '内容要点', total: 6, points: [
                      { t: '说明活动时间、地点与主题', s: 1.5,
                        full: '写明活动的时间、地点及「中秋节文化体验」主题，信息完整准确',
                        partial: '时间、地点、主题缺一项或表述含糊',
                        none: '未说明活动的时间、地点与主题' },
                      { t: '介绍活动内容（赏月、做月饼、中秋故事等）', s: 2,
                        full: '具体介绍两项以上活动内容（如赏月、做月饼、讲中秋故事），细节清楚',
                        partial: '只写一项活动，或只笼统说文化体验活动',
                        none: '未介绍活动内容' },
                      { t: '说明报名方式与参加要求', s: 1.5,
                        full: '写明报名方式（如到学生会报名 / 短信报名）及截止时间或参加要求',
                        partial: '只写报名方式或只写要求之一，或表述含糊',
                        none: '未说明报名方式与参加要求' },
                      { t: '表达欢迎并期待留学生代表参加', s: 1,
                        full: '明确表达对留学生代表的欢迎，并期待他们积极参加',
                        partial: '只有欢迎或只有期待之一',
                        none: '未表达欢迎与期待' }
                  ] },
                  { k: '文体要素', v: '通知：标题 Notice、称呼 Dear international students、正文分段、落款 Student Union（格式项不计入要点分值）' }
              ]
          } },
        { qid: 'q3', no: '23', subject: 'en', qtype: 'continuation', genre: '读后续写',
          title: '阅读下面短文，根据所给情节与两段开头语续写，使之构成一篇完整的短文（突破自我主题）。',
          full: 25, wordReq: '150 词左右', wcBase: 150, baseRate: 64,
          /* 结构化评分标准（参考答题卡「续写 · 续写结构」8 要素：主要人物 / 核心冲突 / 情感基调 /
             关键意象·词汇 / 题材要素 / 因果锚点 / 段首句1 / 段首句2），只读展示 */
          rubric: {
              rows: [
                  { k: '题型', v: '续写 · 满分 25 分' },
                  { sep: '续写结构' },
                  { k: '主要人物', v: '小语（内向胆怯、学琴三年的学生），陈老师（音乐老师，耐心鼓励学生），校艺术节台下的同学与评委' },
                  { k: '核心冲突', v: '校艺术节独奏前小语因紧张想放弃，候场时琴弦又突然绷断一根；她能否克服胆怯、重新拿起琴走上舞台完成演出' },
                  { k: '情感基调', v: '紧张胆怯 → 被鼓励后的坚定 → 突破自我的感动与释然（温情、励志）' },
                  { k: '关键意象·词汇', v: 'violin, broken string, backstage, deep breath, spotlight, applause, smiling eyes, courage' },
                  { k: '题材要素', v: '校艺术节独奏候场；小语紧张到迈不开腿，练过数百遍的曲子却忘了第一个音；琴弦绷断，陈老师递上备用弦并轻声鼓励；她换好弦，深吸一口气走入聚光灯' },
                  { k: '因果锚点', v: '小语紧张想放弃且琴弦绷断 → 陈老师递上备用弦、以「为你自己演奏」鼓励 → 小语想起老师的陪伴，深吸一口气登台 → 曲终全场掌声，她明白勇气不是不害怕，而是害怕时仍向前走' },
                  { k: '段首句1', v: 'Standing backstage, Xiaoyu held the violin tightly and could not move her legs.' },
                  { k: '段首句2', v: 'When the last note died away, the whole hall was silent for a moment, and then warm applause broke out.' }
              ]
          } }
    ]
};
function rpEssayQuestions(hwId) { return RP_ESSAY_HW[hwId] || []; }
function rpHwHasEssay(hwId) { return rpEssayQuestions(hwId).length > 0; }

/* ── 英语素材池：错误例句（type 取值与学生报告 grammar 类型中文名一致）；
   每类备 8 句，使班级聚合后每类有足够多的不重复例句，供模块 5 类型面板全量展开与内滚 ── */
var RP_EN_ERR_POOL = [
    { type: '时态错误', original: 'I have went to the library yesterday.', correction: 'I went to the library yesterday.', note: 'yesterday 提示一般过去时' },
    { type: '时态错误', original: 'When I arrived, he already left.', correction: 'When I arrived, he had already left.', note: '先发生的动作用过去完成时' },
    { type: '时态错误', original: 'She has finished her homework an hour ago.', correction: 'She finished her homework an hour ago.', note: 'an hour ago 是过去时间点，不用现在完成时' },
    { type: '时态错误', original: 'I am knowing the answer since last week.', correction: 'I have known the answer since last week.', note: 'know 为状态动词；since 短语配现在完成时' },
    { type: '时态错误', original: 'By the time we got there, the film has begun.', correction: 'By the time we got there, the film had begun.', note: 'by the time + 过去时，主句用过去完成时' },
    { type: '时态错误', original: 'He said he will join us the next day.', correction: 'He said he would join us the next day.', note: '宾语从句时态随主句呼应，will 改 would' },
    { type: '时态错误', original: 'I will tell him the news when he will come back.', correction: 'I will tell him the news when he comes back.', note: '时间状语从句用一般现在时表将来' },
    { type: '时态错误', original: 'She said she has never been to Beijing.', correction: 'She said she had never been to Beijing.', note: '间接引语中现在完成时变过去完成时' },
    { type: '主谓一致', original: 'The number of students are increasing.', correction: 'The number of students is increasing.', note: 'the number of 后接单数谓语' },
    { type: '主谓一致', original: 'Everyone have their own dream.', correction: 'Everyone has their own dream.', note: 'everyone 作主语按单数处理' },
    { type: '主谓一致', original: 'Neither of the answers are correct.', correction: 'Neither of the answers is correct.', note: 'neither of 作主语按单数处理' },
    { type: '主谓一致', original: 'Reading books broaden our horizons.', correction: 'Reading books broadens our horizons.', note: '动名词短语作主语按单数处理' },
    { type: '主谓一致', original: 'The teacher, together with his students, are visiting the museum.', correction: 'The teacher, together with his students, is visiting the museum.', note: 'together with 不影响主语单复数' },
    { type: '主谓一致', original: 'Ten years are a long time to wait.', correction: 'Ten years is a long time to wait.', note: '时间量作整体概念按单数处理' },
    { type: '主谓一致', original: 'A number of students is playing on the playground.', correction: 'A number of students are playing on the playground.', note: 'a number of + 复数名词，谓语用复数' },
    { type: '主谓一致', original: 'The news are exciting.', correction: 'The news is exciting.', note: 'news 不可数，谓语用单数' },
    { type: '拼写错误', original: 'I beleive practice makes perfect.', correction: 'I believe practice makes perfect.', note: 'believe 拼写' },
    { type: '拼写错误', original: 'We should protect the enviroment.', correction: 'We should protect the environment.', note: 'environment 拼写' },
    { type: '拼写错误', original: 'The story is very intesting.', correction: 'The story is very interesting.', note: 'interesting 双写 r' },
    { type: '拼写错误', original: 'He recieve a letter from his pen pal.', correction: 'He received a letter from his pen pal.', note: 'receive 拼写；叙事用过去时' },
    { type: '拼写错误', original: 'We had a wonderfull time at the party.', correction: 'We had a wonderful time at the party.', note: 'wonderful 只有一个 l' },
    { type: '拼写错误', original: 'It is neccessary to check the answers.', correction: 'It is necessary to check the answers.', note: 'necessary 一个 c 两个 s' },
    { type: '拼写错误', original: 'I am greatful for your help.', correction: 'I am grateful for your help.', note: 'grateful 拼写' },
    { type: '拼写错误', original: 'We should develop our indepence.', correction: 'We should develop our independence.', note: 'independence 拼写' },
    { type: '搭配错误', original: 'I am looking forward to hear from you.', correction: 'I am looking forward to hearing from you.', note: 'look forward to + doing' },
    { type: '搭配错误', original: 'He made a lot of progresses.', correction: 'He made a lot of progress.', note: 'progress 不可数' },
    { type: '搭配错误', original: 'He married with a nurse last year.', correction: 'He married a nurse last year.', note: 'marry 为及物动词，不加 with' },
    { type: '搭配错误', original: 'She takes great proud in her work.', correction: 'She takes great pride in her work.', note: 'take pride in 固定搭配，用名词 pride' },
    { type: '搭配错误', original: 'We should pay attention to protect our eyes.', correction: 'We should pay attention to protecting our eyes.', note: 'pay attention to 中 to 为介词，后接 doing' },
    { type: '搭配错误', original: 'He devoted his life to teach the children.', correction: 'He devoted his life to teaching the children.', note: 'devote...to 中 to 为介词，后接 doing' },
    { type: '搭配错误', original: 'He insisted to pay for the meal.', correction: 'He insisted on paying for the meal.', note: 'insist on + doing' },
    { type: '搭配错误', original: 'She is used to get up early.', correction: 'She is used to getting up early.', note: 'be used to 表习惯，后接 doing' },
    { type: '词性误用', original: 'We had a happily discussion.', correction: 'We had a happy discussion.', note: '形容词修饰名词' },
    { type: '词性误用', original: 'Keep health is important.', correction: 'Keeping healthy is important.', note: '动名词作主语；keep + 形容词' },
    { type: '词性误用', original: 'He speaks English very good.', correction: 'He speaks English very well.', note: '修饰动词用副词 well' },
    { type: '词性误用', original: 'The news made us exciting.', correction: 'The news made us excited.', note: '人的感受用 -ed 形容词' },
    { type: '词性误用', original: 'She sang the song beautiful.', correction: 'She sang the song beautifully.', note: '修饰动词用副词' },
    { type: '词性误用', original: 'We were deeply moving by his story.', correction: 'We were deeply moved by his story.', note: '被动感受用 moved，moving 修饰事物' },
    { type: '词性误用', original: 'He did the job very careful.', correction: 'He did the job very carefully.', note: '修饰动词用副词' },
    { type: '词性误用', original: 'The film is very interested.', correction: 'The film is very interesting.', note: '事物令人感兴趣用 -ing 形容词' },
    { type: '冠词错误', original: 'I had the breakfast at 7 this morning.', correction: 'I had breakfast at 7 this morning.', note: '三餐前一般不加冠词' },
    { type: '冠词错误', original: 'She plays piano very well.', correction: 'She plays the piano very well.', note: '乐器名词前加 the' },
    { type: '冠词错误', original: 'He is a honest boy.', correction: 'He is an honest boy.', note: 'honest 的 h 不发音，元音音素开头用 an' },
    { type: '冠词错误', original: 'I saw a elephant at the zoo.', correction: 'I saw an elephant at the zoo.', note: 'elephant 元音音素开头用 an' },
    { type: '冠词错误', original: 'The failure is the mother of success.', correction: 'Failure is the mother of success.', note: '抽象名词泛指不加冠词' },
    { type: '冠词错误', original: 'She goes to the school by bus every day.', correction: 'She goes to school by bus every day.', note: 'go to school 表上学，不加 the' },
    { type: '冠词错误', original: 'He plays the basketball every afternoon.', correction: 'He plays basketball every afternoon.', note: '球类运动前不加冠词' },
    { type: '冠词错误', original: 'I go to the bed at ten every night.', correction: 'I go to bed at ten every night.', note: 'go to bed 固定短语，不加冠词' },
    { type: '介词错误', original: 'We will meet in Monday morning.', correction: 'We will meet on Monday morning.', note: '具体某天的上午用 on' },
    { type: '介词错误', original: 'He is good in English.', correction: 'He is good at English.', note: 'be good at 固定搭配' },
    { type: '介词错误', original: 'The train arrived to the station on time.', correction: 'The train arrived at the station on time.', note: 'arrive at + 小地点' },
    { type: '介词错误', original: 'She was born in July 12th.', correction: 'She was born on July 12th.', note: '具体日期用 on' },
    { type: '介词错误', original: 'He has been away since three years.', correction: 'He has been away for three years.', note: '时间段用 for，since 接时间点' },
    { type: '介词错误', original: 'Please listen the teacher carefully.', correction: 'Please listen to the teacher carefully.', note: 'listen 为不及物动词，接宾语加 to' },
    { type: '介词错误', original: 'He is afraid from dogs.', correction: 'He is afraid of dogs.', note: 'be afraid of 固定搭配' },
    { type: '介词错误', original: 'She is interested on science.', correction: 'She is interested in science.', note: 'be interested in 固定搭配' },
    { type: '单复数错误', original: 'There are many advices I can give you.', correction: 'There is much advice I can give you.', note: 'advice 不可数' },
    { type: '单复数错误', original: 'One of my friend is from London.', correction: 'One of my friends is from London.', note: 'one of + 复数名词' },
    { type: '单复数错误', original: 'She bought two pairs of shoe.', correction: 'She bought two pairs of shoes.', note: 'pair of 后接复数名词' },
    { type: '单复数错误', original: 'Many informations can be found online.', correction: 'Much information can be found online.', note: 'information 不可数' },
    { type: '单复数错误', original: 'The leafs turn yellow in autumn.', correction: 'The leaves turn yellow in autumn.', note: 'leaf 复数为 leaves' },
    { type: '单复数错误', original: 'There are three sheeps on the hill.', correction: 'There are three sheep on the hill.', note: 'sheep 单复数同形' },
    { type: '单复数错误', original: 'There are many furnitures in the room.', correction: 'There is much furniture in the room.', note: 'furniture 不可数' },
    { type: '单复数错误', original: 'Two womans are talking under the tree.', correction: 'Two women are talking under the tree.', note: 'woman 复数为 women' },
    { type: '非谓语错误', original: 'I suggest to hold the activity on Friday.', correction: 'I suggest holding the activity on Friday.', note: 'suggest + doing' },
    { type: '非谓语错误', original: 'Seen from the hill, and the city looks beautiful.', correction: 'Seen from the hill, the city looks beautiful.', note: '分词状语不与 and 连用' },
    { type: '非谓语错误', original: 'He avoided to make the same mistake.', correction: 'He avoided making the same mistake.', note: 'avoid + doing' },
    { type: '非谓语错误', original: 'It is no use to cry over spilt milk.', correction: 'It is no use crying over spilt milk.', note: 'It is no use + doing' },
    { type: '非谓语错误', original: 'The boy stood there, with his eyes fixing on the picture.', correction: 'The boy stood there, with his eyes fixed on the picture.', note: 'eyes 与 fix 为被动关系，用过去分词' },
    { type: '非谓语错误', original: 'To improve our English, more reading are needed.', correction: 'To improve our English, we need to do more reading.', note: '目的状语的逻辑主语须与主句主语一致' },
    { type: '非谓语错误', original: 'I finished to read the book last night.', correction: 'I finished reading the book last night.', note: 'finish + doing' },
    { type: '非谓语错误', original: 'The teacher asked us to not be late.', correction: 'The teacher asked us not to be late.', note: '不定式否定式 not 置于 to 前' },
    { type: '句式结构', original: 'Because I was tired, so I went to bed early.', correction: 'Because I was tired, I went to bed early.', note: 'because 与 so 不连用' },
    { type: '句式结构', original: 'This is the best book which I have ever read.', correction: 'This is the best book that I have ever read.', note: '最高级后定语从句用 that' },
    { type: '句式结构', original: 'Although he is young, but he knows a lot.', correction: 'Although he is young, he knows a lot.', note: 'although 与 but 不连用' },
    { type: '句式结构', original: 'I think that he will not come today.', correction: 'I don\'t think that he will come today.', note: 'think 后宾语从句的否定前移' },
    { type: '句式结构', original: 'Not only he likes reading, but also he likes writing.', correction: 'Not only does he like reading, but he also likes writing.', note: 'not only 置句首用部分倒装' },
    { type: '句式结构', original: 'It was in the park where I met him yesterday.', correction: 'It was in the park that I met him yesterday.', note: '强调句用 that，不用 where' },
    { type: '句式结构', original: 'The reason why he was late was because he missed the bus.', correction: 'The reason why he was late was that he missed the bus.', note: 'reason 后的表语从句用 that，不用 because' },
    { type: '句式结构', original: 'Only in this way we can solve the problem.', correction: 'Only in this way can we solve the problem.', note: 'only + 状语置句首用部分倒装' }
];
/* ── 英语素材池：高级词汇 ──
   word：词条原文（学生卷面写法可能因句首大写 / 连字符写法而不同，聚合侧按 trim().toLowerCase() 归一）
   note：中文释义
   sents：该生引用该词条的例句变体（每人取其一，使同一词条在不同学生名下呈现不同句子）
   归一化规则与「词汇 / 短语」判定统一在 essay-report.html 侧完成，素材层只给原始形态 */
var RP_EN_VOCAB_POOL = [
    { word: 'significant', note: '高级替换 important',
      sents: ['The change in our study habits is significant.',
        'We attached significant importance to teamwork.',
        'It is significant that the whole class kept the promise.',
        'The gap between the two groups was significant in the survey.'] },
    { word: 'additionally', note: '衔接词，表递进',
      sents: ['Additionally, regular review makes knowledge stick.',
        'Additionally, we volunteered as peer tutors.',
        'Additionally, the school opened a new reading room.'] },
    { word: 'be devoted to', note: '高级搭配「致力于」',
      sents: ['Our monitor is devoted to helping every member improve.',
        'She is devoted to protecting the environment.',
        'The old teacher is devoted to every student in her class.',
        'He is devoted to the craft of writing English well.',
        'Our school is devoted to giving each child a fair start.'] },
    { word: 'broaden my horizons', note: '地道表达「开阔眼界」',
      sents: ['Travel abroad can broaden my horizons.',
        'Reading widely can broaden my horizons.',
        'The overseas trip helped me broaden my horizons.',
        'Volunteering helped me broaden my horizons beyond the classroom.',
        'A summer school would broaden my horizons in another way.',
        'Exchange programmes broaden my horizons for every participant.'] },
    { word: 'a sense of achievement', note: '高级名词短语',
      sents: ['Completing the project gave me a sense of achievement.',
        'Each small step brings a sense of achievement.',
        'Winning the debate filled us with a sense of achievement.',
        'I felt a sense of achievement after the marathon.',
        'Signing my name on the notice board gave me a sense of achievement.',
        'There is a sense of achievement in learning to say no.',
        'Daily practice gave them a sense of achievement.'] },
    { word: 'spare no effort', note: '高级搭配「不遗余力」',
      sents: ['We will spare no effort to protect the campus trees.',
        'The staff spared no effort to support us.',
        'They spared no effort to make the event welcoming for everyone.',
        'We should spare no effort to keep our promise.',
        'The volunteers spared no effort in organising the charity sale.'] },
    { word: 'be beneficial to', note: '高级替换 be good for',
      sents: ['Daily exercise is beneficial to both body and mind.',
        'Reading aloud is beneficial to pronunciation.',
        'Early review is beneficial to long-term memory.',
        'A tidy desk is beneficial to focused study.',
        'Group discussion is beneficial to writing as well.',
        'A balanced diet is beneficial to students under pressure.'] },
    { word: 'take ... into account', note: '高级搭配「考虑到」',
      sents: ['We should take the suggestions of our classmates into account.',
        'Before deciding, take the cost into account.',
        'We must take the weather into account when we plan the trip.',
        'Please take the deadline into account when you hand in the form.',
        'Teachers should take every student\'s voice into account.'] },
    { word: 'overcome', note: '高级替换 get over',
      sents: ['With the teacher\'s help, I can overcome my stage fright.',
        'Teamwork helped us overcome the crisis.',
        'She worked hard to overcome her fear of speaking in public.',
        'Daily practice helped him overcome his spelling mistakes.',
        'Warm words can overcome a lonely mood.'] },
    { word: 'in conclusion', note: '结尾衔接词',
      sents: ['In conclusion, volunteering shapes a better campus.',
        'In conclusion, small habits decide our future.',
        'In conclusion, a clear plan beats blind effort.',
        'In conclusion, being kind costs nothing but means a lot.',
        'In conclusion, teamwork is the real winner of the day.',
        'In conclusion, every effort counts towards our common goal.'] },
    { word: 'take part in', note: '高级搭配「参与」',
      sents: ['I hope to take part in the English corner this Friday.',
        'Over forty students took part in the debate.',
        'She will take part in the photography club this term.',
        'We took part in the clean-up activity near the river.',
        'Our class will take part in the charity sale next Monday.',
        'Many volunteers took part in the marathon for charity.',
        'I am glad to take part in the school radio programme.',
        'All members are free to take part in the book club.'] }
];
/* ── 英语素材池：高分句式（syntax_type 为原始类型，聚合侧按关键词归一化：
   倒装句 / not only 倒装 / so 倒装 / 让步倒装 → 倒装） ── */
var RP_EN_SYNTAX_POOL = [
    { syntax_type: '倒装句',
      sents: ['Only by working hard can we achieve our goals.',
        'Only in this way can we solve the problem.',
        'Only when we listen carefully can we learn fast.',
        'Only with clear goals can we keep moving forward.',
        'Only after the rain stopped did the match begin.'],
      notes: ['Only + 状语前置，can 提前构成部分倒装，突出实现目标的条件',
        'Only + 方式状语前置，主句倒装强调解决问题的方式',
        'Only when 从句置首，主句倒装凸显倾听与学习的关系',
        'Only + with 短语置首倒装，突出清晰目标的作用',
        'Only after 从句置首，主句用 did 倒装交代时间先后'] },
    { syntax_type: '主语从句',
      sents: ['It is universally acknowledged that perseverance leads to success.',
        'What we learn today will shape our tomorrow.',
        'That he finished the race alone impressed us all.',
        'Whatever we decide, we should stick to it.',
        'Whether he will come remains unknown to us.',
        'Who made such a long speech remained a mystery.'],
      notes: ['It 作形式主语，that 从句作真实主语，客观正式',
        'what 引导主语从句，以从句作主语表达简洁有力',
        'that 从句作主语，主语完整庄重',
        'whatever 引导让步状语从句，强调无论决定如何都坚持',
        'whether 引导主语从句，客观陈述不确定之事',
        'who 引导主语从句，用陈述语序表达疑问内容'] },
    { syntax_type: 'not only 倒装',
      sents: ['Not only did he finish his homework, but he also helped his classmates.',
        'Not only does reading widen our view, but it also trains our mind.',
        'Not only did the rain delay us, but it also spoiled the plan.',
        'Not only can she sing well, but she can also play the piano.',
        'Not only did the students plant trees, but they also cleaned the river.',
        'Not only does exercise keep us fit, but it also relieves pressure.',
        'Not only had we waited, but we had also prepared well.',
        'Not only will the course widen our choices, but it will also build skills.'],
      notes: ['Not only 置句首，前分句 did 倒装，递进强调两件事都做到',
        'Not only 置句首引起部分倒装，递进说明阅读的双重益处',
        'Not only 置首倒装，递进呈现雨造成的双重影响',
        '情态动词 can 提前倒装，递进突出才艺全面',
        'Not only 置首用 did 倒装，递进列举两项志愿行动',
        'Not only 置首倒装，递进强调锻炼的双重作用',
        'Not only 置首用 had 倒装，过去完成时递进表达先行准备',
        'Not only 置首，will 提前倒装，递进展望课程收获'] },
    { syntax_type: '时间状语从句',
      sents: ['The moment I saw the result, I could not help crying.',
        'Whenever I feel lost, I turn to my diary.',
        'As soon as the bell rang, we rushed out of the classroom.',
        'Before I knew it, the summer holiday had begun.',
        'After the ceremony ended, we walked back together.',
        'While the rain was pouring, the class kept reading aloud.',
        'Since the project began, our team has met every Friday.',
        'Until we finish the last question, we will not leave.'],
      notes: ['the moment 引导时间状语从句，把情绪爆发点定在看到结果那一刻',
        'whenever 引导时间状语从句，表达习惯性的情绪出口',
        'as soon as 引导时间状语从句，紧接动作表现急切',
        'Before I knew it 固定表达，配过去完成时突出时光飞逝',
        'after 引导时间状语从句，交代事件先后顺序',
        'while 引导时间状语从句，用进行时营造同时发生的场景',
        'since 引导时间状语从句，主句用现在完成时表现持续至今',
        'until 引导时间状语从句，强调坚持到最后一题'] },
    { syntax_type: '定语从句',
      sents: ['The teacher who taught me English is now working in Beijing.',
        'Those who persist will finally succeed.',
        'The book that changed my mind is still on my desk.',
        'A friend who listens is worth a hundred who advise.',
        'The letters that he wrote reveal his true feelings.'],
      notes: ['who 引导限制性定语从句，补充先行词 teacher 的身份',
        'those who 结构用定语从句泛指坚持的人，格言式表达简洁有力',
        'that 引导定语从句修饰 book，交代该书带来的影响',
        '两个 who 定语从句形成对比，突出倾听比说教更可贵',
        'that 引导定语从句修饰 letters，把信件与情感联系起来'] },
    { syntax_type: '让步倒装',
      sents: ['Hard as it was, we managed to get through it.',
        'Tired as we were, we finished the task on time.',
        'Young as she is, she handles the project calmly.',
        'Quiet as it was, the hall was full of cheers.',
        'Busy as he was, he still came to help us.',
        'Cold as the water was, we jumped in together.',
        'Difficult as the task was, no one gave up.',
        'Late as it was, the library stayed open for us.',
        'Simple as the plan looks, it works wonders.'],
      notes: ['形容词 Hard 提前，as 引导让步状语从句构成倒装',
        '形容词 Tired 提前，as 倒装表达让步，突出坚持',
        '表语 Young 提前，as 倒装让步，以年龄反衬沉稳',
        '表语 Quiet 提前，as 倒装让步，形成静与欢呼的对照',
        '表语 Busy 提前，as 倒装让步，突出仍来帮忙的情谊',
        '表语 Cold 提前，as 倒装让步，表现不怕吃苦',
        '表语 Difficult 提前，as 倒装让步，强调无人放弃',
        '表语 Late 提前，as 倒装让步，凸显图书馆的暖心安排',
        '表语 Simple 提前，as 倒装让步，以简单反衬效果'] },
    { syntax_type: '强调句',
      sents: ['It was my teacher\'s encouragement that lit up my confidence.',
        'It is the team that finally solved the problem.',
        'It was the small details that made the day special.',
        'It is not talent but persistence that carries us far.',
        'It was in the library that I first read that book.',
        'It is our parents who deserve our deepest thanks.',
        'It was a long night that changed my plan.'],
      notes: ['It was … that 强调句，突出老师鼓励的作用',
        'It is … that 强调句，把功劳归于团队',
        'It was … that 强调句，强调小细节成就特别的一天',
        'It is … that 强调句叠加 not … but 结构，强调坚持而非天赋',
        'It was … that 强调句，强调首次读到该书的地点',
        'It is … who 强调句，把感谢的对象指向父母',
        'It was … that 强调句，突出那个长夜带来的转折'] },
    { syntax_type: 'so 倒装',
      sents: ['So meaningful was the activity that everyone wanted to join again.',
        'So confident was she that she answered at once.',
        'So cold was the morning that we could hardly see the road.',
        'So excited were the children that they shouted at the top of their lungs.',
        'So patient is our teacher that we never feel afraid to ask.'],
      notes: ['So + 表语提前，主句倒装并接 that 结果从句，强调活动意义',
        'So + 表语提前构成倒装，so…that 突出自信与果断',
        'So + 表语提前倒装，so…that 夸张呈现清晨的严寒',
        'So + 表语提前倒装，so…that 强调孩子的兴奋',
        'So + 表语提前倒装，so…that 表现老师的耐心'] },
    { syntax_type: '宾语从句',
      sents: ['I firmly believe that our efforts will pay off.',
        'She admitted that she had made a mistake.',
        'He said that the meeting would start at nine.',
        'I wonder whether the plan will work in practice.',
        'Our monitor told us that the deadline had been moved.',
        'The teacher explained that the rule applied to everyone.',
        'I remember that my grandmother told a similar story.'],
      notes: ['that 引导宾语从句，内容完整，语气坚定',
        '宾语从句用过去完成时，准确交代错误发生在承认之前',
        'said 后接宾语从句，would 体现间接引语的时态呼应',
        'whether 引导宾语从句，表达不确定的探究语气',
        'told 接双宾语 + that 从句，过去完成时交代时限已变动',
        'explained 后接 that 宾语从句，完整说明规则适用范围',
        'remember 后接 that 从句，自然引出回忆内容'] },
    { syntax_type: '被动语态',
      sents: ['The task was finished ahead of schedule.',
        'Our suggestions were warmly received by the teachers.',
        'The classroom was cleaned by the duty group before lunch.',
        'The prize was presented to her by the headmaster.',
        'The old bridge was repaired last winter.'],
      notes: ['一般过去时的被动语态，强调任务被提前完成',
        '被动语态 + by 短语，突出建议受到重视',
        '被动语态交代教室被打扫的结果与施动者',
        '被动语态 + 双介词，准确交代颁奖者与领奖者',
        '被动语态陈述旧桥被修缮，突出动作承受者'] }
];
/* ── 英语素材池：生动描写 ──
   description_type 为受控枚举：action 动作 / psychology 心理 / environment 环境 / dialogue 对话，
   天然按类型归组，不会因文案差异碎成多组 ── */
var RP_EN_DESC_POOL = [
    { description_type: 'action',
      sents: ['He dashed to the kitchen and seized the milk.',
        'She leapt over the fence and waved at us.',
        'The old man bent down and tied his shoes slowly.',
        'She pushed open the door and stepped into the hall.',
        'He clenched his fist and raised it to the sky.',
        'She picked up the basket and hurried down the lane.',
        'The boy held the rope tight and pulled the flag up.',
        'He grabbed the brush and swept the floor quickly.',
        'She tore the paper into small pieces.',
        'He jumped onto the bike and rode away.',
        'She pressed the button and waited for the lift.',
        'He dropped his bag and ran towards the classroom.'],
      notes: ['dashed / seized 连续动词，动作迅捷有画面感',
        'leapt 与 waved 连用，动作轻快连贯',
        'bent down / tied … slowly 细写老人缓慢的动作',
        'pushed open 与 stepped into 连写一连串动作',
        'clenched / raised 动作有力，写出激昂情绪',
        'picked up 与 hurried 表现轻快节奏',
        'held tight / pulled up 具体呈现升旗动作',
        'grabbed / swept 动作利落，人物形象鲜明',
        'tore … into 具体动作，交代情绪与举动',
        'jumped / rode away 两个动作写出离场情形',
        'pressed / waited 日常动作真实自然',
        'dropped / ran towards 写出急切进教室的动作'] },
    { description_type: 'psychology',
      sents: ['My heart hammered as I stepped onto the stage.',
        'A wave of relief washed over me at last.',
        'A cold doubt crept into my mind at the news.',
        'Hope bloomed quietly in my chest that evening.',
        'A knot of worry tightened in my stomach.',
        'I felt a sudden rush of pride when she smiled.',
        'Fear seized me the moment the lights went out.',
        'My spirits lifted as soon as the rain stopped.',
        'A bitter taste of failure lingered in my mouth.',
        'Curiosity tickled at the back of my mind.',
        'Shame burned in my cheeks before I could say a word.',
        'A deep calm settled over me after the storm.',
        'I was torn between joy and disbelief.',
        'Confidence warmed me from the inside that morning.'],
      notes: ['heart hammered 以心跳写紧张，配合 as 时间点',
        'a wave of relief 比喻写如释重负',
        'cold doubt / crept into 拟人化写疑虑悄然袭来',
        'hope bloomed 以花开喻希望，形象温暖',
        'a knot of worry 具象化写焦虑感',
        'a rush of pride 写出骄傲瞬间涌起',
        'fear seized 拟人写恐惧攫住自己',
        'spirits lifted 写出情绪随雨停转好',
        'bitter taste of failure 通感写失败滋味',
        'curiosity tickled 拟人化写好奇心的撩拨',
        'shame burned in my cheeks 以脸颊发烫写羞惭',
        'calm settled over 写出风暴后内心安定',
        'torn between 写两种情绪拉扯的矛盾',
        'confidence warmed 以暖意写内心重拾自信'] },
    { description_type: 'environment',
      sents: ['Golden sunlight spilled across the quiet playground.',
        'Autumn wind rustled through the maple-lined path.',
        'Dawn light crept over the misty rooftops.',
        'The busy market hummed with laughter and chatter.',
        'A thin mist drifted above the still lake.',
        'Rain drummed against the classroom window.',
        'The old library smelled of dust and old paper.',
        'Street lamps flickered on along the empty avenue.',
        'Fresh grass bent under the evening breeze.',
        'The classroom was flooded with pale winter light.',
        'Chimneys smoked quietly against the grey sky.',
        'Cicadas sang loudly in the summer woods.'],
      notes: ['sunlight spilled 写出阳光铺洒的静景',
        'rustled through 拟声写秋风穿林',
        'dawn light crept 拟人写晨光渐起',
        'hummed with 以声写市集热闹',
        'thin mist / drifted 写出湖面静谧氛围',
        'drummed against 拟声写雨打窗',
        'smelled of 以嗅觉写旧图书馆的年代感',
        'flickered on 写路灯次第亮起，画面有动感',
        'bent under 以草写晚风轻柔',
        'flooded with 写阳光倾泻，空间明亮',
        'smoked quietly / against 灰天写冬日炊烟',
        'cicadas sang 以蝉鸣写夏日林间'] },
    { description_type: 'dialogue',
      sents: ['She said softly, "I would rather try again tomorrow."',
        'He shouted laughingly, "You made it!"',
        'The teacher smiled and said, "I am proud of you."',
        '"Let us try once more," Mum whispered in my ear.',
        '"That is exactly what I mean," he replied at once.',
        '"I will be there," she promised with a smile.',
        '"Why not try it once more?" the monitor asked kindly.',
        '"We are almost there," grandpa said with a laugh.',
        '"Nobody is perfect," she said to comfort me.',
        '"Look at the stars!" cried the little boy excitedly.',
        '"Who is willing to go first?" the teacher asked.'],
      notes: ['said softly 配直接引语，语气温柔可感',
        'shouted laughingly 写欢呼语气，人物鲜活',
        'smiled and said 动作 + 引语，写出老师的鼓励',
        'whispered in my ear 写母亲耳语，画面亲近',
        'replied at once 写脱口回应，语气干脆',
        'promised with a smile 承诺配微笑，语气真诚',
        'asked kindly 写班长温和劝说',
        'said with a laugh 笑声配对话，氛围轻松',
        'said to comfort me 交代说话目的，突出安慰',
        'cried excitedly 写孩子惊喜的呼喊',
        'asked 引出课堂提问，推动情节'] }
];
/* ── 英语素材池：润色提升三类（对照学生智批报告 report.html 三个板块，字段对齐）──
   ① 更多表达 polished（polished_sentences 五字段：original / basic_improvement / basic_note /
      advanced_expression / advanced_note，basic / advanced 用 <b> 标改动，note 20 字内）
   ② 内容提升 contentUp（content_improvements：type / original / improved / reason，type 为受控枚举）
   ③ 逻辑提升 logicUp（logic_improvements：type / original / improved / reason，type 为受控枚举）
   更多表达池给 35 条：与每班 35 人一一对应，rpEnEssayStu 按考号错位取条目，
   保证同班学生的「原句 / 基础提升 / 高级表达」互不重复（对应真实数据中各生句子不同） */
var RP_EN_POLISH_POOL = [
    { original: 'I think it is good for us.', basic_improvement: 'I think it is <b>beneficial</b> to us.', basic_note: 'good 换为 beneficial', advanced_expression: 'From my perspective, it is <b>undoubtedly beneficial</b> to us.', advanced_note: 'think 换为高级表达，语气更正式' },
    { original: 'We should try our best to study.', basic_improvement: 'We should <b>make every effort</b> to study.', basic_note: 'try our best 换为 make every effort', advanced_expression: 'We <b>are supposed to spare no effort</b> to study.', advanced_note: 'spare no effort 更凝练有力' },
    { original: 'I hope you can come.', basic_improvement: 'I <b>hope that</b> you can come.', basic_note: '补出宾语从句引导词 that', advanced_expression: 'I would <b>appreciate it if you could</b> come.', advanced_note: '委婉表达期待，更正式' },
    { original: 'The activity was very interesting.', basic_improvement: 'The activity was <b>quite interesting</b>.', basic_note: 'very 换为 quite，语气更书面', advanced_expression: 'The activity <b>turned out to be fascinating and rewarding</b>.', advanced_note: '具体评价替代笼统 interesting' },
    { original: 'Reading is useful.', basic_improvement: 'Reading is <b>helpful</b> to us.', basic_note: 'useful 换为 helpful', advanced_expression: 'Reading is <b>of great benefit</b> to us.', advanced_note: 'be of + 名词结构更书面' },
    { original: 'I was very nervous.', basic_improvement: 'I was <b>very anxious</b>.', basic_note: 'nervous 换为 anxious', advanced_expression: 'I was <b>overwhelmed by nervousness</b>.', advanced_note: 'very + 形容词改为动词短语' },
    { original: 'We had a good time.', basic_improvement: 'We had a <b>wonderful time</b>.', basic_note: 'good 换为 wonderful', advanced_expression: 'We had a <b>truly memorable time</b>.', advanced_note: '具体化评价，记忆点更强' },
    { original: 'Thank you for your help.', basic_improvement: 'Thank you for <b>helping me</b>.', basic_note: '名词改动名词，表达更直接', advanced_expression: 'I am <b>sincerely grateful</b> for your <b>generous help</b>.', advanced_note: '加入副词与形容词，态度更诚恳' },
    { original: 'I am writing to tell you something.', basic_improvement: 'I am writing to <b>share some advice with</b> you.', basic_note: '笼统开头改为明确目的', advanced_expression: 'I am writing to <b>offer some practical suggestions</b>, which I hope will be of use to you.', advanced_note: '补出目的与作用，开头更完整' },
    { original: 'The activity will begin at 9 a.m.', basic_improvement: 'The activity will <b>take place</b> at 9 a.m.', basic_note: 'begin 换为 take place，更地道', advanced_expression: 'The activity will <b>take place from 9 a.m. to 11 a.m.</b>', advanced_note: '补全时间区间，信息更完整' },
    { original: 'There will be many activities.', basic_improvement: 'There will be <b>various</b> activities.', basic_note: 'many 换为 various', advanced_expression: 'There will be <b>a wide variety of activities</b>, ranging from games to performances.', advanced_note: '升级表达并补充举例' },
    { original: 'You can join our club.', basic_improvement: 'You can <b>join our club as a member</b>.', basic_note: '补 as a member，身份更明确', advanced_expression: 'You are <b>welcome to sign up for</b> our club.', advanced_note: '改为邀请句式，语气更热情' },
    { original: 'Please come on time.', basic_improvement: 'Please come on time <b>as required</b>.', basic_note: '补出要求，语气更明确', advanced_expression: 'Please <b>make sure</b> you arrive on time, <b>or we will miss the opening part</b>.', advanced_note: '补入后果，要求更清楚' },
    { original: 'I am looking forward to your reply.', basic_improvement: 'I am looking forward to <b>hearing from you</b>.', basic_note: 'reply 换为 hearing from you', advanced_expression: 'I would <b>appreciate it if</b> you could reply soon, and I am looking forward to hearing from you.', advanced_note: '融合感谢句式，收束更礼貌' },
    { original: 'The teacher gave me a lot of help.', basic_improvement: 'The teacher gave me <b>a great deal of help</b>.', basic_note: 'a lot of 换为 a great deal of', advanced_expression: 'The teacher <b>was of great help to me</b>.', advanced_note: 'be of + 名词表达受益' },
    { original: 'We should protect the environment.', basic_improvement: 'We should protect <b>our environment</b>.', basic_note: '补 our，范围更具体', advanced_expression: 'It is our duty to <b>take action to protect</b> the environment.', advanced_note: '用 It is our duty 强调责任' },
    { original: 'He was very tired.', basic_improvement: 'He was <b>completely exhausted</b>.', basic_note: 'very tired 换为 exhausted', advanced_expression: '<b>So exhausted was he that</b> he fell asleep at once.', advanced_note: '倒装结构，突出疲惫程度' },
    { original: 'She was very happy.', basic_improvement: 'She was <b>really delighted</b>.', basic_note: 'very happy 换为 delighted', advanced_expression: '<b>A warm wave of joy swept over her</b>, and she could hardly hold back her smile.', advanced_note: '以具体感受写高兴，更生动' },
    { original: 'The room was very noisy.', basic_improvement: 'The room was <b>quite noisy</b>.', basic_note: 'very 换为 quite', advanced_expression: '<b>Laughter and footsteps filled the room</b>, warm and lively.', advanced_note: '用听觉细节替代笼统评价' },
    { original: 'I didn\'t know what to do.', basic_improvement: 'I <b>had no idea</b> what to do.', basic_note: 'didn\'t know 换为 had no idea', advanced_expression: 'I <b>stood there frozen</b>, not knowing what to do next.', advanced_note: '补入动作细节，情境更真实' },
    { original: 'Then I saw a little boy.', basic_improvement: 'Then I <b>noticed</b> a little boy.', basic_note: 'saw 换为 noticed，更精准', advanced_expression: 'Then <b>out of the corner of my eye</b>, I noticed a little boy.', advanced_note: '补入视角描写，画面更生动' },
    { original: 'He helped me a lot.', basic_improvement: 'He <b>offered me great help</b>.', basic_note: 'helped me a lot 改写更正式', advanced_expression: 'He <b>spared no effort to help me out of trouble</b>.', advanced_note: 'spare no effort 语气更强' },
    { original: 'I was very thankful to him.', basic_improvement: 'I was <b>truly grateful</b> to him.', basic_note: 'very thankful 换为 truly grateful', advanced_expression: '<b>Tears of gratitude welled up in my eyes</b> as I thanked him.', advanced_note: '以神态描写表达感激' },
    { original: 'We should work together.', basic_improvement: 'We should work together <b>as a team</b>.', basic_note: '补 as a team，语义更具体', advanced_expression: 'We should <b>join hands and make joint efforts</b> to solve the problem.', advanced_note: '并列短语更有号召力' },
    { original: 'I learned a lot from this activity.', basic_improvement: 'I <b>gained a lot</b> from this activity.', basic_note: 'learned 换为 gained，搭配更准', advanced_expression: 'This activity <b>left a deep impression on me</b> and taught me a lesson I will never forget.', advanced_note: '改物作主语，表达更有回味' },
    { original: 'The story was very moving.', basic_improvement: 'The story was <b>deeply moving</b>.', basic_note: 'very 换为 deeply，搭配更地道', advanced_expression: '<b>So moving was the story that</b> tears rolled down my cheeks.', advanced_note: '倒装加细节，感染力更强' },
    { original: 'It was a rainy day.', basic_improvement: 'It was a <b>heavy rainy day</b>.', basic_note: '补 heavy，强化雨势', advanced_expression: '<b>The rain poured down</b>, drumming on the roof like a hurried song.', advanced_note: '拟声拟态，环境描写更生动' },
    { original: 'I decided to help him.', basic_improvement: 'I <b>made up my mind</b> to help him.', basic_note: 'decided 换为 made up my mind', advanced_expression: '<b>Without hesitation</b>, I <b>stepped forward</b> to give him a hand.', advanced_note: '补入动作与态度，更果敢' },
    { original: 'We finally finished the work.', basic_improvement: 'We <b>finally managed to finish</b> the work.', basic_note: 'finished 换为 managed to finish', advanced_expression: '<b>It was with great relief that</b> we finally finished the work.', advanced_note: '强调句突出如释重负' },
    { original: 'He smiled and said thanks.', basic_improvement: 'He <b>smiled warmly and thanked me</b>.', basic_note: 'said thanks 换为 thanked me', advanced_expression: 'He <b>grinned from ear to ear</b> and thanked me again and again.', advanced_note: '表情描写更生动' },
    { original: 'We arrived at the school gate at 8.', basic_improvement: 'We arrived at the school gate at <b>8 o\'clock</b>.', basic_note: '补全 o\'clock，表达更规范', advanced_expression: 'We <b>gathered at the school gate at 8 o\'clock sharp</b>, ready to set off.', advanced_note: '补入集合动作与状态' },
    { original: 'I think this activity is meaningful.', basic_improvement: 'I think this activity is <b>very meaningful</b>.', basic_note: '补 very，强化评价', advanced_expression: '<b>In my view</b>, this activity is <b>of great significance</b>.', advanced_note: 'be of + 名词，评价更高级' },
    { original: 'At last, we took a photo together.', basic_improvement: 'At last, we took a <b>group photo</b> together.', basic_note: 'a photo 换为 a group photo', advanced_expression: '<b>Before leaving</b>, we <b>gathered together for a group photo</b> to record the unforgettable day.', advanced_note: '补时间与目的，收尾更有画面' },
    { original: 'You should take part in more activities.', basic_improvement: 'You should take part in more <b>school activities</b>.', basic_note: '补 school，范围更明确', advanced_expression: 'You <b>are supposed to get actively involved in</b> more school activities.', advanced_note: 'get involved in 更地道' },
    { original: 'The party was very successful.', basic_improvement: 'The party was <b>a great success</b>.', basic_note: 'very successful 换为 a great success', advanced_expression: 'The party <b>turned out to be a great success</b>, <b>leaving everyone a lasting memory</b>.', advanced_note: '补结果状语，评价更完整' }
];
/* 内容提升素材池（续写类 content_improvements）：type 为受控枚举，按固定顺序展示 */
var RP_EN_CONTENT_POOL = [
    { type: '细节丰富', original: 'We did many things together.', improved: 'We worked out the plan, shared the tasks and sorted the materials together.', reason: '把概括动作拆成具体步骤，画面更清晰' },
    { type: '细节丰富', original: 'The place was very lively.', improved: 'Laughter, footsteps and a warm burst of applause filled the hall.', reason: '用听觉细节写热闹，避免空泛评价' },
    { type: '细节丰富', original: 'She was very kind.', improved: 'She knelt down, patted my shoulder and told me not to worry.', reason: '以动作代替直接评价，人物更真实' },
    { type: '情感深化', original: 'I was very moved.', improved: 'My eyes stung with tears, and for the first time I truly understood what it meant to be cared for.', reason: '写出情绪层次与内心感悟，感染力更强' },
    { type: '情感深化', original: 'I felt very happy.', improved: 'A warm wave of joy swept over me, and I could hardly hold back my smile.', reason: '用具体感受写高兴，避免直接贴情绪标签' },
    { type: '情感深化', original: 'He was afraid.', improved: 'Fear tightened around his heart, and his fingers trembled on the cold handle.', reason: '身体反应与动作结合，情绪更可感' },
    { type: '结尾升华', original: 'Then we went home happily.', improved: 'On the way home, the evening light lay on the street, and I realized that a small kindness can light up a whole day.', reason: '由事件落到感悟，结尾与主题呼应' },
    { type: '结尾升华', original: 'Finally, the activity ended.', improved: 'When the activity finally ended, the room was tidier than before, but each of us carried something warmer away.', reason: '以画面收束并点明主题，留有回味' },
    { type: '情节推进', original: 'Then something happened.', improved: 'Just as I was about to give up, a faint sound behind the door drew my eyes back.', reason: '用悬念引出转折，推动情节向前' },
    { type: '情节推进', original: 'We talked for a long time.', improved: 'The more we talked, the clearer the plan became, until we finally agreed to start the next morning.', reason: '对话转化为行动承诺，推进到下一步' }
];
/* 逻辑提升素材池（应用文类 logic_improvements）：type 为受控枚举，按固定顺序展示 */
var RP_EN_LOGIC_POOL = [
    { type: '逻辑衔接词', original: 'We should read more books. We can improve our writing.', improved: 'We should read more books; in this way, we can gradually improve our writing.', reason: '补入 in this way，点明因果推进关系' },
    { type: '逻辑衔接词', original: 'The activity was tiring. We all thought it was meaningful.', improved: 'The activity was tiring; nevertheless, we all thought it was meaningful.', reason: '用 nevertheless 明确转折，前后对比更清楚' },
    { type: '逻辑衔接词', original: 'We can take a bus. We can also walk there.', improved: 'We can take a bus; besides, walking there is another option.', reason: '用 besides 引出并列补充，层次分明' },
    { type: '逻辑衔接词', original: 'Please come on time. We will have no time to wait.', improved: 'Please come on time; otherwise, we will miss the opening part.', reason: '用 otherwise 交代后果，要求更明确' },
    { type: '逻辑衔接词', original: 'First, we will listen to a talk. Second, we will work in groups. Third, we will give a report.', improved: 'To begin with, we will listen to a talk; then we will work in groups; finally, we will give a report.', reason: '衔接词多样化并合并对等短句，行文更连贯' },
    { type: '句意衔接', original: 'I am looking forward to your reply.', improved: 'Knowing what you think would mean a lot to me, so I am looking forward to your reply.', reason: '承接上文并回应对方，句意过渡自然' },
    { type: '句意衔接', original: 'This is my advice. I hope it is helpful.', improved: 'That is what I have learned from my own experience; I do hope it will be of some help to you.', reason: '补出建议的来源与态度，上下文衔接更紧' },
    { type: '句意衔接', original: 'The activity will help you a lot.', improved: 'As mentioned above, the activity will offer you a chance to learn more, which will help you a lot.', reason: '回指前文要点并交代原因，句间逻辑更完整' },
    { type: '句意衔接', original: 'I am writing to tell you something.', improved: 'I am writing to share some advice with you, and I hope it will be of practical use.', reason: '把笼统开头改为明确的交际目的，直接关联正文' }
];
/* ── 英语素材池：整篇范文（原稿段 → 润色后段 成对）
   每题给「开头 / 主体 / 结尾」三组段落素材：o = 该生原稿句，p = 润色后句。
   学生级成篇作文按考号确定性抽段拼装：同一学生多次渲染结果稳定，同班不同学生抽到的段落组合不同。 */
var RP_EN_ESSAY_POOL = {
    q1: {
        title: 'A Small Act of Kindness',
        bodyN: 3,
        open: [
            { o: 'Mr. Li was walking along the river when he saw a boy struggling with a heavy box near the bridge.',
              p: 'Mr. Li was strolling along the riverbank when he noticed a boy struggling to carry a heavy box beside the bridge.' },
            { o: 'It began to rain heavily at that moment, and the boy had no umbrella with him.',
              p: 'It was pouring down at that very moment, and the boy had not brought an umbrella along.' }
        ],
        body: [
            { o: 'Mr. Li walked over at once and helped the boy hold the box. "Let me share the load with you," he said warmly.',
              p: 'Without hesitation, Mr. Li stepped forward and shared the burden of the box. "Let me take half of it with you," he said warmly.' },
            { o: 'The boy was very grateful. He said the box was full of books for the poor children in the village.',
              p: 'The boy was deeply grateful, explaining that the box was crammed with books for the children in the village.' },
            { o: 'Together they carried the box to the bus stop. The heavy rain did not stop them.',
              p: 'Together they carried the box all the way to the bus stop; neither the pouring rain nor the weight of the box could hold them back.' },
            { o: 'A few weeks later the boy wrote a letter to the school and praised Mr. Li for his kindness.',
              p: 'Weeks later, the boy penned a letter to the school, praising Mr. Li for his selfless kindness.' }
        ],
        end: [
            { o: 'Since then, more and more students have joined the "Warm Hands" activity. Mr. Li says that small acts of help can change a whole school.',
              p: 'Since then, an increasing number of students have joined the "Warm Hands" activity. Mr. Li insists that small acts of kindness can transform an entire school.' },
            { o: 'A kind heart is like a seed. Once it is planted, good will grow everywhere around it.',
              p: 'A kind heart is like a seed: once it is planted, goodness will take root and spread everywhere around it.' }
        ]
    },
    q2: {
        title: 'An Invitation to the English Corner',
        bodyN: 2,
        sign: ['Yours sincerely,', 'Li Hua'],
        open: [
            { o: 'Dear Chris, I am Li Hua from Class Two. I am glad to tell you about our English Corner this Friday.',
              p: 'Dear Chris, I am writing to invite you to our English Corner, which will be held this Friday afternoon.' },
            { o: 'Dear Chris, you spoke highly of our English Corner last time. I would like to tell you more about it.',
              p: 'Dear Chris, since you spoke so highly of our English Corner last time, I am writing to share more about it with you.' }
        ],
        body: [
            { o: 'The activity will start at four in the afternoon in the reading room. We will talk about travelling and share our stories.',
              p: 'The activity is to be held at four in the afternoon in the reading room, where we will talk about travelling and share our stories.' },
            { o: 'We also need a teacher to lead a discussion about English study. Could you give us a short talk?',
              p: 'We would also be grateful if you could lead a short discussion on how to learn English effectively.' },
            { o: 'Some of my classmates will bring snacks, and everyone is welcome to come.',
              p: 'Some of my classmates will bring snacks, and everyone is warmly welcome to join us; it would mean a great deal to us if you could come.' }
        ],
        end: [
            { o: 'Please let me know if you are free. I am looking forward to your reply.',
              p: 'Please let me know at your earliest convenience if you are available, for I am looking forward to your early reply.' },
            { o: 'Looking forward to your coming, and thank you for your support.',
              p: 'I am looking forward to your presence, and thank you in advance for your support.' }
        ]
    },
    q3: {
        title: 'A Brave Note on the Stage',
        bodyN: 3,
        open: [
            { o: 'Xiaoyu was a quiet girl who had played the violin for three years. She always practised alone in the music room after school and had never played for more than three people.',
              p: 'Xiaoyu was a quiet girl who had been playing the violin for three years. She always practised alone in the music room after school and had never performed before more than three people.' },
            { o: 'The school art festival was coming, and Ms. Chen, her music teacher, chose Xiaoyu to play a solo in the school hall. Xiaoyu agreed, but her hands began to shake as soon as she thought of the big stage.',
              p: 'With the school art festival approaching, Ms. Chen, her music teacher, chose Xiaoyu to give a solo performance in the school hall. Xiaoyu agreed, yet her hands began to tremble at the very thought of the big stage.' }
        ],
        body: [
            { o: 'She had practised the piece hundreds of times, but now she could not remember the first note. Tears came to her eyes.',
              p: 'She had practised the piece hundreds of times, yet now she could not even recall the first note. Tears welled up in her eyes.' },
            { o: 'Ms. Chen walked over quietly and put a new string into her hand. "Take a deep breath. Just play for yourself," she said softly.',
              p: 'Ms. Chen came over quietly and put a new string into her hand. "Take a deep breath and just play for yourself," she said softly.' },
            { o: 'Xiaoyu looked into her teacher\'s smiling eyes and remembered the many afternoons they had spent together in the music room.',
              p: 'Looking into her teacher\'s smiling eyes, Xiaoyu recalled the many afternoons they had spent together in the music room.' },
            { o: 'She changed the string with trembling fingers, put the violin on her shoulder and walked slowly onto the stage under the bright spotlight.',
              p: 'With trembling fingers she changed the string, rested the violin on her shoulder and walked slowly onto the stage into the bright spotlight.' }
        ],
        end: [
            { o: 'Xiaoyu bowed to the audience, and Ms. Chen gave her a thumbs-up from the side of the stage. Since that day, she has never been afraid of the stage again.',
              p: 'Xiaoyu bowed to the audience while Ms. Chen gave her a thumbs-up from the side of the stage. Ever since that day, she has never been afraid of the stage again.' },
            { o: 'She knew that courage is not the absence of fear, but moving forward even when you are afraid. The violin in her hands felt warm.',
              p: 'She came to understand that courage is not the absence of fear, but the decision to move forward despite it. The violin in her hands felt warm.' }
        ]
    },
    q12: {
        title: 'Some Suggestions for a Newcomer',
        bodyN: 2,
        sign: ['Yours sincerely,', 'Li Hua'],
        open: [
            { o: 'Dear Peter, I am Li Hua. I am glad to hear that you have had some trouble adapting to our school life.',
              p: 'Dear Peter, I am Li Hua, and I am delighted to hear that you have had some trouble adapting to our school life.' }
        ],
        body: [
            { o: 'First, you can join our English Corner every Friday. Talking with classmates will help you feel at home.',
              p: 'First of all, you are welcome to join our English Corner every Friday, for talking with classmates will help you feel at home.' },
            { o: 'Second, do not be afraid of making mistakes. Every student here once spoke broken English, and that is how we learn.',
              p: 'Secondly, never be afraid of making mistakes; every student here once spoke broken English, and that is exactly how we learn.' }
        ],
        end: [
            { o: 'If you have any questions, please write to me. I am sure you will enjoy your time here.',
              p: 'Should you have any questions, please feel free to write to me, for I am sure you will enjoy your time here.' }
        ]
    },
    q22: {
        title: 'Notice: Mid-Autumn Festival Culture Experience',
        bodyN: 2,
        sign: ['The Student Union', 'September 20th'],
        open: [
            { o: 'To exchange students, our Student Union is going to hold a Mid-Autumn Festival culture experience activity.',
              p: 'In order to deepen our exchanges with international students, our Student Union will hold a Mid-Autumn Festival culture experience activity.' }
        ],
        body: [
            { o: 'The activity will be held in the school hall at three in the afternoon on September 25th.',
              p: 'The activity is scheduled to take place in the school hall at three in the afternoon on September 25th.' },
            { o: 'We will make traditional mooncakes, learn how to write calligraphy and enjoy a lantern riddle game.',
              p: 'During the event we will make traditional mooncakes, learn to write calligraphy and enjoy a lantern riddle game.' }
        ],
        end: [
            { o: 'Those who are interested please sign up at the Student Union office before Wednesday.',
              p: 'Those who are interested are welcome to sign up at the Student Union office before Wednesday.' }
        ]
    }
};
var RP_EN_SUGG_POOL = {
    content: ['要点覆盖不全：动笔前逐条标注题目要点，确保每个要点有对应句。', '建议补充具体事例支撑观点，避免内容空泛。', '审清写作身份与对象，语气需贴合收信人。'],
    language: ['减少初级词汇重复，尝试高级替换（如 important → significant）。', '注意时态一致：叙述过去经历统一用一般过去时。', '多积累固定搭配，避免中式直译。'],
    structure: ['建议使用衔接词（firstly / additionally / therefore）增强连贯。', '注意分段：建议三段式（引出—展开—结尾）。', '结尾段应自然收束并回应主题。']
};

/* ── 语文素材池：旁批（type 取值与学生报告 ANNO_LABEL 一致）、润色、亮点、建议 ──
   每类问题备 8 条不重复批注文案：批注逐条挂来源学生展示（不做跨学生归并），
   足够多的条数供模块 5 类型面板全量展开与定高内滚（与英语例句池同一思路） */
var RP_CN_ANNO_POOL = [
    { type: 'typo', text: '错别字：「迫不及待」误写为「迫不急待」' },
    { type: 'typo', text: '错别字：「一如既往」误写为「一如继往」' },
    { type: 'typo', text: '错别字：「辐射」误写为「幅射」' },
    { type: 'typo', text: '错别字：「再接再厉」误写为「再接再励」' },
    { type: 'typo', text: '错别字：「金榜题名」误写为「金榜提名」' },
    { type: 'typo', text: '错别字：「墨守成规」误写为「默守成规」' },
    { type: 'typo', text: '错别字：「心旷神怡」误写为「心旷神贻」' },
    { type: 'typo', text: '错别字：「世外桃源」误写为「世外桃园」' },
    { type: 'grammar', text: '语病：「通过这次活动，使我明白了坚持的意义」缺主语' },
    { type: 'grammar', text: '语病：「能否成功取决于努力的程度」一面对两面' },
    { type: 'grammar', text: '语病：「他的写作水平明显改进了」动宾搭配不当' },
    { type: 'grammar', text: '语病：「大约有二十人左右」语义重复' },
    { type: 'grammar', text: '语病：「防止此类事故不再发生」否定失当' },
    { type: 'grammar', text: '语病：「深受同学们所欢迎」句式杂糅' },
    { type: 'grammar', text: '语病：「原因是…造成的」句式杂糅' },
    { type: 'grammar', text: '语病：「他的成绩下降了两倍」数量表达不当' },
    { type: 'word_choice', text: '用词不当：「巨大的成就感」宜改为「由衷的成就感」' },
    { type: 'word_choice', text: '用词重复：同段三次使用「非常」，建议替换' },
    { type: 'word_choice', text: '用词不当：「炙手可热」误用于形容商品畅销' },
    { type: 'word_choice', text: '用词不当：「首当其冲」误当作「首先」使用' },
    { type: 'word_choice', text: '用词不当：「美轮美奂」误用于形容文章精彩' },
    { type: 'word_choice', text: '用词重复：同段两次使用「然后」，衔接单调' },
    { type: 'word_choice', text: '用词不当：「差强人意」误用为「不能令人满意」' },
    { type: 'word_choice', text: '用词不当：「空穴来风」误用为「毫无根据」' },
    { type: 'factual_error', text: '事实错误：苏轼为北宋人，误写为唐代' },
    { type: 'factual_error', text: '事实错误：《朝花夕拾》是散文集，误写为小说集' },
    { type: 'factual_error', text: '事实错误：司马迁为西汉人，误写为东汉' },
    { type: 'factual_error', text: '事实错误：《红楼梦》作者为曹雪芹，误写为罗贯中' },
    { type: 'factual_error', text: '事实错误：杜甫被称为「诗圣」，误写为「诗仙」' },
    { type: 'factual_error', text: '事实错误：「易安居士」是李清照的号，误归于李白' },
    { type: 'factual_error', text: '事实错误：《史记》为纪传体，误写为编年体' },
    { type: 'factual_error', text: '事实错误：白居易号香山居士，误写为青莲居士' },
    { type: 'logic_issue', text: '逻辑问题：第三段论据与中心论点关联不紧' },
    { type: 'logic_issue', text: '逻辑问题：分论点二与分论点三存在内容交叉' },
    { type: 'logic_issue', text: '逻辑问题：由个别事例直接推出普遍结论，以偏概全' },
    { type: 'logic_issue', text: '逻辑问题：「因为坚持所以成功」因果倒置' },
    { type: 'logic_issue', text: '逻辑问题：论证中「勤奋」被悄悄替换为「天赋」' },
    { type: 'logic_issue', text: '逻辑问题：第二段结论与第一段前提相互矛盾' },
    { type: 'logic_issue', text: '逻辑问题：「只要努力就一定能成功」绝对化推断' },
    { type: 'logic_issue', text: '逻辑问题：论据时间顺序与论证因果链不一致' },
    { type: 'structure_issue', text: '结构问题：开头铺垫过长，入题偏慢' },
    { type: 'structure_issue', text: '结构问题：结尾仓促，缺少呼应开头的收束' },
    { type: 'structure_issue', text: '结构问题：全文一段到底，缺少分段' },
    { type: 'structure_issue', text: '结构问题：分论点之间缺少过渡，衔接生硬' },
    { type: 'structure_issue', text: '结构问题：事例叙述过详，分析议论过略' },
    { type: 'structure_issue', text: '结构问题：分论点顺序混乱，递进关系不成立' },
    { type: 'structure_issue', text: '结构问题：开头与结尾观点不一致，首尾脱节' },
    { type: 'structure_issue', text: '结构问题：中间论证段落忽长忽短，节奏失衡' },
    { type: 'shallow_theme', text: '立意肤浅：只写「慢下来」，把效率当反面素材，未回应材料两面' },
    { type: 'shallow_theme', text: '立意肤浅：把「被省略的工序」偷换为「传统文化 / 匠心」，泛化套作' },
    { type: 'shallow_theme', text: '立意肤浅：只贴「匠心」标签，未辨析哪些工序可省、哪些不可省' },
    { type: 'shallow_theme', text: '立意肤浅：结尾空喊「守住匠心」口号，缺少现实观照' },
    { type: 'shallow_theme', text: '立意肤浅：仅罗列工匠事迹，未讨论省略与保留的边界' },
    { type: 'shallow_theme', text: '立意肤浅：对效率一味否定，缺乏辩证思考' },
    { type: 'shallow_theme', text: '立意肤浅：立意停留在「坚持很重要」的表层' },
    { type: 'shallow_theme', text: '立意肤浅：未回应「人在加速时代应当守住什么」的核心追问' },
    { type: 'weak_argument', text: '论据不足：第二分论点仅一例且素材较陈旧' },
    { type: 'weak_argument', text: '论据不足：论据与分论点脱节，无法支撑观点' },
    { type: 'weak_argument', text: '论据不足：反复使用爱迪生、牛顿等陈旧素材' },
    { type: 'weak_argument', text: '论据不足：全文只有道理论证，缺少事实论据' },
    { type: 'weak_argument', text: '论据不足：事例叙述过于简略，缺乏细节支撑' },
    { type: 'weak_argument', text: '论据不足：引用数据未注明出处，可信度存疑' },
    { type: 'weak_argument', text: '论据不足：只堆砌名人名言，缺少分析' },
    { type: 'weak_argument', text: '论据不足：同一素材在多个分论点重复使用' },
    /* 亮点带 label：与个人报告 annotations 中 highlight 的「标签 + 评语」结构一致。
       班级汇总只按 label 分类型标签（如「排比起势」），标签内逐条列出，
       每条评语各挂一位来源学生，不做跨学生归并 */
    { type: 'highlight', label: '对照开篇', text: '以制陶七十二手与 3D 打印对照开篇，材料两面回应完整' },
    { type: 'highlight', label: '立意扣题', text: '中心论点紧扣「被省略的工序里藏着不可替代之物」，全文无游离段落' },
    { type: 'highlight', label: '首尾呼应', text: '结尾回扣「工序背后是人的成长」，结构闭合' },
    { type: 'highlight', label: '引用贴切', text: '化用「玉不琢，不成器」，贴合磨砺塑造人的论点' },
    { type: 'highlight', label: '素材鲜活', text: '由手工榫卯写到 AI 一键生成，素材贴近当下' },
    { type: 'highlight', label: '语言典雅', text: '「删繁就简」「千锤百炼」等成语使用得当，书面语色彩浓' },
    { type: 'highlight', label: '论证有力', text: '以手抄经卷与印刷本对照为据，事例与分论点咬合紧密' },
    { type: 'highlight', label: '细节传神', text: '写拉坯、修坯的工序细节，画面可感' },
    { type: 'highlight', label: '思辨见长', text: '辨析「可省略的重复」与「不可省略的磨砺」，不止于并列罗列' },
    { type: 'highlight', label: '结构清晰', text: '分论点独立成段，段首句式整齐，脉络一目了然' }
];
var RP_CN_POLISH_POOL = [
    { original: '制陶的工序很多，每一步都很重要。', polished: '一坯之成，必经七十二手：揉泥、拉坯、修坯、施釉、入窑，缺一则器不成。', method: '铺陈细节' },
    { original: '效率高不一定好。', polished: '效率压缩了时间，却未必压缩得了人与事之间的深度联结。', method: '转折思辨' },
    { original: '我们要认真做事。', polished: '凡成器者，皆于细处下笨功夫；凡成事者，皆于难处见真章。', method: '整句对仗' },
    { original: '技术很方便。', polished: '技术一步跨过了数十道工序，却也悄然带走了手感、耐心与那一缕窑火的温度。', method: '形象描写' },
    { original: '省略的工序很重要。', polished: '被省略的从来不是工序本身，而是工序沉淀在人身上的一切。', method: '层层递进' },
    { original: '我们要守住自己的东西。', polished: '流水线可以复制器形，却复制不了一个人在千百次重复中被塑造的眼与手。', method: '比喻润色' }
];
/* 语文个人报告「写作素材库 · 素材推荐」池（title ≤10 字、description 20-50 字，须真实准确），
   班级报告模块 6「作文素材推荐」由各生该字段汇总去重得到 */
/* 语文个人报告「写作素材库」的成语与名言池（与学生报告 idioms / quotes 字段同形），
   班级报告模块 6「作文素材推荐」按推荐标题 / 成语 / 名言 / 素材四类分别汇总去重 */
var RP_CN_IDIOM_POOL = ['持之以恒', '水滴石穿', '厚积薄发', '砥砺前行', '不负韶华', '自强不息', '脚踏实地', '矢志不渝', '精益求精', '迎难而上', '笃行不怠', '百折不挠', '锲而不舍', '乘风破浪', '奋发图强', '玉汝于成'];
/* 成语释义与例句（个人报告 idioms 字段只存词条文本，班级报告「作文素材推荐」按词条补齐释义与例句；
   例句须含该成语本身，便于学生看清用法语境；值为 [释义, 例句]） */
var RP_CN_IDIOM_INFO = {
    '持之以恒': ['长久地坚持下去。', '学习如逆水行舟，唯有持之以恒，方能积跬步以至千里。'],
    '水滴石穿': ['水不断滴落能穿透岩石，比喻力量虽小，只要坚持不懈就能取得成功。', '科研攻关没有捷径，唯有水滴石穿的韧劲，才能啃下硬骨头。'],
    '厚积薄发': ['大量积累、少量释放，形容基础深厚方能有所作为。', '张桂梅数十年扎根山区的坚守，正是厚积薄发的生动注脚。'],
    '砥砺前行': ['在磨炼中奋勇前进。', '面对未知的挑战，新时代青年当以奋斗之姿砥砺前行。'],
    '不负韶华': ['不辜负美好的青春年华。', '唯有把个人理想融入时代洪流，方能不负韶华、不负时代。'],
    '自强不息': ['自己努力向上，永不懈怠。', '从两弹一星到载人航天，一代代科研人自强不息，铸就大国重器。'],
    '脚踏实地': ['形容做事认真踏实，一步一个脚印。', '仰望星空的同时更要脚踏实地，把每一个目标落到日常行动中。'],
    '矢志不渝': ['立下志向就坚定不移，绝不改变。', '南仁东矢志不渝地奔走二十二年，终让中国天眼傲立群山。'],
    '精益求精': ['已经很好了还要求更好。', '大国工匠对每个零件都精益求精，于毫厘之间见真章。'],
    '迎难而上': ['面对困难主动挑战，不逃避。', '青年科研团队迎难而上，在一次次失败中逼近真相。'],
    '笃行不怠': ['踏踏实实地践行，毫不懈怠。', '从课堂到田野，青年学子笃行不怠，把论文写在祖国大地上。'],
    '百折不挠': ['无论受到多少挫折都不退缩。', '司马迁百折不挠，于逆境中写就史家绝唱《史记》。'],
    '锲而不舍': ['不停地雕刻，比喻有恒心、有毅力。', '钟扬锲而不舍地行走高原十六年，为人类留下千万粒种子。'],
    '乘风破浪': ['比喻不畏艰险，奋勇向前。', '站在新的历史起点，吾辈当乘风破浪，直挂云帆济沧海。'],
    '奋发图强': ['振作精神，努力谋求强盛。', '落后就要挨打的历史警示我们：唯有奋发图强，方能立于不败之地。'],
    '玉汝于成': ['像打磨玉石那样，在艰难中助你成功。', '艰难困苦，玉汝于成，挫折恰是磨砺意志的最好课堂。']
};
/* 语文个人报告「写作素材库 · 标题优化建议」池（title ≤16 字含书名号、note ≤15 字），
   班级报告模块 6「作文素材推荐」按标题正文去重汇总推荐人数 */
var RP_CN_TITLE_REC_POOL = [
    { title: '《被省略的工序》', note: '凝练核心，直指材料' },
    { title: '《效率之外》', note: '言简意赅，引人深思' },
    { title: '《不可省略的磨砺》', note: '观点鲜明，紧扣材料' },
    { title: '《快与慢之间》', note: '对照设题，留有余地' },
    { title: '《器以载道，人以成器》', note: '对仗工整，寓意深远' },
    { title: '《被压缩的与被保住的》', note: '对举结构，指向清晰' },
    { title: '《有些路，机器替不了》', note: '口语入题，亲切有力' },
    { title: '《让工艺回到「一双手」》', note: '意象具体，画面感强' },
    { title: '《工序背后是人》', note: '短句凝练，落点明确' },
    { title: '《以过程塑人》', note: '思辨色彩，观点独到' },
    { title: '《效率时代，守住亲历》', note: '扣住时代，指向担当' },
    { title: '《慢工与快器》', note: '对比鲜明，简洁有力' }
];
var RP_CN_QUOTE_POOL = [
    { content: '天行健，君子以自强不息。', author: '《周易》' },
    { content: '路漫漫其修远兮，吾将上下而求索。', author: '屈原' },
    { content: '会当凌绝顶，一览众山小。', author: '杜甫' },
    { content: '千磨万击还坚劲，任尔东西南北风。', author: '郑燮' },
    { content: '纸上得来终觉浅，绝知此事要躬行。', author: '陆游' },
    { content: '古之立大事者，不惟有超世之才，亦必有坚忍不拔之志。', author: '苏轼' },
    { content: '长风破浪会有时，直挂云帆济沧海。', author: '李白' },
    { content: '宝剑锋从磨砺出，梅花香自苦寒来。', author: '《警世贤文》' }
];
var RP_CN_MAT_REC_POOL = [
    { title: '景德镇制瓷', description: '景德镇手工制瓷须经拉坯、利坯、施釉、画坯、烧窑数十道工序，一件成品常需数月等待。' },
    { title: '王津修钟表', description: '故宫钟表修复师王津修复古钟表数十年，一座旧钟常需数月，逐个零件清洗校正方能重新走动。' },
    { title: '榫卯结构', description: '传统木构以榫卯咬合，不靠一钉一铁；手工凿卯的功夫，恰是机器标准件难以替代的部分。' },
    { title: '屠呦呦', description: '屠呦呦团队筛选两千多个方药、历经一百九十次失败才提取出青蒿素，试错的每一环都不可跳过。' },
    { title: '苏炳添', description: '苏炳添把起跑动作拆成几十个细节，日复一日重复练习，枯燥的动作最终内化为赛场上的爆发。' },
    { title: '钟扬', description: '钟扬在青藏高原采集上千万粒种子，十六年如一日，看似重复的采集托起了生物多样性保护的根基。' },
    { title: '樊锦诗', description: '樊锦诗守护莫高窟五十余年，从亲手测绘到推动「数字敦煌」，她始终守在洞窟现场。' },
    { title: '故宫文物修复', description: '故宫文物修复师修复一件器物常需数月，清洗、拼接、补配、做旧，每一步都讲「修旧如旧」。' },
    { title: 'AI 一键生成', description: 'AI 可在数秒内生成一幅画或一篇文章，而反复修改、推翻重来的过程，恰是创作者能力生长的路径。' },
    { title: '手抄经卷', description: '敦煌遗存的唐代写经，抄手一笔一画写下数万言，笔迹里留下的是印刷无法复制的心手定力。' },
    { title: '围棋复盘', description: '职业棋手每日打谱复盘，把同一局棋拆解重摆数十遍，重复之中长出的正是临局的判断力。' },
    { title: '预制菜与家常菜', description: '预制菜几分钟即可上桌，而家常灶台上洗切翻炒的慢，煮的是家人的口味记忆与围桌光阴。' }
];
var RP_CN_STRENGTH_POOL = ['立意深刻，能由制陶材料延伸到技艺、教育与 AI 创作', '思辨鲜明，为效率划出「可省」与「不可省」的边界', '结构严谨，对照式论证层层深入', '素材鲜活，手工榫卯与 AI 一键生成对照有力', '开头由制陶工序切入，画面感强', '结尾回扣材料，收束人的主体性'];
var RP_CN_WEAK_POOL = ['只写「慢下来」，把效率当反面素材', '把「被省略的工序」泛化为「传统文化 / 匠心」，套作痕迹明显', '例证只述不议，罗列工匠事例却不分析省略的得失', '主体段与制陶材料失去关联，另起话题', '分论点有交叉，逻辑线可更清晰', '错别字与标点问题影响文面'];
/* 语文学生作文定性画像（对应班级作文报告《定性分析》明细表的字段：题目 / 立意 / 选材 / 结构 / 核心要素） */
var RP_CN_TITLE_POOL = ['被省略的工序', '效率之外', '不可省略的磨砺', '快与慢之间', '器以载道，人以成器', '有些路，机器替不了', '让工艺回到「一双手」', '以过程塑人'];
var RP_CN_STANCE_POOL = ['被省略的工序里，藏着不可替代的东西', '效率可压缩时间，不可压缩亲历', '可省的是冗余，不可省的是磨砺', '过程的背后是人，人的成长不可外包', '在加速时代，守住该亲历的那一段', '进步的尺度不在快慢，而在守住什么', '机器可复制器形，复制不了工夫', '让效率为手段，让过程为根基'];
var RP_CN_MATERIAL_POOL = ['古今结合型', '时代热点型', '宏大叙事型', '泛化说理型', '自我反思型', '情境生活型', '哲理思辨型'];
var RP_CN_STRUCT_POOL = ['并列式', '递进式', '对照式', '总分式', '叙议结合式', '其他'];
var RP_CN_STRUCT_POINT_POOL = ['个人-社会-时代', '是什么-为什么-怎么办', '引论-本论-结论', '现象-原因-对策', '可省-不可省-守住', '对照-辨析-收束'];
var RP_CN_CORE_POOL = ['以制陶工序对照 3D 打印开篇，入题迅速', '为效率划出「可省」与「不可省」的边界，思辨有力', '手工榫卯与 AI 生成对照，素材有时代感', '分论点独立成段，脉络清晰', '对照论证鲜明，收束略显仓促', '例证偏堆砌，缺少对「省略得失」的分析', '首尾照应制陶材料，结构闭合', '比喻论证生动，分析稍显单薄'];
/* 语文维度子项（与学生报告 score_detail.*.items 的 key 一致）：内容 5 + 表达 4 + 发展 4 */
var RP_CN_DIM_ITEMS = {
    content: ['relevance', 'focus', 'substance', 'thought', 'emotion'],
    expression: ['genre_fit', 'structure', 'language', 'handwriting'],
    development: ['depth', 'richness', 'style', 'creativity']
};
var RP_CN_ITEM_NAME = {
    relevance: '符合题意', focus: '中心突出', substance: '内容充实', thought: '思想健康', emotion: '感情真挚',
    genre_fit: '符合文体', structure: '结构严谨', language: '语言流畅', handwriting: '字迹工整',
    depth: '深刻性', richness: '丰富性', style: '文采', creativity: '创新性'
};
var RP_CN_ANNO_LABEL = {
    off_topic: '离题', shallow_theme: '立意肤浅', weak_argument: '论据不足',
    typo: '错别字', grammar: '语病', word_choice: '用词不当',
    logic_issue: '逻辑问题', structure_issue: '结构问题',
    factual_error: '事实错误', highlight: '亮点',
    word_count_short: '字数不足', title_missing: '缺标题'
};
var RP_CN_DEDUCT_LABEL = {
    typo: '错别字', punctuation: '标点错误', word_count_short: '字数不足',
    title_missing: '缺标题', info_leak: '泄露信息', handwriting_penalty: '卷面书写'
};

/* ── 确定性工具：字符串散列种子 + 不放回抽选 ── */
function rpEssaySeed(hwId, qid, cls) {
    var s = hwId + '|' + qid + '|' + cls, h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
}
function rpPickN(r, pool, n) {
    var idx = pool.map(function (_, i) { return i; }), out = [];
    for (var i = 0; i < n && idx.length; i++) {
        var j = Math.floor(r() * idx.length);
        out.push(pool[idx.splice(j, 1)[0]]);
    }
    return out;
}
/* 该题班级基准得分率：HW-0910-U1 q12 复用 RP_QUESTIONS 第 12 题口径，其余用题目自带 baseRate + 班级偏置 */
function rpEssayBaseRate(q, c) {
    if (q.baseRate == null && c.qRates) return c.qRates[RP_QUESTIONS.length - 1];
    return rpClamp((q.baseRate || 66) + (c.bias || 0), 20, 95);
}

/* 词形变体：模拟学生卷面原始写法（句首大写 / 连字符写法），
   用于验证归一化规则——Take part in / take-part-in / take part in 归为同一条目 */
function rpEnWordForm(r, word) {
    var x = r();
    if (x < 0.22) return word.charAt(0).toUpperCase() + word.slice(1);
    if (x < 0.34 && word.indexOf(' ') > 0 && word.indexOf('...') < 0) return word.replace(/ /g, '-');
    return word;
}

/* 英语学生级报告 mock：维度分合成总分（可复算），错误/亮点数量与得分率负/正相关 */
function rpEnEssayStu(r, q, s, rate) {
    var dimFull = q.full === 25 ? { content: 10, language: 10, structure: 5 } : { content: 6, language: 6, structure: 3 };
    var dims = {}, dimRates = {}, total = 0;
    ['content', 'language', 'structure'].forEach(function (k) {
        var dr = rpClamp(rate + (r() * 16 - 8), 10, 100);
        dimRates[k] = dr;
        dims[k] = Math.round(dr / 100 * dimFull[k] * 2) / 2;
        total += dims[k];
    });
    total = Math.min(q.full, Math.round(total * 2) / 2);
    var realRate = Math.round(total / q.full * 1000) / 10;
    var errN = realRate >= 85 ? Math.floor(r() * 2)
        : realRate >= 70 ? 1 + Math.floor(r() * 3)
        : realRate >= 55 ? 3 + Math.floor(r() * 2) : 4 + Math.floor(r() * 4);
    var errors = rpPickN(r, RP_EN_ERR_POOL, errN).map(function (e) {
        return { type: e.type, original: e.original, correction: e.correction, note: e.note };
    });
    /* 佳句亮点专用随机流 rb：只服务于词形变体 / 例句挑选 / 生动描写取材。
       它不插入本函数既有 r() 的取数序列，保证维度分、错误数等既有 mock 数据整体不漂移 */
    var rb = rpRand(rpEssaySeed('BEST-v1', s.examNum, 'en'));
    var vocab = (realRate >= 60 ? rpPickN(r, RP_EN_VOCAB_POOL, realRate >= 85 ? 2 + Math.floor(r() * 2) : Math.floor(r() * 2)) : []).map(function (v) {
        return { word: rpEnWordForm(rb, v.word), note: v.note, sent: v.sents[Math.floor(rb() * v.sents.length)] };
    });
    /* 句子与理由（note）成对取自同一素材条目：先定例句下标，再按同一下标取对应理由，
       保证学生级「原句 + 理由」永远对得上（rb() 调用次数不变，其它 mock 数据不漂移） */
    var syntax = (realRate >= 70 ? rpPickN(r, RP_EN_SYNTAX_POOL, realRate >= 88 ? 2 : 1) : []).map(function (y) {
        var si = Math.floor(rb() * y.sents.length);
        return { sentence: y.sents[si], note: (y.notes || [])[si] || '', syntax_type: y.syntax_type };
    });
    var descriptions = realRate >= 65 ? rpPickN(rb, RP_EN_DESC_POOL, realRate >= 85 ? 2 : 1).map(function (d) {
        var di = Math.floor(rb() * d.sents.length);
        return { sentence: d.sents[di], note: (d.notes || [])[di] || '', description_type: d.description_type };
    }) : [];
    /* 更多表达：真实报告里各生被润色的原句互不相同，班级汇总不合并；mock 按考号错位从池中取 1 条
       （池 35 条 = 每班 35 人，学号 01/35 → 下标 0/34，同班学生条目不重复）。
       先按原式消费一次 r()（结果弃用），保证后续建议 / 词数的取数序列不漂移 */
    rpPickN(r, RP_EN_POLISH_POOL, 1 + Math.floor(r() * 2));
    var polished = [RP_EN_POLISH_POOL[(parseInt(s.examNum.slice(-2), 10) - 1) % RP_EN_POLISH_POOL.length]];
    /* 润色提升另两类（内容提升 / 逻辑提升）用独立随机流，不插入既有 r() 取数序列，既有 mock 数据不漂移 */
    var rc = rpRand(rpEssaySeed('CONTENT-v1', s.examNum, q.qid));
    var contentUp = rpPickN(rc, RP_EN_CONTENT_POOL, 1 + Math.floor(rc() * 2));
    var rl = rpRand(rpEssaySeed('LOGIC-v1', s.examNum, q.qid));
    var logicUp = rpPickN(rl, RP_EN_LOGIC_POOL, 1 + Math.floor(rl() * 2));
    var weakDim = ['content', 'language', 'structure'].sort(function (a, b) { return dimRates[a] - dimRates[b]; })[0];
    var sugg = [{ category: weakDim, content: rpPickN(r, RP_EN_SUGG_POOL[weakDim], 1)[0] }];
    var other = weakDim === 'language' ? 'structure' : 'language';
    sugg.push({ category: other, content: rpPickN(r, RP_EN_SUGG_POOL[other], 1)[0] });
    var level = realRate >= 85 ? '第五档' : realRate >= 70 ? '第四档' : realRate >= 55 ? '第三档'
        : realRate >= 35 ? '第二档' : (total > 0 ? '第一档' : '零分');
    return {
        examNum: s.examNum, name: s.name, status: 'normal',
        score: total, rate: realRate, level: level,
        dims: dims, dimFull: dimFull,
        wordCount: Math.round(q.wcBase * (0.85 + r() * 0.4)),
        errors: errors, vocab: vocab, syntax: syntax, descriptions: descriptions, polished: polished, suggestions: sugg,
        contentUp: contentUp, logicUp: logicUp,
        essay: rpEnEssay(q.qid, s.examNum)
    };
}

/* 词条归一键：与页面侧分组键同规则（去首尾空格、统一小写、连字符与多余空白折成空格） */
function rpEnNormKey(w) {
    return String(w == null ? '' : w).trim().toLowerCase()
        .replace(/[-‐‑–—]/g, ' ').replace(/\s+/g, ' ').trim();
}
/* 由学生手里的词条写法反查素材条目（词形变体：句首大写 / 连字符写法都能对上） */
function rpEnVocabEntry(word) {
    var k = rpEnNormKey(word);
    for (var i = 0; i < RP_EN_VOCAB_POOL.length; i++) {
        if (rpEnNormKey(RP_EN_VOCAB_POOL[i].word) === k) return RP_EN_VOCAB_POOL[i];
    }
    return null;
}
function rpEnSyntaxEntry(type) {
    for (var i = 0; i < RP_EN_SYNTAX_POOL.length; i++) {
        if (RP_EN_SYNTAX_POOL[i].syntax_type === type) return RP_EN_SYNTAX_POOL[i];
    }
    return null;
}
function rpEnDescEntry(type) {
    for (var i = 0; i < RP_EN_DESC_POOL.length; i++) {
        if (RP_EN_DESC_POOL[i].description_type === type) return RP_EN_DESC_POOL[i];
    }
    return null;
}
/* 段落抽取：从素材池里确定性地取 n 段（不重复，按原顺序返回） */
function rpEnPickSegs(list, n, r) {
    var idx = [], guard = 0;
    while (idx.length < n && idx.length < list.length && guard < 80) {
        guard++;
        var i = Math.floor(r() * list.length);
        if (idx.indexOf(i) < 0) idx.push(i);
    }
    for (var j = 0; idx.length < n && j < list.length; j++) {
        if (idx.indexOf(j) < 0) idx.push(j);
    }
    idx.sort(function (a, b) { return a - b; });
    return idx.map(function (i) { return list[i]; });
}
/* 成篇作文：开头 1 段 + 主体 bodyN 段 + 结尾 1 段，逐段给「原稿 / 润色后」两份文本；
   按考号派生随机流，同一学生多次渲染结果稳定，不同学生抽到的段落组合不同 */
function rpEnEssay(qid, examNum) {
    var pool = RP_EN_ESSAY_POOL[qid];
    if (!pool) return null;
    var r = rpRand(rpEssaySeed('ESSAY-v1', examNum, qid));
    var segs = [];
    if (pool.open) segs = segs.concat(rpEnPickSegs(pool.open, 1, r));
    if (pool.body) segs = segs.concat(rpEnPickSegs(pool.body, pool.bodyN || 2, r));
    if (pool.end) segs = segs.concat(rpEnPickSegs(pool.end, 1, r));
    return {
        title: pool.title,
        sign: pool.sign || null,
        orig: segs.map(function (x) { return x.o; }),
        pol: segs.map(function (x) { return x.p; })
    };
}
/* 例句去重：同一素材条目下按学生出现顺序轮转取例句，
   组内跨条目天然不重样（不同条目例句池不同），条目内轮转也不会重复，
   避免模块 6「学生佳句」同一分组里出现多行完全相同的句子 */
function rpEnAssignSents(stus) {
    var cv = {}, cs = {}, cd = {};
    stus.forEach(function (s) {
        if (!s.vocab) return;
        s.vocab.forEach(function (v) {
            var e = rpEnVocabEntry(v.word);
            if (!e) return;
            var c = cv[e.word] || 0;
            v.sent = e.sents[c % e.sents.length];
            cv[e.word] = c + 1;
        });
        s.syntax.forEach(function (y) {
            var e = rpEnSyntaxEntry(y.syntax_type);
            if (!e) return;
            var c = cs[y.syntax_type] || 0, si = c % e.sents.length;
            y.sentence = e.sents[si];
            y.note = (e.notes || [])[si] || '';
            cs[y.syntax_type] = c + 1;
        });
        (s.descriptions || []).forEach(function (d) {
            var e = rpEnDescEntry(d.description_type);
            if (!e) return;
            var c = cd[d.description_type] || 0, di = c % e.sents.length;
            d.sentence = e.sents[di];
            d.note = (e.notes || [])[di] || '';
            cd[d.description_type] = c + 1;
        });
    });
    return stus;
}

/* 语文学生级报告 mock：总分 = 三维得分 − 扣分合计（与学生报告公式一致，可复算） */
function rpCnEssayStu(r, q, s, rate) {
    var dimFull = q.full === 60 ? { content: 20, expression: 20, development: 20 } : { content: 4, expression: 3, development: 3 };
    var dims = {}, dimRates = {}, items = {}, dimSum = 0;
    Object.keys(RP_CN_DIM_ITEMS).forEach(function (k) {
        var dr = rpClamp(rate + (r() * 14 - 7), 10, 100);
        dimRates[k] = dr;
        dims[k] = Math.round(dr / 100 * dimFull[k]);
        dimSum += dims[k];
        RP_CN_DIM_ITEMS[k].forEach(function (it) {
            items[it] = Math.round(rpClamp(dr + (r() * 20 - 10), 5, 100));
        });
    });
    /* 扣分明细：按概率命中，合计扣分从总分中扣减 */
    var deductions = [], dedTotal = 0;
    if (r() < 0.35) { var d1 = -(1 + Math.floor(r() * 2)); deductions.push({ type: 'typo', deduction: d1 }); dedTotal += -d1; }
    if (r() < 0.18) { deductions.push({ type: 'punctuation', deduction: -1 }); dedTotal += 1; }
    if (rate < 50 && r() < 0.35) { var d3 = -(2 + Math.floor(r() * 3)); deductions.push({ type: 'word_count_short', deduction: d3 }); dedTotal += -d3; }
    if (r() < 0.03) { deductions.push({ type: 'title_missing', deduction: -2 }); dedTotal += 2; }
    if (r() < 0.10) { deductions.push({ type: 'handwriting_penalty', deduction: -1 }); dedTotal += 1; }
    var score = Math.max(0, dimSum - dedTotal);
    var rate01 = score / q.full;
    var gradeLabel = rate01 >= 0.8 ? '一类文' : rate01 >= 0.7 ? '二类文' : rate01 >= 0.6 ? '三类文'
        : rate01 >= 0.5 ? '四类文' : '五类文';
    /* 定性画像用独立随机流（不插入 r() 序列），保证既有总分 / 维度 / 旁批等 mock 数据不漂移 */
    var rp = rpRand(rpEssaySeed('CNPROFILE-v1', s.examNum, q.qid));
    var rpPick = function (pool) { return pool[Math.floor(rp() * pool.length)]; };
    /* 旁批：低分多问题类，高分多亮点类。每条批注挂段落序号（语文旁批按段落定位，
       对应个人报告 paragraph_comments 的段序），亮点另带 label（亮点标签） */
    var realRate = rate01 * 100;
    var annoPool = RP_CN_ANNO_POOL.filter(function (a) { return a.type !== 'highlight'; });
    var hlPool = RP_CN_ANNO_POOL.filter(function (a) { return a.type === 'highlight'; });
    var annos = rpPickN(r, annoPool, realRate >= 80 ? 1 + Math.floor(r() * 2) : realRate >= 60 ? 2 + Math.floor(r() * 2) : 3 + Math.floor(r() * 3))
        .concat(rpPickN(r, hlPool, realRate >= 75 ? 1 + Math.floor(r() * 2) : (r() < 0.3 ? 1 : 0)))
        .map(function (a) {
            var o = { type: a.type, text: a.text, para: 1 + Math.floor(r() * 6) };
            if (a.label) o.label = a.label;
            return o;
        });
    return {
        examNum: s.examNum, name: s.name, status: 'normal',
        score: score, rate: Math.round(rate01 * 1000) / 10, level: gradeLabel,
        dims: dims, dimFull: dimFull, items: items,
        deductions: deductions, dedTotal: dedTotal,
        wordCount: Math.round(q.wcBase * (0.88 + r() * 0.3)),
        essayTitle: rpPick(RP_CN_TITLE_POOL),
        stance: rpPick(RP_CN_STANCE_POOL),
        materialType: rpPick(RP_CN_MATERIAL_POOL),
        structurePattern: rpPick(RP_CN_STRUCT_POOL),
        structurePoints: rpPick(RP_CN_STRUCT_POINT_POOL),
        coreElements: rpPick(RP_CN_CORE_POOL),
        annos: annos,
        polish: rpPickN(r, RP_CN_POLISH_POOL, 1 + Math.floor(r() * 2)),
        /* 写作素材库（成语 / 名言 / 素材）用独立随机流，避免插入 r() 取数序列导致既有 mock 数据漂移 */
        materials: (function () {
            var rm = rpRand(rpEssaySeed('CNMAT-v1', s.examNum, q.qid));
            return rpPickN(rm, RP_CN_MAT_REC_POOL, 1 + Math.floor(rm() * 2)).map(function (m) {
                return { title: m.title, description: m.description };
            });
        })(),
        idioms: (function () {
            var rm = rpRand(rpEssaySeed('CNIDIOM-v1', s.examNum, q.qid));
            return rpPickN(rm, RP_CN_IDIOM_POOL, 2 + Math.floor(rm() * 3));
        })(),
        quotes: (function () {
            var rm = rpRand(rpEssaySeed('CNQUOTE-v1', s.examNum, q.qid));
            return rpPickN(rm, RP_CN_QUOTE_POOL, 1 + Math.floor(rm() * 2)).map(function (x) {
                return { content: x.content, author: x.author };
            });
        })(),
        title_recommendations: (function () {
            var rm = rpRand(rpEssaySeed('CNTITLE-v1', s.examNum, q.qid));
            return rpPickN(rm, RP_CN_TITLE_REC_POOL, 2 + Math.floor(rm() * 2)).map(function (x) {
                return { title: x.title, note: x.note };
            });
        })(),
        strengths: rpPickN(r, RP_CN_STRENGTH_POOL, realRate >= 70 ? 1 + Math.floor(r() * 2) : Math.floor(r() * 2)),
        weaknesses: rpPickN(r, RP_CN_WEAK_POOL, realRate >= 80 ? Math.floor(r() * 2) : 1 + Math.floor(r() * 2))
    };
}

/* 学生级智批报告集合：复用班级花名册，确定性生成；异常卷 → noReport */
function rpEssayStudents(hwId, qid, cls) {
    var q = rpEssayQuestions(hwId).filter(function (x) { return x.qid === qid; })[0];
    var c = RP_CLASSES.find(function (x) { return x.cls === cls; });
    if (!q || !c || c.status !== 'reviewed') return [];
    var r = rpRand(rpEssaySeed(hwId, qid, cls));
    var base = rpEssayBaseRate(q, c);
    var list = rpStudents(cls).map(function (s) {
        if (s.status !== 'normal') {
            return { examNum: s.examNum, name: s.name, status: s.status, noReport: true };
        }
        var u = r() + r() + r();
        var rate = rpClamp(base + (u - 1.5) / 1.5 * 15, 8, 99);
        return q.subject === 'en' ? rpEnEssayStu(r, q, s, rate) : rpCnEssayStu(r, q, s, rate);
    });
    /* 英语：组内例句去重（同一素材条目下轮转取不同例句），语文不涉及 */
    return q.subject === 'en' ? rpEnAssignSents(list) : list;
}

/* 学科组作文学生集合：同作业同题下全部「已批阅」班级（未批阅班自动排除）的学生级作文，
   供作文报告做班级 × 学科组对比（维度均分 / 错误类型人次）。
   学科组口径 = 同作业同题下所有已批阅班级已智批学生的合集，含当前班； */
function rpEssayGroupStudents(hwId, qid) {
    var out = [];
    rpGroupClasses().forEach(function (c) {
        rpEssayStudents(hwId, qid, c.cls).forEach(function (s) {
            if (s.noReport) return;
            s.cls = c.cls;
            out.push(s);
        });
    });
    return out;
}

/* 计数柱状图（人数等计数轴，值域自适应；labels + values + 可选 colors/unit）
   本图仅作文报告使用，宿主 .es-cell 宽约 690px：viewBox 若仍取 1000，字会缩到 7px；
   改 700 并把 H 同比降到 133，渲染高度不变但字号回到 10px 档（o.w 可覆盖，同 rpSvgBarLine） */
function rpSvgBars(o) {
    var W = o.w || 700, H = o.h || 133, PL = 40, PR = 12, PT = 20, PB = 28;
    var max = Math.max.apply(null, o.values.concat([1])) * 1.18;
    var n = o.labels.length, iw = (W - PL - PR) / n, bw = Math.min(52, iw * 0.6);
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + rpEsc(o.aria || '柱状图') + '">';
    [0, 0.5, 1].forEach(function (f) {
        var v = Math.round(max * f), y = rpY(v, H, PT, PB, max);
        s += '<line x1="' + PL + '" y1="' + y + '" x2="' + (W - PR) + '" y2="' + y + '" stroke="#e8edf5"/>'
            + '<text x="' + (PL - 6) + '" y="' + (y + 3.5) + '" font-size="10" fill="#94a3b8" text-anchor="end">' + v + '</text>';
    });
    o.labels.forEach(function (lb, i) {
        var cx = PL + iw * i + iw / 2, v = o.values[i], y = rpY(v, H, PT, PB, max);
        var fill = (o.colors && o.colors[i]) || '#6f9ff8';
        s += '<rect x="' + (cx - bw / 2) + '" y="' + y + '" width="' + bw + '" height="' + Math.max(0, H - PB - y) + '" rx="3" fill="' + fill + '"><title>' + rpEsc(lb) + ' ' + v + (o.unit || '') + '</title></rect>';
        if (v > 0) s += '<text x="' + cx + '" y="' + (y - 5) + '" font-size="10.5" fill="#64748b" text-anchor="middle">' + v + '</text>';
        s += '<text x="' + cx + '" y="' + (H - 9) + '" font-size="10.5" fill="#64748b" text-anchor="middle">' + rpEsc(lb) + '</text>';
    });
    return s + '</svg>';
}
