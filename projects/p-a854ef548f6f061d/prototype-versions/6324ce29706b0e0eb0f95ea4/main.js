/**
 * 讲评试卷 - 核心交互逻辑 (High-Fidelity)
 */

// =========================
// 0. 线性 SVG 图标（§19：emoji 不作结构图标，与基准蓝色文字链同风格）
// =========================
const IC_ATTR = 'class="ic" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
const IC = {
    chart: `<svg ${IC_ATTR}><path d="M2.5 13.5h11"/><path d="M5 13.5V9M8 13.5V5.5M11 13.5V7.5"/></svg>`,
    plus: `<svg ${IC_ATTR}><path d="M8 3v10M3 8h10"/></svg>`,
    plusSq: `<svg ${IC_ATTR}><rect x="2.5" y="2.5" width="11" height="11" rx="1.5"/><path d="M8 5.5v5M5.5 8h5"/></svg>`,
    link: `<svg ${IC_ATTR}><path d="M6.7 9.3 9.3 6.7"/><path d="M5.4 7.6 4.1 8.9a2.6 2.6 0 0 0 3.7 3.7l1.3-1.3"/><path d="M10.6 8.4l1.3-1.3a2.6 2.6 0 0 0-3.7-3.7L6.9 4.7"/></svg>`,
    expand: `<svg ${IC_ATTR}><path d="M6 2.5H2.5V6M10 2.5h3.5V6M6 13.5H2.5V10M10 13.5h3.5V10"/></svg>`,
    repeat: `<svg ${IC_ATTR}><path d="M13.3 8a5.3 5.3 0 1 1-1.6-3.8"/><path d="M13.3 2.3v3.1h-3.1"/></svg>`,
    sparkle: `<svg ${IC_ATTR}><path d="M8 2.2 9.35 5.65 12.8 7 9.35 8.35 8 11.8 6.65 8.35 3.2 7 6.65 5.65 8 2.2Z"/></svg>`,
    layer: `<svg ${IC_ATTR}><rect x="2.5" y="2.5" width="7.5" height="7.5" rx="1"/><path d="M6 13.5h7.5V6"/></svg>`,
};

// =========================
// 1. 模拟层级数据 (深度优先排序)
// =========================

const knowledgeData = [
    { id: '1', level: 1, type: 'kd', name: '集合与逻辑', questions: '1, 2', avg: 2.5, rate: 85, weight: 12, master: '掌握', weakCount: 2, weakList: '张三, 李四' },
    { id: '1-1', level: 2, type: 'qd', name: '集合的表示方法', questions: '1', avg: 1.2, rate: 65, weight: 6, master: '达标', weakCount: 15, weakList: '多名学生' },
    { id: '1-1-1', level: 3, type: 'ms', name: '列举法与描述法转换', questions: '1', avg: 0.8, rate: 45, weight: 6, master: '未掌握', weakCount: 22, weakList: '陈静等' },
    { id: '2', level: 1, type: 'kd', name: '函数及其性质', questions: '3, 4, 12', avg: 15.2, rate: 72, weight: 25, master: '达标', weakCount: 5, weakList: '五名学生' },
    { id: '2-1', level: 2, type: 'kd', name: '函数的单调性', questions: '3', avg: 8.5, rate: 88, weight: 12, master: '掌握', weakCount: 1, weakList: '王五' },
    { id: '2-2', level: 2, type: 'qd', name: '奇偶性判定', questions: '4, 12', avg: 6.7, rate: 58, weight: 13, master: '未掌握', weakCount: 30, weakList: '多名学生' },
    { id: '3', level: 1, type: 'kd', name: '三角函数', questions: '7, 8, 15', avg: 12.0, rate: 40, weight: 20, master: '未掌握', weakCount: 18, weakList: '刘洋等' },
];

// =========================
// 2. 模拟学生数据
// =========================
const studentData = [
    { name: '赵雨', avg: 21, classRank: 11, gradeRank: 61, star: false, correct: 4, half: 5, wrong: 22, unanswer: 10, score: 21, total: 105 },
    { name: '李赫', avg: 96, classRank: 2, gradeRank: 2, star: true, correct: 35, half: 2, wrong: 3, unanswer: 0, score: 96, total: 105 },
    { name: '王笑天', avg: 56, classRank: 6, gradeRank: 16, star: false, correct: 20, half: 10, wrong: 5, unanswer: 5, score: 56, total: 105 },
    { name: '孙忆枫', avg: 93, classRank: 3, gradeRank: 3, star: true, correct: 32, half: 4, wrong: 2, unanswer: 2, score: 93, total: 105 },
    { name: '周乐心', avg: 44, classRank: 9, gradeRank: 19, star: false, correct: 15, half: 8, wrong: 12, unanswer: 5, score: 44, total: 105 },
    { name: '丁曼容', avg: 21, classRank: 11, gradeRank: 61, star: true, correct: 8, half: 12, wrong: 15, unanswer: 5, score: 21, total: 105 },
    { name: '张三', avg: 30, classRank: 10, gradeRank: 60, star: false, correct: 10, half: 6, wrong: 18, unanswer: 6, score: 30, total: 105 },
    { name: '杨静云', avg: 55, classRank: 7, gradeRank: 17, star: true, correct: 18, half: 10, wrong: 8, unanswer: 4, score: 55, total: 105 },
    { name: '王五', avg: 51, classRank: 8, gradeRank: 17, star: false, correct: 16, half: 9, wrong: 10, unanswer: 5, score: 51, total: 105 },
    { name: '王泽', avg: 91, classRank: 4, gradeRank: 14, star: true, correct: 30, half: 6, wrong: 3, unanswer: 1, score: 91, total: 105 },
    { name: '李四', avg: 85, classRank: 5, gradeRank: 15, star: false, correct: 28, half: 7, wrong: 4, unanswer: 1, score: 85, total: 105 },
    { name: '顾伦', avg: 98, classRank: 1, gradeRank: 1, star: true, correct: 40, half: 0, wrong: 0, unanswer: 0, score: 98, total: 105 },
];

const questionStatuses = [
    'correct', 'correct', 'correct', 'correct', 'half', 'half', 'half', 'half', 'half',
    'wrong', 'wrong', 'wrong', 'wrong', 'wrong', 'wrong', 'wrong', 'wrong', 'wrong',
    'wrong', 'wrong', 'wrong', 'wrong', 'wrong', 'wrong', 'wrong', 'wrong', 'wrong',
    'wrong', 'wrong', 'wrong', 'wrong', 'wrong', 'unanswer', 'unanswer', 'unanswer',
    'unanswer', 'unanswer', 'unanswer', 'unanswer', 'unanswer', 'unanswer', 'unanswer'
];

// =========================
// 3. 全局状态
// =========================
let currentReportType = 'joint';
let currentTableMode = 'all';
let currentStudentIdx = -1;
let isKpExpanded = false;
let isStudentExpanded = false;

// 学生成绩模块状态（当前维度：question | type | student，仅此一处为真源）
let displayColumns = {
    question: {
        examNum: true, eduNum: true, objScore: true, subjScore: true,
        jointRank: true, gradeRank: true, classRank: true, grade: true
    },
    type: {
        examNum: true, eduNum: true, objScore: true, subjScore: true,
        jointRank: true, gradeRank: true, classRank: true, grade: true
    }
};
let objDisplayConfig = { showOption: true, showScore: true };
let isSplitMode = false;

// 关注学生集合
let starredStudents = new Set();

let masteryConfig = {
    // 固定四档掌握程度（不再提供设置入口）：优秀≥90 / 掌握≥80 / 一般≥60 / 未掌握<60
    tiers: [
        { name: '优秀', min: 90, max: 100, color: '#2468f2' },
        { name: '掌握', min: 80, max: 90, color: '#52c41a' },
        { name: '一般', min: 60, max: 80, color: '#fa8c16' },
        { name: '未掌握', min: 0, max: 60, color: '#f5222d' },
    ]
};

function getMasteryTier(rate) {
    const tiers = masteryConfig.tiers;
    for (const t of tiers) {
        if (rate >= t.min) return t;
    }
    return tiers[tiers.length - 1];
}

function getMasteryColor(rate) {
    return getMasteryTier(rate).color;
}

// =========================
// 4. 初始化
// =========================
document.addEventListener('DOMContentLoaded', () => {
    initTopLevelTabs();
    initMainTabs();
    initHierarchyTabs();
    renderKnowledgeTable();
    renderStudentTable();
    initQMReport();
    initPerformanceModule();
    initMistakesTabs();
    renderClassMistakesTable();
    renderStudentMistakesTable();
    initComparisonModule();
    initQsaPanel();
    initKnowledgeGraphUpgrade();

    // CDN 兜底：若首屏渲染时 echarts 尚未就绪（本地文件缺失且 CDN 异步加载中），
    // 待脚本回退加载完成后激活着色图谱渲染，避免长期停留在“加载失败”提示
    window.__onEChartsReady = function () {
        if (window.KPGraph) window.KPGraph.activate();
    };

    const kpToggle = document.getElementById('kp-fold-toggle');
    if (kpToggle) {
        kpToggle.onclick = () => {
            isKpExpanded = !isKpExpanded;
            renderKnowledgeTable();
        };
    }
    const studentToggle = document.getElementById('student-fold-toggle');
    if (studentToggle) {
        studentToggle.onclick = () => {
            isStudentExpanded = !isStudentExpanded;
            renderStudentTable();
        };
    }
});

function initTopLevelTabs() {
    const tabs = document.querySelectorAll('.top-level-nav .top-nav-item');
    const contentMap = {
        'lecturing': 'lecturing-tab-content',
        'performance': 'performance-tab-content',
        'mistakes': 'mistakes-tab-content',
        'comparison': 'comparison-tab-content',
    };

    tabs.forEach(tab => {
        tab.onclick = () => {
            const target = tab.dataset.mainTab;
            if (!target) return;

            tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            Object.values(contentMap).forEach(id => {
                const el = document.getElementById(id);
                if (el) el.classList.remove('active');
            });
            const activeId = contentMap[target];
            if (activeId) {
                const activeEl = document.getElementById(activeId);
                if (activeEl) activeEl.classList.add('active');
            }

            if (target === 'lecturing') {
                const currentSubTab = document.querySelector('.tab-nav .tab-item.active');
                if (currentSubTab && currentSubTab.dataset.tab === 'kp-graph') {
                    setTimeout(() => { if (window.KPGraph) window.KPGraph.resize(); }, 200);
                }
            }
        };
    });
}

function initMainTabs() {
    const tabs = document.querySelectorAll('.tab-nav .tab-item');
    const contentMap = {
        'question': 'question-content',
        'type': 'type-content',
        'knowledge': 'knowledge-content',
        'kp-graph': 'kp-graph-content',
    };

    const kpFilter = document.getElementById('kp-filter-group');
    const qmActions = document.getElementById('qm-actions');
    const qmGroupLabel = document.getElementById('qm-group-label');
    const qmViewToggle = document.getElementById('qm-view-toggle');
    const exportReportBtn = document.querySelector('.header-actions .right-buttons .export-btn');

    tabs.forEach(tab => {
        tab.onclick = () => {
            tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            const target = tab.dataset.tab;
            if (!target) return;

            Object.values(contentMap).forEach(id => {
                const el = document.getElementById(id);
                if (el) el.classList.remove('active');
            });
            const activeId = contentMap[target];
            if (activeId) {
                const activeEl = document.getElementById(activeId);
                if (activeEl) activeEl.classList.add('active');
            }

            const isKP = (target === 'knowledge' || target === 'kp-graph');
            if (kpFilter) kpFilter.style.display = isKP ? 'flex' : 'none';

            // 题目明细 / 题型明细：专属操作组（表格·柱状图 + 对比班级 + 导出Excel）；
            // 「导出报表」在这两个页签下让位给「导出Excel」，避免两个导出入口同屏
            const isQm = (target === 'question' || target === 'type');
            if (qmActions) qmActions.style.display = isQm ? 'flex' : 'none';
            if (qmGroupLabel) qmGroupLabel.style.display = (target === 'type') ? 'inline-flex' : 'none';
            if (qmViewToggle) qmViewToggle.style.display = (target === 'type') ? 'none' : 'flex';
            if (exportReportBtn) exportReportBtn.style.display = isQm ? 'none' : '';

            if (target === 'question') {
                renderQuestionDetail();
                // 柱状图容器在隐藏页签内尺寸为 0，回到页签时需重算
                if (qmState.view === 'bar') setTimeout(() => { if (qmChart) qmChart.resize(); }, 80);
            }
            if (target === 'type') renderTypeDetail();

            if (target === 'kp-graph') {
                // 首次进入 tab：容器此前为 display:none，需激活渲染并重算尺寸
                setTimeout(() => { if (window.KPGraph) window.KPGraph.activate(); }, 100);
            }
        };
    });
}

function initHierarchyTabs() {
    const tabs = document.querySelectorAll('.h-tab');
    tabs.forEach(tab => {
        tab.onclick = () => {
            tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            currentTableMode = tab.dataset.mode;
            renderKnowledgeTable();
        };
    });
}

function renderKnowledgeTable() {
    const head = document.getElementById('knowledge-table-head');
    const body = document.getElementById('knowledge-table-body');
    const table = document.getElementById('analysis-table');
    if (!head || !body) return;

    if (currentTableMode === 'all') {
        table.classList.add('all-levels-mode');
    } else {
        table.classList.remove('all-levels-mode');
    }

    let h1 = `<tr>`;
    if (currentTableMode === 'all') {
        h1 += `<th>一级知识点</th><th>二级知识点</th><th>三级知识点</th>`;
    } else {
        const labels = { '1': '一级', '2': '二级', '3': '三级' };
        h1 += `<th class="name-col">${labels[currentTableMode]}知识点</th>`;
    }
    h1 += `<th class="num-col">对应题号</th><th>年级平均分</th><th>班级平均分</th><th>年级得分率</th><th>班级得分率</th><th>得分率差值</th><th>班级掌握程度</th><th>未掌握人数</th><th>未掌握名单</th><th class="rel-diag-col">关联诊断</th></tr>`;
    head.innerHTML = h1;

    const filteredData = currentTableMode === 'all' ? knowledgeData : knowledgeData.filter(d => d.level === parseInt(currentTableMode));
    let dataToRender = isKpExpanded ? filteredData : filteredData.slice(0, 10);

    const foldContainer = document.getElementById('kp-fold-container');
    const toggleBtn = document.getElementById('kp-fold-toggle');
    if (foldContainer && toggleBtn) {
        foldContainer.style.display = filteredData.length > 10 ? 'block' : 'none';
        toggleBtn.textContent = isKpExpanded ? '收起 ▲' : '展开 ▼';
    }

    const icons = { 'kd': '知', 'qd': '题', 'ms': '微' };
    body.innerHTML = dataToRender.map(d => {
        let nameCells = '';
        if (currentTableMode === 'all') {
            for (let i = 1; i <= 3; i++) {
                nameCells += d.level === i ? `<td class="name-col"><span class="kd-icon type-${d.type}">${icons[d.type]}</span>${d.name}</td>` : `<td></td>`;
            }
        } else {
            nameCells = `<td class="name-col"><span class="kd-icon type-${d.type}">${icons[d.type]}</span>${d.name}</td>`;
        }
        const classRate = d.rate;
        const gradeRate = Math.round(Math.max(0, Math.min(100, classRate - 5)));
        const classAvg = (d.weight * classRate / 100).toFixed(1);
        const gradeAvg = (d.weight * gradeRate / 100).toFixed(1);
        const rateDiff = (classRate - gradeRate);
        const tier = getMasteryTier(classRate);
        return `<tr>${nameCells}<td>${d.questions}</td><td>${gradeAvg}</td><td>${classAvg}</td><td><span style="color:${getMasteryColor(gradeRate)}">${gradeRate}%</span></td><td><span style="color:${tier.color}">${classRate}%</span></td><td style="color:${rateDiff >= 0 ? '#52c41a' : '#f5222d'}">${rateDiff > 0 ? '+' : ''}${rateDiff}%</td><td style="color:${tier.color}">${tier.name}</td><td>${d.weakCount || '-'}</td><td style="font-size:12px">${d.weakList || '-'}</td><td class="rel-diag-col">${renderRelDiagCell(d.id)}</td></tr>`;
    }).join('');
}

// 知识点图谱三视图（树状图 / 力导向 / 放射）已整体迁移至 kg-graph.js，对外暴露 window.KPGraph

function renderStudentTable() {
    const body = document.getElementById('student-table-body');
    if (!body) return;
    // 「仅显示已关注学生」：按 star 标记过滤演示数据
    const focusOnly = document.getElementById('sa-focus-only-check')?.checked || false;
    const list = focusOnly ? studentData.filter(s => s.star) : studentData;
    let dataToRender = isStudentExpanded ? list : list.slice(0, 10);
    const foldContainer = document.getElementById('student-fold-container');
    const toggleBtn = document.getElementById('student-fold-toggle');
    if (foldContainer && toggleBtn) {
        foldContainer.style.display = list.length > 10 ? 'block' : 'none';
        toggleBtn.textContent = isStudentExpanded ? '收起 ▲' : '展开 ▼';
    }
    body.innerHTML = dataToRender.map((s) => {
        // 用 studentData 真实下标打开弹窗，避免「仅显示已关注学生」过滤后序号错位
        const idx = studentData.indexOf(s);
        const total = s.correct + s.half + s.wrong + s.unanswer;
        return `<tr onclick="openStudentModal(${idx})"><td>${s.name}</td><td>${s.avg}</td><td>${s.classRank}</td><td>${s.gradeRank}</td><td><div class="performance-strip"><div class="strip-segment correct" style="width:${s.correct / total * 100}%"></div><div class="strip-segment half" style="width:${s.half / total * 100}%"></div><div class="strip-segment wrong" style="width:${s.wrong / total * 100}%"></div></div></td></tr>`;
    }).join('');
}

function openStudentModal(idx) {
    currentStudentIdx = idx;
    document.getElementById('student-modal').style.display = 'flex';
    renderLearningPath(idx);
}
function closeStudentModal() { document.getElementById('student-modal').style.display = 'none'; }

// =========================
// 5. 学生成绩页面专用逻辑
// =========================
let currentPerfDimension = 'question'; // 'question' | 'type' | 'student'

const examQuestionTypes = [
    { id: 'choice', name: '选择题', total: 45 },
    { id: 'fill', name: '填空题', total: 20 },
    { id: 'short', name: '简答题', total: 35 },
    { id: 'solve', name: '解答题', total: 50 }
];

// 扩展模拟数据以支持“显示选项”
const perfStudentData = [
    { name: '赵雨', examNum: '2026001', eduNum: 'EDU1001', score: 78, objScore: 36, subjScore: 42, jointRank: 117, gradeRank: 61, classRank: 11, grade: 'B', detailScores: [3, 2, 2, 3, 2, 2, 5, 6, 5, 6, 8, 8, 7, 8, 11], detailOptions: ['A', 'B', 'C', 'D', 'A', 'B', 'C', 'D', 'A', 'B', 'C', 'D', 'A', 'B', 'C'], typeScores: { choice: 20, fill: 12, short: 20, solve: 26 }, status: 'normal' },
    { name: '顾伦', examNum: '2026012', eduNum: 'EDU1012', score: 104, objScore: 60, subjScore: 44, jointRank: 1, gradeRank: 1, classRank: 1, grade: 'A+', detailScores: [3, 3, 3, 3, 3, 3, 7, 7, 7, 7, 11, 11, 11, 11, 14], detailOptions: ['A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A'], typeScores: { choice: 30, fill: 18, short: 25, solve: 31 }, status: 'normal' },
    { name: '李赫', examNum: '2026002', eduNum: 'EDU1002', score: 99, objScore: 58, subjScore: 41, jointRank: 5, gradeRank: 2, classRank: 2, grade: 'A', detailScores: [3, 3, 3, 3, 3, 2, 7, 7, 7, 6, 10, 11, 10, 11, 13], detailOptions: ['A', 'A', 'B', 'A', 'A', 'B', 'A', 'A', 'B', 'A', 'A', 'B', 'A', 'A', 'B'], typeScores: { choice: 28, fill: 17, short: 24, solve: 30 }, status: 'normal' },
    { name: '杨静云', examNum: '2026008', eduNum: 'EDU1008', score: 74, objScore: 32, subjScore: 42, jointRank: 150, gradeRank: 17, classRank: 7, grade: 'B', detailScores: [3, 2, 2, 3, 2, 2, 5, 5, 5, 5, 7, 8, 7, 8, 10], detailOptions: ['B', 'B', 'B', 'B', 'B', 'B', 'B', 'B', 'B', 'B', 'B', 'B', 'B', 'B', 'B'], typeScores: { choice: 18, fill: 11, short: 20, solve: 25 }, status: 'normal' },
    { name: '王笑天', examNum: '2026003', eduNum: 'EDU1003', score: 88, objScore: 44, subjScore: 44, jointRank: 45, gradeRank: 16, classRank: 6, grade: 'B+', detailScores: [3, 3, 2, 3, 2, 3, 6, 6, 6, 5, 9, 10, 9, 10, 11], detailOptions: ['C', 'C', 'C', 'C', 'C', 'C', 'C', 'C', 'C', 'C', 'C', 'C', 'C', 'C', 'C'], typeScores: { choice: 24, fill: 14, short: 22, solve: 28 }, status: 'normal' },
    { name: '陈默', examNum: '2026015', eduNum: 'EDU1015', score: 0, status: 'unsubmitted' },
    { name: '林星', examNum: '2026020', eduNum: 'EDU1020', score: 0, status: 'unscanned' }
];

