// 同构验证：直接从 js/app.js 抽取状态引擎源码执行（不手工复刻，避免脚本与源码漂移）。
// 新引擎只吃「当前选中统计范围」，因此这里用 DOM stub 模拟弹窗的时间档位与日期控件。
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, 'js', 'app.js'), 'utf8');
const START = 'const ST_STUDENTS = [';
const END = 'stRebuildStatus(ST_STATUS_DEFAULT_SUBJECT);';
const s = src.indexOf(START);
const e = src.indexOf(END);
if (s < 0 || e < 0) { console.error('抽取锚点未找到'); process.exit(1); }

// isoWeekRange 在文件后段（顶层），单独抽出拼到引擎前面
const iStart = src.indexOf('function isoWeekRange(value) {');
const iEnd = src.indexOf('\n}', iStart) + 2;
if (iStart < 0 || iEnd < 2) { console.error('isoWeekRange 未找到'); process.exit(1); }

const pre = `
let __seg = '周', __week = '2026-W38', __month = '2026-09', __year = '2026-2027学年';
let __cf = '2026-09-01', __ct = '2026-09-15';
const document = {
    querySelector: () => ({ textContent: __seg }),
    getElementById: (id) => ({
        value: id === 'weekPickInput' ? __week
            : id === 'monthPickInput' ? __month
            : id === 'yearPickSelect' ? __year
            : id === 'customDateStart' ? __cf
            : id === 'customDateEnd' ? __ct : ''
    })
};
const ModalData = { assignments: [], exams: [] };   // 默认无取消勾选
`;

const code = src.slice(iStart, iEnd) + '\n' + src.slice(s, e + END.length) + `
return { ST_STUDENTS, ST_TASK_POOL, ST_STATUS_LIST, ST_STATUS_STATE, ST_STATUS_DEFS, ST_STATUS_RULES,
    WATCH_FOCUS_ID_SET, POSITIVE_ID_SET, WATCH_GROUPS: () => WATCH_GROUPS,
    stRebuildStatus, stSimStatus, stTaskRates, stStatusWindowNote,
    stScopeRange, stScopeTasks, stScopeText,
    setScope: (seg, a, b) => {
        __seg = seg;
        if (seg === '周') __week = a;
        if (seg === '月') __month = a;
        if (seg === '自定义') { __cf = a; __ct = b; }
    } };`;

const api = new Function(pre + code)();
const LABELS = Object.keys(api.ST_STATUS_DEFS);
let failed = 0;
const assert = (cond, msg) => { if (!cond) { failed++; console.log('  FAIL: ' + msg); } };

function run(title, subject) {
    api.stRebuildStatus(subject);
    const list = api.ST_STATUS_LIST;
    const range = api.stScopeRange();
    const tasks = api.stScopeTasks(subject);
    console.log('\n===== ' + title + ' | 学科 ' + subject + ' | 范围 ' + range.join(' ~ ') + ' | 任务 ' + tasks.length + ' 次 =====');
    const dist = LABELS.map(k => api.ST_STATUS_DEFS[k].label + list.filter(r => r.key === k).length)
        .filter((_, i) => list.filter(r => r.key === LABELS[i]).length > 0);
    console.log('分布：' + dist.join(' / '));
    console.log('名单：需关注 ' + api.WATCH_FOCUS_ID_SET.size + ' 人 · 正向 ' + api.POSITIVE_ID_SET.size + ' 人');
    console.log('范围说明：' + api.stStatusWindowNote());
    assert(list.length === api.ST_STUDENTS.length, '人数守恒');
    assert(api.WATCH_FOCUS_ID_SET.size === list.filter(r => ['absent', 'down', 'lag'].includes(r.key)).length, '需关注口径');
    list.forEach(r => {
        if (r.key !== 'pending' && r.key !== 'absent') {
            assert(Number.isFinite(r.avgD), r.name + ' avgD 必须为有限数');
            assert(Number.isFinite(r.delta), r.name + ' delta 必须为有限数');
            assert(r.validN >= 2, r.name + ' 非数据不足却 validN<2');
        }
        if (r.key === 'absent') assert(r.missed >= 1, r.name + ' 未交提醒必须有未交记录');
        if (r.key === 'down') assert(r.delta <= -10, r.name + ' 下滑必须 Δ≤-10');
        if (r.key === 'up') assert(r.delta >= 10, r.name + ' 进步必须 Δ≥+10');
        if (r.key === 'lag') assert(r.avgD <= -5, r.name + ' 持续落后必须 avgD≤-5');
        if (r.key === 'wave') assert(r.spread >= 20, r.name + ' 波动必须 spread≥20');
        assert(!/近两周|平时|近期窗|基线窗|基准日/.test(r.reason), r.name + ' 文案残留第二套时间概念: ' + r.reason);
    });
    return list;
}