function initPerformanceModule() {
    initDimensionToggle(); // 重构:视图切换
    initCustomDropdowns(); // 增强:显示内容配置
    initSearchAndSplit(); // 保留:搜索和拆分小题
    renderDisplayContentDropdown(); // 新增:渲染显示内容下拉面板
    updateToolbarVisibility(); // 新增:更新工具栏可见性
    initExportButton(); // 新增:导出按钮
    initStudentAnswerView(); // 整合:学生作答视图（仅显示已关注学生）
    renderPerformanceTable(); // 重构:渲染表格
}

// 学生作答视图专用交互（SA-01 整合至学生成绩页）
function initStudentAnswerView() {
    const focusCheck = document.getElementById('sa-focus-only-check');
    if (focusCheck) {
        focusCheck.onchange = () => renderStudentTable();
    }
}

// 视图切换逻辑（题目明细 / 题型明细 / 学生作答三态）
function initDimensionToggle() {
    const buttons = document.querySelectorAll('#dimension-toggle .segment-btn');
    buttons.forEach(btn => {
        btn.onclick = () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentPerfDimension = btn.dataset.dim;

            // 更新控件显示状态
            updateToolbarVisibility();

            // 切换视图容器显隐（成绩表格 ↔ 学生作答表）
            updatePerfViewVisibility();

            // 重新渲染当前视图
            renderPerfView();
        };
    });
}

function updateToolbarVisibility() {
    const displayContentDropdown = document.getElementById('display-content-dropdown');
    const objDisplayDropdown = document.getElementById('obj-display-dropdown');
    const splitModeLabel = document.getElementById('split-mode-label');
    const saFocusLabel = document.getElementById('sa-focus-label');
    const searchBox = document.querySelector('.perf-toolbar .toolbar-search');

    const isQuestion = currentPerfDimension === 'question';
    const isStudent = currentPerfDimension === 'student';

    // 显示内容 / 搜索：题目、题型视图可用
    displayContentDropdown?.classList.toggle('hidden', isStudent);
    searchBox?.classList.toggle('hidden', isStudent);
    // 客观题显示 / 按拆分小题显示：仅题目明细视图可用
    objDisplayDropdown?.classList.toggle('hidden', !isQuestion);
    splitModeLabel?.classList.toggle('hidden', !isQuestion);
    // 仅显示已关注学生：仅学生作答视图可用
    saFocusLabel?.classList.toggle('hidden', !isStudent);
}

// 成绩表格与分页 ↔ 学生作答表 容器显隐
function updatePerfViewVisibility() {
    const isStudent = currentPerfDimension === 'student';
    const perfSection = document.getElementById('perf-table-section');
    const saSection = document.getElementById('sa-table-section');
    const pagination = document.getElementById('perf-pagination');

    if (perfSection) perfSection.style.display = isStudent ? 'none' : '';
    if (pagination) pagination.style.display = isStudent ? 'none' : '';
    if (saSection) saSection.style.display = isStudent ? '' : 'none';
}

function renderPerfView() {
    if (currentPerfDimension === 'student') {
        renderStudentTable();
    } else {
        renderPerformanceTable();
    }
}

// 显示内容配置下拉面板
function renderDisplayContentDropdown() {
    const panel = document.querySelector('#display-content-dropdown .dropdown-panel');
    if (!panel) return;
    
    const columns = displayColumns[currentPerfDimension];
    if (!columns) return; // 学生作答视图无列配置面板
    const columnLabels = {
        examNum: '考号', eduNum: '新教育号', objScore: '客观题得分',
        subjScore: '主观题得分', jointRank: '联考排名', gradeRank: '级名',
        classRank: '班名', grade: '等级'
    };
    
    let html = '<div style="padding: 12px;">';
    html += '<label style="display: flex; align-items: center; gap: 6px; margin-bottom: 8px;">';
    html += '<input type="checkbox" id="all-col-check"> 全选</label>';
    html += '<div style="display: flex; flex-direction: column; gap: 6px;">';
    
    Object.keys(columns).forEach(key => {
        html += `<label style="display: flex; align-items: center; gap: 6px;">`;
        html += `<input type="checkbox" class="col-check" data-col="${key}" ${columns[key] ? 'checked' : ''}> ${columnLabels[key]}</label>`;
    });
    
    html += '</div></div>';
    panel.innerHTML = html;
    
    // 绑定事件
    panel.querySelector('#all-col-check').onchange = (e) => {
        Object.keys(columns).forEach(key => columns[key] = e.target.checked);
        panel.querySelectorAll('.col-check').forEach(cb => cb.checked = e.target.checked);
        renderPerformanceTable();
    };
    
    panel.querySelectorAll('.col-check').forEach(cb => {
        cb.onchange = (e) => {
            columns[e.target.dataset.col] = e.target.checked;
            renderPerformanceTable();
        };
    });
}

// 导出按钮
function initExportButton() {
    const exportBtn = document.getElementById('export-btn');
    if (!exportBtn) return;
    
    exportBtn.onclick = (e) => {
        e.stopPropagation();
        // 显示导出下拉菜单
        let menu = document.getElementById('export-dropdown-menu');
        if (!menu) {
            menu = document.createElement('div');
            menu.id = 'export-dropdown-menu';
            menu.className = 'export-dropdown-menu';
            menu.innerHTML = `
                <div class="export-dropdown-item" data-type="by-student">按学生导出成绩单</div>
                <div class="export-dropdown-item" data-type="all">导出全部表格</div>
            `;
            exportBtn.parentElement.style.position = 'relative';
            exportBtn.parentElement.appendChild(menu);
            
            menu.querySelectorAll('.export-dropdown-item').forEach(item => {
                item.onclick = () => {
                    handleExport(item.dataset.type);
                    menu.classList.remove('show');
                };
            });
        }
        menu.classList.toggle('show');
    };
    
    document.addEventListener('click', () => {
        const menu = document.getElementById('export-dropdown-menu');
        if (menu) menu.classList.remove('show');
    });
}

function handleExport(type) {
    if (type === 'by-student') {
        alert('按学生导出成绩单功能(预留接口)');
    } else if (type === 'all') {
        alert('导出全部表格功能(预留接口)');
    }
}

// 切换关注星星
function toggleStar(event, studentName) {
    event.stopPropagation();
    if (starredStudents.has(studentName)) {
        starredStudents.delete(studentName);
    } else {
        starredStudents.add(studentName);
    }
    // 直接切换当前星星的样式，避免重新渲染整个表格
    const starEl = event.target;
    starEl.classList.toggle('starred');
}
function initCustomDropdowns() {
    document.querySelectorAll('.dropdown-trigger').forEach(trigger => {
        trigger.onclick = (e) => {
            e.stopPropagation();
            const parent = trigger.parentElement;
            const isOpen = parent.classList.contains('open');
            // 关闭所有其他下拉
            document.querySelectorAll('.custom-dropdown').forEach(d => d.classList.remove('open'));
            if (!isOpen) parent.classList.add('open');
        };
    });

    document.addEventListener('click', () => {
        document.querySelectorAll('.custom-dropdown').forEach(d => d.classList.remove('open'));
    });

    document.querySelectorAll('.dropdown-panel').forEach(panel => {
        panel.onclick = (e) => e.stopPropagation();
    });

    // 处理“全选”逻辑
    const allCheck = document.getElementById('all-content-check');
    if (allCheck) {
        allCheck.onchange = () => {
            const checks = document.querySelectorAll('#display-content-dropdown .item-check, #display-content-dropdown .group-check');
            checks.forEach(c => c.checked = allCheck.checked);
            renderPerformanceTable();
        };
    }

    // 处理分组勾选
    document.querySelectorAll('.group-check').forEach(gc => {
        gc.onchange = () => {
            const items = document.querySelectorAll(`.item-check[data-group="${gc.dataset.group}"]`);
            items.forEach(i => i.checked = gc.checked);
            updateAllCheckState();
            renderPerformanceTable();
        };
    });

    // 处理普通项勾选
    document.querySelectorAll('.item-check').forEach(ic => {
        ic.onchange = () => {
            if (ic.dataset.group) {
                const groupCheck = document.querySelector(`.group-check[data-group="${ic.dataset.group}"]`);
                const brotherItems = document.querySelectorAll(`.item-check[data-group="${ic.dataset.group}"]`);
                const allBrotherChecked = Array.from(brotherItems).every(i => i.checked);
                if (groupCheck) groupCheck.checked = allBrotherChecked;
            }
            updateAllCheckState();
            renderPerformanceTable();
        };
    });

    // 客观题显示选项勾选
    document.querySelectorAll('#obj-display-dropdown input').forEach(c => {
        c.onchange = () => {
            const checkedCount = document.querySelectorAll('#obj-display-dropdown input:checked').length;
            if (checkedCount === 0) {
                alert('至少勾选一个');
                c.checked = true;
                return;
            }
            renderPerformanceTable();
        };
    });
}

function updateAllCheckState() {
    const allItems = document.querySelectorAll('#display-content-dropdown .item-check');
    const allChecked = Array.from(allItems).every(i => i.checked);
    const allCheck = document.getElementById('all-content-check');
    if (allCheck) allCheck.checked = allChecked;
}

// 2. 维度切换已重构：见上文 initDimensionToggle（三态：题目明细 / 题型明细 / 学生作答），此处不再重复定义

// 3. 搜索与拆分
function initSearchAndSplit() {
    const searchInput = document.getElementById('stu-search-input');
    if (searchInput) {
        searchInput.oninput = () => renderPerformanceTable();
    }
    const splitCheck = document.getElementById('split-mode-check');
    if (splitCheck) {
        splitCheck.onchange = () => renderPerformanceTable();
    }
}

// 5. 主表格渲染 - 双层表头（支持自适应宽度）
// 表格渲染核心函数
function renderPerformanceTable() {
    const head = document.getElementById('perf-table-head');
    const body = document.getElementById('perf-table-body');
    if (!head || !body) return;
    // 学生作答视图下成绩表隐藏，不重复渲染
    if (currentPerfDimension === 'student') return;

    const query = document.getElementById('stu-search-input')?.value.toLowerCase() || '';
    
    // 学生基础数据
    const baseData = [
        { name: '李怡悦', examNum: '12036', eduNum: '-', score: 57, objScore: 27.5, subjScore: 29.5, jointRank: 5, gradeRank: 1, classRank: 1, grade: 'E' },
        { name: '傅彭薄', examNum: '12038', eduNum: '-', score: 53, objScore: 9, subjScore: 44, jointRank: 6, gradeRank: 2, classRank: 2, grade: 'E' },
        { name: '潘夏彤', examNum: '12037', eduNum: '-', score: 50, objScore: 11.5, subjScore: 38.5, jointRank: 7, gradeRank: 3, classRank: 3, grade: 'E' },
        { name: '段问薇', examNum: '12039', eduNum: '-', score: 48.5, objScore: 4, subjScore: 44.5, jointRank: 8, gradeRank: 4, classRank: 4, grade: 'E' }
    ];
    
    // 过滤数据
    let data = baseData.filter(s => s.name.toLowerCase().includes(query));
    
    // 构建表头
    buildTableHeader(head, baseData[0]);
    
    // 构建数据行
    buildTableBody(body, data);
}

// 构建表头
function buildTableHeader(head, sampleData) {
    const cols = displayColumns[currentPerfDimension];
    let h = '<colgroup>';
    h += '<col class="col-name" style="width: 100px;">';
    
    if (cols.examNum) h += '<col class="col-exam-num" style="width: 80px;">';
    if (cols.eduNum) h += '<col class="col-edu-num" style="width: 100px;">';
    h += '<col class="col-total" style="width: 70px;">';
    if (cols.objScore) h += '<col class="col-obj" style="width: 90px;">';
    if (cols.subjScore) h += '<col class="col-subj" style="width: 90px;">';
    if (cols.jointRank) h += '<col class="col-joint-rank" style="width: 80px;">';
    if (cols.gradeRank) h += '<col class="col-year-rank" style="width: 70px;">';
    if (cols.classRank) h += '<col class="col-class-rank" style="width: 70px;">';
    if (cols.grade) h += '<col class="col-level" style="width: 60px;">';
    
    // 题目明细视图:添加题目列
    if (currentPerfDimension === 'question') {
        const questionCount = 6;
        for (let i = 0; i < questionCount * 2; i++) {
            h += '<col class="score-cell" style="width: 40px;">';
        }
    } else {
        // 题型明细视图:添加题型列
        const questionTypes = ['单选题', '多选题', '填空题', '简答题', '计算题'];
        questionTypes.forEach(() => {
            h += '<col class="type-cell" style="width: 80px;">';
        });
    }
    
    h += '</colgroup>';
    
    // 第一行表头
    h += '<thead><tr>';
    h += '<th rowspan="2" class="sticky-col col-name"><div class="th-name-wrapper"><span>姓名</span><label class="th-checkbox-label"><input type="checkbox" id="focus-only-check"> 只看关注</label></div></th>';
    
    if (cols.examNum) h += '<th rowspan="2" class="num-col col-exam-num sortable" data-sort="examNum">考号 <span class="sort-icon">⇅</span></th>';
    if (cols.eduNum) h += '<th rowspan="2" class="num-col col-edu-num sortable" data-sort="eduNum">新教育号 <span class="sort-icon">⇅</span></th>';
    h += '<th rowspan="2" class="num-col col-total sortable" data-sort="score">总分<br>105 <span class="sort-icon">⇅</span></th>';
    if (cols.objScore) h += '<th rowspan="2" class="num-col sortable" data-sort="objScore">客观题得分 <span class="sort-icon">⇅</span></th>';
    if (cols.subjScore) h += '<th rowspan="2" class="num-col sortable" data-sort="subjScore">主观题得分 <span class="sort-icon">⇅</span></th>';
    if (cols.jointRank) h += '<th rowspan="2" class="num-col sortable" data-sort="jointRank">联考排名 <span class="sort-icon">⇅</span></th>';
    if (cols.gradeRank) h += '<th rowspan="2" class="num-col sortable" data-sort="gradeRank">级名 <span class="sort-icon">⇅</span></th>';
    if (cols.classRank) h += '<th rowspan="2" class="num-col sortable" data-sort="classRank">班名 <span class="sort-icon">⇅</span></th>';
    if (cols.grade) h += '<th rowspan="2" class="num-col sortable" data-sort="grade">等级 <span class="sort-icon">⇅</span></th>';
    
    if (currentPerfDimension === 'question') {
        for (let i = 1; i <= 6; i++) {
            h += `<th colspan="2" class="question-col">${i}</th>`;
        }
    } else {
        const questionTypes = ['单选题', '多选题', '填空题', '简答题', '计算题'];
        questionTypes.forEach(type => {
            h += `<th rowspan="2" class="type-col">${type}<br>10</th>`;
        });
    }
    
    h += '</tr>';
    
    // 第二行表头(仅题目明细视图)
    if (currentPerfDimension === 'question') {
        h += '<tr>';
        for (let i = 1; i <= 6; i++) {
            const showOption = objDisplayConfig.showOption;
            const showScore = objDisplayConfig.showScore;
            
            if (showOption) {
                h += `<th class="sub-th">${['A', 'B', 'C', 'D', 'A', '1'][i-1] || ''}</th>`;
            }
            if (showScore) {
                h += `<th class="sub-th">${[2.5, 2.5, 2.5, 2.5, 2.5, 4][i-1] || ''}</th>`;
            }
        }
        h += '</tr>';
    }
    
    h += '</tr></thead>';
    head.innerHTML = h;
}

// 构建数据行
function buildTableBody(body, data) {
    const cols = displayColumns[currentPerfDimension];
    const showOption = objDisplayConfig.showOption;
    const showScore = objDisplayConfig.showScore;
    
    body.innerHTML = data.map(s => {
        let r = '<tr class="clickable-row">';
        // 姓名列：带关注星星
        const isStarred = starredStudents.has(s.name);
        r += `<td class="name-col sticky-col col-name" title="${s.name}"><span class="perf-star ${isStarred ? 'starred' : ''}" data-student="${s.name}" onclick="toggleStar(event, '${s.name}')">★</span>${s.name}</td>`;
        
        if (cols.examNum) r += `<td class="num-col col-exam-num">${s.examNum}</td>`;
        if (cols.eduNum) r += `<td class="num-col col-edu-num">${s.eduNum}</td>`;
        r += `<td class="total-col col-total">${s.score}</td>`;
        if (cols.objScore) r += `<td class="num-col">${s.objScore}</td>`;
        if (cols.subjScore) r += `<td class="num-col">${s.subjScore}</td>`;
        if (cols.jointRank) r += `<td class="num-col">${s.jointRank}</td>`;
        if (cols.gradeRank) r += `<td class="num-col">${s.gradeRank}</td>`;
        if (cols.classRank) r += `<td class="num-col">${s.classRank}</td>`;
        if (cols.grade) r += `<td class="num-col">${s.grade}</td>`;
        
        // 题目明细或题型明细数据
        if (currentPerfDimension === 'question') {
            const answers = [
                [['A', '2.5'], ['A', '0'], ['A', '0'], ['A', '0'], ['A', '2.5'], ['8', '0']],
                [['B', '0'], ['B', '2.5'], ['B', '0'], ['B', '0'], ['B', '0'], ['6', '0']],
                [['B', '0'], ['B', '2.5'], ['C', '2.5'], ['C', '0'], ['D', '0'], ['6', '0']],
                [['-', '0'], ['-', '0'], ['-', '0'], ['-', '0'], ['-', '0'], ['4', '0']]
            ];
            const studentAnswers = answers[data.indexOf(s)] || [];
            
            studentAnswers.forEach(ans => {
                if (showOption) r += `<td class="score-cell" title="选项">${ans[0]}</td>`;
                if (showScore) r += `<td class="score-cell" title="得分">${ans[1]}</td>`;
            });
        } else {
            // 题型明细数据(模拟)
            const typeScores = [
                [5, 4, 7, 10, 10],
                [4, 4, 5, 9, 8],
                [3, 3, 8, 8, 6],
                [2, 2, 0, 0, 0]
            ];
            const scores = typeScores[data.indexOf(s)] || [];
            scores.forEach(score => {
                r += `<td class="type-cell">${score}</td>`;
            });
        }
        
        r += '</tr>';
        return r;
    }).join('');
}

// =========================
// 6. 本次错题模块逻辑 (模拟数据与渲染)
// =========================

const classMistakeData = [
    { id: '1', score: 5, avg: 3.2, rate: 64, count: 12, list: '张三, 李四, 王五, 赵六, 孙七, 周八, 吴九, 郑十, 陈一, 楚二, 卫三, 蒋四' },
    { id: '3', score: 5, avg: 2.5, rate: 50, count: 15, list: '李赫, 赵雨, 王笑天, 杨静云, 周乐心, 丁曼容, 顾伦, 张三, 李四, 孙忆枫, 周乐心, 丁曼容, 张三, 李四, 王五' },
    { id: '12', score: 10, avg: 4.2, rate: 42, count: 20, list: '陈静, 林星, 马腾, 陆飞, 贺兰, 欧阳, 诸葛, 司马, 夏侯, 尉迟, 独孤, 南宫, 东方, 西门, 上官, 皇甫, 澹台, 公孙, 轩辕, 封腾' },
    { id: '15', score: 15, avg: 8.5, rate: 56, count: 14, list: '王大锤, 刘华强, 封不觉, 叶修, 韩文清, 黄少天, 喻文州, 王杰希, 肖时钦, 楚云秀, 苏沐橙, 江波涛, 周泽楷, 孙翔' }
];

const studentMistakeData = [
    { name: '赵雨', eduNum: 'EDU1001', className: '1班', score: 27, rate: 45, wrongNos: '一、2, 七、20, 三、5, 四、11' },
    { name: '李赫', eduNum: 'EDU1002', className: '1班', score: 42, rate: 70, wrongNos: '二、3, 五、14' },
    { name: '王笑天', eduNum: 'EDU1003', className: '2班', score: 31, rate: 52, wrongNos: '一、2, 三、5, 六、18' },
    { name: '孙忆枫', eduNum: 'EDU1004', className: '2班', score: 39, rate: 65, wrongNos: '三、5, 八、21' },
    { name: '周乐心', eduNum: 'EDU1005', className: '3班', score: 23, rate: 38, wrongNos: '一、2, 七、20, 九、24' },
    { name: '丁曼容', eduNum: 'EDU1006', className: '3班', score: 29, rate: 48, wrongNos: '二、3, 四、11, 五、14' },
    { name: '顾伦', eduNum: 'EDU1012', className: '1班', score: 56, rate: 93, wrongNos: '-' }
];

function initMistakesTabs() {
    const tabs = document.querySelectorAll('#mistake-sub-tabs .tab-item');
    const contentMap = {
        'class': 'class-mistake-content',
        'student': 'student-mistake-content'
    };

    tabs.forEach(tab => {
        tab.onclick = () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const target = tab.dataset.mistakeTab;
            Object.values(contentMap).forEach(id => {
                const el = document.getElementById(id);
                if (el) el.style.display = 'none';
            });
            const activeEl = document.getElementById(contentMap[target]);
            if (activeEl) activeEl.style.display = 'block';

            if (target === 'class') renderClassMistakesTable();
            if (target === 'student') renderStudentMistakesTable();
        };
    });
    
    // 初始化得分率区间筛选
    initRateRangeFilter();
}

// 得分率区间筛选
let rateRangeFilter = { min: 0, max: 60 };

function initRateRangeFilter() {
    const minInput = document.querySelector('.rate-min');
    const maxInput = document.querySelector('.rate-max');
    
    if (minInput) {
        minInput.addEventListener('input', (e) => {
            rateRangeFilter.min = parseInt(e.target.value) || 0;
            renderClassMistakesTable();
        });
    }
    
    if (maxInput) {
        maxInput.addEventListener('input', (e) => {
            rateRangeFilter.max = parseInt(e.target.value) || 100;
            renderClassMistakesTable();
        });
    }
}

function renderClassMistakesTable() {
    const cards = document.getElementById('class-mistake-cards');
    if (!cards) return;
    
    // 根据得分率区间筛选数据
    const filteredData = classMistakeData.filter(d => 
        d.rate >= rateRangeFilter.min && d.rate <= rateRangeFilter.max
    );
    
    if (filteredData.length === 0) {
        cards.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--text-muted);">暂无符合条件的错题数据</div>';
        return;
    }
    
    cards.innerHTML = filteredData.map(d => `
        <article class="mistake-card">
            <div class="mistake-card-head">
                <span class="mistake-card-tag">一、${d.id}</span>
            </div>
            <div class="mistake-card-body">
                <p>本小题没有题干，您可以点击此处来查看本小题的答案和解析。</p>
                <div class="mistake-card-options">
                    <span>A. 选项占位</span>
                    <span>B. 选项占位</span>
                    <span>C. 选项占位</span>
                    <span>D. 选项占位</span>
                </div>
            </div>
            <div class="mistake-card-footer">
                <div class="mistake-card-stats">班级得分率: ${d.rate}% 年级得分率: ${Math.max(0, d.rate - 6)}%</div>
                <div class="mistake-card-actions">
                    <button class="btn btn-outline">${IC.chart} 数据分析</button>
                    <button class="btn btn-outline">${IC.repeat} 添加重练</button>
                    <button class="btn btn-outline">${IC.plusSq} 添加类题</button>
                </div>
            </div>
        </article>
    `).join('');
}

function renderStudentMistakesTable() {
    const body = document.getElementById('student-mistake-body');
    if (!body) return;
    body.innerHTML = studentMistakeData.map(s => `
        <tr>
            <td>${s.name}</td>
            <td>${s.eduNum}</td>
            <td>${s.className}</td>
            <td>${s.score}</td>
            <td style="color: ${getMasteryColor(s.rate)}">${s.rate}%</td>
            <td class="mistake-no-col">${s.wrongNos}</td>
        </tr>
    `).join('');
}

// ========================
// 班级对比模块
// ========================

const classComparisonData = {
    classes: ['1班', '2班', '年级'],
    metrics: {
        '1班': { actualCount: 29, absentCount: 0, maxScore: 696.5, avgScore: 539.5, avgRate: 62.3 },
        '2班': { actualCount: 30, absentCount: 0, maxScore: 650.7, avgScore: 513.5, avgRate: 59.1 },
        '年级': { actualCount: 59, absentCount: 0, maxScore: 696.5, avgScore: 521.2, avgRate: 59.1 }
    }
};

let currentComparisonClass = '1班';
let comparisonCharts = [];

function initComparisonModule() {
    renderComparisonContent();
    initCapsuleToggles();
    bindStatsControls();
    bindBandControls();
}

// 胶囊按钮切换
function initCapsuleToggles() {
    document.querySelectorAll('.capsule-toggle').forEach(toggle => {
        const buttons = toggle.querySelectorAll('.capsule-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // 这里可以添加切换视图的逻辑
                const viewType = btn.dataset.view;
                const section = toggle.closest('.card-box');
                console.log(`切换到${viewType}视图`);
                // TODO: 根据viewType切换表格/图表显示
            });
        });
    });
}

function renderComparisonContent() {
    renderClassStatsComparison();
    // 原 renderClassMistakeComparison()（2.班级题目得分）已取消：逐题班际对比迁入年级报告模块 3「各班小题成绩对比」（PRD GR-15）
    renderClassScoreDistribution();
    renderClassWrongDistribution();
}

/* 1.班级成绩 视图状态：「表格 / 柱状图」胶囊切换，表格与柱状图二选一显示 */
const statsView = { rows: [], view: 'table', chart: null };

// 班级成绩柱状图：横轴 = 指标（平均分 / 得分率 / 优秀率 / 良好率 / 及格率 / 低分率），同指标一组、组内按班分柱
function classStatsChartOption(rows) {
    const metrics = [
        { key: 'avg', name: '平均分', unit: ' 分' },
        { key: 'rate', name: '得分率', unit: '%' },
        { key: 'excelRate', name: '优秀率', unit: '%' },
        { key: 'goodRate', name: '良好率', unit: '%' },
        { key: 'passRate', name: '及格率', unit: '%' },
        { key: 'lowRate', name: '低分率', unit: '%' }
    ];
    return {
        color: ['#909399', '#2468f2', '#15b79e', '#f59e0b'],
        tooltip: {
            trigger: 'axis', axisPointer: { type: 'shadow' },
            formatter: params => {
                if (!params || !params.length) return '';
                const unit = metrics[params[0].dataIndex].unit;
                return params[0].axisValue + '<br/>' + params.map(p => p.marker + p.seriesName + '：<b>' + p.value + '</b>' + unit).join('<br/>');
            }
        },
        legend: { top: 0, left: 'center', itemWidth: 12, itemHeight: 8, itemGap: 16, textStyle: { fontSize: 12, color: '#606266' } },
        grid: { left: 6, right: 12, top: 36, bottom: 2, containLabel: true },
        xAxis: { type: 'category', data: metrics.map(m => m.name), axisTick: { alignWithLabel: true }, axisLabel: { interval: 0, fontSize: 12, color: '#606266' } },
        yAxis: { type: 'value', axisLabel: { fontSize: 11, color: '#909399' }, splitLine: { lineStyle: { color: '#eef1f5' } } },
        series: rows.map(r => ({
            name: r.cls, type: 'bar', barMaxWidth: 18, barGap: '12%',
            itemStyle: { borderRadius: [2, 2, 0, 0] },
            emphasis: { focus: 'series' },
            data: metrics.map(m => typeof r[m.key] === 'number' ? r[m.key] : 0)
        }))
    };
}

function paintStatsChart() {
    const chartEl = document.getElementById('class-stats-comparison-chart');
    if (!chartEl) return;
    if (typeof echarts === 'undefined') {
        chartEl.innerHTML = '<div class="band-chart-empty">图表组件加载中，请稍后切换查看</div>';
        return;
    }
    if (!statsView.chart) statsView.chart = echarts.init(chartEl);
    statsView.chart.setOption(classStatsChartOption(statsView.rows), true);
    statsView.chart.resize();
}

function renderStatsView() {
    const container = document.getElementById('class-stats-comparison');
    const chartEl = document.getElementById('class-stats-comparison-chart');
    if (container) {
        let html = `<table class="comparison-table" style="width: 100%; font-size: 13px;">
        <thead>
            <tr>
                <th rowspan="2">班级</th>
                <th rowspan="2">实考人数</th>
                <th rowspan="2">缺考人数</th>
                <th rowspan="2">最高分</th>
                <th rowspan="2">离均差</th>
                <th rowspan="2">最低分</th>
                <th colspan="3">平均分</th>
                <th colspan="2">优秀[90%-100%]</th>
                <th colspan="2">良好[80%-90%)</th>
                <th colspan="2">合格[60%-80%)</th>
                <th colspan="2">低分[0%-30%)</th>
                <th rowspan="2">标准差</th>
                <th rowspan="2">T分数</th>
            </tr>
            <tr>
                <th>平均分</th><th>得分率</th><th>排名</th>
                <th>优秀人数</th><th>优秀率</th>
                <th>良好人数</th><th>良好率</th>
                <th>及格人数</th><th>及格率</th>
                <th>低分人数</th><th>低分率</th>
            </tr>
        </thead><tbody>`;

        statsView.rows.forEach(d => {
            html += `<tr>
            <td><strong>${d.cls}</strong></td>
            <td>${d.actual}</td><td>${d.absent}</td><td>${d.max}</td>
            <td>${d.diff === '' ? '' : d.diff}</td><td>${d.min}</td>
            <td style="color: var(--primary-color); font-weight: 600;">${d.avg}</td>
            <td>${d.rate}</td><td>${d.rank === '' ? '' : d.rank}</td>
            <td>${d.excelNum}</td><td>${d.excelRate}</td>
            <td>${d.goodNum}</td><td>${d.goodRate}</td>
            <td>${d.passNum}</td><td>${d.passRate}</td>
            <td>${d.lowNum}</td><td>${d.lowRate}</td>
            <td>${d.std}</td><td>${d.tScore}</td>
        </tr>`;
        });

        html += `</tbody></table>`;
        container.innerHTML = html;
        container.style.display = statsView.view === 'bar' ? 'none' : '';
    }
    if (!chartEl) return;
    chartEl.style.display = statsView.view === 'bar' ? '' : 'none';
    if (statsView.view === 'bar') paintStatsChart();
}

function renderClassStatsComparison() {
    // 班级成绩数据（按截图）
    statsView.rows = [
        { cls: '年级', actual: 10, absent: 0, max: 69, diff: '', min: 50, avg: 61.8, rate: 61.8, rank: '', excelNum: 0, excelRate: 0, goodNum: 0, goodRate: 0, passNum: 8, passRate: 80, lowNum: 0, lowRate: 0, std: 6.3, tScore: 53.3 },
        { cls: '1班', actual: 5, absent: 0, max: 63, diff: -4.2, min: 50, avg: 57.6, rate: 57.6, rank: 2, excelNum: 0, excelRate: 0, goodNum: 0, goodRate: 0, passNum: 3, passRate: 60, lowNum: 0, lowRate: 0, std: 6.2, tScore: 43.7 },
        { cls: '2班', actual: 5, absent: 0, max: 69, diff: 4.2, min: 63, avg: 66, rate: 66, rank: 1, excelNum: 0, excelRate: 0, goodNum: 0, goodRate: 0, passNum: 5, passRate: 100, lowNum: 0, lowRate: 0, std: 2.5, tScore: 56.3 }
    ];
    renderStatsView();
}

// 班级成绩卡片操作绑定：表格 / 柱状图 胶囊切换 + 窗口缩放重绘
function bindStatsControls() {
    const tableEl = document.getElementById('class-stats-comparison');
    const card = tableEl ? tableEl.closest('.card-box') : null;
    const toggle = card ? card.querySelector('.capsule-toggle') : null;
    if (toggle) {
        toggle.querySelectorAll('.capsule-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                statsView.view = btn.dataset.view === 'bar' ? 'bar' : 'table';
                renderStatsView();
            });
        });
    }
    window.addEventListener('resize', () => {
        if (statsView.view === 'bar' && statsView.chart) statsView.chart.resize();
    });
}

// 分段对比表通用渲染：bands = 分段表头数组，rows = { cls, total, counts[] }，showPct = 是否显示「比例」列
function renderBandTable(container, bands, rows, showPct) {
    const span = showPct ? 2 : 1;
    const head1 = bands.map(b => `<th colspan="${span}">${b.label}</th>`).join('');
    const head2 = bands.map(() => showPct ? '<th>人数</th><th>比例</th>' : '<th>人数</th>').join('');
    const body = rows.map(r => {
        const cells = r.counts.map(n => {
            if (!showPct) return `<td class="band-cnt">${n}</td>`;
            const pct = (n / r.total * 100).toFixed(1);
            return `<td class="band-cnt">${n}</td><td class="band-pct">${pct}%</td>`;
        }).join('');
        return `<tr><td>${r.cls}</td>${cells}</tr>`;
    }).join('');
    container.innerHTML = `<table class="comparison-table band-table${showPct ? '' : ' no-pct'}" style="width: 100%; font-size: 13px;">
        <thead>
            <tr>
                <th rowspan="2">班级</th>
                ${head1}
            </tr>
            <tr>
                ${head2}
            </tr>
        </thead>
        <tbody>
            ${body}
        </tbody>
    </table>`;
}

/* 分段对比两表状态：默认勾选「显示比例」→ 表格逐段给出「人数 + 比例」两列，取消勾选只留「人数」列；
   两张卡片均支持「表格 / 柱状图」切换（柱状图容器 class-score-distribution-chart / class-wrong-distribution-chart） */
const bandViews = {
    score: { bands: [], rows: [], showPct: true, view: 'table', chart: null },
    rank: { bands: [], rows: [], showPct: true, view: 'table', chart: null }
};

// 分段柱状图（成绩分段 / 排名分段共用）：横轴 = 分段，同一分段一组柱、组内每班一柱，柱高 = 该班落在该分段的人数
function bandChartOption(st) {
    return {
        color: ['#2468f2', '#15b79e', '#f59e0b'],
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: v => v + ' 人' },
        legend: { top: 0, left: 'center', itemWidth: 12, itemHeight: 8, itemGap: 16, textStyle: { fontSize: 12, color: '#606266' } },
        grid: { left: 6, right: 12, top: 36, bottom: 2, containLabel: true },
        xAxis: {
            type: 'category', data: st.bands.map(b => b.label), axisTick: { alignWithLabel: true },
            axisLabel: { interval: 0, fontSize: 11, color: '#606266', rotate: st.bands.length > 10 ? 32 : 0 }
        },
        yAxis: {
            type: 'value', name: '人数', minInterval: 1,
            nameTextStyle: { fontSize: 11, color: '#909399' },
            axisLabel: { fontSize: 11, color: '#909399' },
            splitLine: { lineStyle: { color: '#eef1f5' } }
        },
        series: st.rows.map(r => ({
            name: r.cls, type: 'bar', barMaxWidth: 14, barGap: '12%',
            itemStyle: { borderRadius: [2, 2, 0, 0] },
            emphasis: { focus: 'series' },
            data: r.counts
        }))
    };
}

const bandChartIds = { score: 'class-score-distribution-chart', rank: 'class-wrong-distribution-chart' };

function paintBandChart(key) {
    const st = bandViews[key];
    const chartEl = document.getElementById(bandChartIds[key]);
    if (!st || !chartEl) return;
    if (typeof echarts === 'undefined') {
        chartEl.innerHTML = '<div class="band-chart-empty">图表组件加载中，请稍后切换查看</div>';
        return;
    }
    if (!st.chart) st.chart = echarts.init(chartEl);
    st.chart.setOption(bandChartOption(st), true);
    st.chart.resize();
}

function renderScoreBandView() {
    const st = bandViews.score;
    const tableEl = document.getElementById('class-score-distribution');
    const chartEl = document.getElementById('class-score-distribution-chart');
    if (tableEl) {
        renderBandTable(tableEl, st.bands, st.rows, st.showPct);
        tableEl.style.display = st.view === 'bar' ? 'none' : '';
    }
    if (!chartEl) return;
    chartEl.style.display = st.view === 'bar' ? '' : 'none';
    if (st.view === 'bar') paintBandChart('score');
}

function renderClassScoreDistribution() {
    const st = bandViews.score;
    // 每 10 分一段，从高分到低分覆盖 0–105 全部区间；最高段 [100,105] 含满分上限（满分与三份报告统一为 105）
    const full = 105, step = 10;
    const bands = [];
    const topLo = Math.floor((full - 1) / step) * step;
    bands.push({ label: `[${topLo},${full}]` });
    for (let hi = topLo; hi > 0; hi -= step) {
        const lo = Math.max(0, hi - step);
        bands.push({ label: `[${lo},${hi})` });
    }
    // counts 按分段从高到低给出人数，未列出的低分段记 0
    const rows = [
        { cls: '1班', total: 29, counts: [3, 5, 10, 7, 2, 1, 1] },
        { cls: '2班', total: 30, counts: [2, 4, 11, 9, 2, 1, 1] },
        { cls: '3班', total: 29, counts: [1, 4, 12, 8, 3, 1] }
    ].map(r => ({ cls: r.cls, total: r.total, counts: bands.map((_, i) => r.counts[i] || 0) }));
    st.bands = bands; st.rows = rows;
    renderScoreBandView();
}

function renderClassWrongDistribution() {
    const st = bandViews.rank;
    // 默认每 10 名一段，从第 1 名连续排到年级末名（当前原型年级实考 88 人），区间无缺口
    const totalRank = 88, step = 10;
    const bands = [];
    for (let lo = 1; lo <= totalRank; lo += step) {
        bands.push({ label: `${lo}-${Math.min(lo + step - 1, totalRank)}名` });
    }
    const rows = [
        { cls: '1班', total: 29, counts: [4, 4, 4, 3, 3, 3, 3, 3, 2] },
        { cls: '2班', total: 30, counts: [4, 3, 4, 4, 3, 4, 3, 3, 2] },
        { cls: '3班', total: 29, counts: [2, 3, 2, 3, 4, 3, 4, 4, 4] }
    ];
    st.bands = bands; st.rows = rows;
    renderRankBandView();
}

function renderRankBandView() {
    const st = bandViews.rank;
    const tableEl = document.getElementById('class-wrong-distribution');
    const chartEl = document.getElementById('class-wrong-distribution-chart');
    if (tableEl) {
        renderBandTable(tableEl, st.bands, st.rows, st.showPct);
        tableEl.style.display = st.view === 'bar' ? 'none' : '';
    }
    if (!chartEl) return;
    chartEl.style.display = st.view === 'bar' ? '' : 'none';
    if (st.view === 'bar') paintBandChart('rank');
}

// 分段两表的操作绑定：显示比例复选框（默认勾选，联动表格比例列）+ 两张卡片的 表格 / 柱状图 切换
function bindBandControls() {
    const scorePct = document.getElementById('score-pct-toggle');
    if (scorePct) {
        bandViews.score.showPct = scorePct.checked;
        scorePct.addEventListener('change', () => {
            bandViews.score.showPct = scorePct.checked;
            renderScoreBandView();
        });
    }
    const rankPct = document.getElementById('rank-pct-toggle');
    if (rankPct) {
        bandViews.rank.showPct = rankPct.checked;
        rankPct.addEventListener('change', () => {
            bandViews.rank.showPct = rankPct.checked;
            renderRankBandView();
        });
    }
    const bindToggle = (tableId, key, render) => {
        const tableEl = document.getElementById(tableId);
        const card = tableEl ? tableEl.closest('.card-box') : null;
        const toggle = card ? card.querySelector('.capsule-toggle') : null;
        if (!toggle) return;
        toggle.querySelectorAll('.capsule-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                bandViews[key].view = btn.dataset.view === 'bar' ? 'bar' : 'table';
                render();
            });
        });
    };
    bindToggle('class-score-distribution', 'score', renderScoreBandView);
    bindToggle('class-wrong-distribution', 'rank', renderRankBandView);
    window.addEventListener('resize', () => {
        ['score', 'rank'].forEach(key => {
            const st = bandViews[key];
            if (st.view === 'bar' && st.chart) st.chart.resize();
        });
    });
}

// ============================================================
// 6. 知识图谱关系升级（3.0 原型）
//    说明：以下知识关系 / 证据 / 题目均为模拟教研标注数据，
//    暂未接入真实题库与作答数据。
//    证据状态 evidence：
//      exam    = 本次作业有独立考查（有作答证据）
//      none    = 暂无作答证据（待诊断；代表"未知"，不代表"未掌握"）
// ============================================================

// ---------- 6.1 关联知识点池（本次未考查的图谱扩展节点） ----------
const KP_RELATION_NODES = {
    'F-set-concept':  { name: '集合的概念',               evidence: 'none' },
    'F-func-domain':  { name: '函数的概念与定义域',       evidence: 'none' },
    'F-sym-domain':   { name: '定义域关于原点对称的判定', evidence: 'none' },
    'F-fx-compare':   { name: 'f(-x) 与 f(x) 的计算比较', evidence: 'none' },
    'F-angle-radian': { name: '任意角与弧度制',           evidence: 'none' },
    'F-unit-circle':  { name: '单位圆与三角函数定义',     evidence: 'none' },
    'C-mono-parity':  { name: '单调性与奇偶性概念辨析',   evidence: 'none', kind: 'confuse' },
    'N-set-ops':      { name: '集合的运算',               evidence: 'exam',    rate: 78, questions: '2' },
    'N-parity-param': { name: '利用奇偶性求参数',         evidence: 'none' },
    'N-parity-ineq':  { name: '利用奇偶性解不等式',       evidence: 'none' },
    'N-asinox':       { name: '函数 y=Asin(ωx+φ) 的图象', evidence: 'none', unlearned: true },
    'N-identity':     { name: '三角恒等变换',             evidence: 'none', unlearned: true },
};

// ---------- 6.2 知识点关系（模拟教研标注） ----------
// prev = 前序（前置 → 当前）；next = 后序（当前 → 后续）；confuse = 易混淆
const KP_RELATIONS = {
    '1-1':   { prev: ['F-set-concept'], next: ['N-set-ops'], confuse: [] },
    '1-1-1': { prev: ['F-set-concept'], next: ['N-set-ops'], confuse: [] },
    '2-1':   { prev: ['F-func-domain'], next: ['2-2'],       confuse: [] },
    '2-2':   { prev: ['F-func-domain', 'F-sym-domain', 'F-fx-compare'], next: ['N-parity-param', 'N-parity-ineq'], confuse: ['C-mono-parity'] },
    '3':     { prev: ['F-angle-radian', 'F-unit-circle'], next: ['N-asinox', 'N-identity'], confuse: [] },
};

// ---------- 6.3 学生分组证据（四类处理路径，模拟数据） ----------
const KP_STUDENT_GROUPS = {
    '2-2': {
        diag:  { students: ['赵雨', '张三', '周乐心', '傅彭薄'], reason: '当前失分，且前置「定义域关于原点对称」等暂无作答证据，先诊断再决定' },
        solid: { students: ['杨静云', '王五', '李四', '潘夏彤'], reason: '前置暂无证据，重点巩固奇偶性判定本身' },
        next:  { students: ['顾伦', '李赫', '孙忆枫', '王泽'], reason: '本知识点表现稳定，可安排「利用奇偶性求参数」应用' },
    },
    '3': {
        diag:  { students: ['赵雨', '丁曼容', '张三', '周乐心'], reason: '当前失分，且前置「单位圆与三角函数定义」暂无作答证据' },
        solid: { students: ['李四', '王笑天', '傅彭薄', '段问薇', '潘夏彤'], reason: '前置暂无证据，重点巩固三角函数定义与同角关系' },
        next:  { students: ['顾伦', '李赫', '孙忆枫', '王泽'], reason: '本次表现稳定；后续内容未学，仅随堂衔接' },
    },
    '1-1-1': {
        diag:  { students: [], reason: '前置「集合的概念」暂无作答证据，无需前置诊断' },
        solid: { students: ['陈静', '赵雨', '张三', '周乐心', '丁曼容'], reason: '列举法与描述法转换得分率 45%，理解性错误居多，需同点巩固' },
        next:  { students: ['李赫', '顾伦'], reason: '本次表现稳定，可尝试「集合的运算」综合应用' },
    },
};