// 默认档（周 W38 = 09-14~09-20，数学 3 次）
api.setScope('周', '2026-W38');
const week = run('周 2026-W38', '数学');
const allMissed = week.find(r => r.id === 40308);
assert(allMissed && allMissed.allMissed && allMissed.avgRate === null && allMissed.submitRate === 0,
    '全部未交必须保留未学习语义：平均得分率未知、提交率为 0');
week.forEach(r => console.log('  ' + r.name + ' ' + r.label + '  n=' + r.validN + ' 均分=' + r.avgRate +
    ' avgD=' + r.avgD + ' preD=' + r.preD + ' postD=' + r.postD + ' Δ=' + r.delta + ' 幅度=' + r.spread + ' 未交=' + r.missed));

// 月档（09-01~09-30，数学 8 次）
api.setScope('月', '2026-09');
const month = run('月 2026-09', '数学');
month.forEach(r => console.log('  ' + r.name + ' ' + r.label + '  n=' + r.validN + ' 均分=' + r.avgRate +
    ' avgD=' + r.avgD + ' Δ=' + r.delta + ' 幅度=' + r.spread + ' 未交=' + r.missed));

// 极窄自定义（只有 2 次任务）
api.setScope('自定义', '2026-09-01', '2026-09-08');
run('自定义 09-01~09-08', '数学');

// 无任务学科切片
api.setScope('周', '2026-W38');
run('周 2026-W38', '语文');
const empty = run('周 2026-W38', '英语');
empty.forEach(r => {
    assert(r.assigned === 0 && r.key === 'pending', r.name + ' 无任务必须判数据不足');
    assert(r.avgRate === null && r.submitRate === null && !r.allMissed, r.name + ' 无任务不得折算成 0 或未学习');
});

// 本次口径改动涉及的 PRD 双载体必须逐字一致；CHG 的历史条目不参与现行正文比对。
const prdText = fs.readFileSync(path.join(__dirname, 'PRD.md'), 'utf8').replace(/\r\n/g, '\n');
const pStart = src.indexOf('const PRD_SECTIONS = [');
const pEnd = src.indexOf('\n    ];', pStart);
assert(pStart >= 0 && pEnd > pStart, 'PRD_SECTIONS 抽取锚点必须存在');
if (pStart >= 0 && pEnd > pStart) {
    const sections = new Function(src.slice(pStart, pEnd + 7) + '; return PRD_SECTIONS;')();
    ['XK-10', 'ST-03', 'ST-04', 'CALC-01'].forEach(id => {
        const sec = sections.find(s => s.id === id);
        const h = prdText.indexOf('## ' + id + ' ');
        const bodyStart = h < 0 ? -1 : prdText.indexOf('\n', h) + 1;
        const bodyEnd = bodyStart > 0 ? prdText.indexOf('\n---', bodyStart) : -1;
        assert(sec && bodyStart > 0 && bodyEnd > bodyStart, id + ' 双载体章节必须存在');
        if (sec && bodyStart > 0 && bodyEnd > bodyStart) {
            const a = sec.body.trim().split('\n'), b = prdText.slice(bodyStart, bodyEnd).trim().split('\n');
            const same = a.length === b.length && a.every((line, i) => line === b[i]);
            assert(same, id + ' PRD.md 与页内抽屉正文必须逐字一致');
            if (!same) {
                const i = Math.max(0, a.findIndex((line, i) => line !== b[i]));
                console.log('  ' + id + ' 首个差异行 ' + (i + 1) + '\n  抽屉: ' + a[i] + '\n  PRD : ' + b[i]);
            }
        }
    });
}

console.log('\n' + (failed ? 'FAILED: ' + failed + ' 条断言未通过' : 'ALL CHECKS PASSED'));
process.exit(failed ? 1 : 0);