// ---------- 6.4 分目的加练题库（模拟） ----------
function dq(id, type, diff, minutes, stem, purpose, reason) {
    return { id, type, diff, minutes, stem, purpose, reason };
}
const DRILL_BANK = {
    diag: { // 前置诊断：针对"暂无作答证据"的前置
        'F-sym-domain':  [dq('D-01', '单选题', '基础', 3, '函数 f(x)=√(x²-1) 的定义域是否关于原点对称？请说明判断依据。', '检查「定义域关于原点对称」的理解', '奇偶性判定的前置条件，本次无独立考查记录')],
        'F-fx-compare':  [dq('D-02', '填空题', '基础', 4, '已知 f(x)=x³+mx，计算 f(-x) 并与 f(x) 比较，写出你依据的判定步骤。', '检查 f(-x) 与 f(x) 的计算比较', '奇偶性判定的直接前置操作，暂无作答证据')],
        'F-unit-circle': [dq('D-03', '单选题', '基础', 3, '角 α 终边经过点 P(-1/2, √3/2)，则 sinα·cosα = ?', '检查单位圆与三角函数定义', '第7、8题共同前置，暂无作答证据')],
    },
    confuse: { // 概念辨析
        '2-2': [dq('C-01', '单选题', '中档', 4, '下列说法正确的是：A. 奇函数一定单调；B. 偶函数图象一定过原点；C. 奇函数图象关于原点对称；D. 单调函数必为奇或偶函数。', '辨析「单调性与奇偶性」概念', '本次第4、12题失分以概念混淆为主')],
    },
    solid: { // 同点巩固：当前知识点类题
        '2-2': [
            dq('S-21', '单选题', '中档', 4, '判断函数 f(x)=x³+sinx 的奇偶性，并说明理由。', '巩固奇偶性判定（定义法）', '当前得分率 58%，前置尚可的学生优先练判定本身'),
            dq('S-22', '解答题', '中档', 6, '已知奇函数 f(x) 在区间 [1,4] 上单调递减，比较 f(-2) 与 f(-3) 的大小。', '巩固奇偶性与单调性综合应用', '第4、12题失分集中在概念混淆与综合应用'),
        ],
        '3': [
            dq('S-31', '单选题', '基础', 3, '已知 sinα=1/3 且 α∈(π/2, π)，则 cosα = ?', '巩固同角三角函数关系', '三角函数本次得分率 40%，先补基础计算'),
            dq('S-32', '解答题', '中档', 8, '已知 tanα=2，求 (sinα+cosα)/(sinα-cosα) 的值。', '巩固同角关系与齐次式计算', '第7、8题失分集中于定义与同角变换'),
        ],
        '1-1-1': [dq('S-11', '单选题', '基础', 3, '用描述法表示集合：大于 1 且小于 5 的全体实数。', '巩固列举法与描述法转换', '当前得分率 45%，理解性错误居多')],
    },
    next: { // 后续应用：当前掌握稳定后的迁移
        '2-2': [dq('N-21', '解答题', '中档', 8, '已知 f(x) 是奇函数，当 x>0 时 f(x)=x²+1，求 x<0 时 f(x) 的解析式。', '检查「利用奇偶性求解析式」的迁移应用', '奇偶性判定掌握稳定后的后续应用')],
        '2-1': [dq('N-11', '解答题', '中档', 7, '已知 f(x)=x³-ax 在 R 上单调递增，求 a 的取值范围。', '单调性与参数综合应用', '函数单调性掌握稳定（88%），可安排综合应用')],
    },
    retest: { // 复测：换情境新题，用于验证掌握
        '2-2': [dq('R-21', '单选题', '中档', 4, '（复测·换情境）判断函数 f(x)=x|x| 的奇偶性并说明理由。', '复测：奇偶性判定（换情境新题）', '原题订正只记「订正完成」，不计为掌握，需换情境新题验证')],
        '3':   [dq('R-31', '填空题', '基础', 3, '（复测·换情境）已知 cosα=-1/2，α∈(π, 3π/2)，则 sinα = ?', '复测：三角函数定义与同角关系', '补练完成后验证，通过方可进入后续衔接')],
    },
};

const PURPOSE_META = {
    diag:    { label: '前置诊断', color: '#fa8c16', desc: '前置暂无证据 → 用少量小题判断是否需要补基础' },
    confuse: { label: '概念辨析', color: '#eb2f96', desc: '易混淆概念 → 成对对比练习' },
    solid:   { label: '同点巩固', color: '#2468f2', desc: '当前偏弱 → 巩固当前知识本身' },
    next:    { label: '后续应用', color: '#52c41a', desc: '当前表现稳定 → 检查迁移、适度提高' },
    retest:  { label: '复测验证', color: '#9254de', desc: '补练完成后 → 同目标、换情境新题验证掌握' },
};

// ---------- 6.5 关系解析 ----------
function parentOfKp(id) {
    const parts = String(id).split('-');
    return parts.length > 1 ? parts.slice(0, -1).join('-') : null;
}

function resolveRelNode(rid) {
    const kp = knowledgeData.find(k => k.id === rid);
    if (kp) return { rid, name: kp.name, kind: 'exam', evidence: 'exam', rate: kp.rate, level: kp.level, questions: kp.questions };
    const def = KP_RELATION_NODES[rid];
    if (def) return {
        rid, name: def.name,
        kind: def.kind || (def.evidence === 'exam' ? 'exam' : 'ext'),
        evidence: def.evidence, rate: def.rate,
        examName: def.examName, questions: def.questions, unlearned: def.unlearned,
    };
    return null;
}

function relationsFor(kpId) {
    if (KP_RELATIONS[kpId]) {
        const r = KP_RELATIONS[kpId];
        return { prev: r.prev.slice(), next: r.next.slice(), confuse: r.confuse.slice(), aggregated: false };
    }
    // 一 / 二级知识点：聚合子孙关系（剔除模块内自关联）
    const prev = new Set(), next = new Set(), confuse = new Set();
    knowledgeData.forEach(k => {
        if (k.id === kpId || !String(k.id).startsWith(kpId + '-')) return;
        const r = KP_RELATIONS[k.id];
        if (!r) return;
        r.prev.forEach(x => { if (!String(x).startsWith(kpId + '-') && x !== kpId) prev.add(x); });
        r.next.forEach(x => { if (!String(x).startsWith(kpId + '-') && x !== kpId) next.add(x); });
        r.confuse.forEach(x => confuse.add(x));
    });
    if (!prev.size && !next.size && !confuse.size) return null;
    return { prev: [...prev], next: [...next], confuse: [...confuse], aggregated: true };
}

function relCountFor(kpId) {
    const r = relationsFor(kpId);
    return r ? { prev: r.prev.length, next: r.next.length, confuse: r.confuse.length } : null;
}

function renderRelDiagCell(kpId) {
    const c = relCountFor(kpId);
    if (!c) return '<span class="rel-none">—</span>';
    const tip = `前序 ${c.prev} · 后序 ${c.next}` + (c.confuse ? ` · 易混淆 ${c.confuse}` : '');
    return `<button type="button" class="rel-diag-btn" title="${tip}" onclick="openDiagModal('${kpId}')">${IC.link} 关联诊断<span class="rel-diag-sub">前${c.prev}·后${c.next}</span></button>`;
}

function evBadgeHtml(node) {
    if (node.evidence === 'exam') return '<span class="ev-badge ev-exam">本次考查</span>';
    if (node.unlearned) return '<span class="ev-badge ev-unlearned">未学·仅衔接</span>';
    return '<span class="ev-badge ev-none">待诊断</span>';
}

function evDetailHtml(node) {
    if (node.evidence === 'exam') return `本次得分率 <b style="color:${getMasteryColor(node.rate)}">${node.rate}%</b>${node.questions ? ` · 题${node.questions}` : ''}`;
    if (node.unlearned) return '教学进度未学，只做课堂衔接预告，不建议加练';
    return '暂无作答证据 —— 代表"未知"，不代表未掌握';
}

// ---------- 6.6 关联诊断弹窗 ----------
let diagModalKpId = null;

function openDiagModal(kpId, focusRelId) {
    const kp = knowledgeData.find(k => k.id === kpId);
    if (!kp) return;
    diagModalKpId = kpId;
    closeDrillModal();
    closeBasketDrawer(); // 诊断抽屉与题篮抽屉互斥，避免重叠遮挡
    const rel = relationsFor(kpId);
    const tier = getMasteryTier(kp.rate);
    const levelNames = { 1: '一级知识点', 2: '二级知识点', 3: '三级知识点' };

    let html = `
    <div class="diag-kp-head">
        <div class="diag-kp-title">
            <span class="diag-level-badge">${levelNames[kp.level] || ''}</span>
            <span class="diag-kp-name">${kp.name}</span>
        </div>
        <div class="diag-kp-evidence">
            <span>本次证据：题${kp.questions}</span>
            <span>班级得分率 <b style="color:${tier.color}">${kp.rate}%（${tier.name}）</b></span>
            <span>未掌握 <b>${kp.weakCount || 0}</b> 人</span>
        </div>
    </div>`;

    if (!rel) {
        html += '<div class="diag-empty">该知识点暂无经教研标注的前序 / 后序关系（原型模拟数据）。</div>';
    } else {
        if (rel.aggregated) html += '<div class="diag-agg-note">以下关联由子知识点关系汇总而来（一 / 二级知识点聚合展示）。</div>';

        html += `<div class="diag-section"><div class="diag-sec-title">前序（前置知识） · ${rel.prev.length}</div>`;
        if (!rel.prev.length) html += '<div class="diag-empty">暂无前置关联</div>';
        rel.prev.forEach(rid => { html += diagRelRow(rid, 'prev', kp); });
        html += '</div>';

        if (rel.confuse.length) {
            html += `<div class="diag-section"><div class="diag-sec-title">易混淆关联 · ${rel.confuse.length}</div>`;
            rel.confuse.forEach(rid => { html += diagRelRow(rid, 'confuse', kp); });
            html += '</div>';
        }

        html += `<div class="diag-section"><div class="diag-sec-title">后序（后续知识） · ${rel.next.length}</div>`;
        if (!rel.next.length) html += '<div class="diag-empty">暂无后续关联</div>';
        rel.next.forEach(rid => { html += diagRelRow(rid, 'next', kp); });
        html += '</div>';

        html += buildDiagGroups(kpId);
    }

    html += '<div class="diag-redline"><b>判断边界：</b>综合题失分 ≠ 所有关联知识点薄弱；班级均值偏低 ≠ 人人有问题；无证据 = 未知，需先诊断。数据为原型模拟。</div>';
    html += `<div class="diag-foot">
        <button type="button" class="btn btn-outline" onclick="closeDiagModal()">关闭</button>
        ${rel ? `<button type="button" class="primary-btn" onclick="openDrillModal('${kpId}')">生成分目的加练建议</button>` : ''}
    </div>`;

    document.getElementById('diag-modal-title').textContent = `关联诊断 · ${kp.name}`;
    document.getElementById('diag-modal-body').innerHTML = html;
    document.getElementById('diag-modal').classList.add('open'); // 右侧抽屉滑入
    if (focusRelId) {
        const el = document.getElementById('diag-row-' + focusRelId);
        if (el) {
            el.scrollIntoView({ block: 'center' });
            el.classList.add('highlight');
            setTimeout(() => el.classList.remove('highlight'), 2400);
        }
    }
}

function diagRelRow(rid, type, kp) {
    const node = resolveRelNode(rid);
    if (!node) return '';
    const relChip = type === 'prev'
        ? '<span class="rel-chip prev">前置</span>'
        : type === 'next' ? '<span class="rel-chip next">后续</span>' : '<span class="rel-chip confuse">易混淆</span>';
    let actions = '';
    if (type === 'prev') {
        if (node.evidence === 'none' && !node.unlearned) {
            actions = `<button type="button" class="btn btn-outline btn-sm" onclick="openDrillModal('${kp.id}', 'diag', '${rid}')">诊断题预览</button>
                       <button type="button" class="btn btn-outline btn-sm" onclick="quickAddDiag('${kp.id}', '${rid}')">加入前置诊断</button>`;
        } else if (node.evidence === 'exam') {
            actions = `<button type="button" class="btn btn-outline btn-sm" onclick="openDiagModal('${rid}')">查看该知识点诊断</button>`;
        } else {
            actions = '<span class="diag-ok">前置表现尚可，暂无需补练</span>';
        }
    } else if (type === 'next') {
        if (node.unlearned) {
            actions = '<span class="diag-ok">未学内容，仅课堂衔接预告，不布置加练</span>';
        } else if (node.evidence === 'exam') {
            actions = `<button type="button" class="btn btn-outline btn-sm" onclick="openDiagModal('${rid}')">查看该知识点诊断</button>`;
        } else {
            actions = `<span class="diag-ok">当前掌握后再安排</span> <button type="button" class="btn btn-outline btn-sm" onclick="openDrillModal('${kp.id}', 'next')">选后续应用题</button>`;
        }
    } else {
        actions = `<button type="button" class="btn btn-outline btn-sm" onclick="openDrillModal('${kp.id}', 'confuse')">辨析题预览</button>`;
    }
    return `<div class="diag-row" id="diag-row-${rid}">
        <div class="diag-row-main">
            ${relChip}
            <span class="diag-node-name">${node.name}</span>
            ${evBadgeHtml(node)}
            <span class="diag-node-detail">${evDetailHtml(node)}</span>
        </div>
        <div class="diag-row-actions">${actions}</div>
    </div>`;
}

function buildDiagGroups(kpId) {
    const g = KP_STUDENT_GROUPS[kpId];
    if (!g) return '';
    const order = ['diag', 'solid', 'next'];
    let html = '<div class="diag-section"><div class="diag-sec-title">学生分组建议（按知识点作答证据，非总分分层）</div><div class="diag-group-grid">';
    order.forEach(p => {
        const meta = PURPOSE_META[p];
        const grp = g[p];
        const chips = grp.students.length
            ? grp.students.map(s => `<span class="student-chip">${s}</span>`).join('')
            : `<span class="diag-ok">${grp.reason}</span>`;
        const btn = grp.students.length
            ? `<button type="button" class="btn btn-outline btn-sm" onclick="openDrillModal('${kpId}', '${p}')">生成本组加练</button>`
            : '';
        html += `<div class="diag-group-card">
            <div class="diag-group-head"><span class="purpose-badge" style="background:${meta.color}">${meta.label}</span>${btn}</div>
            <div class="diag-group-chips">${chips}</div>
            <div class="diag-group-reason">${grp.reason}</div>
        </div>`;
    });
    html += '</div></div>';
    return html;
}

function closeDiagModal() {
    const m = document.getElementById('diag-modal');
    if (m) m.classList.remove('open'); // 抽屉滑出
}

function quickAddDiag(kpId, rid) {
    const node = resolveRelNode(rid);
    const qs = (DRILL_BANK.diag[rid] || []).map(q => Object.assign({}, q));
    const kp = knowledgeData.find(k => k.id === kpId);
    if (!qs.length) { showToast('该前置暂无诊断题（原型模拟）'); return; }
    const grp = (KP_STUDENT_GROUPS[kpId] || {}).diag;
    addToBasket({ purpose: 'diag', kpId, kpName: kp.name, scope: 'list', students: grp ? grp.students : [], questions: qs, retest: null });
    showToast(`已加入题篮：前置诊断「${node.name}」${qs.length} 题`);
}

// ---------- 6.7 分目的加练弹窗 ----------
let drillModalKpId = null;
let drillQuestionMap = {};
const DRILL_PURPOSE_ORDER = ['diag', 'confuse', 'solid', 'next'];

function drillQuestionsFor(kpId, purpose) {
    if (purpose === 'confuse' || purpose === 'solid' || purpose === 'next') {
        return (DRILL_BANK[purpose][kpId] || []).map(q => Object.assign({}, q));
    }
    const rel = relationsFor(kpId);
    if (!rel) return [];
    const out = [];
    rel.prev.forEach(rid => {
        const node = resolveRelNode(rid);
        if (!node) return;
        if (purpose === 'diag' && node.evidence === 'none' && !node.unlearned) {
            (DRILL_BANK.diag[rid] || []).forEach(q => out.push(Object.assign({}, q, { target: node.name })));
        }
    });
    return out;
}

function openDrillModal(kpId, focusPurpose, focusRelId) {
    const kp = knowledgeData.find(k => k.id === kpId);
    if (!kp) return;
    drillModalKpId = kpId;
    closeDiagModal();
    drillQuestionMap = {};
    let html = '';
    DRILL_PURPOSE_ORDER.forEach(p => {
        const qs = drillQuestionsFor(kpId, p);
        if (!qs.length) return;
        const meta = PURPOSE_META[p];
        const grp = (KP_STUDENT_GROUPS[kpId] || {})[p];
        const students = grp && grp.students.length ? grp.students : [];
        const scopeDefault = students.length ? 'list' : 'all';
        qs.forEach(q => { drillQuestionMap[q.id] = q; });
        const warn = (p === 'next' && kp.rate < 80)
            ? `<span class="drill-warn">当前得分率 ${kp.rate}%，建议先完成同点巩固</span>` : '';
        html += `<div class="drill-purpose" data-purpose="${p}">
            <div class="drill-purpose-head">
                <span class="purpose-badge" style="background:${meta.color}">${meta.label}</span>
                <span class="drill-purpose-desc">${meta.desc}</span>
                ${warn}
                <label class="drill-scope">布置范围
                    <select class="drill-scope-select" data-purpose="${p}">
                        <option value="list" ${scopeDefault === 'list' ? 'selected' : ''}>仅名单学生（${students.length}人）</option>
                        <option value="all" ${scopeDefault === 'all' ? 'selected' : ''}>全班共练</option>
                    </select>
                </label>
            </div>
            ${students.length ? `<div class="drill-students">${students.map(s => `<span class="student-chip">${s}</span>`).join('')}</div>` : ''}
            <div class="drill-q-list">`;
        qs.forEach(q => {
            const checked = focusPurpose ? (p === focusPurpose) : (p !== 'next' || kp.rate >= 80);
            const focusNode = focusRelId ? resolveRelNode(focusRelId) : null;
            const hl = focusNode && q.target === focusNode.name ? ' highlight' : '';
            html += `<div class="drill-q${hl}">
                <label class="drill-q-check"><input type="checkbox" data-purpose="${p}" value="${q.id}" ${checked ? 'checked' : ''} aria-label="选用 ${q.id}"></label>
                <div class="drill-q-main">
                    <div class="drill-q-title"><b>${q.id}</b> <span class="drill-q-meta">${q.type} · ${q.diff} · 约 ${q.minutes} 分钟${q.target ? ` · 目标：${q.target}` : ''}</span></div>
                    <div class="drill-q-stem">${q.stem}</div>
                    <div class="drill-q-reason"><span>推荐目的：${q.purpose}</span><span>推荐依据：${q.reason}</span></div>
                </div>
            </div>`;
        });
        html += '</div></div>';
    });
    const retests = DRILL_BANK.retest[kpId] || [];
    if (retests.length) {
        retests.forEach(q => { drillQuestionMap[q.id] = q; });
        html += `<div class="drill-retest">
            <label class="drill-retest-check"><input type="checkbox" id="drill-retest-toggle" checked> 同时生成复测任务（同目标 · 换情境新题）</label>
            <div class="drill-retest-list">${retests.map(q => `<span class="drill-retest-q"><b>${q.id}</b> ${q.type} · ${q.purpose}</span>`).join('')}</div>
            <div class="drill-retest-note">原题重做正确只记「订正完成」，不计为「已掌握」；需复测通过方可进入后续衔接。</div>
        </div>`;
    }
    if (!html) html = '<div class="diag-empty">该知识点暂无可用加练题（原型模拟数据）。</div>';
    document.getElementById('drill-modal-title').textContent = `分目的加练 · ${kp.name}`;
    const body = document.getElementById('drill-modal-body');
    body.innerHTML = html;
    body.querySelectorAll('input[type="checkbox"][data-purpose]').forEach(cb => cb.addEventListener('change', updateDrillTotal));
    const retestToggle = document.getElementById('drill-retest-toggle');
    if (retestToggle) retestToggle.addEventListener('change', updateDrillTotal);
    updateDrillTotal();
    document.getElementById('drill-modal').style.display = 'flex';
}

function updateDrillTotal() {
    const boxes = document.querySelectorAll('#drill-modal-body input[type="checkbox"][data-purpose]');
    let count = 0, minutes = 0;
    boxes.forEach(cb => {
        if (cb.checked && drillQuestionMap[cb.value]) {
            count++;
            minutes += drillQuestionMap[cb.value].minutes || 0;
        }
    });
    const retestToggle = document.getElementById('drill-retest-toggle');
    let retestInfo = '';
    if (retestToggle) {
        if (retestToggle.checked) {
            Object.keys(drillQuestionMap).forEach(id => {
                if (id.startsWith('R-')) { count++; minutes += drillQuestionMap[id].minutes || 0; }
            });
            retestInfo = '（含复测）';
        }
    }
    const info = document.getElementById('drill-total-info');
    if (info) info.textContent = `已选 ${count} 题 · 预计 ${minutes} 分钟${retestInfo}`;
}

function basketAddedStudentsForKp(kpId) {
    const set = new Set();
    drillBasket.forEach(g => { if (g.kpId === kpId && g.scope === 'list') g.students.forEach(s => set.add(s)); });
    return [...set];
}

function addCheckedToBasket() {
    const kpId = drillModalKpId;
    const kp = knowledgeData.find(k => k.id === kpId);
    if (!kp) return;
    const body = document.getElementById('drill-modal-body');
    let added = 0;
    DRILL_PURPOSE_ORDER.forEach(p => {
        const section = body.querySelector(`.drill-purpose[data-purpose="${p}"]`);
        if (!section) return;
        const checkedIds = Array.from(section.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value);
        if (!checkedIds.length) return;
        const qs = drillQuestionsFor(kpId, p).filter(q => checkedIds.includes(q.id));
        if (!qs.length) return;
        const scopeSel = section.querySelector('.drill-scope-select');
        const scope = scopeSel ? scopeSel.value : 'list';
        const grp = (KP_STUDENT_GROUPS[kpId] || {})[p];
        const students = scope === 'list' ? (grp ? grp.students : []) : [];
        addToBasket({ purpose: p, kpId, kpName: kp.name, scope, students, questions: qs, retest: null });
        added++;
    });
    const retestToggle = document.getElementById('drill-retest-toggle');
    if (retestToggle && retestToggle.checked && (DRILL_BANK.retest[kpId] || []).length) {
        const students = basketAddedStudentsForKp(kpId);
        addToBasket({
            purpose: 'retest', kpId, kpName: kp.name,
            scope: students.length ? 'list' : 'all', students,
            questions: DRILL_BANK.retest[kpId].map(q => Object.assign({}, q)), retest: null,
        });
    }
    closeDrillModal();
    showToast(added ? `已加入题篮：${added} 组加练建议` : '未勾选任何题目');
}

function closeDrillModal() {
    const m = document.getElementById('drill-modal');
    if (m) m.style.display = 'none';
}

// ---------- 6.8 补练题篮（分组 + 布置 + 复测追踪） ----------
let drillBasket = [];
let basketPublished = [];
let basketSeq = 1;

function addToBasket(group) {
    group.uid = 'B' + (basketSeq++);
    drillBasket.push(group);
    renderBasketUI();
}

function removeBasketGroup(uid) {
    drillBasket = drillBasket.filter(g => g.uid !== uid);
    renderBasketUI();
}

function clearBasket() {
    if (!drillBasket.length) { showToast('题篮已为空'); return; }
    drillBasket = [];
    renderBasketUI();
    showToast('已清空待确认题篮');
}

function openBasketDrawer() {
    closeDiagModal(); // 题篮抽屉与诊断抽屉互斥
    document.getElementById('basket-drawer').classList.add('open');
    renderBasketDrawer();
}

function closeBasketDrawer() {
    document.getElementById('basket-drawer').classList.remove('open');
}

function renderBasketUI() {
    const fab = document.getElementById('basket-fab');
    const count = document.getElementById('basket-fab-count');
    const total = drillBasket.length + basketPublished.length;
    if (count) count.textContent = String(total);
    if (fab) fab.classList.toggle('has', total > 0);
    if (document.getElementById('basket-drawer').classList.contains('open')) renderBasketDrawer();
}

function basketGroupHtml(g) {
    const meta = PURPOSE_META[g.purpose];
    const scopeText = g.scope === 'all' ? '全班共练' : `名单学生（${g.students.length}人）`;
    const mins = g.questions.reduce((s, q) => s + (q.minutes || 0), 0);
    return `<div class="basket-group">
        <div class="basket-group-head">
            <span class="purpose-badge" style="background:${meta.color}">${meta.label}</span>
            <span class="basket-kp">${g.kpName}</span>
            <span class="basket-scope">${scopeText}</span>
            <button type="button" class="basket-remove" onclick="removeBasketGroup('${g.uid}')" aria-label="移除该组">&times;</button>
        </div>
        ${g.students.length ? `<div class="basket-students">${g.students.map(s => `<span class="student-chip">${s}</span>`).join('')}</div>` : ''}
        <div class="basket-qs">${g.questions.map(q => `<span class="basket-q">${q.id}·${q.type}·${q.diff}·${q.minutes}min</span>`).join('')}</div>
        <div class="basket-mins">预计负担：${g.questions.length} 题 · 约 ${mins} 分钟${g.purpose === 'retest' ? ' · 复测通过后方可进入后续衔接' : ''}</div>
    </div>`;
}

function basketTrackHtml(g) {
    const meta = PURPOSE_META[g.purpose];
    return `<div class="basket-group published">
        <div class="basket-group-head">
            <span class="purpose-badge" style="background:${meta.color}">${meta.label}</span>
            <span class="basket-kp">${g.kpName}</span>
            <span class="track-state">补练中（模拟）</span>
        </div>
        <div class="basket-track">
            <span class="track-step done">已发布</span><span class="track-arrow">→</span>
            <span class="track-step doing">补练进行中</span><span class="track-arrow">→</span>
            <span class="track-step todo">${g.purpose === 'retest' ? '待复测批阅' : '待复测'}</span>
        </div>
        <div class="basket-mins">复测通过 → 进入后续衔接；未通过 → 回到补练。原题订正不计为掌握。</div>
    </div>`;
}

function renderBasketDrawer() {
    const body = document.getElementById('basket-drawer-body');
    if (!body) return;
    let html = '';
    if (drillBasket.length) {
        html += `<div class="basket-subtitle">待确认（${drillBasket.length} 组 · 发布前请核对名单与题目）</div>`;
        drillBasket.forEach(g => { html += basketGroupHtml(g); });
    } else {
        html += '<div class="basket-empty">题篮为空。可从「知识点明细 → 关联诊断」「关系图节点」「讲评课件 → 类题加练」生成分组补练建议。</div>';
    }
    if (basketPublished.length) {
        html += `<div class="basket-subtitle">补练追踪（已布置 · 原型模拟状态）</div>`;
        basketPublished.forEach(g => { html += basketTrackHtml(g); });
    }
    body.innerHTML = html;
    const pub = document.getElementById('basket-publish-btn');
    if (pub) {
        pub.disabled = !drillBasket.length;
        pub.style.opacity = drillBasket.length ? '1' : '.5';
        pub.style.cursor = drillBasket.length ? 'pointer' : 'not-allowed';
    }
}

function publishBasket() {
    if (!drillBasket.length) { showToast('题篮为空，请先生成加练建议'); return; }
    const n = drillBasket.length;
    drillBasket.forEach(g => basketPublished.push(g));
    drillBasket = [];
    renderBasketUI();
    showToast(`已布置 ${n} 组补练；复测任务已加入追踪列表（原型模拟，未真实下发）`);
}

// ---------- 6.9 知识点图谱（三视图已迁移至 kg-graph.js，此处仅保留旧入口兼容） ----------
// 兼容旧调用：switchKGView('relation') / switchToKGRelationView() 均落到「力导向」视图
function switchKGView(view) {
    if (window.KPGraph) window.KPGraph.switchView(view);
}

function switchToKGRelationView() {
    const lect = document.querySelector('.top-level-nav .top-nav-item[data-main-tab="lecturing"]');
    if (lect) lect.click();
    const tab = document.querySelector('.tab-nav .tab-item[data-tab="kp-graph"]');
    if (tab) tab.click();
    setTimeout(() => {
        if (!window.KPGraph) return;
        window.KPGraph.activate();
        window.KPGraph.switchView('force');
    }, 120);
}

// ---------- 6.10 讲评课件（按题号 / 按知识依赖顺序） ----------
const COURSEWARE_QUESTIONS = [
    { qno: '第一.1题', kps: ['1-1', '1-1-1'], mainKp: '1-1-1', rate: 60, gradeRate: 55, opts: true },
    { qno: '第4题',   kps: ['2-2'], mainKp: '2-2', rate: 58, gradeRate: 53, opts: true },
    { qno: '第7题',   kps: ['3'],   mainKp: '3',   rate: 40, gradeRate: 34, opts: true },
    { qno: '第8题',   kps: ['3'],   mainKp: '3',   rate: 42, gradeRate: 36, opts: true },
    { qno: '第12题',  kps: ['2-2'], mainKp: '2-2', rate: 55, gradeRate: 50, opts: true },
    { qno: '第15题',  kps: ['3'],   mainKp: '3',   rate: 56, gradeRate: 50, opts: false },
];

const LECTURE_PLAN = [
    { type: 'question', qno: '第一.1题', phase: '基础订正', color: '#909399', reason: '得分率 60%，属理解性偏差，建议学生课后自行订正，课堂不占用时间。' },
    { type: 'step', phase: '前置诊断', color: '#08979c', title: '任意角与弧度制', meta: '本次无作答证据 · 待诊断', reason: '第7、8、15题共同前置，本次无作答证据，建议用 5 分钟现场诊断，再决定是否补练。', minutes: 5 },
    { type: 'question', qno: '第7题', phase: '原题讲评', color: '#2468f2', reason: '本次最薄弱知识点（三角函数 40%），先行讲评。' },
    { type: 'question', qno: '第8题', phase: '迁移检查', color: '#5a5cec', reason: '与第7题同知识点、换情境，讲评后现场检查能否迁移。' },
    { type: 'step', phase: '现场摸底', color: '#fa8c16', title: '单位圆与三角函数定义', meta: '暂无作答证据 · 待诊断', reason: '无证据 ≠ 未掌握：讲评中用 1 道口算小题现场摸底，再决定是否补练。', minutes: 3 },
    { type: 'question', qno: '第4题', phase: '概念辨析', color: '#eb2f96', reason: '奇偶性判定失分多与「单调性 / 奇偶性」概念混淆相关，建议对比讲解。' },
    { type: 'question', qno: '第12题', phase: '概念辨析', color: '#eb2f96', reason: '与第4题同类失分，讲评后合并安排辨析练习。' },
    { type: 'question', qno: '第15题', phase: '步骤规范', color: '#9254de', reason: '三角函数综合题，失分含过程分，重点示范规范步骤。' },
    { type: 'step', phase: '后续衔接', color: '#606266', title: '函数 y=Asin(ωx+φ) 的图象（预告）', meta: '教学进度：未学', reason: '仅 2 分钟衔接预告，不展开、不布置加练。', minutes: 2 },
];

function renderLecturePlan() {
    const wrap = document.getElementById('lecture-plan');
    if (!wrap) return;
    const steps = LECTURE_PLAN.map((s, i) =>
        `<span class="lp-step" style="--c:${s.color}"><i>${i + 1}</i>${s.phase}${s.type === 'question' ? '·' + s.qno : ''}</span>`
    ).join('<span class="lp-arrow">→</span>');
    wrap.innerHTML = `
        <div class="lp-track" role="list" aria-label="推荐讲评顺序">${steps}</div>
        <div class="lp-caption">推荐讲评顺序（依据知识依赖与证据生成，教师可调整）：先诊断共同前置 → 原题讲评 → 换情境迁移检查 → 无证据项现场摸底 → 概念辨析 → 步骤规范 → 未学内容仅衔接预告。</div>`;
}

function questionCardHtml(q, planItem) {
    const phaseHtml = planItem ? `<span class="cw-phase-badge" style="background:${planItem.color}">${planItem.phase}</span>` : '';
    const adviceHtml = planItem ? `<div class="cw-advice">讲评建议：${planItem.reason}</div>` : '';
    const kpNames = q.kps.map(id => (knowledgeData.find(k => k.id === id) || {}).name).filter(Boolean).join('、');
    const drillCount = Math.max((DRILL_BANK.solid[q.mainKp] || []).length, 1);
    const bodyHtml = q.opts
        ? `<p>本小题没有题干，您可以点击此处来查看本小题的答案和解析</p>
           <div class="options"><div>A.</div><div>B.</div><div>C.</div><div>D.</div></div>`
        : `<p>解答题 · 点击此处查看参考答案与评分标准（本题失分含过程分，重点示范规范步骤）</p>`;
    const keyOn = !!CW_TO_QM_QNO[q.qno] && isQmKey(CW_TO_QM_QNO[q.qno]);
    return `<div class="question-card" data-qno="${q.qno}">
        <div class="question-header">
            <span class="q-tag"><span class="q-number">${q.qno}</span><button type="button" class="cw-key${keyOn ? ' is-on' : ''}" data-cw-key="${q.qno}" title="${keyOn ? '取消重点讲评' : '设置重点讲评'}" aria-pressed="${keyOn}" aria-label="${keyOn ? '取消重点讲评' : '设置重点讲评'}">${QM_KEY_SVG}</button></span>
            ${phaseHtml}
            <span class="cw-kp-tag">知识点：${kpNames}</span>
        </div>
        <div class="question-body">${bodyHtml}</div>
        ${adviceHtml}
        <div class="question-footer">
            <div class="stats">
                <span>班级得分率：<strong>${q.rate}%</strong></span>
                <span>年级得分率：<strong>${q.gradeRate}%</strong></span>
            </div>
            <div class="footer-btns">
                <button type="button" class="text-btn">${IC.chart} 数据分析</button>
                <button type="button" class="text-btn" onclick="openDiagModal('${q.mainKp}')">${IC.link} 关联诊断</button>
                <button type="button" class="text-btn" onclick="openDrillModal('${q.mainKp}')">${IC.plus} 类题加练(${drillCount})</button>
                <button type="button" class="text-btn">${IC.expand} 全屏显示</button>
            </div>
        </div>
    </div>`;
}

function renderCourseware(sortMode) {
    const wrap = document.getElementById('cw-cards-knowledge');
    if (!wrap) return;
    renderLecturePlan();
    const planEl = document.getElementById('lecture-plan');
    if (planEl) planEl.style.display = sortMode === 'dependency' ? 'block' : 'none';
    let html = '';
    if (sortMode === 'dependency') {
        LECTURE_PLAN.forEach(item => {
            if (item.type === 'step') {
                html += `<div class="lp-card" style="--c:${item.color}">
                    <div class="lp-card-head"><span class="cw-phase-badge" style="background:${item.color}">${item.phase}</span><b>${item.title}</b><span class="lp-card-meta">${item.meta}</span></div>
                    <div class="lp-card-reason">讲评建议：${item.reason}${item.minutes ? `（约 ${item.minutes} 分钟）` : ''}</div>
                </div>`;
            } else {
                const q = COURSEWARE_QUESTIONS.find(x => x.qno === item.qno);
                if (q) html += questionCardHtml(q, item);
            }
        });
    } else {
        COURSEWARE_QUESTIONS.forEach(q => { html += questionCardHtml(q, null); });
    }
    wrap.innerHTML = html;
    // 数据分析面板：开启「自动展开数据分析」时，渲染后自动挂载分析面板
    applyQsaAutoExpandToCards();
}

function applyDependencySortAndScroll() {
    const lect = document.querySelector('.top-level-nav .top-nav-item[data-main-tab="lecturing"]');
    if (lect) lect.click();
    const tab = document.querySelector('.tab-nav .tab-item[data-tab="knowledge"]');
    if (tab) tab.click();
    const sel = document.getElementById('cw-sort-knowledge');
    if (sel) sel.value = 'dependency';
    renderCourseware('dependency');
    const plan = document.getElementById('lecture-plan');
    if (plan) plan.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ---------- 6.11 学生学习路径（学生详情弹窗） ----------
function renderLearningPath(idx) {
    const el = document.getElementById('modal-learning-path');
    if (!el || !studentData[idx]) return;
    const s = studentData[idx];
    let target, steps;
    if (s.avg >= 85) {
        target = '后续应用 · 利用奇偶性求参数 / 三角函数综合';
        steps = [
            { label: '本次表现核查（三角函数、奇偶性判定稳定）', status: 'done' },
            { label: '后续应用练习（综合题 1 道）', status: 'todo' },
            { label: '复测验证（换情境新题）', status: 'todo' },
        ];
    } else if (s.avg >= 60) {
        target = '同点巩固 · 奇偶性判定 / 三角函数同角关系';
        steps = [
            { label: '本次作答证据核查（同点薄弱已定位）', status: 'done' },
            { label: '同点巩固练习（2 道）', status: 'todo' },
            { label: '复测验证（换情境新题）', status: 'todo' },
        ];
    } else {
        target = '奇偶性判定 / 三角函数（本次失分，前置待诊断）';
        steps = [
            { label: '前置诊断（单位圆定义 / 定义域对称性，各 1 题）', status: 'todo' },
            { label: '按诊断结果决定是否补练', status: 'todo' },
            { label: '同点巩固（2 道）', status: 'todo' },
            { label: '复测验证（换情境新题）', status: 'todo' },
        ];
    }
    const statusText = { done: '已完成', doing: '进行中', todo: '待开始' };
    el.innerHTML = `
        <div class="learn-path-target">当前目标：<b>${target}</b></div>
        <div class="learn-path-steps">${steps.map(st => `<span class="lp-node ${st.status}"><i></i>${st.label}<em>${statusText[st.status]}</em></span>`).join('<span class="lp-arrow">→</span>')}</div>
        <div class="learn-path-note">路径依据知识图谱前后序关系与学生作答证据生成（原型模拟数据）；「待诊断」表示暂无证据，先诊断再决定是否补练。</div>`;
}

// ---------- 6.12 Toast ----------
let toastTimer = null;
function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

// ---------- 6.13 初始化 ----------
function initKnowledgeGraphUpgrade() {
    // 三视图按钮 / 筛选工具栏 / 左右面板的事件绑定均由 kg-graph.js 接管（KPGraph.init 幂等）
    if (window.KPGraph) window.KPGraph.init();

    const sel = document.getElementById('cw-sort-knowledge');
    if (sel) sel.onchange = (e) => renderCourseware(e.target.value);
    renderCourseware('number');

    window.addEventListener('resize', () => {
        if (window.KPGraph) window.KPGraph.resize();
    });
}

// ---------- 6.14 讲评课件 · 数据分析面板（还原竞品 qsa-box） ----------
// 点击题目卡片底部「数据分析」→ 在卡片下方展开作答分析面板：
//   左：列表/图表切换 + 全部 / 优秀作答 / 典型错误 / 全部错因(AI) / 作答分析(AI) 页签
//       · 列表 = 拆分小题（整题 + 子题）四态分布（满分 / 半对 / 零分 / 未批阅）+ 高频错因
//       · 图表 = 班级得分分布环形图（ECharts）
//       · 全部错因 = 子题页签 + 错因列表（全部展开 / 全部收起）
//       · 作答分析 = 把讲评清单里的「典型错误」与「优秀作答（不同解法）」两列 AI 汇总整合成一个页签
//   右：选中学生姓名与得分 + 优秀作答 / 典型错误标记 + 放大 / 缩小 / 恢复默认 / 全屏 + 作答区
const QSA_COLORS = { full: '#64dcd3', half: '#f4a050', zero: '#de5c5c', unmarked: '#999999' };
const QSA_REASON_COLORS = ['#5eddd8', '#f4a050', '#79a3ff', '#b37feb', '#de5c5c', '#00b179'];
const QSA_IC = {
    zoomIn: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.4"/><path d="M16 16l4.2 4.2"/><path d="M11 8v6M8 11h6"/></svg>`,
    zoomOut: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.4"/><path d="M16 16l4.2 4.2"/><path d="M8 11h6"/></svg>`,
    reset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8.6 14.6v-4.4l-1 .7M8.6 14.6h.2"/><path d="M15.4 14.6v-4.4l-1 .7M15.4 14.6h.2"/></svg>`,
    fullscreen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>`,
};

// 作答分析数据（原型模拟：12 名学生 = studentData）
// 每组：[拆分组名, 该组满分值, { full/half/zero/unmarked 名单 }, 高频错因（可选）]
const QSA_MODEL_DEFS = {
    '第一.1题': {
        groups: [
            ['整题', 4, {
                full: ['李赫', '顾伦', '孙忆枫', '王泽'],
                half: ['王笑天', '杨静云', '王五', '李四'],
                zero: ['赵雨', '周乐心', '丁曼容', '张三'],
            }],
            ['一、1(空1)', 2, {
                full: ['李赫', '顾伦', '孙忆枫', '王泽', '王笑天', '李四'],
                zero: ['赵雨', '周乐心', '丁曼容', '张三', '杨静云', '王五'],
            }, [
                { name: '题意理解偏差', names: ['赵雨', '周乐心', '丁曼容', '张三'] },
                { name: '集合表示混淆', names: ['杨静云', '王五'] },
            ]],
            ['一、1(空2)', 2, {
                full: ['李赫', '顾伦', '孙忆枫', '王泽', '李四', '杨静云', '王笑天'],
                zero: ['赵雨', '周乐心', '丁曼容', '张三', '王五'],
            }, [
                { name: '描述法书写不规范', names: ['赵雨', '周乐心', '王五'] },
            ]],
        ],
    },
    '第4题': {
        groups: [
            ['整题', 4, {
                full: ['李赫', '顾伦', '孙忆枫'],
                half: ['王泽', '李四', '杨静云', '王笑天', '王五'],
                zero: ['赵雨', '周乐心', '丁曼容', '张三'],
            }],
            ['一、4(空1)', 2, {
                full: ['李赫', '顾伦', '孙忆枫', '王泽', '李四', '杨静云'],
                zero: ['赵雨', '王笑天', '周乐心', '丁曼容', '张三', '王五'],
            }, [
                { name: '定义域忽略对称性', names: ['赵雨', '王笑天', '周乐心'] },
                { name: '奇偶性概念混淆', names: ['丁曼容', '张三', '王五'] },
            ]],
            ['一、4(空2)', 2, {
                full: ['李赫', '顾伦', '王泽', '王笑天', '李四'],
                zero: ['赵雨', '孙忆枫', '周乐心', '丁曼容', '张三', '杨静云', '王五'],
            }, [
                { name: '步骤书写不规范', names: ['赵雨', '周乐心', '丁曼容'] },
            ]],
        ],
    },
    '第7题': {
        groups: [
            ['整题', 6, {
                full: ['李赫', '顾伦'],
                half: ['孙忆枫', '王泽', '李四', '杨静云'],
                zero: ['赵雨', '王笑天', '周乐心', '丁曼容', '张三', '王五'],
            }],
            ['一、7(空1)', 3, {
                full: ['李赫', '顾伦', '孙忆枫', '王泽'],
                zero: ['赵雨', '王笑天', '周乐心', '丁曼容', '张三', '杨静云', '王五', '李四'],
            }, [
                { name: '弧度制换算错误', names: ['赵雨', '王笑天', '周乐心', '丁曼容', '张三'] },
                { name: '象限符号判断错误', names: ['杨静云', '王五', '李四'] },
            ]],
            ['一、7(空2)', 3, {
                full: ['李赫', '顾伦', '李四'],
                zero: ['赵雨', '王笑天', '孙忆枫', '周乐心', '丁曼容', '张三', '杨静云', '王五', '王泽'],
            }, [
                { name: '诱导公式符号错误', names: ['孙忆枫', '王泽', '王笑天', '杨静云'] },
            ]],
        ],
    },
    '第8题': {
        groups: [
            ['整题', 6, {
                full: ['李赫', '顾伦'],
                half: ['孙忆枫', '王泽', '王笑天', '李四'],
                zero: ['赵雨', '周乐心', '丁曼容', '张三', '杨静云', '王五'],
            }],
            ['一、8(空1)', 3, {
                full: ['李赫', '顾伦', '孙忆枫', '王泽', '王笑天'],
                zero: ['赵雨', '周乐心', '丁曼容', '张三', '杨静云', '王五', '李四'],
            }, [
                { name: '三角函数定义混淆', names: ['赵雨', '周乐心', '丁曼容'] },
                { name: '符号判断失误', names: ['张三', '杨静云', '王五'] },
            ]],
            ['一、8(空2)', 3, {
                full: ['李赫', '顾伦', '孙忆枫', '李四'],
                zero: ['赵雨', '王笑天', '周乐心', '丁曼容', '张三', '杨静云', '王五', '王泽'],
            }, [
                { name: '化简过程失分', names: ['王笑天', '周乐心', '丁曼容'] },
            ]],
        ],
    },
    '第12题': {
        groups: [
            ['整题', 6, {
                full: ['李赫', '顾伦', '孙忆枫'],
                half: ['王泽', '李四', '杨静云', '王笑天', '王五'],
                zero: ['赵雨', '周乐心', '丁曼容', '张三'],
            }],
            ['一、12(空1)', 3, {
                full: ['李赫', '顾伦', '孙忆枫', '王泽', '李四'],
                zero: ['赵雨', '王笑天', '周乐心', '丁曼容', '张三', '杨静云', '王五'],
            }, [
                { name: '奇偶性判断不完整', names: ['赵雨', '王笑天', '周乐心', '丁曼容'] },
            ]],
            ['一、12(空2)', 3, {
                full: ['李赫', '顾伦', '王泽', '杨静云', '李四'],
                zero: ['赵雨', '孙忆枫', '王笑天', '周乐心', '丁曼容', '张三', '王五'],
            }, [
                { name: '参数讨论漏解', names: ['孙忆枫', '王笑天', '周乐心'] },
            ]],
        ],
    },
    '第15题': {
        groups: [
            ['整题', 8, {
                full: ['李赫', '顾伦'],
                half: ['孙忆枫', '王泽', '李四', '杨静云', '王笑天'],
                zero: ['赵雨', '周乐心', '丁曼容', '张三', '王五'],
            }],
            ['第15题(1)', 3, {
                full: ['李赫', '顾伦', '孙忆枫', '王泽', '王笑天', '李四'],
                zero: ['赵雨', '周乐心', '丁曼容', '张三', '杨静云', '王五'],
            }, [
                { name: '同角关系式选用不当', names: ['赵雨', '周乐心', '张三'] },
            ]],
            ['第15题(2)', 3, {
                full: ['李赫', '顾伦', '王泽'],
                zero: ['赵雨', '孙忆枫', '王笑天', '周乐心', '丁曼容', '张三', '杨静云', '王五', '李四'],
            }, [
                { name: '化简目标不明确', names: ['孙忆枫', '王笑天', '周乐心', '丁曼容'] },
                { name: '符号错误', names: ['李四', '杨静云'] },
            ]],
            ['第15题(3)', 2, {
                full: ['李赫', '顾伦'],
                zero: ['赵雨', '周乐心', '丁曼容', '张三', '王五', '孙忆枫', '王笑天', '王泽', '杨静云', '李四'],
            }, [
                { name: '过程分缺失', names: ['赵雨', '周乐心', '丁曼容'] },
            ]],
        ],
    },
};

// 作答分析（AI 汇总，原型模拟）：把讲评清单整合表里「典型错误」「优秀作答」两列的分析整合到一个页签，
// 挂在 QSA 页签栏「全部错因」之后；键与 QSA_MODEL_DEFS 题号一致。
//   err：按占本题错答人次比例降序（pct + AI 归因表述）；sol：不同解法（k 解法标签 + who 满分学生 + t 作答要点）
const QSA_ANALYSIS = {
    '第一.1题': {
        err: [
            { pct: 50, t: '把描述法直接当成方程来解，未按代表元素的取值范围（如 x∈Z）逐一定值' },
            { pct: 25, t: '集合符号混用：∈ 与 ⊆ 不分，单元素集合漏写花括号' },
        ],
        sol: [
            { k: '解法一', who: '李赫', t: '列举法：先读范围条件锁定元素，再逐一列举成集合形式' },
            { k: '解法二', who: '顾伦', t: '数轴验证：在数轴上标出区间内整点，核对端点开闭后回代' },
        ],
    },
    '第4题': {
        err: [
            { pct: 38, t: '求奇偶性前未检验定义域是否关于原点对称，直接套 f(-x)' },
            { pct: 38, t: '凭一两个特值猜奇偶性，未回到 f(-x) 与 f(x) 的关系书写结论' },
        ],
        sol: [
            { k: '解法一', who: '李赫', t: '定义法：先验定义域对称，再化简 f(-x) 与 f(x)、-f(x) 比对' },
            { k: '解法二', who: '顾伦', t: '图象法：画图看关于 y 轴还是原点对称，再回定义补写步骤' },
        ],
    },
    '第7题': {
        err: [
            { pct: 42, t: '弧度制换算漏乘 π/180 或约分出错，角度弧度混写' },
            { pct: 33, t: '求 α/2 或 2α 所在象限时仍按 α 的终边判断，漏掉旋转与等分讨论' },
        ],
        sol: [
            { k: '解法一', who: '李赫', t: '化归角度制：先把弧度化为角度定终边，再按圈数分类' },
            { k: '解法二', who: '顾伦', t: '单位圆法：在单位圆标终边，写 k·360° 同终边通式判象限' },
        ],
    },
    '第8题': {
        err: [
            { pct: 38, t: 'sin / cos 的边比记反，未按 P(x, y) 的坐标定义推导' },
            { pct: 31, t: '忽略点 P 所在象限，开方取符号时未按象限定正负' },
        ],
        sol: [
            { k: '解法一', who: '李赫', t: '坐标定义：由 P(x, y) 求 r = √(x²+y²)，按 sin = y/r、cos = x/r 代入' },
            { k: '解法二', who: '顾伦', t: '构造直角三角形：过 P 向坐标轴作垂线，按边长比算绝对值再取符号' },
        ],
    },
    '第12题': {
        err: [
            { pct: 44, t: '参数讨论遗漏 a = 0 的情形，结论不完整' },
            { pct: 33, t: '奇偶性只用特值验证，未证明对定义域内任意 x 成立' },
        ],
        sol: [
            { k: '解法一', who: '李赫', t: '分类讨论：按 a = 0 与 a ≠ 0 分别代入定义式求参数，再逐项检验' },
            { k: '解法二', who: '顾伦', t: '特值定位 + 定义回证：先取 x = ±1 锁定候选值，再回代验恒成立' },
        ],
    },
    '第15题': {
        err: [
            { pct: 39, t: '化简方向不明确，反复套用同角关系式绕远路' },
            { pct: 32, t: '平方开方未讨论符号，漏掉负值分支' },
        ],
        sol: [
            { k: '解法一', who: '李赫', t: '消元法：用 sin²α + cos²α = 1 消去 cosα，化为一元二次方程求解' },
            { k: '解法二', who: '顾伦', t: '整体换元：令 t = sinα + cosα，由 t² = 1 + 2sinαcosα 求出目标式' },
        ],
    },
};

const qsaModelCache = {};
const qsaStateMap = {};
let qsaAutoExpand = true;
// 优秀作答 / 典型错误标记持久化（模拟竞品刷新后仍保留）
const QSA_MARKS_KEY = 'jc4_qsa_marks_v1';

function qsaReadMarks() {
    try {
        const raw = localStorage.getItem(QSA_MARKS_KEY);
        return raw ? (JSON.parse(raw) || {}) : {};
    } catch (e) {
        return {};
    }
}

function qsaWriteMarks() {
    try {
        const data = {};
        Object.keys(qsaStateMap).forEach(qno => {
            const st = qsaStateMap[qno];
            if (!st.excellent.size && !st.typical.size) return;
            data[qno] = { excellent: Array.from(st.excellent), typical: Array.from(st.typical) };
        });
        localStorage.setItem(QSA_MARKS_KEY, JSON.stringify(data));
    } catch (e) { /* ignore */ }
}

function getQsaState(qno) {
    if (!qsaStateMap[qno]) {
        const saved = qsaReadMarks()[qno] || {};
        qsaStateMap[qno] = {
            open: false,
            view: 'list',       // list | chart
            tab: 'all',         // all | excellent | typical | errors | analysis
            selected: null,
            collapsed: {},      // groupName -> true
            excellent: new Set(saved.excellent || []),
            typical: new Set(saved.typical || []),
            errTab: 0,
            errExpand: false,
            zoom: 1,
            fullscreen: false,
        };
    }
    return qsaStateMap[qno];
}

// 学生姓名标记类：good = 优秀作答，error = 典型错误
function qsaMarkCls(st, name) {
    if (st.excellent.has(name)) return 'good';
    if (st.typical.has(name)) return 'error';
    return '';
}

function qsaGroup(name, fullScore, cfg, chips) {
    const order = ['full', 'half', 'zero', 'unmarked'];
    const labels = { full: `满分(${fullScore})`, half: '半对', zero: '零分(0)', unmarked: '未批阅' };
    const items = order.map(k => ({
        key: k,
        color: QSA_COLORS[k],
        label: labels[k],
        names: (cfg[k] || []).slice(),
    }));
    const total = items.reduce((n, it) => n + it.names.length, 0);
    const earned = items[0].names.length + items[1].names.length * 0.5;
    const percent = total ? Math.round(earned / total * 100) : 0;
    return { name, fullScore, total, percent, items, chips: (chips || []).slice() };
}

function qsaModel(qno) {
    if (qsaModelCache[qno]) return qsaModelCache[qno];
    const def = QSA_MODEL_DEFS[qno];
    if (!def) return null;
    qsaModelCache[qno] = {
        qno,
        groups: def.groups.map(g => qsaGroup(g[0], g[1], g[2], g[3])),
    };
    return qsaModelCache[qno];
}

function qsaErrorReasons(model) {
    const seen = new Set();
    model.groups.forEach(g => g.chips.forEach(c => seen.add(c.name)));
    return Array.from(seen);
}

function qsaStudentScoreText(model, name) {
    const primary = model.groups[0];
    for (const it of primary.items) {
        if (!it.names.includes(name)) continue;
        if (it.key === 'full') return `${primary.fullScore}分`;
        if (it.key === 'half') return `${primary.fullScore / 2}分`;
        if (it.key === 'zero') return '0分';
        return '未批阅';
    }
    return '';
}

function qsaAnswerSvg(qno, name, scoreText) {
    return `<svg class="qsa-answer-svg" viewBox="0 0 520 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${name} 作答原图（示意）">
        <rect x="1" y="1" width="518" height="338" rx="6" fill="#fff" stroke="#e2ebff"/>
        <text x="24" y="34" font-size="14" font-weight="600" fill="#303133">${qno} · ${name}</text>
        <line x1="24" y1="46" x2="496" y2="46" stroke="#eef2fa"/>
        <g fill="none" stroke="#4a5878" stroke-width="1.6" stroke-linecap="round">
            <path d="M24 82 C 58 72, 92 92, 132 82 S 196 72, 244 84 S 320 92, 372 82 S 430 74, 472 84"/>
            <path d="M24 118 C 60 108, 96 128, 140 118 S 210 108, 252 120 S 330 128, 384 118 S 440 110, 478 120"/>
            <path d="M24 154 C 54 144, 94 166, 134 154 S 192 146, 236 156"/>
            <path d="M24 200 C 62 190, 96 210, 138 200 S 200 190, 248 202 S 318 210, 368 200"/>
            <path d="M24 236 C 58 226, 100 248, 142 236 S 204 228, 246 238 S 312 246, 356 236"/>
        </g>
        <circle cx="446" cy="86" r="30" fill="none" stroke="#e04848" stroke-width="2"/>
        <text x="446" y="92" text-anchor="middle" font-size="16" font-weight="700" fill="#e04848">${scoreText}</text>
        <text x="24" y="316" font-size="11" fill="#a8b3c7">作答原图（原型示意 · 可用右上角工具缩放 / 全屏）</text>
    </svg>`;
}

function qsaListBodyHtml(model, st) {
    const filterSet = st.tab === 'excellent' ? st.excellent : (st.tab === 'typical' ? st.typical : null);
    const statNames = ['满分', '半对', '零分', '未批阅'];
    const groupsHtml = model.groups.map(g => {
        const collapsed = !!st.collapsed[g.name];
        // 过滤页签（优秀作答 / 典型错误）下：各桶人数、百分比与分组统计均按过滤后的名单重算
        const items = g.items.map(it => ({
            ...it,
            names: filterSet ? it.names.filter(n => filterSet.has(n)) : it.names,
        }));
        const total = items.reduce((n, it) => n + it.names.length, 0);
        const pctOf = n => (total ? Math.round(n / total * 100) : 0);
        const earned = items[0].names.length + items[1].names.length * 0.5;
        const percent = total ? Math.round(earned / total * 100) : 0;
        const statsHtml = items.map(it => {
            const pct = pctOf(it.names.length);
            const labelText = it.key === 'full' ? `满分(${g.fullScore})` : it.label;
            const studentsHtml = it.names.length
                ? `<div class="student-name-list"><div class="student-name-list__names">${it.names.map(n =>
                    `<span class="student-name-list__item${st.selected === n ? ' is-active' : ''}" data-qsa-act="select-student" data-name="${n}"><span class="${qsaMarkCls(st, n)}">${n}</span></span>`).join('')}</div></div>`
                : `<span class="empty-mark">-</span>`;
            return `<div class="stats-block">
                <div class="stats-block__meta">
                    <span class="duration-title"><i class="duration-dot" style="background:${it.color}"></i><span class="duration-name" style="color:${it.color}">${labelText}</span></span>
                    <div class="stat-progress-bar split-progress"><div class="stat-progress-bar__inner" style="width:${pct}%;background:${it.color}"></div></div>
                    <span class="count-percent"><span class="count-num">${it.names.length}人</span><span>（${pct}%）</span></span>
                </div>
                <div class="stats-block__students">${studentsHtml}</div>
            </div>`;
        }).join('');
        const chips = filterSet
            ? g.chips.map(c => ({ name: c.name, names: c.names.filter(n => filterSet.has(n)) })).filter(c => c.names.length)
            : g.chips;
        const chipsHtml = chips.length ? `<div class="error-reason-chips">
            <span class="error-reason-chips__label"><i class="error-reason-chips__dot"></i>高频错因</span>
            <div class="error-reason-chips__list">${chips.map(c => `<span class="error-reason-chip">${c.name} ${c.names.length} 人</span>`).join('')}</div>
        </div>` : '';
        const headStats = items.map((it, i) =>
            `<span class="split-group__stat" style="color:${it.color}">${statNames[i]}:<span class="stat-count">${it.names.length}</span><span class="stat-percent">${pctOf(it.names.length)}%</span></span>`
        ).join('');
        return `<div class="split-group${collapsed ? ' is-collapsed' : ''}">
            <div class="split-group__head" data-qsa-act="group-toggle" data-group="${g.name}">
                <span class="split-group__name"><i class="split-group__caret"><svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M8 11.2 2.8 5.6h10.4z"/></svg></i><span>${g.name}</span></span>
                <div class="split-group__stats">
                    <div class="stat-progress-bar split-group__progress"><div class="stat-progress-bar__inner" style="width:${percent}%;background:#79a3ff"></div></div>
                    <span class="split-group__percent">${percent}%</span>
                    ${headStats}
                </div>
            </div>
            ${collapsed ? '' : chipsHtml + statsHtml}
        </div>`;
    }).join('');
    return `<div class="qsa-body">
        <div class="qsa-list-wrap">
            <div class="split-question-list">
                <div class="split-question-list__header"><span class="split-question-list__title">拆分小题</span></div>
                ${groupsHtml}
            </div>
        </div>
    </div>`;
}

function qsaErrorsBodyHtml(model, st) {
    const errGroups = model.groups.filter(g => g.chips.length);
    if (!errGroups.length) {
        return `<div class="qsa-body"><div class="qsa-list-wrap"><div class="error-reason-list"><div class="error-reason-list__empty">暂无错因数据</div></div></div></div>`;
    }
    const idx = Math.min(Math.max(st.errTab, 0), errGroups.length - 1);
    const g = errGroups[idx];
    const wrongNames = new Set();
    g.items.forEach(it => { if (it.key === 'zero' || it.key === 'half') it.names.forEach(n => wrongNames.add(n)); });
    const wrongTotal = wrongNames.size || 1;
    const tabsHtml = errGroups.map((eg, i) => `<div class="split-error-tab-item${i === idx ? ' split-error-tab-active' : ''}" data-qsa-act="err-tab" data-idx="${i}"><span class="tab-name">${eg.name}</span><span class="tab-badge">${eg.chips.length}</span></div>`).join('');
    const rowsHtml = g.chips.map((c, i) => {
        const color = QSA_REASON_COLORS[i % QSA_REASON_COLORS.length];
        const pct = Math.round(c.names.length / wrongTotal * 100);
        const namesHtml = c.names.map(n => `<span class="student-name-list__item${st.selected === n ? ' is-active' : ''}" data-qsa-act="select-student" data-name="${n}"><span class="${qsaMarkCls(st, n)}">${n}</span></span>`).join('');
        return `<div class="stats-block error-reason-row${st.errExpand ? ' is-expanded' : ''}">
            <div class="stats-block__meta">
                <span class="error-type-bar" style="background:${color}"></span>
                <span class="error-type-name">${c.name}</span>
                <span class="expand-arrow"><svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M8 11.2 2.8 5.6h10.4z"/></svg></span>
                <span class="reason-progress"><div class="stat-progress-bar"><div class="stat-progress-bar__inner" style="width:${pct}%;background:${color}"></div></div></span>
                <span class="count-percent"><span class="count-num">${c.names.length}人</span><span>（${pct}%）</span></span>
            </div>
            ${st.errExpand ? `<div class="stats-block__students error-reason-students"><div class="student-name-list"><div class="student-name-list__names">${namesHtml}</div></div></div>` : ''}
        </div>`;
    }).join('');
    return `<div class="qsa-body">
        <div class="split-error-reason-tabs">${tabsHtml}</div>
        <div class="qsa-list-wrap">
            <div class="error-reason-list">
                <div class="error-reason-list__header">
                    <span class="error-reason-list__title">全部错因</span>
                    <span class="error-reason-list__expand-all" data-qsa-act="err-expand" role="button">${st.errExpand ? '全部收起' : '全部展开'}</span>
                </div>
                ${rowsHtml}
            </div>
        </div>
    </div>`;
}

// 作答分析页签体：上下两段整合呈现——① 典型错误（占比降序）② 优秀作答（不同解法）
function qsaAnalysisBodyHtml(model) {
    const ai = (typeof QSA_ANALYSIS !== 'undefined' && QSA_ANALYSIS[model.qno]) || null;
    const errs = ai && ai.err ? ai.err : [];
    const sols = ai && ai.sol ? ai.sol : [];
    if (!errs.length && !sols.length) {
        return `<div class="qsa-body"><div class="qsa-list-wrap"><div class="qsa-analysis"><div class="qsa-analysis__empty">暂无作答分析数据</div></div></div></div>`;
    }
    const errHtml = errs.length
        ? errs.map(e => `<div class="qsa-analysis__item">
                <span class="qsa-analysis__pct">${e.pct}%</span>
                <span class="qsa-analysis__bar"><i style="width:${e.pct}%"></i></span>
                <span class="qsa-analysis__text">${e.t}</span>
            </div>`).join('')
        : `<div class="qsa-analysis__empty">暂无典型错误</div>`;
    const solHtml = sols.length
        ? sols.map((s, i) => `<div class="qsa-analysis__item">
                <span class="qsa-analysis__k${i ? ' is-alt' : ''}">${s.k}</span>
                <span class="qsa-analysis__who">${s.who}</span>
                <span class="qsa-analysis__text">${s.t}</span>
            </div>`).join('')
        : `<div class="qsa-analysis__empty">暂无优秀作答</div>`;
    return `<div class="qsa-body">
        <div class="qsa-list-wrap">
            <div class="qsa-analysis">
                <div class="qsa-analysis__section">
                    <div class="qsa-analysis__header">
                        <span class="qsa-analysis__title">典型错误</span>
                        <span class="qsa-analysis__hint">AI 汇总本班错答 · 按占比降序</span>
                    </div>
                    <div class="qsa-analysis__list">${errHtml}</div>
                </div>
                <div class="qsa-analysis__section">
                    <div class="qsa-analysis__header">
                        <span class="qsa-analysis__title">优秀作答</span>
                        <span class="qsa-analysis__hint">同一道题的不同解法</span>
                    </div>
                    <div class="qsa-analysis__list">${solHtml}</div>
                </div>
            </div>
        </div>
    </div>`;
}

function qsaRightHtml(model, st) {
    const name = st.selected;
    const infoHtml = name
        ? `<div class="student-info"><span class="student-name">${name}</span><span class="student-score">${qsaStudentScoreText(model, name)}</span></div>`
        : `<div class="student-info"></div>`;
    const isGood = !!name && st.excellent.has(name);
    const isBad = !!name && st.typical.has(name);
    const disabled = name ? '' : ' disabled';
    const contentHtml = name
        ? `<div class="qsa-answer-stage" style="transform:scale(${st.zoom})">${qsaAnswerSvg(model.qno, name, qsaStudentScoreText(model, name))}</div>`
        : `<span class="qsa-right__placeholder">请选择学生查看作答</span>`;
    return `<div class="qsa-right">
        <div class="qsa-right__header">
            ${infoHtml}
            <div class="qsa-right__tools">
                <div class="typical-btns">
                    <button type="button" class="typical-btn is-good${isGood ? ' is-on' : ''}" data-qsa-act="mark" data-mark="excellent"${disabled}>优秀作答</button>
                    <button type="button" class="typical-btn is-bad${isBad ? ' is-on' : ''}" data-qsa-act="mark" data-mark="typical"${disabled}>典型错误</button>
                </div>
                <div class="tool-divider"></div>
                <span class="icon-btn" title="放大" role="button" data-qsa-act="zoom-in">${QSA_IC.zoomIn}</span>
                <span class="icon-btn" title="缩小" role="button" data-qsa-act="zoom-out">${QSA_IC.zoomOut}</span>
                <span class="icon-btn" title="恢复默认" role="button" data-qsa-act="zoom-reset">${QSA_IC.reset}</span>
                <span class="icon-btn" title="全屏" role="button" data-qsa-act="fullscreen">${QSA_IC.fullscreen}</span>
            </div>
        </div>
        <div class="qsa-right__content">${contentHtml}</div>
    </div>`;
}

function qsaInnerHtml(qno) {
    const model = qsaModel(qno);
    const st = getQsaState(qno);
    const primary = model.groups[0];
    const submitted = primary.items.filter(it => it.key !== 'unmarked').reduce((n, it) => n + it.names.length, 0);
    const reasons = qsaErrorReasons(model);
    const tabsHtml = `<ul class="new-tabs">
        <li class="${st.tab === 'all' ? 'tab-active' : ''}" data-qsa-act="tab" data-tab="all"><span>全部 (${submitted})</span></li>
        <li class="${st.tab === 'excellent' ? 'tab-active' : ''}" data-qsa-act="tab" data-tab="excellent"><span>优秀作答 (${st.excellent.size})</span></li>
        <li class="${st.tab === 'typical' ? 'tab-active' : ''}" data-qsa-act="tab" data-tab="typical"><span>典型错误 (${st.typical.size})</span></li>
        <li class="${st.tab === 'errors' ? 'tab-active' : ''}" data-qsa-act="tab" data-tab="errors"><span>全部错因 (${reasons.length})</span><span class="error-badge">AI</span></li>
        <li class="${st.tab === 'analysis' ? 'tab-active' : ''}" data-qsa-act="tab" data-tab="analysis"><span>作答分析</span><span class="error-badge">AI</span></li>
    </ul>`;
    let bodyHtml;
    if (st.view === 'chart') {
        bodyHtml = `<div class="qsa-body qsa-body--chart"><div class="qsa-chart"></div></div>`;
    } else if (st.tab === 'errors') {
        bodyHtml = qsaErrorsBodyHtml(model, st);
    } else if (st.tab === 'analysis') {
        bodyHtml = qsaAnalysisBodyHtml(model);
    } else {
        bodyHtml = qsaListBodyHtml(model, st);
    }
    return `<div class="qsa-center">
        <div class="qsa-header">
            <ul class="group-list">
                <li class="${st.view === 'list' ? 'group-active' : ''}" data-qsa-act="view" data-view="list"><span class="content">列表</span></li>
                <li class="${st.view === 'chart' ? 'group-active' : ''}" data-qsa-act="view" data-view="chart"><span class="content">图表</span></li>
            </ul>
            <div class="tabs-wrapper">${tabsHtml}</div>
        </div>
        ${bodyHtml}
    </div>` + qsaRightHtml(model, st);
}

function qsaChartOption(qno) {
    const model = qsaModel(qno);
    const primary = model.groups[0];
    const legacyLabel = { full: `满分(${primary.fullScore})`, half: '半对', zero: '零分(0)', unmarked: '未批阅' };
    const data = primary.items
        .filter(it => it.names.length > 0)
        .map(it => ({
            name: legacyLabel[it.key],
            value: it.names.length,
            itemStyle: { color: it.color },
        }));
    return {
        title: { text: '班级得分分布', left: 'center', top: 8, textStyle: { fontSize: 14, fontWeight: 600, color: '#303133' } },
        tooltip: { trigger: 'item', formatter: '{b}：{c} 人（{d}%）' },
        legend: { bottom: 10, icon: 'circle', itemWidth: 8, itemHeight: 8, itemGap: 16, textStyle: { color: '#606266', fontSize: 12 } },
        series: [{
            type: 'pie',
            radius: ['42%', '64%'],
            center: ['50%', '52%'],
            avoidLabelOverlap: true,
            itemStyle: { borderColor: '#fff', borderWidth: 2 },
            label: { show: true, formatter: '{b} {c}人', color: '#606266', fontSize: 12 },
            labelLine: { length: 10, length2: 10 },
            data,
        }],
    };
}

function paintQsaBox(box) {
    const qno = box.dataset.qno;
    const model = qsaModel(qno);
    if (!model) return;
    const st = getQsaState(qno);
    if (box._qsaChart) {
        try { box._qsaChart.dispose(); } catch (e) { /* ignore */ }
        box._qsaChart = null;
    }
    box.className = 'qsa-box' + (st.view === 'chart' ? ' is-chart' : '') + (st.fullscreen ? ' is-fullscreen' : '');
    box.innerHTML = qsaInnerHtml(qno);
    if (st.view === 'chart') {
        const chartEl = box.querySelector('.qsa-chart');
        if (chartEl && window.echarts) {
            box._qsaChart = window.echarts.init(chartEl);
            box._qsaChart.setOption(qsaChartOption(qno));
        } else if (chartEl) {
            chartEl.innerHTML = '<div class="qsa-chart-empty">图表库尚未加载，请稍后重试</div>';
        }
    }
}

function qnoFromCard(card) {
    const el = card.querySelector('.q-number');
    return el ? (el.textContent || '').trim() : '';
}

function toggleQsaForCard(card) {
    const qno = card.dataset.qno || qnoFromCard(card);
    if (!qno || !qsaModel(qno)) {
        showToast('当前题目暂无作答分析数据');
        return;
    }
    card.dataset.qno = qno;
    const existing = card.querySelector(':scope > .qsa-box');
    const st = getQsaState(qno);
    if (existing) {
        if (existing._qsaChart) { try { existing._qsaChart.dispose(); } catch (e) { /* ignore */ } }
        existing.remove();
        st.open = false;
        return;
    }
    st.open = true;
    const box = document.createElement('div');
    box.className = 'qsa-box';
    box.dataset.qno = qno;
    card.appendChild(box);
    paintQsaBox(box);
    setTimeout(() => { try { box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { /* ignore */ } }, 60);
}

function applyQsaAutoExpandToCards() {
    document.querySelectorAll('.courseware-section .question-card').forEach(card => {
        const qno = card.dataset.qno || qnoFromCard(card);
        if (!qno || !qsaModel(qno)) return;
        card.dataset.qno = qno;
        const existing = card.querySelector(':scope > .qsa-box');
        const st = getQsaState(qno);
        if (qsaAutoExpand) {
            if (existing) return;
            st.open = true;
            const box = document.createElement('div');
            box.className = 'qsa-box';
            box.dataset.qno = qno;
            card.appendChild(box);
            paintQsaBox(box);
        } else if (existing) {
            if (existing._qsaChart) { try { existing._qsaChart.dispose(); } catch (e) { /* ignore */ } }
            existing.remove();
            st.open = false;
        }
    });
}

function applyQsaZoom(box, st) {
    const stage = box.querySelector('.qsa-answer-stage');
    if (stage) stage.style.transform = `scale(${st.zoom})`;
}

function bindQsaEvents() {
    document.addEventListener('click', (e) => {
        // 1) 题目卡片底部「数据分析」按钮（静态卡片与 JS 渲染卡片同一入口）
        const toggle = e.target.closest('.question-card .footer-btns .text-btn');
        if (toggle && (toggle.textContent || '').includes('数据分析')) {
            const card = toggle.closest('.question-card');
            if (card) toggleQsaForCard(card);
            return;
        }
        // 2) 分析面板内部交互
        const actEl = e.target.closest('[data-qsa-act]');
        if (!actEl) return;
        const box = actEl.closest('.qsa-box');
        if (!box) return;
        const st = getQsaState(box.dataset.qno);
        const act = actEl.dataset.qsaAct;
        if (act === 'view') {
            st.view = actEl.dataset.view === 'chart' ? 'chart' : 'list';
            paintQsaBox(box);
        } else if (act === 'tab') {
            st.tab = actEl.dataset.tab;
            // 选中学生仍在过滤结果中则保留选中，否则清空（对齐竞品）
            if (st.selected) {
                const hidden = (st.tab === 'excellent' && !st.excellent.has(st.selected))
                    || (st.tab === 'typical' && !st.typical.has(st.selected));
                if (hidden) st.selected = null;
            }
            paintQsaBox(box);
        } else if (act === 'group-toggle') {
            const g = actEl.dataset.group;
            st.collapsed[g] = !st.collapsed[g];
            paintQsaBox(box);
        } else if (act === 'select-student') {
            const name = actEl.dataset.name;
            st.selected = st.selected === name ? null : name;
            paintQsaBox(box);
        } else if (act === 'mark') {
            if (!st.selected) { showToast('请先在左侧选择学生'); return; }
            const key = actEl.dataset.mark === 'excellent' ? 'excellent' : 'typical';
            const other = key === 'excellent' ? 'typical' : 'excellent';
            const name = st.selected;
            if (st[key].has(name)) {
                st[key].delete(name);
                showToast('取消设置成功！');
            } else {
                st[key].add(name);
                st[other].delete(name);
                showToast('设置成功！');
            }
            // 若当前处于过滤页签且该学生已不在过滤结果中 → 取消选中
            if ((st.tab === 'excellent' && !st.excellent.has(name)) || (st.tab === 'typical' && !st.typical.has(name))) {
                st.selected = null;
            }
            qsaWriteMarks();
            paintQsaBox(box);
        } else if (act === 'err-tab') {
            st.errTab = Number(actEl.dataset.idx) || 0;
            paintQsaBox(box);
        } else if (act === 'err-expand') {
            st.errExpand = !st.errExpand;
            paintQsaBox(box);
        } else if (act === 'zoom-in') {
            st.zoom = Math.min(2.5, Math.round((st.zoom + 0.25) * 100) / 100);
            applyQsaZoom(box, st);
        } else if (act === 'zoom-out') {
            st.zoom = Math.max(0.5, Math.round((st.zoom - 0.25) * 100) / 100);
            applyQsaZoom(box, st);
        } else if (act === 'zoom-reset') {
            st.zoom = 1;
            applyQsaZoom(box, st);
        } else if (act === 'fullscreen') {
            st.fullscreen = !st.fullscreen;
            paintQsaBox(box);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        const fs = document.querySelector('.qsa-box.is-fullscreen');
        if (!fs) return;
        getQsaState(fs.dataset.qno).fullscreen = false;
        paintQsaBox(fs);
    });

    window.addEventListener('resize', () => {
        document.querySelectorAll('.qsa-box').forEach(box => {
            if (!box._qsaChart) return;
            const chartEl = box.querySelector('.qsa-chart');
            if (chartEl && chartEl.clientWidth > 0) box._qsaChart.resize();
        });
    });
}

let qsaPanelInited = false;
function initQsaPanel() {
    if (qsaPanelInited) return;
    qsaPanelInited = true;
    document.querySelectorAll('.cw-auto-expand-input').forEach(inp => {
        qsaAutoExpand = inp.checked;
        inp.addEventListener('change', () => {
            qsaAutoExpand = inp.checked;
            document.querySelectorAll('.cw-auto-expand-input').forEach(o => { if (o !== inp) o.checked = inp.checked; });
            applyQsaAutoExpandToCards();
            showToast(inp.checked ? '已开启：题目卡片自动展开数据分析' : '已关闭：题目卡片默认收起数据分析');
        });
    });
    bindQsaEvents();
}

// ============================================================
// 7. 讲评报表：题目明细 / 题型明细（还原基准截图）
//    题目明细 = 转置统计表（行=指标，列=题号）
//    题型明细 = 行式统计表（行=题型，列=指标）
//    两表共用：添加对比班级 / 导出Excel；题目明细另含：表格·柱状图、得分率升序、点题号全屏
//    数据口径：与「学生成绩」同源（6 道题 / 满分 105）；对比班级为模拟数据
// ============================================================
const QM_CLASS_NAME = '自动化巡检班-勿动';

// 题目基础数据：题号 / 题型 / 分值 / 年级·班级得分率；sub = 复合题的小问
const QM_QUESTIONS = [
    { no: '1', type: '单选题', score: 5, gradeRate: 82, classRate: 80, sub: null },
    { no: '2', type: '单选题', score: 5, gradeRate: 64, classRate: 60, sub: null },
    { no: '3', type: '单选题', score: 5, gradeRate: 45, classRate: 40, sub: null },
    { no: '4', type: '多选题', score: 10, gradeRate: 58, classRate: 55, sub: null },
    { no: '5', type: '填空题', score: 15, gradeRate: 42, classRate: 33, sub: null },
    {
        no: '6', type: '解答题', score: 65, gradeRate: 51, classRate: 45,
        sub: [
            { no: '6(1)', score: 15, gradeRate: 62, classRate: 58 },
            { no: '6(2)', score: 25, gradeRate: 48, classRate: 40 },
            { no: '6(3)', score: 25, gradeRate: 31, classRate: 25 },
        ],
    },
];

// 对比班级得分率（模拟）：按题号顺序给出，平均分由「分值 × 得分率」折算，与年级/班级同口径
const QM_COMPARE_RATES = {
    '1班': [84, 66, 48, 60, 36, 49],
    '2班': [78, 58, 36, 52, 30, 41],
    '3班': [70, 55, 44, 49, 28, 38],
};

const qmState = {
    view: 'table',        // 'table' | 'bar'
    rateAsc: false,       // 得分率从低到高排列
    compare: '',          // 对比班级
    groupByType: false,   // 题型明细-手动分组统计
    colWidths: {},        // 拖拽过的列宽（key: 列标识）
    keyLect: [],          // 重点讲评题号（按设置先后排列）
};
let qmChart = null;

const qmRound1 = (n) => Math.round(n * 10) / 10;
const qmAvg = (score, rate) => (rate == null ? null : qmRound1(score * rate / 100));
const qmRateOf = (avg, score) => (score ? Math.round(avg / score * 100) : null);
const qmCmpRate = (q, cls) => {
    const list = QM_COMPARE_RATES[cls];
    if (!list) return null;
    const idx = Number(q.no) - 1;
    return (idx >= 0 && idx < list.length) ? list[idx] : null;
};

function qmRateText(rate) {
    return (rate == null) ? '<span class="qm-na">*</span>' : rate + '%';
}
function qmNumText(v) {
    if (v == null) return '<span class="qm-na">*</span>';
    return Number.isInteger(v) ? String(v) : v.toFixed(1);
}
function qmOrderedQuestions() {
    const list = QM_QUESTIONS.slice();
    if (qmState.rateAsc) list.sort((a, b) => a.classRate - b.classRate);
    return list;
}

// ---------- 7.1 题目明细（转置表：行=指标，列=题号） ----------
function renderQuestionDetail() {
    const head = document.getElementById('qm-question-head');
    const body = document.getElementById('qm-question-body');
    const colgroup = document.getElementById('qm-question-colgroup');
    if (!head || !body || !colgroup) return;

    const qs = qmOrderedQuestions();
    const cmp = qmState.compare;

    // 首列固定宽度，其余列由 CSS 均分；拖拽过的列写回像素宽
    const labelW = qmState.colWidths.__questionLabel;
    colgroup.innerHTML = `<col class="qm-col-label"${labelW ? ` style="width:${labelW}px"` : ''}>`
        + qs.map(q => {
            const w = qmState.colWidths['q' + q.no];
            return `<col${w ? ` style="width:${w}px"` : ''}>`;
        }).join('');

    head.innerHTML = `<tr><th class="qm-corner">题号<span class="qm-resizer" data-resize-key="__questionLabel" title="拖拽调整列宽"></span></th>`
        + qs.map(q => {
            const keyOn = isQmKey(q.no);
            return `<th class="qm-qhead">
            <button type="button" class="qm-key${keyOn ? ' is-on' : ''}" data-qm-key="${q.no}" title="${keyOn ? '取消重点讲评' : '设置重点讲评'}" aria-pressed="${keyOn}" aria-label="${keyOn ? '取消重点讲评' : '设置重点讲评'}">${QM_KEY_SVG}</button>
            <button type="button" class="qm-qno" data-qno="${q.no}" title="点击全屏显示第 ${q.no} 题详情">${q.no}</button>
            ${q.sub ? `<span class="qm-sub-ico" title="复合题，含 ${q.sub.length} 个小问">${IC.layer}</span>` : ''}
            <span class="qm-resizer" data-resize-key="q${q.no}" title="拖拽调整列宽"></span>
        </th>`;
        }).join('') + `</tr>`;

    const rows = [
        { label: '年级得分率', cell: q => qmRateText(q.gradeRate) },
        { label: `${QM_CLASS_NAME}得分率`, cell: q => qmRateText(q.classRate) },
    ];
    if (cmp) rows.push({ label: `${cmp}得分率`, cell: q => qmRateText(qmCmpRate(q, cmp)) });
    rows.push({ label: '年级平均分', cell: q => qmNumText(qmAvg(q.score, q.gradeRate)) });
    rows.push({ label: `${QM_CLASS_NAME}平均分`, cell: q => qmNumText(qmAvg(q.score, q.classRate)) });
    if (cmp) rows.push({ label: `${cmp}平均分`, cell: q => qmNumText(qmAvg(q.score, qmCmpRate(q, cmp))) });

    body.innerHTML = rows.map(r => `<tr><td class="qm-row-label">${r.label}</td>`
        + qs.map(q => `<td class="qm-num">${r.cell(q)}</td>`).join('') + `</tr>`).join('');
}

// ---------- 7.2 题型明细（行式表：行=题型，列=指标） ----------
function qmTypeRows() {
    const cmp = qmState.compare;
    if (!qmState.groupByType) {
        // 默认：按题号逐行
        return QM_QUESTIONS.map(q => ({
            type: q.type,
            nos: q.no,
            score: q.score,
            gradeAvg: qmAvg(q.score, q.gradeRate),
            classAvg: qmAvg(q.score, q.classRate),
            cmpAvg: cmp ? qmAvg(q.score, qmCmpRate(q, cmp)) : null,
            gradeRate: q.gradeRate,
            classRate: q.classRate,
            cmpRate: cmp ? qmCmpRate(q, cmp) : null,
        }));
    }
    // 手动分组统计：同题型合并（分值与平均分累加，得分率按合并后重算）
    const byType = new Map();
    QM_QUESTIONS.forEach(q => {
        if (!byType.has(q.type)) byType.set(q.type, []);
        byType.get(q.type).push(q);
    });
    return Array.from(byType.entries()).map(([type, list]) => {
        const score = list.reduce((s, q) => s + q.score, 0);
        const gradeAvg = qmRound1(list.reduce((s, q) => s + q.score * q.gradeRate / 100, 0));
        const classAvg = qmRound1(list.reduce((s, q) => s + q.score * q.classRate / 100, 0));
        const cmpAvg = cmp ? qmRound1(list.reduce((s, q) => s + q.score * (qmCmpRate(q, cmp) || 0) / 100, 0)) : null;
        return {
            type,
            nos: list.map(q => q.no).join('、'),
            score, gradeAvg, classAvg, cmpAvg,
            gradeRate: qmRateOf(gradeAvg, score),
            classRate: qmRateOf(classAvg, score),
            cmpRate: cmp ? qmRateOf(cmpAvg, score) : null,
        };
    });
}

function renderTypeDetail() {
    const head = document.getElementById('qm-type-head');
    const body = document.getElementById('qm-type-body');
    const colgroup = document.getElementById('qm-type-colgroup');
    if (!head || !body || !colgroup) return;

    const rows = qmTypeRows();
    const cmp = qmState.compare;

    const cols = [
        { key: '__typeLabel', label: '题型', labelCol: true },
        { key: 'nos', label: '题号' },
        { key: 'score', label: '题型分值' },
        { key: 'gradeAvg', label: '年级平均分' },
        { key: 'classAvg', label: '班级平均分' },
    ];
    if (cmp) cols.push({ key: 'cmpAvg', label: `${cmp}平均分` });
    cols.push({ key: 'gradeRate', label: '年级得分率' }, { key: 'classRate', label: '班级得分率' });
    if (cmp) cols.push({ key: 'cmpRate', label: `${cmp}得分率` });

    colgroup.innerHTML = cols.map(c => {
        const w = qmState.colWidths[c.key];
        return `<col${c.labelCol ? ' class="qm-col-label"' : ''}${w ? ` style="width:${w}px"` : ''}>`;
    }).join('');

    head.innerHTML = `<tr>` + cols.map(c => `<th>${c.label}<span class="qm-resizer" data-resize-key="${c.key}" title="拖拽调整列宽"></span></th>`).join('') + `</tr>`;

    body.innerHTML = rows.map(r => `<tr>
        <td class="qm-row-label">${r.type}</td>
        <td class="qm-num">${r.nos}</td>
        <td class="qm-num">${r.score}</td>
        <td class="qm-num">${qmNumText(r.gradeAvg)}</td>
        <td class="qm-num">${qmNumText(r.classAvg)}</td>
        ${cmp ? `<td class="qm-num">${qmNumText(r.cmpAvg)}</td>` : ''}
        <td class="qm-num">${qmRateText(r.gradeRate)}</td>
        <td class="qm-num">${qmRateText(r.classRate)}</td>
        ${cmp ? `<td class="qm-num">${qmRateText(r.cmpRate)}</td>` : ''}
    </tr>`).join('');
}

// ---------- 7.3 表格 / 柱状图视图切换 ----------
function renderQmChart() {
    const el = document.getElementById('qm-question-chart');
    if (!el || typeof echarts === 'undefined') return;
    if (!qmChart) qmChart = echarts.init(el);

    const qs = qmOrderedQuestions();
    const cmp = qmState.compare;
    const series = [
        { name: '年级得分率', type: 'bar', barMaxWidth: 36, barGap: '18%', itemStyle: { color: '#bfd3f7' }, data: qs.map(q => q.gradeRate) },
        { name: QM_CLASS_NAME + '得分率', type: 'bar', barMaxWidth: 36, barGap: '18%', itemStyle: { color: '#2468f2' }, data: qs.map(q => q.classRate) },
    ];
    if (cmp) series.push({ name: cmp + '得分率', type: 'bar', barMaxWidth: 36, barGap: '18%', itemStyle: { color: '#f7ba1e' }, data: qs.map(q => qmCmpRate(q, cmp)) });

    qmChart.setOption({
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            formatter: (params) => {
                const q = qs[params[0].dataIndex];
                return `<b>第 ${q.no} 题</b>（${q.type} · ${q.score} 分）<br>`
                    + params.map(p => `${p.marker}${p.seriesName}：${p.value}%　平均分 ${qmNumText(qmAvg(q.score, p.value))}`).join('<br>');
            },
        },
        legend: { data: series.map(s => s.name), right: 8, top: 2, itemWidth: 12, itemHeight: 8, textStyle: { fontSize: 12, color: '#606266' } },
        grid: { left: 8, right: 16, top: 46, bottom: 8, containLabel: true },
        xAxis: {
            type: 'category',
            data: qs.map(q => '第' + q.no + '题'),
            axisTick: { show: false },
            axisLine: { lineStyle: { color: '#e4e7ed' } },
            axisLabel: { color: '#606266', fontSize: 12 },
        },
        yAxis: {
            type: 'value', max: 100, name: '得分率 %',
            nameTextStyle: { color: '#909399', fontSize: 12 },
            axisLabel: { color: '#909399', fontSize: 12, formatter: '{value}%' },
            splitLine: { lineStyle: { color: '#f0f2f5' } },
        },
        series,
    }, true);
    qmChart.resize();
}

function setQmView(view) {
    qmState.view = view;
    const wrap = document.getElementById('qm-question-wrap');
    const chartEl = document.getElementById('qm-question-chart');
    if (!wrap || !chartEl) return;
    if (view === 'bar') {
        wrap.style.display = 'none';
        chartEl.style.display = 'block';
        renderQmChart();
    } else {
        chartEl.style.display = 'none';
        wrap.style.display = 'block';
    }
}

// ---------- 7.4 列宽拖拽（表头右侧拖块，还原基准交互） ----------
// 全部列都写死像素后，表格改用像素总宽；否则 fixed 布局会把剩余宽度再摊回各列
function qmSyncTableWidth(table) {
    const cols = Array.from(table.querySelectorAll('colgroup col'));
    let total = 0;
    const allFixed = cols.every(c => {
        const w = parseFloat(c.style.width);
        if (w) { total += w; return true; }
        return false;
    });
    table.style.width = allFixed ? total + 'px' : '100%';
}

function initQmResize(table) {
    if (!table) return;
    table.addEventListener('mousedown', (e) => {
        const handle = e.target.closest('.qm-resizer');
        if (!handle) return;
        const th = handle.closest('th');
        if (!th) return;
        const idx = Array.prototype.indexOf.call(th.parentNode.children, th);
        const col = table.querySelectorAll('colgroup col')[idx];
        if (!col) return;

        e.preventDefault();
        const startX = e.clientX;
        const startW = col.getBoundingClientRect().width || th.getBoundingClientRect().width;
        const key = handle.dataset.resizeKey;
        document.body.classList.add('qm-resizing');

        const onMove = (ev) => {
            const w = Math.max(88, Math.round(startW + ev.clientX - startX));
            col.style.width = w + 'px';
            if (key) qmState.colWidths[key] = w;
            qmSyncTableWidth(table);
        };
        const onUp = () => {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
            document.body.classList.remove('qm-resizing');
        };
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
    });
}

// ---------- 7.5 题目全屏详情（点击题号打开） ----------
function openQmQuestionModal(no) {
    const q = QM_QUESTIONS.find(x => x.no === no);
    const modal = document.getElementById('qm-question-modal');
    const title = document.getElementById('qm-modal-title');
    const body = document.getElementById('qm-modal-body');
    if (!q || !modal || !body) return;

    const cmp = qmState.compare;
    const subHtml = q.sub ? `
        <h4 class="qm-modal-h4">子题拆分</h4>
        <table class="qm-table qm-sub-table">
            <thead><tr><th>小题</th><th>分值</th><th>年级平均分</th><th>班级平均分</th><th>年级得分率</th><th>班级得分率</th></tr></thead>
            <tbody>${q.sub.map(s => `<tr>
                <td class="qm-row-label">${s.no}</td>
                <td class="qm-num">${s.score}</td>
                <td class="qm-num">${qmNumText(qmAvg(s.score, s.gradeRate))}</td>
                <td class="qm-num">${qmNumText(qmAvg(s.score, s.classRate))}</td>
                <td class="qm-num">${s.gradeRate}%</td>
                <td class="qm-num">${s.classRate}%</td>
            </tr>`).join('')}</tbody>
        </table>` : '';

    body.innerHTML = `
        <div class="qm-modal-meta">
            <span class="qm-meta-tag">${q.type}</span>
            <span class="qm-meta-tag">题号 ${q.no}</span>
            <span class="qm-meta-tag">分值 ${q.score}</span>
            ${q.sub ? `<span class="qm-meta-tag primary">复合题 · ${q.sub.length} 个小问</span>` : ''}
            ${cmp ? `<span class="qm-meta-tag primary">已对比 ${cmp}</span>` : ''}
        </div>
        <div class="qm-modal-grid">
            <div class="qm-metric"><span>年级得分率</span><strong>${q.gradeRate}%</strong></div>
            <div class="qm-metric"><span>${QM_CLASS_NAME}得分率</span><strong>${q.classRate}%</strong></div>
            <div class="qm-metric"><span>年级平均分</span><strong>${qmNumText(qmAvg(q.score, q.gradeRate))}</strong></div>
            <div class="qm-metric"><span>${QM_CLASS_NAME}平均分</span><strong>${qmNumText(qmAvg(q.score, q.classRate))}</strong></div>
        </div>
        <h4 class="qm-modal-h4">题干</h4>
        <div class="qm-modal-stem">本小题没有题干，您可以点击此处来查看本小题的答案和解析。</div>
        ${subHtml}
        <h4 class="qm-modal-h4">答案与解析</h4>
        <div class="qm-modal-answer">
            <p><strong>参考答案：</strong>原型演示占位，接入题库后展示标准答案与评分细则。</p>
            <p><strong>解析：</strong>本题年级得分率 ${q.gradeRate}%、${QM_CLASS_NAME}得分率 ${q.classRate}%${cmp ? `、${cmp}得分率 ${qmCmpRate(q, cmp)}%` : ''}。讲评时建议先还原学生典型错答，再回到「知识点明细」定位失分知识点。</p>
        </div>`;

    if (title) title.textContent = `第 ${q.no} 题 · ${q.type}`;
    modal.style.display = 'flex';
    document.body.classList.add('qm-modal-open');
}

function closeQmQuestionModal() {
    const modal = document.getElementById('qm-question-modal');
    if (modal) modal.style.display = 'none';
    document.body.classList.remove('qm-modal-open');
}

// ---------- 7.6 初始化 ----------
function initQMReport() {
    renderQuestionDetail();
    renderTypeDetail();

    const viewToggle = document.getElementById('qm-view-toggle');
    if (viewToggle) {
        viewToggle.querySelectorAll('.segment-btn').forEach(btn => {
            btn.onclick = () => {
                if (btn.classList.contains('active')) return;
                viewToggle.querySelectorAll('.segment-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                setQmView(btn.dataset.qmView);
            };
        });
    }

    const ascCheck = document.getElementById('qm-rate-asc');
    if (ascCheck) {
        ascCheck.onchange = () => {
            qmState.rateAsc = ascCheck.checked;
            renderQuestionDetail();
            if (qmState.view === 'bar') renderQmChart();
        };
    }

    const groupCheck = document.getElementById('qm-group-check');
    if (groupCheck) {
        groupCheck.onchange = () => {
            qmState.groupByType = groupCheck.checked;
            renderTypeDetail();
            showToast(qmState.groupByType ? '已按题型合并统计（同题型多题分值 / 平均分累加）' : '已恢复按题号逐行统计');
        };
    }

    const classSelect = document.getElementById('qm-class-select');
    if (classSelect) {
        classSelect.onchange = () => {
            qmState.compare = classSelect.value;
            classSelect.classList.toggle('qm-has-value', !!qmState.compare);
            renderQuestionDetail();
            renderTypeDetail();
            if (qmState.view === 'bar') renderQmChart();
            if (qmState.compare) showToast(`已添加对比班级：${qmState.compare}（对比数据为模拟）`);
        };
    }

    const exportBtn = document.getElementById('qm-export-btn');
    if (exportBtn) {
        exportBtn.onclick = () => {
            const active = document.querySelector('.tab-nav .tab-item.active');
            const isType = !!(active && active.dataset.tab === 'type');
            const name = isType ? '题型明细' : '题目明细';
            const rows = isType ? qmTypeRows().length + ' 个题型' : QM_QUESTIONS.length + ' 道题';
            const scope = qmState.compare ? `含 ${qmState.compare} 对比` : '年级 / 班级两列';
            showToast(`原型演示：已导出《${name}》Excel（${rows}，${scope}）`);
        };
    }

    const qTable = document.getElementById('qm-question-table');
    if (qTable) {
        qTable.addEventListener('click', (e) => {
            const keyBtn = e.target.closest('.qm-key');
            if (keyBtn) { e.stopPropagation(); toggleQmKey(keyBtn.dataset.qmKey); return; }
            const btn = e.target.closest('.qm-qno');
            if (btn) openQmQuestionModal(btn.dataset.qno);
        });
        initQmResize(qTable);
    }
    const tTable = document.getElementById('qm-type-table');
    if (tTable) initQmResize(tTable);

    const modal = document.getElementById('qm-question-modal');
    if (modal) {
        modal.addEventListener('click', (e) => { if (e.target === modal) closeQmQuestionModal(); });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.style.display === 'flex') closeQmQuestionModal();
    });

    window.addEventListener('resize', () => { if (qmChart) qmChart.resize(); });
    initQmKeyLecture();
}

// ---------- 7.7 重点讲评（设置 / 取消，还原竞品「设置重点讲评」） ----------
// 表头左上角书签图标（灰 #a6b0c7 → 橙 #f4a050）；设置后表格上方出现「重点讲评：」标签行：
// 题号自动带出全部小问（如 6 + 6(1)(2)(3)），点任一 × 整题移除；
// 讲评课件卡片题号旁书签同步点亮（点击亦可切换）。讲评报表 1~6 题与课件卡片题号按顺序一一对应。
const QM_KEY_SVG = `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path transform="translate(2 2)" fill="currentColor" d="M1,0 L11,0 C11.5522847,0 12,0.44771525 12,1 L12,12 L7.34534559,10.3376234 C6.47535813,10.0269136 5.52464187,10.0269136 4.65465441,10.3376234 L0,12 L0,1 C0,0.44771525 0.44771525,0 1,0 Z"/></svg>`;
const QM_KEY_CLOSE_SVG = `<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M8.79066667,7.99866667 L13.0333333,3.756 C13.252,3.53733333 13.252,3.18266667 13.0333333,2.964 C12.8146667,2.74533333 12.46,2.74533333 12.2413333,2.964 L7.99866667,7.20666667 L3.756,2.964 C3.53733333,2.74533333 3.18266667,2.74533333 2.964,2.964 C2.74533333,3.18266667 2.74533333,3.53733333 2.964,3.756 L7.20666667,7.99866667 L2.964,12.2413333 C2.74533333,12.46 2.74533333,12.8146667 2.964,13.0333333 C3.07333333,13.1426667 3.21666667,13.1973333 3.36,13.1973333 C3.50333333,13.1973333 3.64666667,13.1426667 3.756,13.0333333 L7.99866667,8.79066667 L12.2413333,13.0333333 C12.3506667,13.1426667 12.494,13.1973333 12.6373333,13.1973333 C12.7806667,13.1973333 12.924,13.1426667 13.0333333,13.0333333 C13.252,12.8146667 13.252,12.46 13.0333333,12.2413333 L8.79066667,7.99866667 Z"/></svg>`;
// 讲评报表题号 ↔ 讲评课件卡片题号（按顺序对应，静态卡片「第一.1题」即第 1 题）
const QM_CW_QNO_MAP = { '1': '第一.1题', '2': '第4题', '3': '第7题', '4': '第8题', '5': '第12题', '6': '第15题' };
const CW_TO_QM_QNO = {};
Object.keys(QM_CW_QNO_MAP).forEach(k => { CW_TO_QM_QNO[QM_CW_QNO_MAP[k]] = k; });

function isQmKey(no) { return qmState.keyLect.indexOf(no) !== -1; }

function toggleQmKey(no, label) {
    if (!no) return;
    const on = isQmKey(no);
    if (on) qmState.keyLect = qmState.keyLect.filter(x => x !== no);
    else qmState.keyLect.push(no);
    syncQmKeyUI();
    const name = label || `第 ${no} 题`;
    showToast(on ? `已取消重点讲评：${name}` : `已设为重点讲评：${name}`);
}

function renderQmKeyRow() {
    const rows = document.querySelectorAll('.qm-key-row');
    if (!rows.length) return;
    let pills = '';
    qmState.keyLect.forEach(no => {
        const q = QM_QUESTIONS.find(x => x.no === no);
        if (!q) return;
        const nos = [q.no].concat((q.sub || []).map(s => s.no));
        pills += nos.map(n => `<span class="qm-key-pill">${n}<button type="button" class="qm-key-pill__close" data-qm-key-remove="${q.no}" title="取消重点讲评" aria-label="取消第 ${q.no} 题重点讲评">${QM_KEY_CLOSE_SVG}</button></span>`).join('');
    });
    rows.forEach(row => {
        if (!pills) { row.innerHTML = ''; row.style.display = 'none'; return; }
        row.innerHTML = `<span class="qm-key-label">重点讲评：</span><div class="qm-key-list">${pills}</div>`;
        row.style.display = 'flex';
    });
}

function syncCoursewareKeyMarks() {
    document.querySelectorAll('.cw-key[data-cw-key]').forEach(el => {
        const qmNo = CW_TO_QM_QNO[el.dataset.cwKey];
        const on = qmNo ? isQmKey(qmNo) : false;
        el.classList.toggle('is-on', on);
        el.setAttribute('aria-pressed', on ? 'true' : 'false');
        el.title = on ? '取消重点讲评' : '设置重点讲评';
        el.setAttribute('aria-label', el.title);
    });
}

function syncQmKeyUI() {
    renderQmKeyRow();
    syncCoursewareKeyMarks();
    // 表头书签状态随数据重绘（保留列宽 / 排序 / 对比班级）
    renderQuestionDetail();
}

let qmKeyBound = false;
function initQmKeyLecture() {
    renderQmKeyRow();
    syncCoursewareKeyMarks();
    if (qmKeyBound) return;
    qmKeyBound = true;
    document.addEventListener('click', (e) => {
        const closeBtn = e.target.closest('.qm-key-pill__close');
        if (closeBtn) { toggleQmKey(closeBtn.dataset.qmKeyRemove); return; }
        const cwKey = e.target.closest('.cw-key[data-cw-key]');
        if (cwKey) {
            const cwNo = cwKey.dataset.cwKey;
            const qmNo = CW_TO_QM_QNO[cwNo];
            if (qmNo) toggleQmKey(qmNo, cwNo);
        }
    });
}

// =========================
// 11. 班级对比 · 设置等级
// 等级阈值与报告侧同源（RP_CONFIG.grade 四档默认 90/80/60/30）；
// 本页对比表为演示数据，确定后仅保存口径并提示，不重算人数与率。
// =========================
const gradeLevelConfig = {
    mode: 'cumulative',   // 累计分段：优秀/良好/及格均按「得分率 ≥ 阈值」判定
    tiers: 4,             // 4 = 四档，5 = 五档（多一档「中等」）
    ex: 90, good: 80, mid: 70, pass: 60, low: 30,
    lowInclusive: true,   // 低分是否含端点：勾选为 ≤，否则为 <
    updated: false
};

function openGradeLevelModal() {
    const modal = document.getElementById('grade-level-modal');
    if (!modal) return;
    document.getElementById('gl-mode').value = gradeLevelConfig.mode;
    document.querySelectorAll('input[name="gl-tier-count"]').forEach(r => {
        r.checked = Number(r.value) === gradeLevelConfig.tiers;
    });
    document.getElementById('gl-ex').value = gradeLevelConfig.ex;
    document.getElementById('gl-good').value = gradeLevelConfig.good;
    document.getElementById('gl-mid').value = gradeLevelConfig.mid;
    document.getElementById('gl-pass').value = gradeLevelConfig.pass;
    document.getElementById('gl-low').value = gradeLevelConfig.low;
    document.getElementById('gl-low-include').checked = gradeLevelConfig.lowInclusive;
    syncGradeTierCount();
    syncGradeLowText();
    modal.style.display = 'flex';
}

function closeGradeLevelModal() {
    const modal = document.getElementById('grade-level-modal');
    if (modal) modal.style.display = 'none';
}

// 四档 / 五档切换：五档多一档「中等」，其余阈值口径不变
function syncGradeTierCount() {
    const picked = document.querySelector('input[name="gl-tier-count"]:checked');
    const five = !!picked && picked.value === '5';
    const midRow = document.getElementById('gl-mid-row');
    if (midRow) midRow.style.display = five ? 'flex' : 'none';
}

// 低分端点：勾选「包含 N%」时运算符从 < 变 ≤，文案跟随输入的阈值
function syncGradeLowText() {
    const include = document.getElementById('gl-low-include');
    const lowInput = document.getElementById('gl-low');
    const op = document.getElementById('gl-low-op');
    const val = document.getElementById('gl-low-val');
    if (op) op.textContent = include && include.checked ? '≤' : '<';
    if (val) val.textContent = lowInput && lowInput.value !== '' ? lowInput.value : '0';
}

function applyGradeLevel() {
    const num = (id) => Number(document.getElementById(id).value);
    const picked = document.querySelector('input[name="gl-tier-count"]:checked');
    const tiers = picked && picked.value === '5' ? 5 : 4;
    const ex = num('gl-ex');
    const good = num('gl-good');
    const mid = num('gl-mid');
    const pass = num('gl-pass');
    const low = num('gl-low');
    const seq = tiers === 5 ? [ex, good, mid, pass, low] : [ex, good, pass, low];

    if (seq.some(v => !Number.isFinite(v) || v < 0 || v > 100)) {
        showToast('得分率请填写 0–100 之间的数值');
        return;
    }
    for (let i = 1; i < seq.length; i++) {
        if (seq[i] >= seq[i - 1]) {
            showToast('累计分段需从高到低：优秀 > 良好' + (tiers === 5 ? ' > 中等' : '') + ' > 及格 > 低分');
            return;
        }
    }

    Object.assign(gradeLevelConfig, {
        mode: document.getElementById('gl-mode').value,
        tiers: tiers,
        ex: ex,
        good: good,
        mid: mid,
        pass: pass,
        low: low,
        lowInclusive: document.getElementById('gl-low-include').checked,
        updated: true
    });
    closeGradeLevelModal();
    showToast('等级阈值已保存：优秀 ≥ ' + ex + '% · 良好 ≥ ' + good + '%'
        + (tiers === 5 ? ' · 中等 ≥ ' + mid + '%' : '')
        + ' · 及格 ≥ ' + pass + '% · 低分 ' + (gradeLevelConfig.lowInclusive ? '≤' : '<') + ' ' + low + '%'
        + '（演示数据未按新阈值重算）');
}

// 弹窗：点击遮罩 / Esc 关闭，与题目详情弹窗同一交互
(function () {
    const modal = document.getElementById('grade-level-modal');
    if (!modal) return;
    modal.addEventListener('click', (e) => { if (e.target === modal) closeGradeLevelModal(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') closeGradeLevelModal();
    });
})();
