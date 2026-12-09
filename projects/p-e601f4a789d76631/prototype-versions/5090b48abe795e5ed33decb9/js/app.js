
/* ============================================================
   学科学情分析系统 - 逻辑层（合并版）
   功能来源：index.html(app.js) + 学科学情_独立版.html
   ============================================================ */

/* ---------------- Mock Data ---------------- */

// 知识体系树 / 能力体系树（三级层级）
const AppData = {
    kpTree: {
        id: 'root', name: '高中数学知识体系', mastery: 72, gradeMastery: 70, unmasteredCount: 45, level: 0,
        children: [
            {
                id: 'c1', name: '集合与逻辑', mastery: 85, gradeMastery: 80, unmasteredCount: 12, level: 1, children: [
                    {
                        id: 'c1-1', name: '集合运算', mastery: 92, gradeMastery: 88, unmasteredCount: 5, level: 2, children: [
                            { id: 'c1-1-1', name: '并集与交集', mastery: 95, gradeMastery: 92, unmasteredCount: 2, level: 3 },
                            { id: 'c1-1-2', name: '补集', mastery: 88, gradeMastery: 85, unmasteredCount: 3, level: 3 },
                            { id: 'c1-1-3', name: '子集与真子集', mastery: 90, gradeMastery: 87, unmasteredCount: 2, level: 3 }
                        ]
                    },
                    {
                        id: 'c1-2', name: '常用逻辑用语', mastery: 72, gradeMastery: 75, unmasteredCount: 18, level: 2, children: [
                            { id: 'c1-2-1', name: '充分与必要条件', mastery: 70, gradeMastery: 74, unmasteredCount: 9, level: 3 },
                            { id: 'c1-2-2', name: '全称与存在量词', mastery: 68, gradeMastery: 71, unmasteredCount: 8, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c2', name: '函数基础', mastery: 55, gradeMastery: 62, unmasteredCount: 36, level: 1, children: [
                    {
                        id: 'c2-1', name: '函数的概念', mastery: 58, gradeMastery: 60, unmasteredCount: 20, level: 2, children: [
                            { id: 'c2-1-1', name: '定义域值域', mastery: 62, gradeMastery: 65, unmasteredCount: 15, level: 3 },
                            { id: 'c2-1-2', name: '对应关系与解析式', mastery: 60, gradeMastery: 62, unmasteredCount: 12, level: 3 },
                            { id: 'c2-1-3', name: '分段函数', mastery: 55, gradeMastery: 58, unmasteredCount: 14, level: 3 }
                        ]
                    },
                    {
                        id: 'c2-2', name: '函数性质', mastery: 52, gradeMastery: 56, unmasteredCount: 24, level: 2, children: [
                            { id: 'c2-2-1', name: '单调性', mastery: 45, gradeMastery: 50, unmasteredCount: 21, level: 3 },
                            { id: 'c2-2-2', name: '奇偶性', mastery: 58, gradeMastery: 60, unmasteredCount: 12, level: 3 },
                            { id: 'c2-2-3', name: '最值', mastery: 50, gradeMastery: 54, unmasteredCount: 16, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c3', name: '指数与对数', mastery: 42, gradeMastery: 50, unmasteredCount: 40, level: 1, children: [
                    {
                        id: 'c3-1', name: '指数运算', mastery: 48, gradeMastery: 52, unmasteredCount: 20, level: 2, children: [
                            { id: 'c3-1-1', name: '指数幂运算', mastery: 50, gradeMastery: 55, unmasteredCount: 10, level: 3 },
                            { id: 'c3-1-2', name: '指数函数', mastery: 46, gradeMastery: 50, unmasteredCount: 12, level: 3 }
                        ]
                    },
                    {
                        id: 'c3-2', name: '对数运算', mastery: 40, gradeMastery: 48, unmasteredCount: 22, level: 2, children: [
                            { id: 'c3-2-1', name: '对数运算法则', mastery: 42, gradeMastery: 47, unmasteredCount: 11, level: 3 },
                            { id: 'c3-2-2', name: '对数函数', mastery: 38, gradeMastery: 44, unmasteredCount: 13, level: 3 },
                            { id: 'c3-2-3', name: '换底公式', mastery: 45, gradeMastery: 49, unmasteredCount: 9, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c4', name: '三角函数', mastery: 78, gradeMastery: 72, unmasteredCount: 10, level: 1, children: [
                    {
                        id: 'c4-1', name: '任意角与弧度制', mastery: 85, gradeMastery: 82, unmasteredCount: 4, level: 2, children: [
                            { id: 'c4-1-1', name: '角度与弧度互化', mastery: 88, gradeMastery: 85, unmasteredCount: 2, level: 3 },
                            { id: 'c4-1-2', name: '象限角判断', mastery: 82, gradeMastery: 79, unmasteredCount: 3, level: 3 }
                        ]
                    },
                    {
                        id: 'c4-2', name: '三角恒等变换', mastery: 72, gradeMastery: 70, unmasteredCount: 8, level: 2, children: [
                            { id: 'c4-2-1', name: '同角基本关系', mastery: 78, gradeMastery: 75, unmasteredCount: 4, level: 3 },
                            { id: 'c4-2-2', name: '诱导公式', mastery: 70, gradeMastery: 69, unmasteredCount: 6, level: 3 },
                            { id: 'c4-2-3', name: '和差角公式', mastery: 65, gradeMastery: 66, unmasteredCount: 8, level: 3 },
                            { id: 'c4-2-4', name: '二倍角公式', mastery: 68, gradeMastery: 67, unmasteredCount: 7, level: 3 }
                        ]
                    },
                    {
                        id: 'c4-3', name: '三角函数图像', mastery: 75, gradeMastery: 71, unmasteredCount: 6, level: 2, children: [
                            { id: 'c4-3-1', name: '正弦函数图像与性质', mastery: 78, gradeMastery: 74, unmasteredCount: 3, level: 3 },
                            { id: 'c4-3-2', name: '余弦函数图像与性质', mastery: 76, gradeMastery: 72, unmasteredCount: 3, level: 3 },
                            { id: 'c4-3-3', name: '正切函数图像与性质', mastery: 70, gradeMastery: 69, unmasteredCount: 5, level: 3 },
                            { id: 'c4-3-4', name: '图像变换', mastery: 72, gradeMastery: 70, unmasteredCount: 5, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c5', name: '平面向量', mastery: 74, gradeMastery: 71, unmasteredCount: 12, level: 1, children: [
                    {
                        id: 'c5-1', name: '向量的概念', mastery: 82, gradeMastery: 78, unmasteredCount: 4, level: 2, children: [
                            { id: 'c5-1-1', name: '向量的模', mastery: 85, gradeMastery: 81, unmasteredCount: 2, level: 3 },
                            { id: 'c5-1-2', name: '相等向量与共线向量', mastery: 80, gradeMastery: 76, unmasteredCount: 3, level: 3 },
                            { id: 'c5-1-3', name: '单位向量', mastery: 84, gradeMastery: 80, unmasteredCount: 2, level: 3 }
                        ]
                    },
                    {
                        id: 'c5-2', name: '向量的运算', mastery: 70, gradeMastery: 68, unmasteredCount: 8, level: 2, children: [
                            { id: 'c5-2-1', name: '向量加减法', mastery: 75, gradeMastery: 72, unmasteredCount: 4, level: 3 },
                            { id: 'c5-2-2', name: '数乘运算', mastery: 72, gradeMastery: 70, unmasteredCount: 5, level: 3 },
                            { id: 'c5-2-3', name: '数量积运算', mastery: 65, gradeMastery: 63, unmasteredCount: 7, level: 3 }
                        ]
                    },
                    {
                        id: 'c5-3', name: '向量的应用', mastery: 68, gradeMastery: 66, unmasteredCount: 7, level: 2, children: [
                            { id: 'c5-3-1', name: '向量法解几何', mastery: 66, gradeMastery: 64, unmasteredCount: 4, level: 3 },
                            { id: 'c5-3-2', name: '解三角形', mastery: 70, gradeMastery: 68, unmasteredCount: 5, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c6', name: '数列', mastery: 65, gradeMastery: 62, unmasteredCount: 16, level: 1, children: [
                    {
                        id: 'c6-1', name: '数列的概念', mastery: 72, gradeMastery: 70, unmasteredCount: 5, level: 2, children: [
                            { id: 'c6-1-1', name: '通项公式', mastery: 75, gradeMastery: 72, unmasteredCount: 3, level: 3 },
                            { id: 'c6-1-2', name: '递推关系', mastery: 68, gradeMastery: 66, unmasteredCount: 5, level: 3 }
                        ]
                    },
                    {
                        id: 'c6-2', name: '等差数列', mastery: 66, gradeMastery: 63, unmasteredCount: 8, level: 2, children: [
                            { id: 'c6-2-1', name: '等差数列通项与求和', mastery: 70, gradeMastery: 67, unmasteredCount: 4, level: 3 },
                            { id: 'c6-2-2', name: '等差数列性质应用', mastery: 62, gradeMastery: 60, unmasteredCount: 6, level: 3 }
                        ]
                    },
                    {
                        id: 'c6-3', name: '等比数列', mastery: 58, gradeMastery: 57, unmasteredCount: 10, level: 2, children: [
                            { id: 'c6-3-1', name: '等比数列通项与求和', mastery: 60, gradeMastery: 58, unmasteredCount: 6, level: 3 },
                            { id: 'c6-3-2', name: '等比数列性质应用', mastery: 56, gradeMastery: 55, unmasteredCount: 7, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c7', name: '不等式', mastery: 70, gradeMastery: 68, unmasteredCount: 14, level: 1, children: [
                    { id: 'c7-1', name: '不等式性质', mastery: 78, gradeMastery: 75, unmasteredCount: 5, level: 2 },
                    {
                        id: 'c7-2', name: '一元二次不等式', mastery: 72, gradeMastery: 70, unmasteredCount: 6, level: 2, children: [
                            { id: 'c7-2-1', name: '一元二次不等式解法', mastery: 74, gradeMastery: 72, unmasteredCount: 3, level: 3 },
                            { id: 'c7-2-2', name: '恒成立问题', mastery: 66, gradeMastery: 64, unmasteredCount: 6, level: 3 }
                        ]
                    },
                    {
                        id: 'c7-3', name: '基本不等式', mastery: 62, gradeMastery: 60, unmasteredCount: 8, level: 2, children: [
                            { id: 'c7-3-1', name: '均值不等式应用', mastery: 60, gradeMastery: 58, unmasteredCount: 7, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c8', name: '立体几何', mastery: 68, gradeMastery: 66, unmasteredCount: 15, level: 1, children: [
                    {
                        id: 'c8-1', name: '空间几何体', mastery: 75, gradeMastery: 72, unmasteredCount: 5, level: 2, children: [
                            { id: 'c8-1-1', name: '表面积与体积', mastery: 78, gradeMastery: 75, unmasteredCount: 3, level: 3 },
                            { id: 'c8-1-2', name: '三视图与直观图', mastery: 72, gradeMastery: 70, unmasteredCount: 5, level: 3 }
                        ]
                    },
                    {
                        id: 'c8-2', name: '位置关系', mastery: 65, gradeMastery: 63, unmasteredCount: 8, level: 2, children: [
                            { id: 'c8-2-1', name: '线面平行', mastery: 68, gradeMastery: 66, unmasteredCount: 4, level: 3 },
                            { id: 'c8-2-2', name: '线面垂直', mastery: 62, gradeMastery: 61, unmasteredCount: 6, level: 3 },
                            { id: 'c8-2-3', name: '面面平行与垂直', mastery: 60, gradeMastery: 59, unmasteredCount: 7, level: 3 }
                        ]
                    },
                    {
                        id: 'c8-3', name: '空间向量', mastery: 60, gradeMastery: 58, unmasteredCount: 8, level: 2, children: [
                            { id: 'c8-3-1', name: '空间向量运算', mastery: 58, gradeMastery: 57, unmasteredCount: 5, level: 3 },
                            { id: 'c8-3-2', name: '法向量求法', mastery: 61, gradeMastery: 59, unmasteredCount: 4, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c9', name: '解析几何', mastery: 63, gradeMastery: 61, unmasteredCount: 18, level: 1, children: [
                    {
                        id: 'c9-1', name: '直线与方程', mastery: 72, gradeMastery: 69, unmasteredCount: 6, level: 2, children: [
                            { id: 'c9-1-1', name: '斜率与倾斜角', mastery: 75, gradeMastery: 72, unmasteredCount: 3, level: 3 },
                            { id: 'c9-1-2', name: '直线方程', mastery: 70, gradeMastery: 68, unmasteredCount: 4, level: 3 },
                            { id: 'c9-1-3', name: '距离公式', mastery: 73, gradeMastery: 70, unmasteredCount: 3, level: 3 }
                        ]
                    },
                    {
                        id: 'c9-2', name: '圆与方程', mastery: 68, gradeMastery: 66, unmasteredCount: 6, level: 2, children: [
                            { id: 'c9-2-1', name: '圆的方程', mastery: 70, gradeMastery: 68, unmasteredCount: 3, level: 3 },
                            { id: 'c9-2-2', name: '直线与圆位置关系', mastery: 66, gradeMastery: 64, unmasteredCount: 5, level: 3 }
                        ]
                    },
                    {
                        id: 'c9-3', name: '圆锥曲线', mastery: 55, gradeMastery: 54, unmasteredCount: 12, level: 2, children: [
                            { id: 'c9-3-1', name: '椭圆', mastery: 60, gradeMastery: 58, unmasteredCount: 6, level: 3 },
                            { id: 'c9-3-2', name: '双曲线', mastery: 52, gradeMastery: 52, unmasteredCount: 8, level: 3 },
                            { id: 'c9-3-3', name: '抛物线', mastery: 56, gradeMastery: 55, unmasteredCount: 7, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c10', name: '概率统计', mastery: 73, gradeMastery: 70, unmasteredCount: 10, level: 1, children: [
                    {
                        id: 'c10-1', name: '统计', mastery: 76, gradeMastery: 73, unmasteredCount: 4, level: 2, children: [
                            { id: 'c10-1-1', name: '抽样方法', mastery: 80, gradeMastery: 77, unmasteredCount: 2, level: 3 },
                            { id: 'c10-1-2', name: '频率分布直方图', mastery: 74, gradeMastery: 71, unmasteredCount: 3, level: 3 },
                            { id: 'c10-1-3', name: '均值与方差', mastery: 72, gradeMastery: 70, unmasteredCount: 4, level: 3 }
                        ]
                    },
                    {
                        id: 'c10-2', name: '概率', mastery: 70, gradeMastery: 67, unmasteredCount: 6, level: 2, children: [
                            { id: 'c10-2-1', name: '排列组合', mastery: 62, gradeMastery: 61, unmasteredCount: 6, level: 3 },
                            { id: 'c10-2-2', name: '古典概型', mastery: 74, gradeMastery: 71, unmasteredCount: 3, level: 3 },
                            { id: 'c10-2-3', name: '事件关系与独立性', mastery: 66, gradeMastery: 64, unmasteredCount: 5, level: 3 }
                        ]
                    }
                ]
            },
            {
                id: 'c11', name: '导数及其应用', mastery: 58, gradeMastery: 56, unmasteredCount: 20, level: 1, children: [
                    {
                        id: 'c11-1', name: '导数概念', mastery: 64, gradeMastery: 62, unmasteredCount: 6, level: 2, children: [
                            { id: 'c11-1-1', name: '导数的定义', mastery: 66, gradeMastery: 64, unmasteredCount: 3, level: 3 },
                            { id: 'c11-1-2', name: '导数的几何意义', mastery: 62, gradeMastery: 60, unmasteredCount: 4, level: 3 }
                        ]
                    },
                    {
                        id: 'c11-2', name: '导数运算', mastery: 60, gradeMastery: 58, unmasteredCount: 8, level: 2, children: [
                            { id: 'c11-2-1', name: '基本初等函数导数', mastery: 63, gradeMastery: 61, unmasteredCount: 4, level: 3 },
                            { id: 'c11-2-2', name: '复合函数求导', mastery: 55, gradeMastery: 54, unmasteredCount: 6, level: 3 }
                        ]
                    },
                    {
                        id: 'c11-3', name: '导数应用', mastery: 52, gradeMastery: 51, unmasteredCount: 12, level: 2, children: [
                            { id: 'c11-3-1', name: '单调性与极值', mastery: 50, gradeMastery: 50, unmasteredCount: 8, level: 3 },
                            { id: 'c11-3-2', name: '最值问题', mastery: 54, gradeMastery: 52, unmasteredCount: 6, level: 3 },
                            { id: 'c11-3-3', name: '恒成立与零点', mastery: 48, gradeMastery: 49, unmasteredCount: 9, level: 3 }
                        ]
                    }
                ]
            }
        ]
    },
    abilityTree: {
        id: 'root-a', name: '高中数学核心素养', mastery: 65, gradeMastery: 62, unmasteredCount: 28, level: 0,
        children: [
            {
                id: 'a1', name: '数学运算', mastery: 72, gradeMastery: 70, unmasteredCount: 10, level: 1, children: [
                    {
                        id: 'a1-1', name: '代数计算', mastery: 75, gradeMastery: 72, unmasteredCount: 4, level: 2, children: [
                            { id: 'a1-1-1', name: '整式加减', mastery: 90, gradeMastery: 85, unmasteredCount: 1, level: 3 },
                            { id: 'a1-1-2', name: '分式化简', mastery: 60, gradeMastery: 65, unmasteredCount: 3, level: 3 }
                        ]
                    },
                    { id: 'a1-2', name: '估值计算', mastery: 68, gradeMastery: 65, unmasteredCount: 6, level: 2 }
                ]
            },
            {
                id: 'a2', name: '逻辑推理', mastery: 48, gradeMastery: 55, unmasteredCount: 15, level: 1, children: [
                    { id: 'a2-1', name: '归纳推理', mastery: 50, gradeMastery: 52, unmasteredCount: 8, level: 2 },
                    { id: 'a2-2', name: '演绎推理', mastery: 45, gradeMastery: 58, unmasteredCount: 7, level: 2 }
                ]
            },
            { id: 'a3', name: '直观想象', mastery: 88, gradeMastery: 82, unmasteredCount: 3, level: 1 },
            { id: 'a4', name: '数学建模', mastery: 65, gradeMastery: 60, unmasteredCount: 5, level: 1 }
        ]
    }
};

// 知识点 -> 作业考试明细（type: exam 考试 / assignment 作业）
const mockKPRawData = {
    "集合与逻辑": [
        { name: "2026-27学年第一次月考", qno: "1、3、7", rate: 95, gradeRate: 90, type: 'exam' },
        { name: "高中数学必修一同步作业 (三)", qno: "2、5", rate: 90, gradeRate: 88, type: 'assignment' }
    ],
    "集合运算": [
        { name: "2026-27学年第一次月考", qno: "1、3", rate: 95, gradeRate: 90, type: 'exam' },
        { name: "高中数学必修一同步作业 (三)", qno: "2", rate: 90, gradeRate: 88, type: 'assignment' }
    ],
    "并集与交集": [
        { name: "2026-27学年第一次月考", qno: "1", rate: 98, gradeRate: 92, type: 'exam' }
    ],
    "补集": [
        { name: "2026-27学年第一次月考", qno: "7", rate: 85, gradeRate: 80, type: 'exam' }
    ],
    "常用逻辑用语": [
        { name: "十一月期中联考", qno: "4、9", rate: 72, gradeRate: 75, type: 'exam' }
    ],
    "函数基础": [
        { name: "十一月期中联考", qno: "12、15", rate: 55, gradeRate: 60, type: 'exam' },
        { name: "期末模拟冲刺卷 (一)", qno: "10", rate: 58, gradeRate: 62, type: 'exam' },
        { name: "高中数学必修一同步作业 (五)", qno: "3、6", rate: 62, gradeRate: 64, type: 'assignment' }
    ],
    "三角函数": [
        { name: "2026-27学年第一次月考", qno: "18、20", rate: 80, gradeRate: 74, type: 'exam' },
        { name: "高中数学必修一同步作业 (三)", qno: "8、11", rate: 76, gradeRate: 71, type: 'assignment' }
    ],
    "指数与对数": [
        { name: "十一月期中联考", qno: "13、16", rate: 42, gradeRate: 50, type: 'exam' },
        { name: "高中数学必修一同步作业 (七)", qno: "5", rate: 48, gradeRate: 53, type: 'assignment' }
    ]
};

// 能力 -> 作业考试明细
const mockAbilityRawData = {
    "数学运算": [
        { name: "2026-27学年第一次月考", qno: "2、6", rate: 72, gradeRate: 70, type: 'exam' },
        { name: "高中数学必修一同步作业 (三)", qno: "4", rate: 68, gradeRate: 66, type: 'assignment' }
    ],
    "逻辑推理": [
        { name: "十一月期中联考", qno: "14、19", rate: 48, gradeRate: 55, type: 'exam' },
        { name: "单元检测试卷", qno: "9", rate: 52, gradeRate: 57, type: 'exam' }
    ],
    "直观想象": [
        { name: "2026-27学年第一次月考", qno: "17", rate: 88, gradeRate: 82, type: 'exam' },
        { name: "高中数学必修一同步作业 (四)", qno: "7、10", rate: 84, gradeRate: 80, type: 'assignment' }
    ],
    "数学建模": [
        { name: "期末模拟冲刺卷 (一)", qno: "21", rate: 65, gradeRate: 60, type: 'exam' },
        { name: "高中数学必修一同步作业 (八)", qno: "6", rate: 60, gradeRate: 58, type: 'assignment' }
    ]
};

// 筛选列表（作业 / 考试）
const ModalData = {
    assignments: [
        { id: 'a1', name: '2026年09月09日数学作业', date: '2026-09-09', checked: true },
        { id: 'a2', name: '2026年09月08日数学作业', date: '2026-09-08', checked: true },
        { id: 'a3', name: '2026年09月07日数学作业', date: '2026-09-07', checked: true },
        { id: 'a4', name: '2026年09月06日数学作业', date: '2026-09-06', checked: true },
        { id: 'a5', name: '2026年09月05日数学作业', date: '2026-09-05', checked: true },
        { id: 'a6', name: '2026年09月04日数学作业', date: '2026-09-04', checked: true },
        { id: 'a7', name: '2026年09月03日数学作业', date: '2026-09-03', checked: true },
        { id: 'a8', name: '2026年09月02日数学作业', date: '2026-09-02', checked: true },
        { id: 'a9', name: '2026年09月01日数学作业', date: '2026-09-01', checked: true },
        { id: 'a10', name: '2026年08月31日数学作业', date: '2026-08-31', checked: true },
        { id: 'a11', name: '2026年08月30日数学作业', date: '2026-08-30', checked: true },
        { id: 'a12', name: '2026年08月29日数学作业', date: '2026-08-29', checked: true }
    ],
    exams: [
        { id: 'e1', name: '2026年09月期中调研考试', date: '2026-09-20', checked: true },
        { id: 'e2', name: '2026年09月第一次月考', date: '2026-09-28', checked: true },
        { id: 'e3', name: '2026年09月单元摸底卷', date: '2026-09-12', checked: true },
        { id: 'e4', name: '2026年1月统考', date: '2026-01-15', checked: true },
        { id: 'e5', name: '高一数学入园测试', date: '2026-09-01', checked: true },
        { id: 'e6', name: '高一数学第一次周练', date: '2026-09-05', checked: true },
        { id: 'e7', name: '高一数学第二次周练', date: '2026-09-12', checked: true },
        { id: 'e8', name: '高一数学第三次周练', date: '2026-09-19', checked: true },
        { id: 'e9', name: '高一数学第四次周练', date: '2026-09-26', checked: true },
        { id: 'e10', name: '九月名校联考(1)', date: '2026-09-22', checked: true },
        { id: 'e11', name: '九月名校联考(2)', date: '2026-09-23', checked: true },
        { id: 'e12', name: '九月名校联考(3)', date: '2026-09-24', checked: true }
    ]
};

// 统计份数上限：作业 + 考试合计最多 20 份（两栏共用一个配额，不是每栏 20）。
// 默认选中「最近 20 份」：两栏合并后按日期从新到旧取前 20，同日按列表原序（作业列在前，稳定排序）
const SOURCE_MAX_SELECT = 20;
const sourceDateDesc = (a, b) => String(b.date || '').localeCompare(String(a.date || ''));

// 年级 / 班级二级菜单
const gradeClassData = {
    '高一': ['全部班级', '1班', '2班'],
    '高二': ['全部班级', '1班', '2班'],
    '高三': ['全部班级', '1班']
};
const cascadeState = { grade: '高二', class: '1班' };   // 默认选中高二1班
let browseGrade = cascadeState.grade;                    // 面板中正在浏览的年级

// 教师任教学年（演示）：下拉只渲染学年标签；grade/cls 是该学年该班学生群体所在的年级班级，
// 仅用于按学年回查数据，页面不呈现（查询口径见 PRD XK-02）
const TEACHER_AUTH_YEARS = [
    { label: '2026-2027学年', grade: '高二', cls: '1班', current: true },
    { label: '2025-2026学年', grade: '高一', cls: '1班' },
    { label: '2024-2025学年', grade: '高一', cls: '2班' },
    { label: '2023-2024学年', grade: '高一', cls: '2班' }
];

// 主模块轻量 toast（复用学生追踪的全局 #stToast 元素）
let mainToastTimer = null;
function mainToast(msg) {
    const t = document.getElementById('stToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(mainToastTimer);
    mainToastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

// 共性错题（带知识体系 / 维度 / 知识点 / 来源标签）
const mistakeData = [
    { id: "一、1", content: "已知集合 A = {x|x^2-3x+2=0}, B={x|1<x<3}, 则 A∩B = ?", classRate: 42, gradeRate: 45, system: 'sync', dimension: 'kp', kp: '集合与逻辑', source: '2026-27学年第一次月考' },
    { id: "二、4", content: "已知函数 f(x) = sin(wx + φ) 的部分图像如图所示，求 w 和 φ 的值。", classRate: 38, gradeRate: 40, system: 'sync', dimension: 'kp', kp: '三角函数', source: '高中数学必修一同步作业(三)' },
    { id: "三、5", content: "设 f(x) 是定义在 R 上的奇函数，当 x>0 时 f(x) = 2^x - 1，则 f(-1) = ?", classRate: 55, gradeRate: 58, system: 'sync', dimension: 'kp', kp: '函数基础', source: '单元检测试卷' },
    { id: "四、2", content: "在直角坐标系中，直线 l 过点 (1,2) 且与圆 x^2+y^2=5 相切，则 l 的方程为？", classRate: 32, gradeRate: 35, system: 'exam', dimension: 'kp', kp: '指数与对数', source: '高考模拟卷 A' }
];

const abilityMistakeData = [
    { id: "三、2", content: "利用导数证明不等式：ln(x+1) < x (x>0)。", classRate: 25, gradeRate: 30, system: 'sync', dimension: 'ability', kp: '逻辑推理', source: '同步作业(十二)' },
    { id: "四、1", content: "求四面体 ABCD 中点 E 到平面 BCD 的距离。", classRate: 52, gradeRate: 50, system: 'exam', dimension: 'ability', kp: '直观想象', source: '高考复习题册' }
];

// 知识点标签配色（错题筛选面板用）
const kpTagColors = {
    '集合与逻辑': '#3b82f6', '函数基础': '#ef4444', '指数与对数': '#f59e0b',
    '三角函数': '#10b981', '平面向量': '#f97316', '数列': '#8b5cf6',
    '不等式': '#14b8a6', '立体几何': '#06b6d4', '解析几何': '#ec4899',
    '概率统计': '#84cc16', '导数及其应用': '#6366f1',
    '数学运算': '#3b82f6', '逻辑推理': '#ef4444', '直观想象': '#10b981', '数学建模': '#f59e0b'
};

/* ---------------- 周期分析数据（整合自班级周期分析报告） ---------------- */

// 纳入统计的任务序列（时间正序，名称与学情来源 / 明细数据保持一致）
// chapter/score/submitted 为任务清单演示字段（已交口径与顶部提交率 288/276 自洽）；
// 「首要薄弱点」不在此预置：由该场题目挂接的末级知识点得分率派生（见 periodTaskWeakAtoms）
const periodTasks = [
    { name: '第一次月考', full: '2026-27学年第一次月考', date: '2026-09-28', type: 'exam', classRate: 72.4, gradeRate: 70.2, chapter: '集合与逻辑', score: 100, submitted: 48 },
    { name: '同步作业(三)', full: '高中数学必修一同步作业 (三)', date: '2026-10-09', type: 'assignment', classRate: 68.1, gradeRate: 66.8, chapter: '函数基础', score: 50, submitted: 46 },
    { name: '同步作业(五)', full: '高中数学必修一同步作业 (五)', date: '2026-10-16', type: 'assignment', classRate: 74.6, gradeRate: 72.1, chapter: '指数与对数', score: 50, submitted: 48 },
    { name: '期中联考', full: '十一月期中联考', date: '2026-11-13', type: 'exam', classRate: 63.4, gradeRate: 65.9, chapter: '函数基础', score: 100, submitted: 44 },
    { name: '同步作业(七)', full: '高中数学必修一同步作业 (七)', date: '2026-11-20', type: 'assignment', classRate: 71.3, gradeRate: 69.8, chapter: '指数与对数', score: 50, submitted: 45 },
    { name: '冲刺卷(一)', full: '期末模拟冲刺卷 (一)', date: '2026-12-11', type: 'exam', classRate: 76.8, gradeRate: 75.4, chapter: '综合测试', score: 100, submitted: 45 }
];

// 班级未批改判定：得分率缺失（null / undefined / 非有限数）。未知 ≠ 0——
// null 参与求和会被当成 0 分、参与 Math.max 会被当成 0 下限、参与「本班 > 年级」会被判成落后，
// 三处都会把「老师还没批」说成「考了 0 分」。故所有消费点必须先过这道判定。
function periodScored(t) {
    return !!t && t.classRate != null && isFinite(t.classRate);
}
// 年级侧同理：年级未批改时该场也不该拿来做「本班 vs 年级」比较
function periodGradeScored(t) {
    return !!t && t.gradeRate != null && isFinite(t.gradeRate);
}

// 错因体系（仅名称 + 配色；干预文案不在此预置，统一走 causeAdviceOf 的通用指标模板，
// 保证错因种类随学科扩展时无需逐名补文案）
const CAUSE_DEFS = [
    { name: '计算失误', color: '#ef4444' },
    { name: '概念混淆', color: '#f59e0b' },
    { name: '审题不清', color: '#f97316' },
    { name: '方法选择', color: '#8b5cf6' },
    { name: '书写规范', color: '#3b82f6' },
    { name: '未作答', color: '#94a3b8' }
];

// 错因配色兜底：错因种类随学科/题目动态扩展（CAUSE_DEFS 仅为当前演示集），未预置颜色的错因按色板循环取色；
// 引用处一律走 causeColorOf，不直接读 def.color，保证任意错因集合下图表 / 图例 / tooltip 配色一致
const CAUSE_PALETTE = ['#ef4444', '#f59e0b', '#f97316', '#8b5cf6', '#3b82f6', '#94a3b8', '#10b981', '#ec4899', '#06b6d4', '#84cc16'];
function causeColorOf(def, idx) {
    return (def && def.color) || CAUSE_PALETTE[idx % CAUSE_PALETTE.length];
}
// 错因干预文案：与错因名称 / 学科完全解耦，只由「方向 + 幅度 + 末次占比 + 逐场单调性」四个通用指标驱动。
// 错因名只出现在条目头部（数据展示），不进入文案模板；任意学科新增错因种类无需补文案。
// 阈值：急升 Δ≥6 个百分点；高位末次占比 ≥30%；低位末次占比 ≤10%。优先级：急升 > 高位 > 常规；低位 > 常规。
const CAUSE_ADVICE_HIGH_SHARE = 30;
const CAUSE_ADVICE_LOW_SHARE = 10;
const CAUSE_ADVICE_SURGE = 6;
function causeAdviceOf(d) {
    const up = d.delta > 0;
    const series = d.series || [];
    const mono = series.length > 1 && series.every((v, i) => i === 0 || (up ? v >= series[i - 1] : v <= series[i - 1]));
    const dir = up
        ? (mono ? '占比逐场持续上升' : '占比波动上行')
        : (mono ? '占比逐场稳步下降' : '占比波动回落');
    if (up) {
        if (d.delta >= CAUSE_ADVICE_SURGE) return `${dir}，升幅达 ${d.delta} 个百分点：建议先复盘近期任务中该错因的典型题、定位共性触发条件，再安排专项干预`;
        if (d.to >= CAUSE_ADVICE_HIGH_SHARE) return `${dir}且末次占比已 ≥${CAUSE_ADVICE_HIGH_SHARE}%：建议列为本周期首要干预错因，短时高频专项讲练 + 下周期复测验证`;
        return `${dir}：建议安排短时、高频率的针对性讲练，并在下周期复测验证是否退出上升名单`;
    }
    if (d.to <= CAUSE_ADVICE_LOW_SHARE) return `${dir}且末次占比已 ≤${CAUSE_ADVICE_LOW_SHARE}%：干预见效，转为滚动观察，把课时让给上升错因`;
    return `${dir}：保持当前干预节奏并持续观察，防止反弹`;
}

// 每次任务的错因占比（行 = 任务，列 = CAUSE_DEFS 顺序）
const causeMatrix = [
    [28, 26, 16, 14, 10, 6],
    [30, 24, 15, 14, 11, 6],
    [32, 23, 14, 14, 11, 6],
    [33, 21, 13, 15, 12, 6],
    [35, 20, 13, 15, 11, 6],
    [37, 19, 12, 14, 12, 6]
];

/* ================= 末级知识点图谱 · 题目挂接 · 周期派生引擎 =================
   数据基座：《维度标签数据-高中数学.xlsx》「同步知识点」表。每条末级知识点记录三项元数据：
   ① 目录 id（表内原始 id，可与教研标签体系回查）、② 末级知识点名称（表内目录名）、
   ③ kp 归属（该末级知识点挂在 kpTree 的哪个末级节点下，即页面「考核项」）。
   题目按「一题多标签」组织：每道题可同时挂接多个末级知识点与多项能力素养（题库第 3/4 字段），
   于是节点得分率、达标率、顽固薄弱、提交率全部由作答数据聚合派生（见 buildPeriodModel），
   页面不再出现硬编码的结果数字。链路：题目失分率 → 末级知识点 → 考核项（kpTree 末级节点）→ 父节点回算。
   达标线取「掌握」档下限（3 档 / 4 档均为 80%），见 MASTERY_PRESETS。 */

// 末级知识点：[xlsx 目录 id, 末级知识点, 归属 kpTree 末级节点, 模块]
const KP_ATOM_ROWS = [
    /* —— 集合与常用逻辑用语 —— */
    ['9902', '集合间的基本关系', '子集与真子集', '集合与逻辑'],
    ['302548', '集合的子集、真子集个数', '子集与真子集', '集合与逻辑'],
    ['302484', '并集的运算', '并集与交集', '集合与逻辑'],
    ['302489', '交集的运算', '并集与交集', '集合与逻辑'],
    ['302496', '并集交集的混合运算', '并集与交集', '集合与逻辑'],
    ['302560', '集合的基本运算的新定义题', '并集与交集', '集合与逻辑'],
    ['302504', '全集与补集', '补集', '集合与逻辑'],
    ['302508', '交、并、补混合运算', '补集', '集合与逻辑'],
    ['302513', '充分条件、必要条件的判断', '充分与必要条件', '集合与逻辑'],
    ['302520', '利用充分、必要条件求参数范围', '充分与必要条件', '集合与逻辑'],
    ['302526', '充要条件的相关证明', '充分与必要条件', '集合与逻辑'],
    ['302528', '全称量词命题及真假判断', '全称与存在量词', '集合与逻辑'],
    ['302533', '全称量词命题的否定', '全称与存在量词', '集合与逻辑'],
    ['302536', '存在量词命题的否定', '全称与存在量词', '集合与逻辑'],
    /* —— 函数的概念与性质 —— */
    ['302698', '函数概念的理解', '对应关系与解析式', '函数基础'],
    ['302745', '待定系数法求函数解析式', '对应关系与解析式', '函数基础'],
    ['302749', '换元法求函数解析式', '对应关系与解析式', '函数基础'],
    ['302714', '求具体函数的定义域', '定义域值域', '函数基础'],
    ['302715', '求抽象函数的定义域', '定义域值域', '函数基础'],
    ['302728', '观察法求函数的值域', '定义域值域', '函数基础'],
    ['302731', '换元法求函数的值域', '定义域值域', '函数基础'],
    ['302770', '分段函数求函数值', '分段函数', '函数基础'],
    ['302772', '分段函数求参数值或范围', '分段函数', '函数基础'],
    ['302787', '判断函数的单调性', '单调性', '函数基础'],
    ['302790', '用定义判断及证明函数的单调性', '单调性', '函数基础'],
    ['302797', '由解析式求函数的单调区间', '单调性', '函数基础'],
    ['302801', '根据函数单调性比较大小', '单调性', '函数基础'],
    ['302850', '利用定义判断(证明)函数的奇偶性', '奇偶性', '函数基础'],
    ['302863', '利用奇偶性求函数值', '奇偶性', '函数基础'],
    ['302858', '利用奇偶性求参数值', '奇偶性', '函数基础'],
    ['302821', '利用函数的单调性求最值(值域)', '最值', '函数基础'],
    ['302827', '换元法求函数的最值(值域)', '最值', '函数基础'],
    ['302828', '分类讨论求函数的最值(值域)', '最值', '函数基础'],
    /* —— 指数函数与对数函数 —— */
    ['303017', '根式化简求值', '指数幂运算', '指数与对数'],
    ['303023', '根式与分数指数幂的互化', '指数幂运算', '指数与对数'],
    ['303024', '利用分数指数幂的运算性质化简求值', '指数幂运算', '指数与对数'],
    ['303032', '指数函数的判断', '指数函数', '指数与对数'],
    ['303040', '与指数函数有关的定义域问题', '指数函数', '指数与对数'],
    ['303041', '与指数函数有关的值域问题', '指数函数', '指数与对数'],
    ['303053', '指数函数的单调性', '指数函数', '指数与对数'],
    ['303051', '指数函数的应用（比较大小）', '指数函数', '指数与对数'],
    ['303075', '对数的运算', '对数运算法则', '指数与对数'],
    ['303076', '对数运算性质的应用', '对数运算法则', '指数与对数'],
    ['303071', '利用对数式性质求值', '对数运算法则', '指数与对数'],
    ['303079', '利用换底公式计算求值', '换底公式', '指数与对数'],
    ['303093', '求对数函数的定义域', '对数函数', '指数与对数'],
    ['303105', '对数型函数单调性的判断', '对数函数', '指数与对数'],
    ['303115', '与对数函数有关的奇偶性问题', '对数函数', '指数与对数'],
    /* —— 三角函数 —— */
    ['303236', '角度制化成弧度制', '角度与弧度互化', '三角函数'],
    ['303237', '弧度制化成角度制', '角度与弧度互化', '三角函数'],
    ['303219', '判断角在哪个象限', '象限角判断', '三角函数'],
    ['303266', '已知函数值，求其他的三角函数值', '同角基本关系', '三角函数'],
    ['303268', '利用同角三角函数的关系，化简三角函数式', '同角基本关系', '三角函数'],
    ['303289', '利用诱导公式，求已知角的三角函数值', '诱导公式', '三角函数'],
    ['303299', '利用诱导公式进行化简求值', '诱导公式', '三角函数'],
    ['303405', '根据两角和的正弦公式求函数值', '和差角公式', '三角函数'],
    ['303441', '二倍角的余弦公式', '二倍角公式', '三角函数'],
    ['25917', '正弦函数的单调性及应用', '正弦函数图像与性质', '三角函数'],
    ['26282', '求余弦（型）函数的周期', '余弦函数图像与性质', '三角函数'],
    ['303381', '求正切(型)函数的单调区间', '正切函数图像与性质', '三角函数'],
    ['303497', '当 ω=1 时，正弦型函数x轴平移问题', '图像变换', '三角函数']
];

// 周期题库：[满分, 预期失分率, 挂接末级知识点[], 挂接能力素养[]]；一组 = 一次任务，顺序与 periodTasks 一致
// 预期失分率为虚拟作答数据的设计值，构建时按 δ 整体平移校准，使「整卷分值加权得分率 = 任务表得分率」
const PERIOD_QUESTION_BANK = [
    [   // 第一次月考 · 集合与逻辑 · 100 分 · 得分率 72.4
        [5, 18, ['并集的运算'], ['演绎推理']],
        [5, 22, ['交集的运算'], ['演绎推理']],
        [5, 30, ['集合的子集、真子集个数'], ['归纳推理']],
        [10, 25, ['全集与补集'], ['演绎推理']],
        [10, 38, ['并集交集的混合运算'], ['整式加减', '演绎推理']],
        [10, 32, ['交、并、补混合运算'], ['分式化简']],
        [12, 34, ['充分条件、必要条件的判断'], ['归纳推理', '演绎推理']],
        [13, 48, ['利用充分、必要条件求参数范围'], ['演绎推理']],
        [15, 24, ['全称量词命题及真假判断'], ['归纳推理']],
        [15, 35, ['全称量词命题的否定'], ['归纳推理', '演绎推理']]
    ],
    [   // 同步作业(三) · 函数基础 · 50 分 · 得分率 68.1
        [5, 10, ['函数概念的理解'], ['整式加减']],
        [5, 12, ['求具体函数的定义域'], ['分式化简']],
        [4, 8, ['待定系数法求函数解析式'], ['整式加减']],
        [5, 50, ['观察法求函数的值域'], ['估值计算']],
        [6, 58, ['换元法求函数的值域'], ['分式化简', '估值计算']],
        [7, 44, ['判断函数的单调性'], ['演绎推理']],
        [7, 42, ['用定义判断及证明函数的单调性'], ['演绎推理']],
        [5, 20, ['求抽象函数的定义域'], ['演绎推理']],
        [6, 46, ['利用函数的单调性求最值(值域)'], ['估值计算', '演绎推理']]
    ],
    [   // 同步作业(五) · 指数与对数 · 50 分 · 得分率 74.6
        [5, 10, ['根式化简求值'], ['分式化简']],
        [5, 12, ['根式与分数指数幂的互化'], ['分式化简']],
        [5, 14, ['利用分数指数幂的运算性质化简求值'], ['分式化简', '整式加减']],
        [5, 16, ['对数的运算'], ['整式加减']],
        [5, 18, ['指数函数的判断'], ['估值计算']],
        [8, 40, ['指数函数的应用（比较大小）'], ['估值计算']],
        [8, 46, ['与指数函数有关的值域问题'], ['估值计算']],
        [9, 58, ['求对数函数的定义域'], ['分式化简', '演绎推理']]
    ],
    [   // 期中联考 · 函数基础 · 100 分 · 得分率 63.4
        [5, 18, ['函数概念的理解'], ['整式加减']],
        [4, 22, ['求具体函数的定义域'], ['分式化简']],
        [13, 56, ['换元法求函数的值域'], ['分式化简', '估值计算']],
        [12, 50, ['利用函数的单调性求最值(值域)'], ['估值计算', '演绎推理']],
        [12, 50, ['用定义判断及证明函数的单调性'], ['演绎推理']],
        [10, 48, ['由解析式求函数的单调区间'], ['演绎推理']],
        [10, 50, ['利用定义判断(证明)函数的奇偶性'], ['演绎推理', '直观想象']],
        [10, 54, ['对数型函数单调性的判断'], ['演绎推理', '直观想象']],
        [12, 38, ['指数函数的单调性'], ['演绎推理']],
        [12, 32, ['利用奇偶性求函数值'], ['整式加减', '演绎推理']]
    ],
    [   // 同步作业(七) · 指数与对数 · 50 分 · 得分率 71.3
        [5, 12, ['指数函数的判断'], ['估值计算']],
        [5, 14, ['与指数函数有关的定义域问题'], ['分式化简']],
        [8, 46, ['与指数函数有关的值域问题'], ['估值计算']],
        [8, 50, ['指数函数的应用（比较大小）'], ['估值计算', '演绎推理']],
        [6, 16, ['对数的运算'], ['整式加减']],
        [6, 18, ['利用对数式性质求值'], ['整式加减', '分式化简']],
        [6, 20, ['求对数函数的定义域'], ['分式化简']],
        [6, 52, ['对数型函数单调性的判断'], ['演绎推理']]
    ],
    [   // 期末模拟冲刺卷(一) · 综合测试 · 100 分 · 得分率 76.8
        [5, 10, ['集合间的基本关系'], ['演绎推理']],
        [5, 12, ['并集的运算'], ['演绎推理']],
        [5, 14, ['交集的运算'], ['演绎推理']],
        [8, 16, ['充分条件、必要条件的判断'], ['归纳推理', '演绎推理']],
        [10, 48, ['判断函数的单调性'], ['演绎推理']],
        [10, 30, ['利用定义判断(证明)函数的奇偶性'], ['演绎推理', '直观想象']],
        [12, 22, ['指数函数的应用（比较大小）'], ['估值计算']],
        [15, 24, ['对数的运算'], ['整式加减']],
        [18, 20, ['正弦函数的单调性及应用'], ['直观想象']],
        [12, 50, ['利用函数的单调性求最值(值域)'], ['估值计算', '演绎推理']]
    ]
];


// 考核项 × 任务 失分率矩阵（null = 该场未考查，与「无失分」区分）；由 buildPeriodModel 从题库派生填充
let heatData = { kp: [], ability: [] };

const CLASS_SIZE = 48;   // 班级人数（每场任务应交人次 = 班级人数）
const PERIOD_HALF_LIFE = 30;   // 半衰期（天）：周期知识点得分率的时间衰减参数

const PERIOD_MODEL = {
    built: false,
    atoms: [],          // 末级知识点（含派生失分率 / 掌握度 / 顽强场次）
    atomByName: {},
    mSet: [],           // 本周期题目挂接集合（达标率分母）：kpTree 末级节点
    ability: [],        // 能力维度考核项（由题目能力标签聚合派生）
    tasks: [],          // 每场任务校准后的题目
    submit: null,       // 提交率
    prev: null,         // 上一周期对比
    reach: null         // 达标分布
};

// 半衰权重 w = 0.5^(距锚点天数 / H)，锚点 = 周期内最后一次任务日期
function periodWeight(dateStr, anchor) {
    const days = Math.max(0, (anchor - new Date(dateStr + 'T00:00:00')) / 86400000);
    return Math.pow(0.5, days / PERIOD_HALF_LIFE);
}

// 失分率校准：整体平移 δ，使「整卷分值加权得分率 = 任务表得分率」，避免页面出现两套整卷口径
function calibrateLoss(bank, targetLoss) {
    if (!bank || !bank.length) return [];
    // 目标失分率缺失（该场未批改）：整场视为无作答证据，返回空数组 →
    // 各考核项矩阵在该列保持 null（初值），掌握度/顽固薄弱按「无证据」跳过，不会被当成 0 分或 100% 失分
    if (targetLoss == null || !isFinite(targetLoss)) return [];
    const wsum = bank.reduce((a, q) => a + q[0], 0) || 1;
    const mean = bank.reduce((a, q) => a + q[0] * q[1], 0) / wsum;
    const delta = targetLoss - mean;
    return bank.map(q => ({
        score: q[0],
        loss: Math.round(Math.min(96, Math.max(2, q[1] + delta)) * 10) / 10,
        atoms: q[2] || [],
        abilities: q[3] || []
    }));
}

// 掌握度 = 100 − Σ(w·失分率)/Σw；无有效场次数返回 null（不猜值）
function masteryFrom(values, taskDates, anchor) {
    let ws = 0, acc = 0, cnt = 0;
    values.forEach((v, i) => {
        if (v === null || v === undefined) return;
        const w = periodWeight(taskDates[i], anchor);
        ws += w; acc += w * (100 - v); cnt++;
    });
    return { mastery: ws ? Math.round(acc / ws * 10) / 10 : null, cnt };
}

// 叶子失分率：同一场挂接该节点的全部题目按分值加权
function leafLossMatrix(tasks, atomByName) {
    const out = {};
    tasks.forEach((qs, ti) => {
        const acc = {};
        qs.forEach(q => {
            (q.atoms || []).forEach(nm => {
                const a = atomByName[nm];
                if (!a) return;
                const o = acc[a.kp] || (acc[a.kp] = { w: 0, s: 0 });
                o.w += q.score; o.s += q.score * q.loss;
            });
        });
        Object.keys(acc).forEach(kp => {
            if (!out[kp]) out[kp] = new Array(tasks.length).fill(null);
            out[kp][ti] = Math.round(acc[kp].s / acc[kp].w * 10) / 10;
        });
    });
    return out;
}

// 能力失分率：同一场挂接该能力标签的全部题目按分值加权（能力素养题内独立标注）
function abilityLossMatrix(tasks, names) {
    const idx = {};
    names.forEach((n, i) => (idx[n] = i));
    const values = names.map(() => new Array(tasks.length).fill(null));
    tasks.forEach((qs, ti) => {
        const acc = {};
        qs.forEach(q => {
            (q.abilities || []).forEach(nm => {
                if (idx[nm] === undefined) return;
                const o = acc[nm] || (acc[nm] = { w: 0, s: 0 });
                o.w += q.score; o.s += q.score * q.loss;
            });
        });
        Object.keys(acc).forEach(nm => { values[idx[nm]][ti] = Math.round(acc[nm].s / acc[nm].w * 10) / 10; });
    });
    return values;
}

// 由一张「考核项 × 任务」矩阵得出考核项统计行
function periodRowsOf(names, matrix, pathOf, taskDates, anchor) {
    return names.map((nm, i) => {
        const values = matrix[i] || matrix[nm];
        const valid = values.filter(v => v !== null);
        const m = masteryFrom(values, taskDates, anchor);
        return {
            name: nm,
            values,
            mastery: m.mastery,
            nTask: m.cnt,
            covered: m.cnt > 0,
            avgLoss: valid.length ? Math.round(valid.reduce((a, b) => a + b, 0) / valid.length * 10) / 10 : null,
            heavyCnt: values.filter(v => v !== null && v >= 40).length,
            path: pathOf(nm)
        };
    });
}

// 周期派生模型：一次构建，全局复用（幂等）
function buildPeriodModel() {
    if (PERIOD_MODEL.built) return PERIOD_MODEL;
    PERIOD_MODEL.built = true;

    const dates = periodTasks.map(t => t.date);
    const anchor = new Date(dates[dates.length - 1] + 'T00:00:00');
    const tasks = periodTasks.map((t, i) => calibrateLoss(PERIOD_QUESTION_BANK[i] || [],
        periodScored(t) ? Math.round((100 - t.classRate) * 10) / 10 : null));
    PERIOD_MODEL.tasks = tasks;

    /* ① 末级知识点：题目挂接即证据；未挂接的本期无数据，不给掌握度 */
    PERIOD_MODEL.atomByName = {};
    PERIOD_MODEL.atoms = KP_ATOM_ROWS.map(r => {
        const atom = { id: r[0], name: r[1], kp: r[2], module: r[3], values: new Array(tasks.length).fill(null) };
        PERIOD_MODEL.atomByName[atom.name] = atom;
        return atom;
    });
    tasks.forEach((qs, ti) => {
        const acc = {};
        qs.forEach(q => {
            (q.atoms || []).forEach(nm => {
                const a = PERIOD_MODEL.atomByName[nm];
                if (!a) return;
                const o = acc[nm] || (acc[nm] = { w: 0, s: 0, c: 0 });
                o.w += q.score; o.s += q.score * q.loss; o.c++;
            });
        });
        Object.keys(acc).forEach(nm => {
            const a = PERIOD_MODEL.atomByName[nm];
            a.values[ti] = Math.round(acc[nm].s / acc[nm].w * 10) / 10;
            a.qCnt = (a.qCnt || 0) + acc[nm].c;
        });
    });
    PERIOD_MODEL.atoms.forEach(a => {
        const m = masteryFrom(a.values, dates, anchor);
        const valid = a.values.filter(v => v !== null);
        a.mastery = m.mastery;
        a.nTask = m.cnt;
        a.covered = m.cnt > 0;
        a.qCnt = a.qCnt || 0;
        a.avgLoss = valid.length ? Math.round(valid.reduce((x, y) => x + y, 0) / valid.length * 10) / 10 : null;
        a.heavyCnt = a.values.filter(v => v !== null && v >= 40).length;
        a.path = a.module + ' / ' + a.kp + ' / ' + a.name;
    });

    /* ② 考核项（kpTree 末级节点）= 达标率统计单元：失分率由所辖末级知识点按题次聚合 */
    const kpLeaves = flattenTree(AppData.kpTree, true).filter(n => !n.children || !n.children.length);
    const leafLoss = leafLossMatrix(tasks, PERIOD_MODEL.atomByName);
    const kpModuleOf = nm => {
        const a = PERIOD_MODEL.atoms.find(x => x.kp === nm && x.covered) || PERIOD_MODEL.atoms.find(x => x.kp === nm);
        return a ? a.module : '';
    };
    const kpPathOf = nm => kpModuleOf(nm) + ' / ' + nm;
    const kpNames = kpLeaves.map(n => n.name).filter(nm => leafLoss[nm]);
    PERIOD_MODEL.mSet = periodRowsOf(kpNames, kpNames.map(nm => leafLoss[nm]), kpPathOf, dates, anchor);

    /* ③ 把派生掌握度写回体系树：末级节点取派生值，父节点只由「有派生值的子节点」回算
       （未覆盖子树保留静态基线，避免把「暂无证据」当成「已掌握/未掌握」） */
    const derived = new Set();
    PERIOD_MODEL.mSet.forEach(r => {
        derived.add(r.name);
        const node = kpLeaves.find(n => n.name === r.name);
        if (node) { node.mastery = r.mastery; node.derived = true; node.nTask = r.nTask; }
    });
    const rollUp = (n) => {
        if (!n.children || !n.children.length) return;
        n.children.forEach(rollUp);
        const kids = n.children.filter(c => derived.has(c.name));
        if (!kids.length) return;
        n.mastery = Math.round(kids.reduce((a, c) => a + c.mastery, 0) / kids.length * 10) / 10;
        n.derived = true;
        derived.add(n.name);
    };
    rollUp(AppData.kpTree);

    /* ④ 能力维度：题目能力标签 → 能力叶子掌握度；父节点同样只由有值子节点回算 */
    const abLeaves = flattenTree(AppData.abilityTree, true).filter(n => !n.children || !n.children.length);
    const abNames = abLeaves.map(n => n.name);
    const abMatrix = abilityLossMatrix(tasks, abNames);
    PERIOD_MODEL.ability = periodRowsOf(abNames, abMatrix, nm => '高中数学核心素养 / ' + nm, dates, anchor)
        .filter(r => r.covered);
    const abDerived = new Set(PERIOD_MODEL.ability.map(r => r.name));
    PERIOD_MODEL.ability.forEach(r => {
        const node = abLeaves.find(n => n.name === r.name);
        if (node) { node.mastery = r.mastery; node.derived = true; }
    });
    const abRollUp = (n) => {
        if (!n.children || !n.children.length) return;
        n.children.forEach(abRollUp);
        const kids = n.children.filter(c => abDerived.has(c.name));
        if (!kids.length) return;
        n.mastery = Math.round(kids.reduce((a, c) => a + c.mastery, 0) / kids.length * 10) / 10;
        n.derived = true;
        abDerived.add(n.name);
    };
    abRollUp(AppData.abilityTree);

    /* ⑤ 热力演进矩阵：考核项 = 本周期实际挂接到题目的节点（未考查项不进矩阵） */
    heatData = {
        kp: PERIOD_MODEL.mSet.map(r => ({ name: r.name, module: kpModuleOf(r.name), path: r.path, values: r.values })),
        ability: PERIOD_MODEL.ability.map(r => ({ name: r.name, module: '高中数学核心素养', path: r.path, values: r.values }))
    };

    /* ⑥ 提交率：实交人次 ÷ 应交人次（应交 = 班级人数 × 任务数） */
    const should = CLASS_SIZE * periodTasks.length;
    const done = periodTasks.reduce((a, t) => a + (t.submitted || 0), 0);
    PERIOD_MODEL.submit = { should, done, missing: should - done, rate: should ? Math.round(done / should * 1000) / 10 : 0 };
    return PERIOD_MODEL;
}

// 懒构建：任何消费入口先调用，避免与后续 const 定义的初始化顺序冲突
function ensurePeriodModel() {
    if (!PERIOD_MODEL.built) buildPeriodModel();
    return PERIOD_MODEL;
}

/* ---------------- 知识点关联图谱数据 ---------------- */

// 关系类型定义：颜色 / 线型 / 是否有向（结构边为树状父子，单独开关控制）
const KP_RELATION_DEFS = {
    prerequisite: { name: '前置 / 后续知识', short: '前置', color: '#3b82f6', lineType: 'solid', width: 1.6, directed: true },
    confusable: { name: '易混淆知识点', short: '易混', color: '#f59e0b', lineType: 'dashed', width: 1.4, directed: false },
    examAbility: { name: '考查能力', short: '考查', color: '#8b5cf6', lineType: 'dotted', width: 1.2, directed: true },
    requireAbility: { name: '依赖能力', short: '依赖', color: '#d946ef', lineType: 'dotted', width: 1.2, directed: true },
    questionType: { name: '考查题型', short: '题型', color: '#10b981', lineType: 'dotted', width: 1.1, directed: true },
    method: { name: '常用方法', short: '方法', color: '#f97316', lineType: 'dashed', width: 1.2, directed: true },
    errorPoint: { name: '易错点', short: '易错', color: '#ef4444', lineType: 'dashed', width: 1.2, directed: true },
    structure: { name: '树状结构', short: '结构', color: '#cbd5e1', lineType: 'solid', width: 1, directed: false }
};

// 关联节点池（能力 / 题型 / 方法 / 易错点）：形状与颜色定义
// 【现仅作类型元数据】这四类关联节点已不在画布渲染（不再占节点、不再连边），仅在知识点详情面板的
// 分类清单中可见；其中能力是另一个维度的考核单元（自身有周期得分率），题型 / 方法 / 易错点是题库标签
const KG_EXTRA_NODE_DEFS = {
    ability: { kindLabel: '能力', symbol: 'roundRect', size: [46, 22], color: '#6366f1', rels: ['examAbility', 'requireAbility'] },
    question: { kindLabel: '题型', symbol: 'rect', size: [34, 17], color: '#10b981', rels: ['questionType'] },
    method: { kindLabel: '方法', symbol: 'diamond', size: 17, color: '#f97316', rels: ['method'] },
    error: { kindLabel: '易错点', symbol: 'triangle', size: 15, color: '#ef4444', rels: ['errorPoint'] }
};

// 画布可见关系：只有知识点 ↔ 知识点（前置/后续、易混淆）会画成连线；
// 能力 / 题型 / 方法 / 易错点类关系不进画布，仅在知识点详情面板呈现；
// 最终哪些关系存在、何类型，以题库实际标注为准（未标注则图上无边、面板无该项）
const KG_CANVAS_RELATIONS = ['prerequisite', 'confusable'];

// 说明：图谱节点 / 左侧目录不再按模块类型着色（原 KG_MODULE_COLORS 模块色板、ABILITY_MODULE_COLORS 能力色板已移除），
// 知识点颜色统一由掌握情况决定（statusOf → masteryTierHex；暂无作答证据恒灰），见 kpHexOf

// 知识点关联数据：prerequisite 前置 / confusable 易混淆 / examAbility 考查能力 /
// requireAbility 依赖能力 / questionType 考查题型 / methods 常用方法 / errorPoints 易错点
// 后续知识由前置关系自动反向推导，不重复维护
const kpRelations = {
    /* —— 集合与逻辑 —— */
    '集合运算': { prerequisite: [], confusable: [], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], methods: ['Venn图法'], errorPoints: ['忽视空集的讨论'] },
    '并集与交集': { prerequisite: ['子集与真子集'], confusable: ['补集'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], methods: ['Venn图法'], errorPoints: ['忽视空集的讨论'] },
    '补集': { prerequisite: ['并集与交集'], confusable: ['并集与交集'], examAbility: ['数学运算'], questionType: ['选择题'], methods: ['Venn图法'], errorPoints: ['忽视空集的讨论'] },
    '子集与真子集': { prerequisite: [], examAbility: ['逻辑推理'], questionType: ['选择题'], methods: ['Venn图法'], errorPoints: ['忽视空集的讨论'] },
    '常用逻辑用语': { prerequisite: ['集合运算'], examAbility: ['逻辑推理'], questionType: ['选择题'] },
    '充分与必要条件': { prerequisite: ['常用逻辑用语'], confusable: ['全称与存在量词'], examAbility: ['逻辑推理'], questionType: ['选择题'], errorPoints: ['混淆充分与必要方向'] },
    '全称与存在量词': { prerequisite: ['常用逻辑用语'], confusable: ['充分与必要条件'], examAbility: ['逻辑推理'], questionType: ['选择题'] },

    /* —— 函数基础 —— */
    '函数的概念': { prerequisite: ['集合运算'], confusable: [], examAbility: ['数学运算', '数学建模'], requireAbility: ['逻辑推理'], questionType: ['选择题', '填空题'], methods: ['转化与化归'] },
    '定义域值域': { prerequisite: ['函数的概念', '集合运算'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['忽略定义域限制'] },
    '对应关系与解析式': { prerequisite: ['函数的概念'], examAbility: ['数学运算'], questionType: ['填空题'], methods: ['待定系数法'] },
    '分段函数': { prerequisite: ['函数的概念', '对应关系与解析式'], examAbility: ['数学运算', '逻辑推理'], questionType: ['选择题', '填空题'], methods: ['分类讨论'], errorPoints: ['分类讨论遗漏'] },
    '函数性质': { prerequisite: ['函数的概念'], requireAbility: ['逻辑推理', '直观想象'] },
    '单调性': { prerequisite: ['函数的概念'], examAbility: ['逻辑推理'], requireAbility: ['直观想象'], questionType: ['选择题', '解答题'], methods: ['数形结合'], errorPoints: ['忽略定义域限制', '分类讨论遗漏'] },
    '奇偶性': { prerequisite: ['函数的概念'], examAbility: ['逻辑推理', '直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'] },
    '最值': { prerequisite: ['单调性'], examAbility: ['数学运算'], questionType: ['填空题', '解答题'], methods: ['数形结合', '分类讨论'], errorPoints: ['忽略定义域限制'] },

    /* —— 指数与对数 —— */
    '指数运算': { prerequisite: ['函数的概念'], examAbility: ['数学运算'] },
    '指数幂运算': { prerequisite: [], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['运算符号错误'] },
    '指数函数': { prerequisite: ['函数的概念', '指数幂运算'], confusable: ['对数函数'], examAbility: ['直观想象', '数学运算'], questionType: ['选择题', '填空题'], methods: ['数形结合'], errorPoints: ['忽略底数取值范围讨论'] },
    '对数运算': { prerequisite: ['指数运算'], examAbility: ['数学运算'] },
    '对数运算法则': { prerequisite: ['指数幂运算'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['运算符号错误'] },
    '对数函数': { prerequisite: ['函数的概念', '对数运算法则'], confusable: ['指数函数'], examAbility: ['直观想象', '数学运算'], questionType: ['选择题', '填空题'], methods: ['数形结合'], errorPoints: ['忽略真数取值范围'] },
    '换底公式': { prerequisite: ['对数运算法则'], examAbility: ['数学运算'], questionType: ['选择题'], errorPoints: ['运算符号错误'] },

    /* —— 三角函数 —— */
    '任意角与弧度制': { prerequisite: [] },
    '角度与弧度互化': { prerequisite: [], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['弧度与角度混用'] },
    '象限角判断': { prerequisite: ['角度与弧度互化'], examAbility: ['直观想象', '逻辑推理'], questionType: ['选择题'], errorPoints: ['弧度与角度混用'] },
    '三角恒等变换': { prerequisite: ['任意角与弧度制'], examAbility: ['数学运算'] },
    '同角基本关系': { prerequisite: ['象限角判断'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['运算符号错误'] },
    '诱导公式': { prerequisite: ['同角基本关系'], examAbility: ['数学运算', '逻辑推理'], questionType: ['选择题', '填空题'], methods: ['转化与化归'], errorPoints: ['运算符号错误'] },
    '和差角公式': { prerequisite: ['诱导公式'], examAbility: ['数学运算'], questionType: ['选择题', '解答题'], methods: ['转化与化归'] },
    '二倍角公式': { prerequisite: ['和差角公式'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], methods: ['转化与化归'] },
    '三角函数图像': { prerequisite: ['任意角与弧度制', '三角恒等变换'], examAbility: ['直观想象'] },
    '正弦函数图像与性质': { prerequisite: ['同角基本关系'], examAbility: ['直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'] },
    '余弦函数图像与性质': { prerequisite: ['正弦函数图像与性质'], confusable: ['正弦函数图像与性质'], examAbility: ['直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'] },
    '正切函数图像与性质': { prerequisite: ['诱导公式'], confusable: ['正弦函数图像与性质'], examAbility: ['直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'], errorPoints: ['忽略定义域限制'] },
    '图像变换': { prerequisite: ['正弦函数图像与性质', '余弦函数图像与性质'], examAbility: ['直观想象'], requireAbility: ['直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'], errorPoints: ['图像平移方向记反'] },

    /* —— 平面向量 —— */
    '向量的概念': { prerequisite: [] },
    '向量的模': { prerequisite: [], examAbility: ['数学运算'], questionType: ['选择题', '填空题'] },
    '相等向量与共线向量': { prerequisite: ['向量的模'], examAbility: ['逻辑推理'], questionType: ['选择题'] },
    '单位向量': { prerequisite: ['向量的模'], examAbility: ['数学运算'], questionType: ['选择题'] },
    '向量的运算': { prerequisite: ['向量的概念'], examAbility: ['数学运算'] },
    '向量加减法': { prerequisite: ['相等向量与共线向量'], examAbility: ['数学运算', '直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'], errorPoints: ['运算符号错误'] },
    '数乘运算': { prerequisite: ['向量加减法'], examAbility: ['数学运算'], questionType: ['选择题'], methods: ['数形结合'] },
    '数量积运算': { prerequisite: ['数乘运算', '同角基本关系'], examAbility: ['数学运算'], requireAbility: ['逻辑推理'], questionType: ['选择题', '填空题'], methods: ['转化与化归'], errorPoints: ['夹角范围误判'] },
    '向量的应用': { prerequisite: ['向量的运算', '三角恒等变换'] },
    '向量法解几何': { prerequisite: ['数量积运算'], examAbility: ['直观想象', '逻辑推理'], requireAbility: ['逻辑推理', '直观想象'], questionType: ['解答题', '证明题'], methods: ['坐标法', '转化与化归'] },
    '解三角形': { prerequisite: ['数量积运算', '正弦函数图像与性质'], examAbility: ['数学运算', '数学建模'], questionType: ['解答题', '应用题'], methods: ['转化与化归'], errorPoints: ['分类讨论遗漏'] },

    /* —— 数列 —— */
    '数列的概念': { prerequisite: ['函数的概念'] },
    '通项公式': { prerequisite: ['函数的概念'], examAbility: ['数学运算', '逻辑推理'], questionType: ['选择题', '填空题'], methods: ['归纳法'] },
    '递推关系': { prerequisite: ['通项公式'], examAbility: ['逻辑推理'], questionType: ['选择题'], methods: ['归纳法', '构造法'] },
    '等差数列': { prerequisite: ['数列的概念'], examAbility: ['数学运算'] },
    '等差数列通项与求和': { prerequisite: ['通项公式'], examAbility: ['数学运算'], questionType: ['选择题', '解答题'], methods: ['转化与化归'] },
    '等差数列性质应用': { prerequisite: ['等差数列通项与求和'], examAbility: ['逻辑推理'], questionType: ['选择题', '填空题'], errorPoints: ['忽略数列首项检验'] },
    '等比数列': { prerequisite: ['等差数列'], examAbility: ['数学运算'] },
    '等比数列通项与求和': { prerequisite: ['等差数列通项与求和'], examAbility: ['数学运算'], questionType: ['选择题', '解答题'], errorPoints: ['忽略公比为 1 的讨论'] },
    '等比数列性质应用': { prerequisite: ['等比数列通项与求和'], confusable: ['等差数列性质应用'], examAbility: ['逻辑推理'], questionType: ['选择题', '填空题'], errorPoints: ['忽略公比为 1 的讨论'] },

    /* —— 不等式 —— */
    '不等式性质': { prerequisite: [], examAbility: ['逻辑推理'], questionType: ['选择题'] },
    '一元二次不等式': { prerequisite: ['函数的概念'], examAbility: ['数学运算', '直观想象'] },
    '一元二次不等式解法': { prerequisite: ['函数的概念'], examAbility: ['数学运算', '直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'], errorPoints: ['区间端点取舍错误'] },
    '恒成立问题': { prerequisite: ['一元二次不等式解法', '单调性'], examAbility: ['逻辑推理', '数学运算'], requireAbility: ['逻辑推理', '数学建模'], questionType: ['选择题', '解答题'], methods: ['分类讨论', '构造法'], errorPoints: ['分类讨论遗漏'] },
    '基本不等式': { prerequisite: ['不等式性质'], examAbility: ['数学运算'] },
    '均值不等式应用': { prerequisite: ['不等式性质'], examAbility: ['数学运算'], questionType: ['选择题', '填空题', '解答题'], methods: ['转化与化归'], errorPoints: ['忽略取等条件'] },

    /* —— 立体几何 —— */
    '空间几何体': { prerequisite: [] },
    '三视图与直观图': { prerequisite: [], examAbility: ['直观想象'], requireAbility: ['直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'] },
    '表面积与体积': { prerequisite: ['三视图与直观图'], examAbility: ['数学运算', '直观想象'], questionType: ['选择题', '填空题'] },
    '位置关系': { prerequisite: ['空间几何体'] },
    '线面平行': { prerequisite: ['三视图与直观图'], examAbility: ['逻辑推理'], requireAbility: ['逻辑推理'], questionType: ['解答题', '证明题'], methods: ['转化与化归'] },
    '线面垂直': { prerequisite: ['线面平行'], examAbility: ['逻辑推理'], requireAbility: ['逻辑推理', '直观想象'], questionType: ['解答题', '证明题'], methods: ['转化与化归'] },
    '面面平行与垂直': { prerequisite: ['线面垂直'], examAbility: ['逻辑推理'], requireAbility: ['逻辑推理'], questionType: ['解答题', '证明题'], methods: ['转化与化归'] },
    '空间向量': { prerequisite: ['向量的运算', '位置关系'] },
    '空间向量运算': { prerequisite: ['数量积运算'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'] },
    '法向量求法': { prerequisite: ['空间向量运算', '线面垂直'], examAbility: ['数学运算', '逻辑推理'], questionType: ['解答题'], methods: ['坐标法', '转化与化归'], errorPoints: ['运算符号错误'] },

    /* —— 解析几何 —— */
    '直线与方程': { prerequisite: ['三角函数图像'], examAbility: ['数学运算'] },
    '斜率与倾斜角': { prerequisite: ['正切函数图像与性质'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['忽略斜率不存在的情况'] },
    '直线方程': { prerequisite: ['斜率与倾斜角'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], methods: ['待定系数法'], errorPoints: ['忽略斜率不存在的情况'] },
    '距离公式': { prerequisite: ['直线方程'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], methods: ['坐标法'] },
    '圆与方程': { prerequisite: ['直线与方程'], examAbility: ['数学运算'] },
    '圆的方程': { prerequisite: ['距离公式'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], methods: ['待定系数法', '数形结合'] },
    '直线与圆位置关系': { prerequisite: ['圆的方程', '直线方程'], examAbility: ['直观想象', '数学运算'], questionType: ['选择题', '填空题'], methods: ['数形结合', '坐标法'] },
    '圆锥曲线': { prerequisite: ['圆与方程'], examAbility: ['数学运算', '直观想象'] },
    '椭圆': { prerequisite: ['距离公式'], examAbility: ['数学运算', '直观想象'], requireAbility: ['数学运算'], questionType: ['选择题', '解答题'], methods: ['待定系数法', '坐标法'], errorPoints: ['焦点位置漏讨论'] },
    '双曲线': { prerequisite: ['椭圆'], confusable: ['椭圆'], examAbility: ['数学运算', '直观想象'], questionType: ['选择题', '填空题'], errorPoints: ['焦点位置漏讨论'] },
    '抛物线': { prerequisite: ['椭圆'], confusable: ['双曲线'], examAbility: ['数学运算', '直观想象'], questionType: ['选择题', '填空题'], errorPoints: ['焦点位置漏讨论'] },

    /* —— 概率统计 —— */
    '统计': { prerequisite: [], examAbility: ['数学建模'] },
    '抽样方法': { prerequisite: [], examAbility: ['数学建模'], questionType: ['选择题'] },
    '频率分布直方图': { prerequisite: ['抽样方法'], examAbility: ['数学运算', '直观想象'], questionType: ['选择题', '解答题'], methods: ['数形结合'] },
    '均值与方差': { prerequisite: ['频率分布直方图'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['运算符号错误'] },
    '概率': { prerequisite: ['统计'], examAbility: ['数学运算', '数学建模'] },
    '排列组合': { prerequisite: [], examAbility: ['逻辑推理', '数学运算'], requireAbility: ['逻辑推理'], questionType: ['选择题', '填空题'], methods: ['分类讨论'], errorPoints: ['分类讨论遗漏'] },
    '古典概型': { prerequisite: ['排列组合'], examAbility: ['数学运算', '数学建模'], questionType: ['选择题', '填空题'], methods: ['分类讨论'] },
    '事件关系与独立性': { prerequisite: ['古典概型'], confusable: ['古典概型'], examAbility: ['逻辑推理'], questionType: ['选择题'], errorPoints: ['混淆互斥与独立事件'] },

    /* —— 导数及其应用 —— */
    '导数概念': { prerequisite: ['函数的概念', '函数性质'] },
    '导数的定义': { prerequisite: ['函数的概念'], examAbility: ['逻辑推理', '数学运算'], questionType: ['选择题'] },
    '导数的几何意义': { prerequisite: ['导数的定义'], examAbility: ['直观想象', '数学运算'], requireAbility: ['直观想象'], questionType: ['选择题', '填空题'], methods: ['数形结合'] },
    '导数运算': { prerequisite: ['导数概念'], examAbility: ['数学运算'] },
    '基本初等函数导数': { prerequisite: ['导数的定义'], examAbility: ['数学运算'], questionType: ['选择题', '填空题'], errorPoints: ['运算符号错误'] },
    '复合函数求导': { prerequisite: ['基本初等函数导数'], examAbility: ['数学运算', '逻辑推理'], questionType: ['选择题', '填空题'], methods: ['转化与化归'], errorPoints: ['链式求导漏层'] },
    '导数应用': { prerequisite: ['导数运算', '基本不等式'] },
    '单调性与极值': { prerequisite: ['导数的几何意义', '单调性'], examAbility: ['逻辑推理', '数学运算'], requireAbility: ['逻辑推理', '数学建模'], questionType: ['解答题', '选择题'], methods: ['分类讨论', '数形结合'], errorPoints: ['极值判定条件遗漏'] },
    '最值问题': { prerequisite: ['单调性与极值', '最值'], examAbility: ['数学运算', '数学建模'], questionType: ['解答题', '应用题'], methods: ['分类讨论'] },
    '恒成立与零点': { prerequisite: ['最值问题', '恒成立问题'], examAbility: ['逻辑推理', '数学建模'], requireAbility: ['逻辑推理', '数学建模'], questionType: ['解答题', '选择题'], methods: ['构造法', '分类讨论', '数形结合'], errorPoints: ['分类讨论遗漏', '忽略定义域限制'] }
};

/* ---------------- 图谱诊断补充数据（迁移自校级学情报告平台 · data-kg.js） ---------------- */

// 题库易混关系演示：每对仅含同级 A/B 两端点；没有题目级命中、选项映射或阅卷标注数据。
// 页面只读取双端本周期独立得分率，用于确定辨析优先级，不判定学生已发生混淆。
const confusionData = [
    {
        pairId: 'conf-logic-01', level: 'kp', source: 'question-bank-demo',
        aId: 'c1-2-1', a: '充分与必要条件', bId: 'c1-2-2', b: '全称与存在量词'
    },
    {
        pairId: 'conf-function-01', level: 'kp', source: 'question-bank-demo',
        aId: 'c3-1-2', a: '指数函数', bId: 'c3-2-2', b: '对数函数'
    },
    {
        pairId: 'conf-sequence-01', level: 'kp', source: 'question-bank-demo',
        aId: 'c6-2', a: '等差数列', bId: 'c6-3', b: '等比数列'
    },
    {
        pairId: 'conf-conic-01', level: 'kp', source: 'question-bank-demo',
        aId: 'c9-3-1', a: '椭圆', bId: 'c9-3-2', b: '双曲线'
    },
    {
        pairId: 'conf-probability-01', level: 'kp', source: 'question-bank-demo',
        aId: 'c10-2-2', a: '古典概型', bId: 'c10-2-3', b: '事件关系与独立性'
    },
    {
        pairId: 'conf-trigonometry-01', level: 'kp', source: 'question-bank-demo',
        aId: 'c4-3-1', a: '正弦函数图像与性质', bId: 'c4-3-2', b: '余弦函数图像与性质'
    }
];

// 题库易错关系演示：易错点使用自身 ID 与本周期独立得分率，不含命中人次或命中率。
// 同一知识点可关联多个易错点：每条「知识点 × 易错点」关系独立记录，页面过滤后按知识点合并为一卡。
// qts 只描述关系的主要题型情境，不参与出卡、归一、计数或排序。
const pitfallRelationData = [
    { pitId: 'pit-case-discussion', kp: '恒成立与零点', pit: '分类讨论遗漏', pitRate: 46, qts: ['解答题', '填空题'] },
    { pitId: 'pit-case-discussion', kp: '单调性', pit: '分类讨论遗漏', pitRate: 46, qts: ['解答题'] },
    { pitId: 'pit-operator-sign', kp: '诱导公式', pit: '运算符号错误', pitRate: 52, qts: ['填空题'] },
    { pitId: 'pit-domain', kp: '单调性', pit: '忽略定义域限制', pitRate: 38, qts: ['选择题'] },
    { pitId: 'pit-focus-position', kp: '椭圆', pit: '焦点位置漏讨论', pitRate: 44, qts: ['解答题'] },
    { pitId: 'pit-condition-direction', kp: '充分与必要条件', pit: '混淆充分与必要方向', pitRate: 35, qts: ['选择题'] },
    { pitId: 'pit-equality-condition', kp: '均值不等式应用', pit: '忽略取等条件', pitRate: 48, qts: ['填空题'] },
    { pitId: 'pit-chain-rule', kp: '复合函数求导', pit: '链式求导漏层', pitRate: 50, qts: ['解答题'] },
    { pitId: 'pit-angle-unit', kp: '象限角判断', pit: '弧度与角度混用', pitRate: 55, qts: ['选择题'] },
    { pitId: 'pit-interval-endpoint', kp: '一元二次不等式解法', pit: '区间端点取舍错误', pitRate: 42, qts: ['填空题'] }
];

/* ---------------- 前序/后序关联诊断与分目的加练（F14 · 同步自讲评试卷3.0方案，适配周期汇总数据源）
   单次作业内无法获取前序/后序知识点的作答数据；本模块基于周期内多份作业、考试的汇总证据。 ---------------- */

// 证据状态定义（周期版四态）
const REL_EVIDENCE_DEFS = {
    period: { label: '周期内考查', cls: 'ev-period', color: '#3b82f6' },
    history: { label: '历史证据', cls: 'ev-history', color: '#06b6d4' },
    none: { label: '暂无证据', cls: 'ev-none', color: '#f59e0b' },
    unlearned: { label: '未学·仅衔接', cls: 'ev-unlearned', color: '#94a3b8' }
};

// 证据例外表：默认有 mastery 的节点视为周期内考查；此表显式覆盖节点证据状态（真实接入按「场次×题目命中」实时推导）
// 演示口径（高二上学期：必修一复习 + 综合训练周期的 6 次任务，无数据 46/111 ≈ 41%，已检测 63/111）：
//   history   高一已有检测、本期未考（保留历史得分率与来源线索）；
//   none      已学但本期任务未覆盖（平面向量整模块 / 立体几何非向量部分 / 统计 / 零散前置）；
//   unlearned 教学进度未到（圆锥曲线、导数、空间向量），仅课堂衔接、不诊断不加练。
// 覆盖分布（period x/y）：集合与逻辑 8/8 · 函数基础 8/9 · 指数与对数 6/8 · 三角函数 13/14 · 平面向量 0/12 ·
//   数列 9/10 · 不等式 6/7 · 立体几何 0/11 · 解析几何 8/12 · 概率统计 5/9 · 导数及其应用 0/11
const KG_EVIDENCE_EXCEPTIONS = {
    /* —— history：周期外历史证据（青） —— */
    '任意角与弧度制': { state: 'history', rate: 85, source: '高一上学期期末考' },
    '不等式性质': { state: 'history', rate: 78, source: '高一上学期期末考' },

    /* —— none：已学 · 本期暂无作答证据（未知 ≠ 未掌握） —— */
    '分段函数': { state: 'none' },
    '指数幂运算': { state: 'none' },
    '换底公式': { state: 'none' },
    '递推关系': { state: 'none' },
    '平面向量': { state: 'none' },
    '向量的概念': { state: 'none' }, '向量的模': { state: 'none' }, '相等向量与共线向量': { state: 'none' }, '单位向量': { state: 'none' },
    '向量的运算': { state: 'none' }, '向量加减法': { state: 'none' }, '数乘运算': { state: 'none' }, '数量积运算': { state: 'none' },
    '向量的应用': { state: 'none' }, '向量法解几何': { state: 'none' }, '解三角形': { state: 'none' },
    '立体几何': { state: 'none' },
    '空间几何体': { state: 'none' }, '表面积与体积': { state: 'none' }, '三视图与直观图': { state: 'none' },
    '位置关系': { state: 'none' }, '线面平行': { state: 'none' }, '线面垂直': { state: 'none' }, '面面平行与垂直': { state: 'none' },
    '统计': { state: 'none' }, '抽样方法': { state: 'none' }, '频率分布直方图': { state: 'none' }, '均值与方差': { state: 'none' },

    /* —— unlearned：未学 · 仅衔接（灰） —— */
    '空间向量': { state: 'unlearned' }, '空间向量运算': { state: 'unlearned' }, '法向量求法': { state: 'unlearned' },
    '圆锥曲线': { state: 'unlearned' }, '椭圆': { state: 'unlearned' }, '双曲线': { state: 'unlearned' }, '抛物线': { state: 'unlearned' },
    '导数及其应用': { state: 'unlearned' }, '导数概念': { state: 'unlearned' }, '导数的定义': { state: 'unlearned' },
    '导数的几何意义': { state: 'unlearned' }, '导数运算': { state: 'unlearned' }, '基本初等函数导数': { state: 'unlearned' },
    '复合函数求导': { state: 'unlearned' }, '导数应用': { state: 'unlearned' }, '单调性与极值': { state: 'unlearned' },
    '最值问题': { state: 'unlearned' }, '恒成立与零点': { state: 'unlearned' }
};

// 学生名单池（原型模拟；真实数据按学生粒度作答证据生成，支持教师手工增删）
const KG_STUDENT_POOL = ['赵雨', '王笑天', '李墨白', '杨静云', '段问薇', '丁曼容', '周乐心', '傅彭薄', '潘夏彤', '张启航', '林疏影', '沈砚秋'];

// 显式分组样例：只保存演示名单，分组理由由 relGroupReason 按命中规则实时生成
const KG_STUDENT_GROUPS = {
    '对数函数': {
        diag: [],
        pre: ['赵雨', '丁曼容', '周乐心', '沈砚秋'],
        solid: ['王笑天', '杨静云', '段问薇', '潘夏彤', '张启航'],
        next: ['李墨白']
    },
    '指数函数': {
        diag: ['傅彭薄', '林疏影'],
        pre: ['赵雨', '周乐心'],
        solid: ['王笑天', '杨静云', '段问薇', '丁曼容', '潘夏彤', '张启航'],
        next: ['李墨白', '沈砚秋']
    },
    '单调性': {
        diag: [],
        pre: ['赵雨', '杨静云', '沈砚秋'],
        solid: ['王笑天', '段问薇', '丁曼容', '周乐心', '傅彭薄', '潘夏彤'],
        next: ['李墨白', '张启航', '林疏影']
    }
};

// 六类教学建议目的元数据（仅描述教学动作，不包含题量、题型或组卷参数）
const DRILL_PURPOSE_META = {
    diag: { label: '前置诊断', color: '#f59e0b', desc: '前置暂无证据 → 先通过课堂提问、既有作答或面谈确认基础情况' },
    pre: { label: '前置补练', color: '#0891b2', desc: '直接前置周期内汇总 <70% → 先补齐当前学习所需的基础' },
    confuse: { label: '概念辨析', color: '#ec4899', desc: '存在易混淆教研标注 → 成对对比讲解与学生互讲，替代无效刷题' },
    solid: { label: '同点巩固', color: '#3b82f6', desc: '个人当前点 <80% 且前置达标（无直接前置则豁免），班级周期汇总 <80% → 同点巩固' },
    next: { label: '后续应用', color: '#22c55e', desc: '个人周期汇总 ≥80% → 通过课堂任务检查迁移并适度提高' },
    retest: { label: '效果验证', color: '#8b5cf6', desc: '补练完成后 → 结合后续课堂反馈或既有任务验证掌握情况' }
};

/* ---------------- 掌握程度档位 ---------------- */

const MASTERY_PRESETS = {
    3: [
        { name: '掌握', min: 80, max: 100 },
        { name: '一般', min: 60, max: 80 },
        { name: '未掌握', min: 0, max: 60 }
    ],
    4: [
        { name: '优秀', min: 90, max: 100 },
        { name: '掌握', min: 80, max: 90 },
        { name: '一般', min: 60, max: 80 },
        { name: '未掌握', min: 0, max: 60 }
    ]
};

/* ---------------- State ---------------- */

let currentDimension = 'kp';   // kp | ability
let currentMainTab = 'summary'; // 主页签：summary 学情汇总（默认） | analysis 知识点分析 | students 学生学情
let chapterSidebarExpanded = true; // 目录显隐独立于数据与分析视图
let currentView = 'tree';      // tree | heat | table
let currentTableMode = 0;      // 0 全部 / 1 一级 / 2 二级 / 3 三级
let showAllKp = false;         // 「查看全部知识点」范围开关（默认仅周期学情包含的知识点模块；渲染层过滤，不动统计口径）
let currentDetailItem = null;
let currentDetailType = 'all'; // all | assignment | exam
let masteryLevelCount = 3;
let masteryLevels = MASTERY_PRESETS[3].map(l => ({ ...l }));

/* ---------------- 掌握程度：权限 / 留痕 / 并发保护 ----------------
 * 档位全校共用且可能多人同时段操作，纯粹「人人可改」会带来覆盖与责任不清：
 * ① 入口按角色分级——学科组长及以上可写，学科教师 / 班主任等只读查看（仅看设置后的结果）；
 * ② 弹窗常驻「最后一次保存」时间 + 操作人（姓名脱敏：姓 + 名末字 + 账号后四位）；
 * ③ 并发冲突：以最后一次保存为准（后写覆盖），但打开弹窗后配置被他人改写时，
 *    确认不再静默覆盖，而是弹出冲突提示由用户选择「使用最新」或「以我的为准」。
 * 原型用 masteryRoleSelect / btnSimulatePeerSave 模拟登录态与并发；真实系统由登录态与后端版本号下发。
 */
const AUTH_ROLES = {
    leader:   { label: '学科组长', canEdit: true,  name: '张伟', account: 'T10032' },
    director: { label: '教研主任', canEdit: true,  name: '李静', account: 'U20017' },
    teacher:  { label: '学科教师', canEdit: false, name: '王芳', account: 'T30058' },
    head:     { label: '班主任',   canEdit: false, name: '陈刚', account: 'B40126' }
};
let currentRoleKey = 'leader';
// 全局配置的「服务端」影子状态：version 只用于并发冲突检测，最终以 time 最晚的一次保存为准
let masteryState = {
    version: 1,
    time: '2026-10-24 15:32',
    operator: '张伟',
    account: 'T10032',
    role: '学科组长',
    levelCount: 3
};
// 打开弹窗时的版本快照：确认时与当前版本比对，不一致即判定他人已改写
let masteryModalBaseVersion = 0;

let myTreeChart, myDetailsChart, periodTrendChart, causeStackChart;

/* ---------------- 元素缓存 ---------------- */

const El = {
    // 筛选栏
    filterCount: document.getElementById('filterCount'),
    filterModal: document.getElementById('filterModalOverlay'),
    modalAssignList: document.getElementById('modalAssignList'),
    modalExamList: document.getElementById('modalExamList'),
    checkAllAssignments: document.getElementById('checkAllAssignments'),
    checkAllExams: document.getElementById('checkAllExams'),
    assignEmpty: document.getElementById('assignEmpty'),
    examEmpty: document.getElementById('examEmpty'),
    gradeClassCascade: document.getElementById('gradeClassCascade'),
    cascadeTrigger: document.getElementById('cascadeTrigger'),
    cascadeValue: document.getElementById('cascadeValue'),
    cascadeGrades: document.getElementById('cascadeGrades'),
    cascadeClasses: document.getElementById('cascadeClasses'),
    // 主面板
    chapterSidebar: document.getElementById('chapterSidebar'),
    chapterToggle: document.getElementById('btnToggleChapters'),
    analysisLayout: document.getElementById('analysisLayout'),
    valSummary1: document.getElementById('valSummary1'),
    valSummary2: document.getElementById('valSummary2'),
    valSummary3: document.getElementById('valSummary3'),
    summaryTitle1: document.getElementById('summaryTitle1'),
    summaryTitle2: document.getElementById('summaryTitle2'),
    summaryTitle3: document.getElementById('summaryTitle3'),
    badgeMasteryThreshold: document.getElementById('badgeMasteryThreshold'),
    sectionTitleText: document.getElementById('sectionTitleText'),
    kpTreeChart: document.getElementById('kpTreeChart'),
    kpTableHead: document.getElementById('kpTableHead'),
    kpTableBody: document.getElementById('kpTableBody'),
    kpTableTabs: document.getElementById('kpTableTabs'),
    treeView: document.getElementById('treeView'),
    tableView: document.getElementById('tableView'),
    // 周期分析（整合自班级周期分析报告）
    periodOverviewSection: document.getElementById('periodOverviewSection'),
    periodKpiGrid: document.getElementById('periodKpiGrid'),
    periodTaskTableWrap: document.getElementById('periodTaskTableWrap'),
    periodStatHint: document.getElementById('periodStatHint'),
    periodInsightList: document.getElementById('periodInsightList'),
    valSummary5: document.getElementById('valSummary5'),
    summaryTitle5: document.getElementById('summaryTitle5'),
    heatView: document.getElementById('heatView'),
    causeFindingList: document.getElementById('causeFindingList'),
    // 详情视图
    detailsView: document.getElementById('detailsView'),
    detailsSidebarList: document.getElementById('detailsSidebarList'),
    detailsSidebarLabel: document.getElementById('detailsSidebarLabel'),
    detailsTableBody: document.getElementById('detailsTableBody'),
    detailsChartContainer: document.getElementById('detailsChartContainer'),
    detailsTableWrapper: document.getElementById('detailsTableWrapper'),
    // 弹窗
    masteryModal: document.getElementById('masteryModalOverlay'),
    masteryLevelContainer: document.getElementById('masteryLevelContainer')
};

/* ---------------- Utils ---------------- */

const LEVEL_ICONS = { 1: { t: '知', c: 'icon-zhi' }, 2: { t: '题', c: 'icon-ti' }, 3: { t: '微', c: 'icon-wei' } };
const ABILITY_ICON = { t: '力', c: 'icon-wei' };

const escapeHTML = (str) => String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const formatRate = (v) => (v || v === 0) ? Number(v).toFixed(1) + "%" : "--";

function currentTree() {
    return currentDimension === 'kp' ? AppData.kpTree : AppData.abilityTree;
}
function dimensionLabel() {
    return currentDimension === 'kp' ? '知识点' : '能力';
}
function iconOf(level) {
    return currentDimension === 'kp' ? (LEVEL_ICONS[level] || LEVEL_ICONS[1]) : ABILITY_ICON;
}
function detailSource() {
    return currentDimension === 'kp' ? mockKPRawData : mockAbilityRawData;
}
function mistakeSource() {
    return currentDimension === 'kp' ? mistakeData : abilityMistakeData;
}
function masteryOf(node) {
    return Math.min(100, node.mastery);
}
// 未掌握阈值 = 最低档位的上界（如 3 档时为 60）
function unmasteredThreshold() {
    return masteryLevels[masteryLevels.length - 1].max;
}
// 达标线 =「掌握」档下限：3 档 80、4 档 80（4 档索引 0 是「优秀」90，不作达标线）
function reachLine() {
    const hold = masteryLevels.find(l => l.name === '掌握');
    return hold ? hold.min : masteryLevels[0].min;
}
// 档位索引 → 色值：图谱节点 / 目录色点 / 诊断关系行 / 图例共用同一套掌握度配色（绿 → 黄 → 红）
function masteryTierHex(i, total) {
    return i >= total - 1 ? '#ef4444' : (i === total - 2 ? '#f59e0b' : '#10b981');
}
// 根据档位配置返回状态：名称 / 颜色 / 标签类
function statusOf(mastery) {
    const n = masteryLevels.length;
    for (let i = 0; i < n; i++) {
        if (mastery >= masteryLevels[i].min) {
            return {
                name: masteryLevels[i].name,
                color: i >= n - 1 ? 'var(--danger)' : (i === n - 2 ? 'var(--warning)' : 'var(--success)'),
                hexColor: masteryTierHex(i, n),
                cls: i >= n - 1 ? 'status-low' : (i === n - 2 ? 'status-mid' : 'status-high')
            };
        }
    }
    const last = masteryLevels[n - 1];
    return { name: last.name, color: 'var(--danger)', hexColor: masteryTierHex(n - 1, n), cls: 'status-low' };
}
// 展平树（含/不含根节点）
function flattenTree(tree, excludeRoot) {
    const out = [];
    const walk = (n) => {
        if (!(excludeRoot && n.level === 0)) out.push(n);
        if (n.children) n.children.forEach(walk);
    };
    walk(tree);
    return out;
}

// 页签面板是否可见（ECharts 依赖容器实际尺寸，面板隐藏期间跳过图表渲染）
function panelVisible(id) {
    const el = document.getElementById(id);
    return !!el && !el.hidden;
}

/* ---------------- 主面板渲染 ---------------- */

// 维度清单（数据驱动）：主页签栏内嵌子导航 chip 按此渲染；真实数据接入后按学科配置维度组
const DIMENSIONS = [
    { key: 'kp', label: '知识点' },
    { key: 'ability', label: '能力' }
];

// 渲染维度 chip：单维度学科不渲染（无切换需求，页签栏零维度痕迹）；多维度 chip 流排、溢出横向滚动
function renderDimChips() {
    const group = document.getElementById('dimChipGroup');
    if (!group) return;
    if (DIMENSIONS.length <= 1) {
        group.innerHTML = '';
        return;
    }
    group.innerHTML = DIMENSIONS.map(d =>
        `<span class="dim-chip${d.key === currentDimension ? ' active' : ''}" data-dim="${d.key}" title="切换至${d.label}维度">${d.label}</span>`
    ).join('');
}

// 维度组显隐：仅「知识点分析」页签激活且维度 ≥2 时展开（单维学科恒收起）
function updateDimGroupVisibility() {
    const group = document.getElementById('dimGroup');
    if (!group) return;
    group.classList.toggle('dim-collapsed', currentMainTab !== 'analysis' || DIMENSIONS.length <= 1);
}

function refreshDashboard() {
    const label = dimensionLabel();

    // 标题（随维度联动显示：知识点分析明细 / 能力分析明细）
    El.sectionTitleText.innerText = `${label}分析明细`;

    // 统计卡片
    const nodes = flattenTree(currentTree(), true);            // level > 0
    const unmastered = nodes.filter(n => masteryOf(n) < unmasteredThreshold()).length;
    const mistakes = mistakeSource();
    const mistakesByRange = mistakes.filter(m => m.classRate >= 0 && m.classRate <= 60).length;

    // 卡1（知识点维度）：覆盖率口径「周期已检测 x / 全体系总数」，不随「查看全部知识点」开关变化（统计红线）
    const unit1El = document.querySelector('#cardSummary1 .value-unit');
    if (currentDimension === 'kp') {
        const cov = kpCoverageTotal();
        El.summaryTitle1.innerText = '周期已检测知识点';
        El.valSummary1.innerText = cov.covered;   // 仅显示已检测数量（覆盖率分母不再并列展示）
        if (unit1El) unit1El.style.display = '';   // 恢复单位「个」
    } else {
        El.summaryTitle1.innerText = `${label}数量`;
        El.valSummary1.innerText = nodes.length;
        if (unit1El) unit1El.style.display = '';
    }
    El.valSummary2.innerText = unmastered;
    El.valSummary3.innerText = mistakesByRange;
    El.badgeMasteryThreshold.innerText = `得分率 < ${unmasteredThreshold()}%`;

    // 周期指标卡（顽固薄弱项，随维度联动；原卡 4 班级平均得分率 / 卡 6 年级平均得分率已取消）
    const pStats = calcPeriodStats();
    El.summaryTitle5.innerText = `顽固薄弱${label}`;
    El.valSummary5.innerText = pStats.stubSorted.length;
    renderPeriodInsights();
    renderPeriodKpis();
    renderPeriodTaskTable();
    renderCommonMistakes();

    // 维度标签（chip 组随 refreshDashboard 刷新 active，仅显示维度名称不带数量；isKp 供层级 Tab 文案等后续渲染复用）
    const isKp = currentDimension === 'kp';
    setChapterSidebarExpanded(chapterSidebarExpanded);
    renderDimChips();

    // 层级 Tab 文案
    const kpTabs = El.kpTableTabs.querySelectorAll('span');
    const labels = isKp ? ['全部', '一级知识点', '二级知识点', '三级知识点'] : ['全部', '一级能力', '二级能力', '三级能力'];
    kpTabs.forEach((t, i) => {
        t.innerText = labels[i] || t.innerText;
        t.classList.toggle('active', Number(t.dataset.mode) === currentTableMode);
    });
    El.kpTableTabs.style.display = 'flex';

    // 明细 / 图表 / 错题
    renderTable(currentTableMode);
    initTreeChart();
    if (currentView === 'heat') {
        renderHeatView();
    }
    El.detailsSidebarLabel.innerText = label;

    // 统一目录随维度刷新（四视图共用）
    kgRenderModules();

    // 知识点 / 能力均为知识点维度类型：关联图谱与图谱诊断在两个维度下功能一致，同步刷新诊断数据
    renderKgDiagnosis();

    window.dispatchEvent(new Event('resize'));
}

function renderTable(mode = 0) {
    const isAll = mode === 0;
    const labelPrefix = dimensionLabel();

    El.kpTableHead.innerHTML = `<tr>
        <th>${labelPrefix}</th>
        <th>考察频次 (次)</th>
        <th>班级得分率 (%)</th>
        <th>年级得分率 (%)</th>
        <th>得分率差值 (%)</th>
        <th>班级未掌握人数</th>
        <th>掌握程度</th>
        <th>操作</th>
    </tr>`;

    const rows = currentTableRows(mode);

    if (!rows.length) {
        El.kpTableBody.innerHTML = `<tr><td colspan="8" style="padding: 40px; color: var(--text-muted);">暂无符合条件的数据</td></tr>`;
        return;
    }

    El.kpTableBody.innerHTML = rows.map(d => {
        const mastery = masteryOf(d);
        const gradeRate = d.gradeMastery || 0;
        const icon = iconOf(d.level);
        const paddingLeft = isAll ? (24 + (d.level - 1) * 24) : 24;

        // 无本期证据的行数值列置 —（未知 ≠ 未掌握，不展示误导性演示值）；history 行班级得分率用历史得分率
        const ev = currentDimension === 'kp' ? evidenceStateOf(d.name) : null;
        const evState = ev ? ev.state : null;
        const noEv = evState === 'none' || evState === 'unlearned';
        const isHis = evState === 'history';
        const shownRate = isHis ? ev.rate : mastery;
        const noPeriod = noEv || isHis;          // 频次/年级/差值/未掌握人数为本期口径，无本期证据置 —
        const diff = noPeriod ? null : (mastery - gradeRate);
        const diffColor = diff === null ? 'var(--text-muted)' : diff < 0 ? 'var(--danger)' : diff > 0 ? 'var(--success)' : 'var(--text-main)';
        const diffText = diff === null ? '—' : (diff > 0 ? `+${diff.toFixed(1)}` : diff.toFixed(1));
        const st = noEv ? null : statusOf(shownRate);

        return `<tr${noEv ? ' style="color:#94a3b8;"' : ''}>
            <td style="text-align:left; padding-left: ${paddingLeft}px;">
                <span class="tree-node-icon ${icon.c}">${icon.t}</span>
                <span style="${isAll && d.level === 1 ? 'font-weight: 700;' : ''}${noEv ? 'color:#94a3b8;' : ''}">${escapeHTML(d.name)}</span>
            </td>
            <td>${noPeriod ? '—' : (d.freq || 10)}</td>
            <td style="font-weight:700; color:${noEv ? '#94a3b8' : st.color}">${noEv ? '—' : shownRate.toFixed(1) + '%'}</td>
            <td>${noPeriod ? '—' : gradeRate + '%'}</td>
            <td style="font-weight:700; color:${diffColor}">${diffText}${diff === null ? '' : '%'}</td>
            <td style="color: var(--primary); font-weight: 600;">${noPeriod ? '—' : (d.unmasteredCount || 0)}</td>
            <td>${noEv ? '<span class="status-label" style="color:#94a3b8;">—</span>' : `<span class="status-label ${st.cls}">${st.name}</span>`}</td>
            <td><span class="action-link" style="justify-content:center;" onclick="window.openDetails('${d.name}')">查看详情</span></td>
        </tr>`;
    }).join('');
}

// 树状图底部图例：色块与节点着色同源（statusOf 规则由 masteryLevels 档位驱动），
// 档位切换（confirmMastery → refreshDashboard）与维度切换后随 initTreeChart 重建
function renderTreeLegend() {
    const el = document.getElementById('treeLegend');
    if (!el) return;
    const n = masteryLevels.length;
    const items = masteryLevels.map((lv, i) => {
        const hex = masteryTierHex(i, n);
        const range = i === 0 ? `≥${lv.min}%` : (i === n - 1 ? `<${lv.max}%` : `${lv.min}~${lv.max}%`);
        return `<span class="tl-item"><i class="tl-sw" style="background:${hex}"></i>${lv.name} ${range}</span>`;
    }).join('');
    // 灰色项仅知识点维度有意义（能力维度无证据四态概念，节点无灰色编码）
    const gray = currentDimension === 'kp'
        ? '<span class="tl-item"><i class="tl-sw" style="background:#94a3b8"></i>无作答证据 / 未学</span>'
        : '';
    const note = currentDimension === 'kp'
        ? '档位随「设置掌握程度」联动 · 灰色节点无本期证据（未知 ≠ 未掌握）'
        : '档位随「设置掌握程度」联动';
    el.innerHTML = `<span class="tl-title">掌握程度：</span>${items}${gray}<span class="legend-note">${note}</span>`;
}

function initTreeChart() {
    const dom = El.kpTreeChart;
    if (!dom) return;
    if (!panelVisible('analysisTabPanel')) return; // 「知识点分析」页签隐藏期间跳过，切换页签时再渲染
    renderTreeLegend();   // 底部图例不依赖 ECharts，随档位/维度切换先行重建
    if (!window.echarts) {
        // ECharts 尚未加载完成，稍后重试
        setTimeout(initTreeChart, 500);
        return;
    }
    if (!myTreeChart) myTreeChart = echarts.getInstanceByDom(dom) || echarts.init(dom);

    // 渲染层过滤：剔除统一目录中关闭的一级节点（数据源与统计口径不受影响）
    const shown = dirStateOf();
    const fullTree = currentTree();
    const tree = { ...fullTree, children: (fullTree.children || []).filter(c => shown[c.name] !== false) };
    // 证据四态着色（仅知识点维度）：none/unlearned 恒灰（勾选「查看全部知识点」后仍灰，可分辨无数据节点）；
    // history 用例外表历史得分率；范围开关仅控制 none 的显隐（kpScopeKeep），不影响配色
    const process = (n) => {
        const ev = (currentDimension === 'kp' && n.level > 0) ? evidenceStateOf(n.name) : null;
        const gray = !!ev && (ev.state === 'none' || ev.state === 'unlearned');
        const shownRate = ev && ev.state === 'history' ? ev.rate : masteryOf(n);
        const item = {
            name: n.name,
            evState: ev ? ev.state : null,
            evSource: (ev && ev.source) || null,
            value: gray ? null : shownRate.toFixed(1),
            itemStyle: { color: gray ? '#94a3b8' : statusOf(shownRate).hexColor },
            children: n.children ? n.children.filter(kpScopeKeep).map(process) : []
        };
        if (gray) item.label = { color: '#94a3b8' };
        return item;
    };
    const data = process(tree);

    // 末级节点行距保障：ECharts tree 将全部叶子均匀摊在容器高度内，叶子多时行距不足 8px 导致标签重叠；
    // 按可见叶子数动态增高容器（每叶预留 18px，保底 500px），页面自然滚动查看
    const leafCount = (function cnt(n) {
        return (n.children && n.children.length) ? n.children.reduce((s, c) => s + cnt(c), 0) : 1;
    })(data);
    dom.style.height = Math.max(500, Math.ceil(leafCount * 18)) + 'px';

    myTreeChart.setOption({
        tooltip: {
            formatter: (p) => {
                const d = p.data || {};
                if (d.evState === 'none') return `${p.name}<br/>已学 · 本期暂无作答证据（未知 ≠ 未掌握）`;
                if (d.evState === 'unlearned') return `${p.name}<br/>教学进度未到 · 未检测`;
                if (d.evState === 'history') return `${p.name}: ${p.value}%<br/>历史证据：${d.evSource || '周期外检测'}`;
                return `${p.name}: ${p.value}%`;
            }
        },
        series: [{
            type: 'tree',
            orient: 'LR',
            data: [data],
            left: '13%', right: '24%', top: '2%', bottom: '2%',
            symbolSize: 9,
            label: {
                position: 'left', align: 'right', verticalAlign: 'middle',
                fontSize: 12, distance: 8, color: '#334155'
            },
            leaves: {
                label: { position: 'right', align: 'left', verticalAlign: 'middle', distance: 8 }
            },
            lineStyle: { color: '#cbd5e1', width: 1.5, curveness: 0.5 },
            itemStyle: { borderWidth: 1.5, borderColor: '#ffffff' },
            initialTreeDepth: -1,
            expandAndCollapse: true,
            animationDuration: 400
        }]
    }, true);

    dom.classList.add('loaded');
    myTreeChart.resize();
}

/* ---------------- 知识点关联图谱 ---------------- */

// 图谱状态：布局 / 展示深度 / 标签策略 / 仅看关联 / 关系类型（代码固定） / 模块可见性 / 选中节点
let kgChart = null;
const kgState = {
    layout: 'force',          // force | radial
    depth: 3,                 // 展示深度：1/2/3 级知识点
    labelMode: 'compact',     // 文字说明显示策略：compact 简洁(仅一二级) | auto 自动(全显+重叠自动隐藏) | all 全显(强制全显示)
    onlyRelated: false,       // 仅看有关联的知识点（至少有一条 kp↔kp 关系边）
    // rels 由代码固定，不再提供 UI 开关：关联关系按需全量加载，画布无法一次性拿到全部关系，
    // 故关系类型筛选已下线；此处仅保留默认口径（前置/后续 + 树状结构）
    rels: { prerequisite: true, confusable: false, structure: true },
    modules: {},              // 知识点模块目录状态（四视图共用）
    abilityModules: null,     // 能力维度目录状态（懒初始化，与模块状态各自保持）
    selected: null,
    detailTab: 'relations'    // 详情列表：relations 关联关系 | children 直接子节点
};

// 知识点索引：name -> { node, parent, module, path, level }
const kgIndex = { byName: {}, list: [], followUps: {}, built: false };

function kgBuildIndex() {
    if (kgIndex.built) return;   // 幂等：init() 提前构建（卡1 覆盖口径依赖证据索引），initKnowledgeGraph 重复调用安全
    kgIndex.built = true;
    const root = AppData.kpTree;
    const walk = (n, parent, module, path) => {
        if (n.level > 0) {
            const mod = n.level === 1 ? n.name : module;
            kgIndex.byName[n.name] = { node: n, parent: parent ? parent.name : null, module: mod, path: path.join(' / '), level: n.level };
            kgIndex.list.push(n);
        }
        const nextPath = n.level === 0 ? [root.name] : path.concat(n.name);
        (n.children || []).forEach(c => walk(c, n, n.level === 1 ? n.name : module, nextPath));
    };
    walk(root, null, null, []);

    // 后续知识：由前置关系反向推导，不重复维护
    Object.keys(kpRelations).forEach(name => {
        (kpRelations[name].prerequisite || []).forEach(p => {
            if (!kgIndex.byName[p]) return;
            (kgIndex.followUps[p] = kgIndex.followUps[p] || []).push(name);
        });
    });
}

// 能力索引：能力是另一个维度的知识点——同样可被题目挂接、同样有周期得分率、同样分末级与父节点；
// 与知识点维度的差别仅在挂接方式（题目上的能力素养标签而非知识点标签），不是「标签 vs 考核单元」的差别
const kgAbilityIndex = { byName: {}, built: false };

function kgBuildAbilityIndex() {
    if (kgAbilityIndex.built) return;
    kgAbilityIndex.built = true;
    const root = AppData.abilityTree;
    const walk = (n, module, path) => {
        if (n.level > 0) kgAbilityIndex.byName[n.name] = { node: n, module: n.level === 1 ? n.name : module, path: path.join(' / '), level: n.level };
        const nextPath = n.level === 0 ? [root.name] : path.concat(n.name);
        (n.children || []).forEach(c => walk(c, n.level === 1 ? n.name : module, nextPath));
    };
    walk(root, null, []);
}

// 能力证据状态：derived=true 才是本周期由题目能力标签派生的值；未覆盖子树保留的是静态基线，
// 不能当本期得分率用（未知 ≠ 掌握 / 未掌握）。父节点由有值子节点回算，同样以 derived 为准
function abilityEvidenceOf(name) {
    ensurePeriodModel();
    if (!kgAbilityIndex.built) kgBuildAbilityIndex();
    const info = kgAbilityIndex.byName[name];
    if (!info) return { state: 'none', rate: null };
    return info.node.derived ? { state: 'period', rate: masteryOf(info.node) } : { state: 'none', rate: null };
}

// 能力反向引用：哪些知识点把该能力列为考查 / 依赖能力。能力既然是知识点，
// 点开它就要能回答「谁挂接了我」——这是知识点面板的反向视角，不是另一套语义
const kgAbilityRefs = { byAbility: {}, built: false };

function kgBuildAbilityRefs() {
    if (kgAbilityRefs.built) return;
    kgAbilityRefs.built = true;
    const push = (ability, kind, kp) => {
        const rec = kgAbilityRefs.byAbility[ability] || (kgAbilityRefs.byAbility[ability] = { exam: [], require: [] });
        if (rec[kind].indexOf(kp) < 0) rec[kind].push(kp);
    };
    Object.keys(kpRelations).forEach(kp => {
        const e = kpRelations[kp] || {};
        (e.examAbility || []).forEach(a => push(a, 'exam', kp));
        (e.requireAbility || []).forEach(a => push(a, 'require', kp));
    });
}

// 聚合关系（供一级 / 二级知识点详情面板）：汇总子树内所有知识点的关联，剔除模块内部自关联
// 每个分组的 value = 引用该对端节点的知识点集合；渲染层只用它的 keys（关系清单），不再用它算派生均值
// （对端都是独立知识点，各自出自己的分）；保留 value 供题库按标签维度回传后定位引用来源
function kgAggEntry(name) {
    const node = kgIndex.byName[name].node;
    const subtree = new Set(flattenTree(node, false).map(n => n.name));
    const acc = { prerequisite: {}, confusable: {}, examAbility: {}, requireAbility: {}, questionType: {}, methods: {}, errorPoints: {}, followUps: {} };
    subtree.forEach(nm => {
        const e = kpRelations[nm];
        if (!e) return;
        const addKp = (group, target) => {
            if (target === name || subtree.has(target)) return;
            (acc[group][target] = acc[group][target] || []).push(nm);
        };
        const addExtra = (group, target) => { (acc[group][target] = acc[group][target] || []).push(nm); };
        (e.prerequisite || []).forEach(p => addKp('prerequisite', p));
        (e.confusable || []).forEach(c => addKp('confusable', c));
        (e.examAbility || []).forEach(a => addExtra('examAbility', a));
        (e.requireAbility || []).forEach(a => addExtra('requireAbility', a));
        (e.questionType || []).forEach(q => addExtra('questionType', q));
        (e.methods || []).forEach(m => addExtra('methods', m));
        (e.errorPoints || []).forEach(er => addExtra('errorPoints', er));
    });
    // 后续：前置指向子树内节点的外部知识点
    Object.keys(kpRelations).forEach(nm => {
        if (subtree.has(nm)) return;
        if ((kpRelations[nm].prerequisite || []).some(p => subtree.has(p))) acc.followUps[nm] = ['前置'];
    });
    return acc;
}

// 面板用关系数据：优先取自身维护的直接关系，无则聚合子树
function kgEntryOf(name) {
    const direct = kpRelations[name];
    if (direct) {
        const f = (arr) => { const o = {}; (arr || []).forEach(t => (o[t] = [name])); return o; };
        const fu = {}; (kgIndex.followUps[name] || []).forEach(t => (fu[t] = [name]));
        return {
            prerequisite: f(direct.prerequisite), confusable: f(direct.confusable),
            examAbility: f(direct.examAbility), requireAbility: f(direct.requireAbility),
            questionType: f(direct.questionType), methods: f(direct.methods),
            errorPoints: f(direct.errorPoints), followUps: fu
        };
    }
    return kgAggEntry(name);
}

// 当前可见的知识点（模块过滤 + 深度过滤）；ignoreModules=true 时忽略目录模块开关（统计条算总数用）
function kgVisibleKpNodes(ignoreModules) {
    return kgIndex.list.filter(n => {
        const info = kgIndex.byName[n.name];
        if (!ignoreModules && kgState.modules[info.module] === false) return false;
        if (n.level > kgState.depth) return false;
        // 范围开关（渲染层）：默认仅保留周期学情包含的知识点——零覆盖一级模块按归属模块整棵剔除
        // （模块行及其全部后代含 unlearned，避免孤儿节点漂浮；目录行同步隐藏），
        // 有覆盖模块内 none 节点隐藏；勾选后全量；图谱固定知识点树，不随当前维度豁免
        if (!showAllKp) {
            if (n.level >= 1 && kpModuleCoverage(info.module).covered === 0) return false;
            if (n.level >= 2 && evidenceStateOf(n.name).state === 'none') return false;
        }
        return true;
    });
}

// 收集指定知识点集合的关联边：只收知识点 ↔ 知识点（前置 / 易混淆），
// 能力 / 题型 / 方法 / 易错点属关联节点池，不进画布（只看详情面板），避免跨维度节点抢占视觉焦点
function kgCollectEdges(kpSet) {
    const edges = [];
    Object.keys(kpRelations).forEach(name => {
        if (!kpSet[name]) return;
        const e = kpRelations[name];
        (e.prerequisite || []).forEach(p => { if (kpSet[p] && kgState.rels.prerequisite) edges.push({ rel: 'prerequisite', source: p, target: name }); });
        (e.confusable || []).forEach(c => { if (kpSet[c] && kgState.rels.confusable) edges.push({ rel: 'confusable', source: name, target: c }); });
    });
    return { edges };
}

// 构图：可见知识点 + 知识点间关联边 + 树状结构边；ignoreModules=true 时不套目录模块开关（统计条分母用）
function kgBuildGraph(ignoreModules) {
    const visible = {};
    kgVisibleKpNodes(ignoreModules).forEach(n => { visible[n.name] = n; });

    let kpSet = visible;
    if (kgState.onlyRelated) {
        const first = kgCollectEdges(visible);
        const linked = new Set();
        first.edges.forEach(e => { linked.add(e.source); linked.add(e.target); });
        kpSet = {};
        Object.keys(visible).forEach(nm => { if (linked.has(nm)) kpSet[nm] = visible[nm]; });
    }

    const { edges } = kgCollectEdges(kpSet);

    if (kgState.rels.structure) {
        Object.keys(kpSet).forEach(name => {
            const parent = kgIndex.byName[name].parent;
            if (parent && kpSet[parent]) edges.push({ rel: 'structure', source: parent, target: name });
        });
    }
    return { kpSet, edges };
}

// 放射布局坐标：知识点按模块扇区径向排布
function kgRadialPositions(nodes, kpSet, dom) {
    const W = dom.clientWidth || 900, H = dom.clientHeight || 600;
    const cx = W / 2, cy = H / 2;
    const R = Math.min(W, H) * 0.42;
    const radius = { 1: R * 0.30, 2: R * 0.62, 3: R * 0.92 };
    const maxL = Math.max(1, ...Object.values(kpSet).map(n => n.level));

    const leavesOf = (n) => {
        let c = 0;
        const walk = (m) => { if (m.level === maxL) c++; (m.children || []).forEach(walk); };
        walk(n);
        return Math.max(c, 1);
    };
    const inSet = (n) => !!kpSet[n.name];

    const pos = {};
    const modules = (AppData.kpTree.children || []).filter(inSet);
    const assign = (n, a0, a1) => {
        const mid = (a0 + a1) / 2;
        pos[n.name] = { x: cx + Math.cos(mid) * (radius[n.level] || R), y: cy + Math.sin(mid) * (radius[n.level] || R), angle: mid };
        const kids = (n.children || []).filter(inSet);
        if (!kids.length) return;
        const tot = kids.reduce((s, k) => s + leavesOf(k), 0) || 1;
        let cur = a0;
        kids.forEach(k => { const sp = (leavesOf(k) / tot) * (a1 - a0); assign(k, cur, cur + sp); cur += sp; });
    };

    if (modules.length) {
        const totalLeaves = modules.reduce((s, m) => s + leavesOf(m), 0) || 1;
        let acc = -Math.PI / 2;
        modules.forEach(m => { const span = (leavesOf(m) / totalLeaves) * Math.PI * 2; assign(m, acc, acc + span); acc += span; });
    } else {
        // 仅关联模式下可能没有一级节点：剩余知识点均匀成环
        const names = Object.keys(kpSet);
        names.forEach((nm, i) => {
            const ang = -Math.PI / 2 + (i / names.length) * Math.PI * 2;
            pos[nm] = { x: cx + Math.cos(ang) * R * 0.6, y: cy + Math.sin(ang) * R * 0.6, angle: ang };
        });
    }

    nodes.forEach(nd => { if (nd.kp && pos[nd.name]) { nd.x = pos[nd.name].x; nd.y = pos[nd.name].y; } });
}

// 渲染图谱（力导向 / 放射两种布局可切换）
function kgRender() {
    const dom = document.getElementById('kgChart');
    if (!dom) return;
    if (!panelVisible('analysisTabPanel')) return; // 页签隐藏期间跳过，切换页签时再渲染
    if (currentView !== 'graph') return; // 四视图合并后：关联图谱视图未激活时跳过，切换视图时再渲染
    if (!window.echarts) { setTimeout(kgRender, 500); return; }
    if (!kgChart) {
        kgChart = echarts.getInstanceByDom(dom) || echarts.init(dom);
        kgChart.on('click', (params) => {
            if (params.dataType === 'node' && params.data && params.data.kp) kgSelectNode(params.data.name);
        });
    }

    const { kpSet, edges } = kgBuildGraph();
    const statEl = document.getElementById('kgStat');

    const kpCount = Object.keys(kpSet).length;
    // 统计条口径：可见知识点数 / 知识点总数。总数 = 与可见集合同口径（深度、范围开关、仅看关联）
    // 但不套目录模块开关，所以目录里隐藏模块时只有分子减少，分母不变
    const kpTotal = Object.keys(kgBuildGraph(true).kpSet).length;
    // 范围内无证据节点计数（none 已学未检测 + unlearned 未学）：不再占一个数字位，改挂到统计条悬停提示里
    const noEvCount = Object.values(kpSet).filter(n => {
        const st = evidenceStateOf(n.name).state;
        return st === 'none' || st === 'unlearned';
    }).length;
    // 画布只画知识点与知识点间关系：统计条只给两个数字（当前显示数量 / 总数量），不再展示关联边数
    if (statEl) {
        statEl.innerHTML = `知识点 <b>${kpCount}</b><span class="kg-stat-total"> / ${kpTotal}</span>`;
        statEl.title = `当前画布显示 ${kpCount} 个知识点，当前深度与范围内共 ${kpTotal} 个` +
            (noEvCount ? `；其中未检测 ${noEvCount} 个（未知 ≠ 未掌握）` : '');
    }

    if (!kpCount) {
        kgChart.clear();
        kgChart.setOption({
            graphic: [{ type: 'text', left: 'center', top: 'middle', style: { text: '请至少选择一个知识模块或开启一类关系', fill: '#94a3b8', fontSize: 13 } }]
        });
        return;
    }

    // 断层警示：节点角标口径与图谱诊断断层卡一致（kgCollectFaults：掌握度<60 且有证据，最多 5 项）
    const kgFaultNames = new Set(kgCollectFaults().map(f => f.node.name));

    const nodes = [];
    Object.values(kpSet).forEach(n => {
        const info = kgIndex.byName[n.name];
        const isFault = kgFaultNames.has(n.name);
        // 证据四态灰色编码：none/unlearned 恒灰+降透明度（勾选「查看全部知识点」后仍灰，可分辨无数据节点）；
        // 无证据节点不展示掌握度（未知 ≠ 未掌握）
        const ev = evidenceStateOf(n.name);
        const noEv = ev.state === 'none' || ev.state === 'unlearned';
        const size = kgState.layout === 'radial' ? [0, 24, 13, 8][n.level] : [0, 28, 15, 9][n.level];
        // 节点填充色 = 掌握度档位色（红/黄/绿），不再按所属模块取色；断层节点另加红色描边 + 光晕强调
        const hex = noEv ? '#94a3b8' : statusOf(masteryOf(n)).hexColor;
        nodes.push({
            name: n.name, kp: true, level: n.level, module: info.module, path: info.path,
            value: noEv ? null : Math.round(masteryOf(n) * 10) / 10, fault: isFault,
            evState: ev.state, evSource: ev.source || null, noEv,
            symbol: 'circle', symbolSize: size,
            itemStyle: {
                color: hex,
                opacity: noEv ? 0.55 : 1,
                borderColor: isFault ? '#b91c1c' : '#fff',
                borderWidth: isFault ? 3 : (n.level === 1 ? 2 : 1),
                shadowColor: isFault ? 'rgba(239, 68, 68, 0.55)' : 'transparent',
                shadowBlur: isFault ? 12 : 0
            },
            label: {
                // 简洁：只显示一、二级文字（三级不显示）；自动/全显：所有节点都显示文字，区别在 labelLayout 是否隐藏重叠
                show: kgState.labelMode !== 'compact' || n.level <= 2,
                position: 'right', distance: 4,
                color: noEv ? '#94a3b8' : (n.level === 1 ? '#1e293b' : '#475569'),
                fontSize: n.level === 1 ? 11.5 : 10.5,
                fontWeight: n.level === 1 ? 700 : 500
            }
        });
    });

    if (kgState.layout === 'radial') kgRadialPositions(nodes, kpSet, dom);

    const links = edges.map(e => {
        const def = KP_RELATION_DEFS[e.rel];
        // 断层边：指向断层节点(与断层卡同口径) 且前置有证据且未牢固(<70) 的前置边，红色加粗警示——红边即断层卡上的根因链；
        // 无证据前置不算断层（未知 ≠ 未掌握），与 weakestPrereqEvidence 口径一致（history 用历史得分率）
        let broken = false;
        if (e.rel === 'prerequisite' && kgFaultNames.has(e.target)) {
            const sInfo = kgIndex.byName[e.source];
            const sEv = sInfo ? evidenceStateOf(e.source) : null;
            broken = !!(sEv && (sEv.state === 'period' || sEv.state === 'history') && sEv.rate < 70);
        }
        return {
            source: e.source, target: e.target, rel: e.rel, broken,
            lineStyle: {
                color: broken ? '#ef4444' : def.color,
                width: broken ? 2.5 : def.width,
                type: def.lineType,
                curveness: e.rel === 'structure' ? 0 : 0.18,
                opacity: broken ? 1 : (e.rel === 'structure' ? 0.55 : 0.85),
                shadowColor: broken ? 'rgba(239, 68, 68, 0.35)' : 'transparent',
                shadowBlur: broken ? 6 : 0
            }
        };
    });

    const series = {
        type: 'graph',
        roam: true,
        draggable: true,
        scaleLimit: { min: 0.25, max: 4 },
        edgeSymbol: ['none', 'arrow'],
        edgeSymbolSize: 6,
        // 标签避让：自动=重叠标签自动隐藏；全显=强制全部显示（允许重叠）
        labelLayout: kgState.labelMode === 'all' ? { hideOverlap: false } : { hideOverlap: true },
        emphasis: { focus: 'adjacency', scale: 1.15 },
        lineStyle: { curveness: 0.18 },
        data: nodes,
        links: links
    };
    if (kgState.layout === 'force') {
        series.layout = 'force';
        series.force = { repulsion: 170, edgeLength: [40, 120], gravity: 0.15, friction: 0.2 };
    } else {
        series.layout = 'none';
    }

    kgChart.setOption({
        tooltip: {
            confine: true,
            formatter: (p) => {
                if (p.dataType === 'edge') {
                    const d = KP_RELATION_DEFS[p.data.rel];
                    const warn = p.data.broken ? '<br><span style="color:#ef4444;font-weight:700">⚠ 前置未牢固、后续已脱节，疑似学习断层</span>' : '';
                    return `<b>${d.name}</b><br>${escapeHTML(p.data.source)} → ${escapeHTML(p.data.target)}${warn}`;
                }
                const d = p.data;
                if (d.noEv) {
                    return `<b>${escapeHTML(d.name)}</b><br>${['', '一级', '二级', '三级'][d.level]}知识点 · ${escapeHTML(d.module)}<br><span style="color:#94a3b8">${d.evState === 'unlearned' ? '教学进度未到 · 未检测' : '已学 · 本期暂无作答证据（未知 ≠ 未掌握）'}</span>`;
                }
                const hisTip = d.evState === 'history' ? `<br>历史证据：${escapeHTML(d.evSource || '周期外检测')}（本期未考查）` : '';
                const faultTip = d.fault ? '<br><span style="color:#ef4444;font-weight:700">⚠ 断层薄弱（掌握度 <60%），点击查看关联详情</span>' : '';
                return `<b>${escapeHTML(d.name)}</b><br>${['', '一级', '二级', '三级'][d.level]}知识点 · ${escapeHTML(d.module)}<br>班级掌握度：${d.value}%${hisTip}${faultTip}`;
            }
        },
        series: [series]
    }, true);

    if (kgState.selected && kgIndex.byName[kgState.selected]) kgChart.dispatchAction({ type: 'highlight', seriesIndex: 0, name: kgState.selected });
}

// 选中知识点：图谱高亮 + 详情面板
function kgSelectNode(name) {
    if (kgState.selected !== name) kgState.detailTab = 'relations';
    kgState.selected = name;
    kgRenderDetail(name);
    if (kgChart && name && kgIndex.byName[name]) {
        kgChart.dispatchAction({ type: 'downplay', seriesIndex: 0 });
        kgChart.dispatchAction({ type: 'highlight', seriesIndex: 0, name });
    }
}

function kgRenderDetail(name) {
    const panel = document.getElementById('kgDetailPanel');
    if (!panel) return;
    if (!kgAbilityIndex.built) kgBuildAbilityIndex();
    // 能力同属知识点维度：点开能力行进能力详情，不再当成「图谱里不存在的节点」静默忽略
    if (name && !kgIndex.byName[name] && kgAbilityIndex.byName[name]) {
        kgRenderAbilityDetail(name, panel);
        return;
    }
    if (!name || !kgIndex.byName[name]) {
        panel.innerHTML = `<div class="kg-detail-empty"><i class="fas fa-hand-pointer"></i><p>点击图谱中的节点<br>查看知识点关联详情</p></div>`;
        return;
    }

    const info = kgIndex.byName[name];
    const n = info.node;
    const children = n.children || [];
    // 证据四态：无证据节点头部显示「未检测」（不展示演示掌握度）；history 用历史得分率
    const ev = evidenceStateOf(name);
    const noEv = ev.state === 'none' || ev.state === 'unlearned';
    const shownMastery = ev.state === 'history' ? ev.rate : masteryOf(n);
    const st = noEv ? null : statusOf(shownMastery);
    const entry = kgEntryOf(name);

    const GROUPS = [
        { key: 'prerequisite', title: '前置知识', color: KP_RELATION_DEFS.prerequisite.color, kp: true },
        { key: 'followUps', title: '后续知识', color: KP_RELATION_DEFS.prerequisite.color, kp: true },
        { key: 'confusable', title: '易混淆知识点', color: KP_RELATION_DEFS.confusable.color, kp: true },
        { key: 'examAbility', title: '考查能力', color: KP_RELATION_DEFS.examAbility.color },
        { key: 'requireAbility', title: '依赖能力', color: KP_RELATION_DEFS.requireAbility.color },
        { key: 'questionType', title: '考查题型', color: KP_RELATION_DEFS.questionType.color },
        { key: 'methods', title: '常用方法', color: KP_RELATION_DEFS.method.color },
        { key: 'errorPoints', title: '易错点', color: KP_RELATION_DEFS.errorPoint.color }
    ];

    // 关联对端得分率：所有关联关系的对端都是一个知识点，只是分属不同维度——前置/后续/易混淆/子节点在
    // 知识点树，考查/依赖能力在能力树，题型/方法/易错点在题库标签维度。行尾一律取「对端自己的周期得分率」，
    // 取不到就出「-」；禁止用引用它的知识点均分冒充（那是别的维度的分，不是这个节点的表现）
    // 接入点：题型 / 方法 / 易错点目前无自己的挂接数据（题库只回传 atoms / abilities 两个标签字段），
    // 待题库按对应维度回传标签后在此处接上派生掌握度即可，不必改渲染层
    const relatedRateOf = (name) => {
        if (!kgAbilityIndex.built) kgBuildAbilityIndex();
        if (kgAbilityIndex.byName[name]) {                 // 能力维度
            const ev = abilityEvidenceOf(name);
            const rate = (ev.state === 'period' && ev.rate !== null && ev.rate !== undefined) ? ev.rate : null;
            return {
                rate,
                title: rate !== null ? '能力维度周期内得分率（按该能力标签挂接题目分值加权）'
                    : '本期无题目挂接该能力，无得分率（未知 ≠ 未掌握）'
            };
        }
        // 题型 / 方法 / 易错点维度：题库未回传这三类标签的作答挂接，无对端自己的分
        return { rate: null, title: '该维度本期无题库挂接数据，无自身得分率（未知 ≠ 未掌握）' };
    };

    // relRow：一条关联清单行 = 名称 + 周期内得分率。行身份（一级/二级/三级知识点、能力、题型、方法、易错点）
    // 由所属分组标题表达，不再逐行挂标签胶囊——300px 面板里标签占了两个字的宽度，知识点名反被截断。
    // 得分率位只有两种结果：本期有作答证据 → 数字；本期无证据 / 未学 / 仅有周期外历史证据 → 「-」。
    // 禁止把「未检测」写成一格文字或补 0 冒充数值（未知 ≠ 未掌握）
    const relRow = (target, dotColor, rate, opts) => {
        const o = opts || {};
        const tip = escapeHTML(o.title || '周期内得分率');
        const hasRate = rate !== null && rate !== undefined;
        const rateHtml = hasRate
            ? `<span class="kg-rel-mastery" style="color:${statusOf(rate).color}" title="${tip}">${rate.toFixed(0)}%</span>`
            : `<span class="kg-rel-rate-none" title="${tip}">-</span>`;
        return `
        <div class="kg-rel-row${o.broken ? ' kg-rel-broken' : ''}" data-target="${escapeHTML(target)}">
            <span class="kg-rel-dot" style="background:${dotColor}"></span>
            <span class="kg-rel-name">${escapeHTML(target)}</span>
            ${rateHtml}
            ${o.broken ? '<span class="kg-rel-break">断层</span>' : ''}
        </div>`;
    };

    let relHtml = '';
    let relTotal = 0;
    GROUPS.forEach(g => {
        const map = entry[g.key] || {};
        const keys = Object.keys(map);
        if (!keys.length) return;
        relTotal += keys.length;
        const shown = keys.slice(0, 8);
        relHtml += `<div class="kg-rel-group">
            <div class="kg-rel-title" style="color:${g.color}">${g.title} <span>${keys.length}</span></div>` +
            shown.map(k => {
                // 知识点行：掌握度只在索引内且有证据时才有值（无证据前置不出，未知 ≠ 未掌握）；
                // 前置行命中断层链（当前节点未掌握 <60 且前置 <70）红底警示
                const kInfo = g.kp ? kgIndex.byName[k] : null;
                const kEv = kInfo ? evidenceStateOf(k) : null;
                const kNoEv = kEv && (kEv.state === 'none' || kEv.state === 'unlearned');
                const kMastery = (kInfo && !kNoEv) ? (kEv.state === 'history' ? kEv.rate : masteryOf(kInfo.node)) : null;
                const brokenRow = g.key === 'prerequisite' && !noEv && kMastery !== null && shownMastery < 60 && kMastery < 70;
                // 展示口径：只认周期内证据，unlearned / 本期未检测 / 仅有周期外历史证据一律「-」
                const kRate = (kEv && kEv.state === 'period' && kEv.rate !== null && kEv.rate !== undefined) ? kEv.rate : null;
                if (g.kp) {
                    // 行首色点 = 目标知识点自身掌握情况（无证据灰，历史证据仍按掌握度取色，与图谱同口径）
                    const dotColor = kMastery === null ? '#94a3b8' : statusOf(kMastery).hexColor;
                    return relRow(k, dotColor, kRate, {
                        broken: brokenRow,
                        title: kRate !== null ? '周期内得分率'
                            : (kEv && kEv.state === 'history' ? '本期未考查，仅有周期外历史证据，不出本期得分率'
                                : '本期无作答证据，无得分率（未知 ≠ 未掌握）')
                    });
                }
                // 其余分组（能力 / 题型 / 方法 / 易错点）：对端同样是知识点，取它自己所在维度的周期得分率
                const r = relatedRateOf(k);
                return relRow(k, r.rate === null ? '#94a3b8' : statusOf(r.rate).hexColor, r.rate, { title: r.title });
            }).join('') +
            (keys.length > 8 ? `<div class="kg-rel-more">… 及另外 ${keys.length - 8} 项</div>` : '') +
            `</div>`;
    });

    const childRows = children.map(child => {
        const childName = child.name;
        const childEv = evidenceStateOf(childName);
        const childNoEv = childEv.state === 'none' || childEv.state === 'unlearned';
        const childMastery = childNoEv
            ? null
            : (childEv.state === 'history' ? childEv.rate : masteryOf(child));
        const dotColor = childMastery === null ? '#94a3b8' : statusOf(childMastery).hexColor;
        // 子节点行同样只出周期内得分率（层级已由标题与路径表达，不再挂「x级知识点」标签）
        const childRate = (childEv.state === 'period' && childEv.rate !== null && childEv.rate !== undefined) ? childEv.rate : null;
        return relRow(childName, dotColor, childRate, {
            title: childRate !== null ? '周期内得分率'
                : (childEv.state === 'history' ? '本期未考查，仅有周期外历史证据，不出本期得分率'
                    : '本期无作答证据，无得分率（未知 ≠ 未掌握）')
        });
    }).join('');
    const childrenHtml = `<div class="kg-rel-group">
        <div class="kg-rel-title" style="color:var(--primary)">直接子节点 <span>${children.length}</span></div>
        ${childRows}
    </div>`;
    const activeTab = kgState.detailTab === 'children' ? 'children' : 'relations';
    const activeListHtml = activeTab === 'children'
        ? (childRows ? childrenHtml : '<div class="kg-detail-none">该知识点暂无直接子节点</div>')
        : (relHtml || '<div class="kg-detail-none">该知识点暂未维护关联关系</div>');

    panel.innerHTML = `
        <div class="kg-detail-head">
            <span class="kg-detail-level">${['', '一级', '二级', '三级'][n.level]}知识点</span>
            ${noEv
                ? `<span class="kg-detail-mastery" style="color:#94a3b8" title="${ev.state === 'unlearned' ? '教学进度未到，未检测' : '已学 · 本期暂无作答证据（未知 ≠ 未掌握）'}">未检测</span>`
                : `<span class="kg-detail-mastery" style="color:${st.color}">${shownMastery.toFixed(1)}%</span>`}
        </div>
        <h4 class="kg-detail-title">${escapeHTML(name)}</h4>
        <div class="kg-detail-path">${escapeHTML(info.path)}</div>
        <div class="kg-detail-stats" aria-label="节点详情列表切换">
            <button type="button" class="${activeTab === 'relations' ? 'active' : ''}" data-detail-tab="relations" aria-pressed="${activeTab === 'relations'}">关联关系<b>${relTotal}</b></button>
            <button type="button" class="${activeTab === 'children' ? 'active' : ''}" data-detail-tab="children" aria-pressed="${activeTab === 'children'}">子节点<b>${children.length}</b></button>
        </div>
        ${activeTab === 'relations' ? `<button type="button" class="kg-detail-diag-btn" id="kgDetailDiagBtn" title="查看该知识点的前后序证据与分目的加练建议">
            <i class="fas fa-diagram-project"></i> 前后序关联诊断
        </button>` : ''}
        <div class="kg-detail-scroll">${activeListHtml}</div>`;

    // 统计项即列表切换入口；诊断按钮只存在于关联关系列表。
    panel.querySelectorAll('[data-detail-tab]').forEach(btn => {
        btn.onclick = () => {
            const nextTab = btn.dataset.detailTab;
            if (nextTab === activeTab) return;
            kgState.detailTab = nextTab;
            kgRenderDetail(name);
        };
    });

    // 点击关系行 → 跳转选中目标。考查 / 依赖能力的对端也是知识点（能力树节点），同样进详情；
    // 能力不在画布上，所以不走图谱高亮，只换面板
    panel.querySelectorAll('.kg-rel-row').forEach(row => {
        row.onclick = () => {
            const t = row.dataset.target;
            if (kgIndex.byName[t] || kgAbilityIndex.byName[t]) {
                kgSelectNode(t);
            } else if (kgChart) {
                kgChart.dispatchAction({ type: 'downplay', seriesIndex: 0 });
                kgChart.dispatchAction({ type: 'highlight', seriesIndex: 0, name: t });
            }
        };
    });

    // F14：前后序关联诊断入口（与断层卡 / 证据总览卡入口一致，打开右侧抽屉）
    const diagBtn = document.getElementById('kgDetailDiagBtn');
    if (diagBtn) diagBtn.onclick = () => openRelDiagDrawer(name);

}

// 能力详情面板：能力同属知识点维度，只是树不同、挂接标签不同。
// 结构与知识点面板一致：头部（层级 + 周期得分率）+ 反向引用清单（哪些知识点挂它为考查 / 依赖能力）+ 子能力。
// 行尾仍只出对端自己的周期得分率（这里对端是知识点，取知识点分），不出现任何派生均值。
// 能力不上图，所以不提供前后序关联诊断入口。
function kgRenderAbilityDetail(name, panel) {
    const info = kgAbilityIndex.byName[name];
    if (!info) return;
    kgBuildAbilityRefs();
    const node = info.node;
    const ev = abilityEvidenceOf(name);
    const rate = (ev.state === 'period' && ev.rate !== null && ev.rate !== undefined) ? ev.rate : null;
    const st = rate === null ? null : statusOf(rate);
    const children = node.children || [];
    const refs = kgAbilityRefs.byAbility[name] || { exam: [], require: [] };
    // 同一知识点可能同时挂考查与依赖（规则 6 只计一次），计数去重，两个分组仍按关系类型分列
    const refCount = new Set(refs.exam.concat(refs.require)).size;
    const activeTab = kgState.detailTab === 'children' ? 'children' : 'relations';

    // 引用方是知识点，行尾取该知识点自己的周期得分率；无证据出「-」
    const kpRow = (kp) => {
        const e = evidenceStateOf(kp);
        const r = (e.state === 'period' && e.rate !== null && e.rate !== undefined) ? e.rate : null;
        const tip = r === null
            ? (e.state === 'history' ? '本期未考查，仅有周期外历史证据，不出本期得分率' : '本期无作答证据，无得分率（未知 ≠ 未掌握）')
            : '该知识点周期内得分率';
        const dot = r === null ? '#94a3b8' : statusOf(r).hexColor;
        return `<div class="kg-rel-row" data-target="${escapeHTML(kp)}">
            <span class="kg-rel-dot" style="background:${dot}"></span>
            <span class="kg-rel-name">${escapeHTML(kp)}</span>
            ${r === null
                ? `<span class="kg-rel-rate-none" title="${escapeHTML(tip)}">-</span>`
                : `<span class="kg-rel-mastery" style="color:${statusOf(r).color}" title="${escapeHTML(tip)}">${r.toFixed(0)}%</span>`}
        </div>`;
    };
    const groupHtml = (title, color, list, emptyText) => `<div class="kg-rel-group">
        <div class="kg-rel-title" style="color:${color}">${title} <span>${list.length}</span></div>
        ${list.length ? list.map(kpRow).join('') : `<div class="kg-detail-none">${emptyText}</div>`}
    </div>`;

    const relHtml = groupHtml('挂接为考查能力的知识点', KP_RELATION_DEFS.examAbility.color, refs.exam, '暂无知识点把该能力列为考查能力')
        + groupHtml('挂接为依赖能力的知识点', KP_RELATION_DEFS.requireAbility.color, refs.require, '暂无知识点把该能力列为依赖能力');
    const childrenHtml = children.length
        ? `<div class="kg-rel-group">
            <div class="kg-rel-title" style="color:var(--primary)">子能力 <span>${children.length}</span></div>
            ${children.map(c => {
                const cev = abilityEvidenceOf(c.name);
                const cr = (cev.state === 'period' && cev.rate !== null && cev.rate !== undefined) ? cev.rate : null;
                const tip = cr === null ? '本期无题目挂接该能力，无得分率（未知 ≠ 未掌握）' : '能力维度周期内得分率';
                const dot = cr === null ? '#94a3b8' : statusOf(cr).hexColor;
                return `<div class="kg-rel-row" data-target="${escapeHTML(c.name)}">
                    <span class="kg-rel-dot" style="background:${dot}"></span>
                    <span class="kg-rel-name">${escapeHTML(c.name)}</span>
                    ${cr === null
                        ? `<span class="kg-rel-rate-none" title="${escapeHTML(tip)}">-</span>`
                        : `<span class="kg-rel-mastery" style="color:${statusOf(cr).color}" title="${escapeHTML(tip)}">${cr.toFixed(0)}%</span>`}
                </div>`;
            }).join('')}
        </div>`
        : '<div class="kg-detail-none">该能力暂无子能力</div>';

    panel.innerHTML = `
        <div class="kg-detail-head">
            <span class="kg-detail-level">${['', '一级', '二级', '三级'][info.level]}能力</span>
            ${rate === null
                ? `<span class="kg-detail-mastery" style="color:#94a3b8" title="本期无题目挂接该能力标签（未知 ≠ 未掌握）">未检测</span>`
                : `<span class="kg-detail-mastery" style="color:${st.color}">${rate.toFixed(1)}%</span>`}
        </div>
        <h4 class="kg-detail-title">${escapeHTML(name)}</h4>
        <div class="kg-detail-path">${escapeHTML(info.path)}</div>
        <div class="kg-detail-stats" aria-label="能力详情列表切换">
            <button type="button" class="${activeTab === 'relations' ? 'active' : ''}" data-detail-tab="relations" aria-pressed="${activeTab === 'relations'}">关联知识点<b>${refCount}</b></button>
            <button type="button" class="${activeTab === 'children' ? 'active' : ''}" data-detail-tab="children" aria-pressed="${activeTab === 'children'}">子能力<b>${children.length}</b></button>
        </div>
        <div class="kg-detail-scroll">${activeTab === 'children' ? childrenHtml : relHtml}</div>`;

    panel.querySelectorAll('[data-detail-tab]').forEach(btn => {
        btn.onclick = () => {
            if (btn.dataset.detailTab === activeTab) return;
            kgState.detailTab = btn.dataset.detailTab;
            kgRenderAbilityDetail(name, panel);
        };
    });
    // 两类清单里的行都是知识点名（引用方 / 子能力），直接进对应详情
    panel.querySelectorAll('.kg-rel-row').forEach(row => {
        row.onclick = () => kgSelectNode(row.dataset.target);
    });
}

// ── 统一目录（四视图共用）：按维度与视图渲染一级节点过滤器，图谱视图固定知识点模块 ──

// 能力维度目录色板（已废弃：能力节点同样按掌握度着色，保留空注释位便于检索历史代码）

// 能力维度一级索引：能力名 → 所属一级节点（热力演进行过滤用）
const ablIndex = { byName: {} };
function buildAblIndex() {
    ablIndex.byName = {};
    (AppData.abilityTree.children || []).forEach(m => {
        flattenTree(m, false).forEach(n => { ablIndex.byName[n.name] = m.name; });
    });
}

// 统一目录状态：图谱视图固定消费知识点模块状态；其余视图随当前维度（两维度各自保持互不干扰）
function dirStateOf() {
    if (currentDimension === 'kp' || currentView === 'graph') return kgState.modules;
    if (!kgState.abilityModules) {
        kgState.abilityModules = {};
        (AppData.abilityTree.children || []).forEach(m => { kgState.abilityModules[m.name] = true; });
    }
    return kgState.abilityModules;
}

// 目录过滤变化后刷新当前视图（四视图各自在渲染层过滤，统计口径不受影响）
function refreshViewsForDir() {
    if (currentView === 'tree') initTreeChart();
    else if (currentView === 'heat') renderHeatView();
    else if (currentView === 'table') renderTable(currentTableMode);
    else kgRender();
}

// 左侧统一目录：色点 + 名称 + 得分率徽章 + 覆盖/计数徽章（替代原静态章节目录）
function kgRenderModules() {
    const listEl = document.getElementById('kgModuleList');
    if (!listEl) return;
    const useKpDir = currentDimension === 'kp' || currentView === 'graph';
    const tree = useKpDir ? AppData.kpTree : AppData.abilityTree;
    const state = useKpDir ? kgState.modules : (kgState.abilityModules || (kgState.abilityModules = {}));
    const modules = (tree.children || []);
    // 范围开关联动目录：默认（未勾选）仅显示周期学情包含的知识点模块（零覆盖模块行隐藏，计数随可见集合）；
    // 勾选后显示全部（零覆盖模块琥珀警示 + 可开关）；能力目录无证据概念不受影响；隐藏模块的开关状态字典保留，恢复显示不丢
    const dirModules = (useKpDir && !showAllKp)
        ? modules.filter(m => kpModuleCoverage(m.name).covered > 0)
        : modules;
    listEl.innerHTML = dirModules.map(m => {
        const on = state[m.name] !== false;
        const count = flattenTree(m, false).length;
        const st = statusOf(masteryOf(m));
        // 知识点目录：纯计数升级为覆盖徽章「已考x/y」（有检测证据 period+history / 子树总数）；
        // 零覆盖模块降饱和 + 得分率徽章替换为「未检测」（未知 ≠ 未掌握，不展示误导性得分率）
        const cov = useKpDir ? kpModuleCoverage(m.name) : null;
        const zeroCov = !!cov && cov.covered === 0;
        // 目录色点 = 该模块（或能力）的掌握度档位色，无检测证据恒灰；与图谱节点 / 表格同一套掌握度配色，不再按类型取色
        const dotColor = zeroCov ? '#94a3b8' : st.hexColor;
        const countHtml = cov
            ? `<span class="kg-mod-cov${zeroCov ? ' zero' : ''}" title="本期已检测 ${cov.covered} / 共 ${cov.total} 个知识点（含周期外历史证据）">已考${cov.covered}/${cov.total}</span>`
            : `<span class="kg-mod-count">${count}</span>`;
        const scoreHtml = zeroCov
            ? `<span class="kg-mod-score kg-mod-none" title="本期任务未覆盖该模块，暂无作答证据（未知 ≠ 未掌握）">未检测</span>`
            : `<span class="kg-mod-score" style="color:${st.hexColor};background:${st.hexColor}1a" title="周期汇总得分率">${Math.round(masteryOf(m))}%</span>`;
        return `<div class="kg-module-item ${on ? '' : 'off'}${zeroCov ? ' zero-coverage' : ''}" data-module="${escapeHTML(m.name)}">
            <i class="kg-mod-dot" style="background:${dotColor}"></i>
            <span class="kg-mod-name">${escapeHTML(m.name)}</span>
            ${scoreHtml}
            ${countHtml}
        </div>`;
    }).join('');
    listEl.querySelectorAll('.kg-module-item').forEach(item => {
        item.onclick = () => {
            state[item.dataset.module] = state[item.dataset.module] === false;
            kgRenderModules();
            refreshViewsForDir();
        };
    });
    const onCnt = dirModules.filter(m => state[m.name] !== false).length;
    const cntEl = document.getElementById('kgModuleCount');
    if (cntEl) cntEl.innerText = `${onCnt}/${dirModules.length}`;
    const titleEl = document.getElementById('dirTitle');
    if (titleEl) titleEl.innerText = useKpDir ? '知识模块' : '核心素养';
    // 「查看全部知识点」复选框：仅知识点目录显示（能力树无证据状态概念；图谱视图固定知识点树故恒显）；勾选态与 showAllKp 同步
    const showAllWrap = document.getElementById('kgShowAllWrap');
    const showAllBox = document.getElementById('kgShowAll');
    if (showAllWrap) {
        showAllWrap.style.display = useKpDir ? '' : 'none';
        if (showAllBox && showAllBox.checked !== showAllKp) showAllBox.checked = showAllKp;
    }
}

// 掌握度色阶图例项（与 statusOf / 图谱节点 / 目录色点同源；withGray 控制是否附「无证据」灰项）
function masteryLegendItemsHtml(withGray) {
    const n = masteryLevels.length;
    const items = masteryLevels.map((lv, i) => {
        const range = i === 0 ? `≥${lv.min}%` : (i === n - 1 ? `<${lv.max}%` : `${lv.min}~${lv.max}%`);
        return `<span class="legend-item"><i class="dot" style="background:${masteryTierHex(i, n)}"></i>${lv.name} ${range}</span>`;
    }).join('');
    return items + (withGray ? '<span class="legend-item"><i class="dot" style="background:#94a3b8"></i>暂无证据 / 未学</span>' : '');
}

// 底部图例：节点掌握度色阶 + 画布可见关系线型（能力/题型/方法/易错点类关系不上画布，故不入图例）
function kgRenderLegend() {
    const el = document.getElementById('kgLegend');
    if (!el) return;
    const relItems = KG_CANVAS_RELATIONS.map(k => {
        const d = KP_RELATION_DEFS[k];
        return `<span class="legend-item" title="${escapeHTML(d.name)}">` +
            `<i class="kg-leg-line" style="border-color:${d.color};border-top-style:${d.lineType}"></i>${d.short}</span>`;
    }).join('');
    // 知识点节点颜色 = 掌握程度（红/黄/绿）而非模块类型；关系线型只覆盖画布上实际会出现的两类关系
    el.innerHTML = `<span class="legend-item kg-leg-title">节点掌握度</span>` + masteryLegendItemsHtml(true) +
        '<i class="kg-leg-sep"></i>' + relItems +
        `<span class="legend-item" style="margin-left:auto;color:#94a3b8">红描边 = 断层薄弱 · 箭头表示关联方向 · 能力/题型/方法/易错点关系见节点详情</span>`;
}

// 初始化图谱：索引构建 + 工具栏事件绑定 + 首次渲染
function initKnowledgeGraph() {
    kgBuildIndex();
    buildAblIndex();
    (AppData.kpTree.children || []).forEach(m => { kgState.modules[m.name] = true; });

    kgRenderModules();
    kgRenderLegend();

    // 布局切换：力导向 / 放射
    const btnForce = document.getElementById('kgBtnForce');
    const btnRadial = document.getElementById('kgBtnRadial');
    if (btnForce && btnRadial) {
        btnForce.onclick = () => {
            kgState.layout = 'force';
            btnForce.classList.add('active');
            btnRadial.classList.remove('active');
            kgRender();
        };
        btnRadial.onclick = () => {
            kgState.layout = 'radial';
            btnRadial.classList.add('active');
            btnForce.classList.remove('active');
            kgRender();
        };
    }

    // 适应画布：重置缩放平移，放射布局重算坐标即自适应
    const btnFit = document.getElementById('kgBtnFit');
    if (btnFit) btnFit.onclick = () => {
        if (!kgChart) return;
        kgChart.dispatchAction({ type: 'restore' });
        if (kgState.layout === 'radial') kgRender();
    };

    // 单选 chip 组（深度 / 标签）
    const bindChipGroup = (groupId, handler) => {
        const group = document.getElementById(groupId);
        if (!group) return;
        group.querySelectorAll('.kg-chip').forEach(chip => {
            chip.onclick = () => {
                group.querySelectorAll('.kg-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                handler(chip.dataset);
            };
        });
    };
    bindChipGroup('kgDepthGroup', (d) => { kgState.depth = Number(d.depth); kgRender(); });
    bindChipGroup('kgLabelGroup', (d) => { kgState.labelMode = d.label; kgRender(); });

    // 关系类型筛选已下线（数据量过大无法一次性取全关联关系），无对应 DOM 绑定；
    // kgState.rels 保持默认口径

    // 仅看有关联的知识点（画布边只剩 kp↔kp，非知识点节点不参与）
    const chkOnly = document.getElementById('kgOnlyRelated');
    if (chkOnly) chkOnly.onchange = (e) => { kgState.onlyRelated = e.target.checked; kgRender(); };

    // 「查看全部知识点」范围开关：目录行 + 树状图 / 表格 / 关联图谱同步过滤（渲染层，统计口径不动）；
    // 热力演进不随开关变化（XK-06.4）
    const showAllBox = document.getElementById('kgShowAll');
    if (showAllBox) showAllBox.onchange = () => {
        showAllKp = showAllBox.checked;
        kgRenderModules();      // 零覆盖模块行随开关显隐（勾选态同步在 kgRenderModules 内，程序设 checked 不触发 onchange）
        refreshViewsForDir();
    };

    kgRender();
    kgSelectNode('对数函数');   // 默认选中示例节点（断层演示链：38% 未掌握 + 前置根因，展示关联详情与红色入口；原「相等向量与共线向量」已划入本期未检测例外）
    renderKgDiagnosis();                    // 首次渲染图谱诊断模块（需 kgIndex 已构建）
}

/* ---------------- 周期分析渲染（整合自班级周期分析报告） ---------------- */


// 周期指标计算：加权均值、稳定度、趋势判定、顽固薄弱
function calcPeriodStats() {
    ensurePeriodModel();
    // 分母只算已批改场次：未批改（classRate=null）计入会把均值、极值、胜负、趋势一起拉偏（未知 ≠ 0）。
    // total 保留「全部任务数」语义供文案使用，scored/pending 并列，两者不混用
    const scored = periodTasks.filter(periodScored);
    const rates = scored.map(t => t.classRate);
    const n = rates.length;
    const mean = n ? rates.reduce((a, b) => a + b, 0) / n : 0;
    // 稳定度需要 ≥2 次才有波动可算：总体标准差分母是 n，n=1 时 σ 恒为 0、稳定度恒为 100，
    // 得出的是「只考一次所以极其稳定」这种假结论。故 n<2 时 σ / 稳定度置 null，由页面显示「—」
    const sd = n > 1 ? Math.round(Math.sqrt(rates.reduce((a, v) => a + (v - mean) ** 2, 0) / n) * 10) / 10 : null;
    const pRate = n ? Math.round(mean * 10) / 10 : null;
    // 年级平均得分率：与班级同口径（已批改场次的 gradeRate 均值；年级侧也未批的场次同样跳过）
    const gRates = scored.filter(periodGradeScored).map(t => t.gradeRate);
    const gRate = gRates.length ? Math.round(gRates.reduce((a, v) => a + v, 0) / gRates.length * 10) / 10 : null;
    // 趋势只比「已批改序列」的首尾：跨度至少 2 次才算得出变化，否则为 null（不报「持平」假结论）
    const prog = n > 1 ? Math.round((rates[n - 1] - rates[0]) * 10) / 10 : null;
    const max = n ? Math.max(...rates) : null, min = n ? Math.min(...rates) : null;
    const winCnt = scored.filter(t => periodGradeScored(t) && t.classRate > t.gradeRate).length;
    const exams = periodTasks.filter(t => t.type === 'exam');
    const examWin = exams.filter(t => periodGradeScored(t) && periodScored(t) && t.classRate > t.gradeRate).length;
    // 考试胜负的分母只数「可比较的考试」：未批改的考试放进分母会把胜率无缘无故拉低
    const examScored = exams.filter(t => periodScored(t) && periodGradeScored(t)).length;

    let trend = null;
    // 趋势判定：周期内最近一次较最早一次的变化幅度（不引入周期外基准）
    if (prog !== null) {
        if (prog >= 3) trend = '显著回升';
        else if (prog >= 1) trend = '缓慢回升';
        else if (prog > -1) trend = '基本持平';
        else if (prog > -3) trend = '缓慢下滑';
        else trend = '明显下滑';
    }

    // 顽固薄弱：该考核项失分率 ≥40% 的已考查场次 ≥3（结构性问题）
    const heatRows = heatData[currentDimension].map(r => {
        const valid = r.values.filter(v => v !== null);
        const avg = valid.length ? Math.round(valid.reduce((a, b) => a + b, 0) / valid.length) : 0;
        return { name: r.name, avg, values: r.values, path: r.path, heavyCnt: r.values.filter(v => v !== null && v >= 40).length };
    });
    const stubSorted = heatRows.filter(r => r.heavyCnt >= 3).sort((a, b) => b.avg - a.avg);

    return {
        total: periodTasks.length, scored: n, pending: periodTasks.length - n,
        pRate, gRate, prog, sd, stable: sd === null ? null : Math.round((100 - sd) * 10) / 10,
        max, min, range: (max === null || min === null) ? null : Math.round((max - min) * 10) / 10,
        winCnt, examCnt: exams.length, examWin, examScored, assignCnt: periodTasks.length - exams.length,
        trend, stubSorted
    };
}

// 周期概览达标准率分母 = 题目挂接集合（mSet）：本周期被题目挂接的 kpTree 末级节点 + 被题目挂接的能力末级节点，
// 不随「知识点/能力」维度切换。集合外节点本期无作答证据，不进入分母（挂接即证据，不存在「无证据节点」类别）；
// 与 calcPeriodStats.stubSorted（当前维度混合层级，供知识点分析页签消费）区分
function periodLeafNodes() {
    const m = ensurePeriodModel();
    return m.mSet.concat(m.ability);
}

// 全维度末级顽固薄弱：mSet + 能力考核项中满足「同一节点 ≥3 场失分率 ≥40%」者，按累计失分率降序
function periodLeafStubs() {
    return periodLeafNodes()
        .map(r => ({ name: r.name, avg: r.avgLoss, heavyCnt: r.heavyCnt, values: r.values, path: r.path }))
        .filter(r => r.heavyCnt >= 3)
        .sort((a, b) => b.avg - a.avg);
}

// 周期趋势图：本班 vs 年级 vs 上周期基准（考试▲ / 作业●）
function initPeriodTrendChart() {
    const dom = document.getElementById('periodTrendChart');
    if (!dom) return;
    if (!panelVisible('summaryTabPanel')) return; // 「学情汇总」页签隐藏期间跳过，切换页签时再渲染
    if (!window.echarts) { setTimeout(initPeriodTrendChart, 150); return; }
    // 高 DPR 屏限制渲染像素密度（canvas 物理像素减半，提速明显且肉眼无差异）；
    // animation:false 免入场动画，setOption 后瞬时呈现
    if (!periodTrendChart) periodTrendChart = echarts.getInstanceByDom(dom) || echarts.init(dom, null, { devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2) });

    // 班级层口径：未批改场次直接剔除，不占 X 轴位置——班级视角下这份卷子没有成绩，就不应该出现在班级趋势线上。
    // 注意与学生个人趋势相反：个人趋势保留断点（该生缺考 / 未交是个体信息，断点本身就是结论），
    // 两处口径不同是有意为之（见 PRD CALC-01 §2 空值边界）
    const rows = periodTasks.filter(periodScored);
    const labels = rows.map(t => `${t.name}\n${t.date.slice(5)}`);
    // data item 为对象时 params.value 可能是对象或裸值，取值统一走这里
    const valOf = (p) => (p && p.value !== null && typeof p.value === 'object') ? p.value.value : (p ? p.value : null);

    // 全区间都没有已批改任务：给空态，不画一根无数据的空轴
    if (!rows.length) {
        periodTrendChart.setOption({
            animation: false,
            tooltip: { show: false },
            xAxis: { show: false },
            yAxis: { show: false },
            grid: { left: 0, right: 0, top: 0, bottom: 0 },
            graphic: {
                type: 'text', left: 'center', top: 'middle',
                style: { text: '本区间没有已批改的任务，暂无班级得分率趋势', fill: '#94a3b8', fontSize: 13 }
            },
            series: []
        }, true);
        renderPeriodTrendPending();
        periodTrendChart.resize();
        return;
    }

    const classSeries = rows.map(t => ({
        value: t.classRate,
        symbol: t.type === 'exam' ? 'triangle' : 'circle',
        symbolSize: t.type === 'exam' ? 12 : 9
    }));
    // 年级线用同一批场次：班级已批但年级未批时留空（不拿 0 或邻场值顶替）
    const gradeSeries = rows.map(t => (periodGradeScored(t) ? t.gradeRate : null));
    periodTrendChart.setOption({
        animation: false,
        tooltip: {
            trigger: 'axis',
            formatter: (params) => {
                const t = rows[params[0].dataIndex];
                const head = `<b>${t.full}</b>（${t.type === 'exam' ? '考试' : '作业'} · ${t.date}）`;
                return head + '<br>' + params.map(p => {
                    const v = valOf(p);
                    return `${p.marker}${p.seriesName}：<b>${v == null ? '未批改' : v + '%'}</b>`;
                }).join('<br>');
            }
        },
        grid: { left: 48, right: 30, top: 40, bottom: 52 },
        xAxis: {
            type: 'category', data: labels, boundaryGap: false,
            axisLabel: { interval: 0, fontSize: 11, color: '#64748b', lineHeight: 16 },
            axisTick: { show: false }, axisLine: { lineStyle: { color: '#e2e8f0' } }
        },
        yAxis: {
            type: 'value', min: 55, max: 85, name: '得分率(%)',
            nameTextStyle: { color: '#94a3b8' }, splitLine: { lineStyle: { color: '#f1f5f9' } },
            axisLabel: { color: '#94a3b8' }
        },
        series: [
            {
                name: '本班得分率', type: 'line', smooth: true, z: 3,
                data: classSeries,
                // 未批改 = null：显式声明不跨缺口连线（ECharts 默认即 false，写出来防以后被改默认值）
                connectNulls: false,
                lineStyle: { width: 3, color: '#3b82f6' },
                itemStyle: { color: '#3b82f6', borderColor: '#fff', borderWidth: 1.5 },
                areaStyle: { color: 'rgba(59, 130, 246, 0.07)' },
                label: {
                    show: true, position: 'top', fontSize: 11, fontWeight: 700, color: '#2563eb',
                    // 空值不渲染标签，否则会出现「null%」或「0%」两种谎言
                    formatter: (p) => { const v = valOf(p); return (v == null || !isFinite(v)) ? '' : v + '%'; }
                }
            },
            {
                name: '年级得分率', type: 'line', smooth: true,
                data: gradeSeries,
                connectNulls: false,
                symbol: 'circle', symbolSize: 6,
                lineStyle: { width: 2, type: 'dashed', color: '#94a3b8' },
                itemStyle: { color: '#94a3b8' }
            }
        ]
    }, true);
    // 过滤说明条：未批改场次不占横轴，但必须说明剔掉了哪几场——
    // 否则「区间内 6 次任务」却只画出 4 个点，教师会当成漏数据
    renderPeriodTrendPending();
    periodTrendChart.resize();
}

// 趋势图过滤说明条：班级层已剔除非批改场次，需说明剔了哪几场、连线不代表中间有数据
function renderPeriodTrendPending() {
    const el = document.getElementById('periodTrendPending');
    if (!el) return;
    const pending = periodTasks.filter(t => !periodScored(t));
    if (!pending.length) {
        el.hidden = true;
        el.innerHTML = '';
        return;
    }
    const list = pending.slice(0, 3)
        .map(t => `${escapeHTML(t.name)}（${t.date.slice(5)}）`).join('、');
    const kept = periodTasks.length - pending.length;
    el.hidden = false;
    // 全部未批改时上面那句「相邻两点…」没有点可指，换成纯空态文案
    if (!kept) {
        el.innerHTML = '<i class="fas fa-circle-info"></i><span>本区间 <b>' + pending.length +
            '</b> 次任务均未批改，班级趋势暂无数据可画（未批改不等于 0 分，不用 0 占位）。</span>';
        return;
    }
    el.innerHTML = '<i class="fas fa-circle-info"></i><span>本区间有 <b>' + pending.length +
        '</b> 次任务未批改，已从班级趋势中<b>剔除</b>（不占横轴）：' + list + (pending.length > 3 ? ' 等' : '') +
        '。曲线只按已批改的 <b>' + kept + '</b> 次计算，相邻两点之间若跨过被剔除的场次，<b>不代表中间有测量值</b>；' +
        '均值、稳定度、趋势与胜负同样只计已批改场次。学生个人趋势不剔除、保留断点——个人缺考本身就是结论。</span>';
}

// 周期结论规则表：when(s) 决定条目是否出现，cls(s) 定语义色，build(s) 生成文案；
// 所有数字来自 calcPeriodStats() 实时计算，新增结论类型只需追加规则项
const INSIGHT_RULES = [
    {
        id: 'trend', when: () => true, cls: () => 'i-blue',
        // 未批改不参与拟合：分母只报「已批改次数」，并显式标出未批改场次，避免把「未知」读成「下滑」
        build: s => {
            if (!s.scored) return `周期内 <b>${s.total}</b> 次任务均未批改，暂无得分率可算（未知 ≠ 0）。`;
            const head = `已批改 <b>${s.scored}</b> 次任务的平均得分率 <b>${s.pRate}%</b>`;
            if (s.prog === null) return head + '；仅 1 次可算，不足 2 次无法判定趋势。';
            return head + `；最近一次较最早一次 <b class="${s.prog >= 0 ? 'up' : 'down'}">${s.prog > 0 ? '+' : ''}${s.prog}%</b>，趋势判定为「<b>${s.trend}</b>」` +
                (s.pending ? `（另有 ${s.pending} 次未批改，不计入）` : '') + '。';
        },
    },
    {
        // 仅 1 次任务时 σ / 稳定度不可算（见 calcPeriodStats）：这条结论整条不出，
        // 不写成「稳定度 —（标准差 —）…表现稳定」——那是把「无波动可算」误读成「波动小」
        id: 'stable', when: s => s.sd !== null, cls: () => 'i-blue',
        build: s => `稳定度 <b>${s.stable}</b>（标准差 ${s.sd}），最高 <b>${s.max}%</b> / 最低 <b>${s.min}%</b>，极差 ${s.range}%，${s.sd >= 5 ? '波动偏大，提升尚未稳定' : (s.sd >= 3 ? '波动中等，起伏偏大' : '表现稳定')}。`
    },
    {
        id: 'grade', when: s => s.scored > 0,
        cls: s => s.winCnt >= s.scored * 0.6 ? 'i-green' : (s.winCnt < s.scored * 0.4 ? 'i-red' : 'i-amber'),
        build: s => {
            const loseList = periodTasks.filter(t => periodScored(t) && periodGradeScored(t) && t.classRate <= t.gradeRate)
                .map(t => `「${t.name}」（${t.classRate}% vs 年级 ${t.gradeRate}%）`);
            return `${s.scored} 次已批改任务中 <b>${s.winCnt} 次</b>高于年级均${loseList.length ? `，仅 ${loseList.join('、')} 落后` : ''}；其中考试 ${s.examWin}/${s.examScored} 领先` +
                (s.pending ? `；另有 ${s.pending} 次未批改不参与比较` : '') + '。';
        }
    },
    {
        id: 'stub', when: s => s.stubSorted.length > 0, cls: () => 'i-red',
        build: s => `<b>${s.stubSorted.length}</b> 个末级知识点命中顽固薄弱（≥3 次失分率 ≥40%，含能力维度）：<b>${s.stubSorted.map(k => escapeHTML(k.name)).join('、')}</b>，属结构性问题，建议安排专项复习而非重复讲题。`
    },
    {
        id: 'advice', when: s => s.stubSorted.length > 0, cls: () => 'i-amber',
        build: s => {
            const worst = s.stubSorted[0];
            return `优先针对「<b>${escapeHTML(worst.name)}</b>」（累计失分率 ${worst.avg}%）安排专项课时，下阶段验证目标：失分率降至 40% 以下。`;
        }
    }
];

// 周期结论（规则表驱动生成，见 INSIGHT_RULES）
function renderPeriodInsights() {
    const s = calcPeriodStats();
    s.stubSorted = periodLeafStubs();   // 周期结论属周期概览：顽固薄弱按全维度末级口径，不随维度切换
    const items = INSIGHT_RULES.filter(r => r.when(s)).map(r => ({ cls: r.cls(s), html: r.build(s) }));

    El.periodInsightList.innerHTML = items.map(it =>
        `<div class="insight-item ${it.cls}"><div>${it.html}</div></div>`).join('');

    // 区间说明按当前时间档位实时生成（与筛选栏胶囊同源），不写死「近一月」：档位切到周时文案必须同步
    // 未批改场次单独点名：否则「纳入 6 次」与「均值只按 5 次算」会互相矛盾
    El.periodStatHint.innerText =
        `统计区间：${timeScopeText()} · 纳入 ${s.total} 次任务（作业 ${s.assignCnt} · 考试 ${s.examCnt}）` +
        (s.pending ? ` · 其中 ${s.pending} 次未批改，仅 ${s.scored} 次参与统计` : '');
}


// 学生名册（按截图学号降序，刘鸿锦(40313) 为默认选中）；置于顶层供状态引擎与周期概览 KPI 卡共用
// 个人易错点不再有独立演示表：该生双端得分率由 pitfallRelationData + 个人树/学号种子推导（stKpRenderPit），
// 与班级 kgPitList 同一数据源、同一套过滤与合并规则；两张表并存等于同一指标两个口径。
//
// 名册按班级拆分（学生追踪左侧第一层就是年级/班级筛选，换班级 = 原地换名册）：
// · 高二1班沿用截图复刻的 17 人（学号 40304–40320）；
// · 其余班级由姓氏池 × 名字池按班级序号派生，学号按班级分段（41000 + 序号 × 100），
//   保证跨班级不重号——状态表、需关注名单、星标集合都按学号建索引，重号会把两个班的学生合成一个；
// · 「全部班级」取该年级各班名册的并集（学号天然不重号）。
const ST_ROSTER_BASE = [
    { id: 40320, name: '孙壮峰', starred: true },
    { id: 40319, name: '史津谊', starred: true },
    { id: 40318, name: '梅瑞颖', starred: true },
    { id: 40317, name: '马馨然', starred: false },
    { id: 40316, name: '马天翼', starred: false },
    { id: 40315, name: '吕馨凝', starred: false },
    { id: 40314, name: '刘星宇', starred: false },
    { id: 40313, name: '刘鸿锦', starred: true },
    { id: 40312, name: '李梓轩', starred: false },
    { id: 40311, name: '李世贤', starred: false },
    { id: 40310, name: '李沐阳', starred: false },
    { id: 40309, name: '黄晨阳', starred: false },
    { id: 40308, name: '韩秉正', starred: false },
    { id: 40307, name: '韩冰月', starred: false },
    { id: 40306, name: '甘子玉', starred: false },
    { id: 40305, name: '杜新泽', starred: false },
    { id: 40304, name: '杜博轩', starred: false }
];

// 派生班级名册用的姓名池与班级序号（只用于演示：姓名固定、刷新不变）
const ST_SURNAMES = ['王', '李', '张', '刘', '陈', '杨', '黄', '赵', '周', '吴', '徐', '孙', '马', '朱', '胡', '郭', '何', '高', '林', '罗'];
const ST_GIVEN_NAMES = ['梓涵', '浩宇', '欣怡', '子轩', '雨泽', '思远', '梦琪', '嘉航', '若溪', '一鸣', '亦凡', '晨阳', '佳怡', '博文', '书瑶', '俊杰', '静怡', '铭轩', '雅婷', '志远'];

// 班级序号：年级 × 班级的稳定顺序，决定派生名字的偏移与学号分段
const ST_CLASS_ORDER = [];
Object.keys(gradeClassData).forEach((g) => {
    (gradeClassData[g] || []).forEach((c) => { if (c !== '全部班级') ST_CLASS_ORDER.push(g + '|' + c); });
});

const ST_ROSTER_CACHE = { '高二|1班': ST_ROSTER_BASE };

// 取班级名册：同一班级每次拿到同一批对象（关注状态随班级保留）
function stClassRoster(key) {
    if (ST_ROSTER_CACHE[key]) return ST_ROSTER_CACHE[key];
    const parts = String(key).split('|');
    const grade = parts[0], cls = parts[1];
    if (cls === '全部班级') {
        const merged = (gradeClassData[grade] || []).filter((c) => c !== '全部班级')
            .reduce((acc, c) => acc.concat(stClassRoster(grade + '|' + c)), []);
        ST_ROSTER_CACHE[key] = merged;
        return merged;
    }
    const ord = Math.max(0, ST_CLASS_ORDER.indexOf(key));
    const size = 15 + (ord % 4);         // 15~18 人
    const base = 41000 + ord * 100;      // 学号按班级分段，跨班不重号
    const roster = [];
    for (let i = 0; i < size; i++) {
        roster.push({
            id: base + size - i,         // 学号降序（与截图同序）
            name: ST_SURNAMES[i % ST_SURNAMES.length] + ST_GIVEN_NAMES[(i * 7 + ord * 3) % ST_GIVEN_NAMES.length],
            starred: i % 5 === 1
        });
    }
    ST_ROSTER_CACHE[key] = roster;
    return roster;
}

// 当前名册：ST_STUDENTS 是可变容器（原地清空重填），所有读它的渲染函数不用改签名
const ST_STUDENTS = [];

function stLoadRoster(key) {
    const roster = stClassRoster(key);
    ST_STUDENTS.length = 0;
    roster.forEach((s) => ST_STUDENTS.push(s));
}

stLoadRoster('高二|1班');

// 基于学号的稳定伪随机（同一学生刷新后演示数据不变）
function stSeed(seed) {
    const x = Math.sin(seed * 9301 + 49297) * 233280;
    return x - Math.floor(x);
}

// 判定参数：只有 3 个，每个都能用一句话向教师解释
const ST_STATUS_RULES = {
    B: 10,        // 趋势带（百分点）：后半段比前半段差 / 好 10 个百分点以上才算趋势
    lagEdge: 5,   // 落后线（百分点）：范围内平均低于班级 5 个百分点以上算跟不上
    waveRange: 20 // 波动带（百分点）：范围内最高与最低相差 20 个百分点以上算起伏大
};

// ===== 唯一任务池：页面个人周期统计与状态判定读的是同一份数据（日期升序）=====
// 字段：subject 学科 / date 任务日 / full 满分 / classRate 班级得分率（班级口径，全班共用）
// 口径：作业 + 考试纳入；学案 / 通用题卡 / 听写卡不纳入。只取当前统计范围内的任务。
// 历史教训：此处曾是一套写死的 6 条英语任务，与学生追踪页的 ST_KP_TASKS 并存——两套池使徽章
// 与教师所选统计区间对不上；现在学生学情与个人周期统计共用这份任务池。
const ST_TASK_POOL = [
    { type: 'assignment', name: '同步作业(三) · 集合与逻辑', subject: '数学', date: '2026-09-03', full: 100, classRate: 72.0 },
    { type: 'assignment', name: '阅读理解限时练 · 现代文', subject: '语文', date: '2026-09-05', full: 100, classRate: 70.0 },
    { type: 'assignment', name: '同步作业(五) · 函数概念', subject: '数学', date: '2026-09-08', full: 100, classRate: 68.0 },
    { type: 'assignment', name: 'Unit 1 词汇检测', subject: '英语', date: '2026-09-10', full: 30, classRate: 76.0 },
    { type: 'assignment', name: '同步作业(七) · 指数运算', subject: '数学', date: '2026-09-12', full: 100, classRate: 75.0 },
    { type: 'assignment', name: '力学综合小测', subject: '物理', date: '2026-09-12', full: 50, classRate: 67.0 },
    { type: 'assignment', name: '周测小卷(一) · 函数性质', subject: '数学', date: '2026-09-15', full: 50, classRate: 70.0 },
    { type: 'exam', name: '九月月考(二)', subject: '数学', date: '2026-09-17', full: 150, classRate: 66.0 },
    { type: 'assignment', name: '周末专项卷 · 三角恒等变换', subject: '数学', date: '2026-09-19', full: 100, classRate: 73.0 },
    { type: 'assignment', name: '文言文基础巩固练', subject: '语文', date: '2026-09-19', full: 50, classRate: 74.0 },
    { type: 'assignment', name: '错题重练卷 · 期初易错点', subject: '数学', date: '2026-09-22', full: 20, classRate: 78.0 },
    { type: 'assignment', name: '书面表达限时练', subject: '英语', date: '2026-09-23', full: 15, classRate: 69.0 },
    { type: 'exam', name: '0924测试1', subject: '数学', date: '2026-09-24', full: 100, classRate: 71.0 },
    { type: 'assignment', name: '机械能专项检测', subject: '物理', date: '2026-09-26', full: 100, classRate: 71.0 }
];

// 任务日差（天）：按字符串日期计算，避免时区漂移
function stDayDiff(from, to) {
    return Math.round((new Date(to + 'T00:00:00') - new Date(from + 'T00:00:00')) / 86400000);
}

/* ===== 统计范围（唯一事实源）：学科学情「学情来源与统计范围」弹窗 =====
   徽章、需关注名单、平均得分率与等级全部只在这个范围内计算：学科 + 时间范围 + 学情来源勾选。
   不再存在独立的「基准日 / 近期窗 / 基线窗」——教师选了哪一段，就用哪一段，没有第二套窗。 */
function stScopeRange() {
    const active = document.querySelector('#timeSegment .segment-btn.active');
    const seg = active ? active.textContent.trim() : '周';
    const val = id => { const el = document.getElementById(id); return el ? el.value : ''; };
    const fmt = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    if (seg === '月') {
        const m = val('monthPickInput') || '2026-09';
        const [y, mm] = m.split('-').map(Number);
        return [m + '-01', fmt(new Date(y, mm, 0))];
    }
    if (seg === '学年') {
        const y1 = Number((val('yearPickSelect') || '2026-2027学年').slice(0, 4));
        return [y1 + '-09-01', (y1 + 1) + '-08-31'];
    }
    if (seg === '自定义') {
        const f = val('customDateStart') || '0000-01-01', t = val('customDateEnd') || '9999-12-31';
        return f <= t ? [f, t] : [t, f];
    }
    // 周（默认档）：ISO 自然周周一 ~ 周日，与弹窗周选择器右侧提示共用 isoWeekRange
    const wk = typeof isoWeekRange === 'function' ? isoWeekRange(val('weekPickInput')) : null;
    return wk ? [fmt(wk.monday), fmt(wk.sunday)] : ['0000-01-01', '9999-12-31'];
}

// 学情来源弹窗里被整体排除的任务日期：同一日期可能有多条来源，只有全部未勾选才排除该日，
// 与 stReadSubjectScope / 学生追踪下钻的按日期对齐口径一致，避免取消一条就误删同日其他任务。
function stScopeOffDates() {
    const off = new Set();
    if (typeof ModalData !== 'undefined') {
        const byDate = {};
        ['assignments', 'exams'].forEach(k => (ModalData[k] || []).forEach(t => {
            const rec = byDate[t.date] || (byDate[t.date] = { on: 0 });
            if (t.checked !== false) rec.on += 1;
        }));
        Object.keys(byDate).forEach(date => { if (!byDate[date].on) off.add(date); });
    }
    return off;
}

// 当前范围内的任务：学科 + 起止日期 + 未被取消勾选
function stScopeTasks(subject) {
    const range = stScopeRange();
    const off = stScopeOffDates();
    return ST_TASK_POOL.filter(t => t.subject === subject && t.date >= range[0] && t.date <= range[1] && !off.has(t.date));
}

// 范围回显（徽章悬停 / 标题胶囊共用）：MM-DD ~ MM-DD
function stScopeText() {
    const r = stScopeRange();
    return r[0].slice(5) + ' ~ ' + r[1].slice(5);
}

// 统一评分入口（个人周期统计与状态判定共用）：任一学生 × 任一任务 → 个人得分率 / 班级得分率 / 提交状态
// 班级得分率是任务属性（全班一致）；个人离班差 = 编排趋势（该生最早→最近）+ 按学号与任务稳定的噪声
// 按 name + date 定位任务而不是对象引用，避免上游克隆对象后 indexOf 失配
function stTaskRates(s, task) {
    const plant = ST_STATUS_PLANT[s.id] || null;
    const mode = plant ? plant.mode : 'auto';
    const subjTasks = ST_TASK_POOL.filter(t => t.subject === task.subject);
    const sameAs = t => t.name === task.name && t.date === task.date;
    const posFromLatest = subjTasks.length - 1 - subjTasks.findIndex(sameAs);   // 0 = 该学科最新一次
    const idx = ST_TASK_POOL.findIndex(sameAs);
    const n = subjTasks.length;

    // 刘鸿锦 0924测试1：按考试 KPI 精确复刻 95%（池内唯一写死的真实记录）
    if (s.id === 40313 && task.name === '0924测试1') return { mine: 95, cls: 95, missed: false, noData: false };

    let missed = false, noData = false;
    if (mode === 'none') missed = true;                                   // 全周期未交
    else if (mode === 'absent' && posFromLatest <= 1) missed = true;       // 最近连续 2 次未交
    else if (mode === 'thin' && posFromLatest >= 1) noData = true;         // 转入前无数据（不是缺交）
    if (missed || noData) return { mine: null, cls: task.classRate, missed, noData };

    const bias0 = plant && plant.bias0 !== undefined ? plant.bias0 : (stSeed(s.id * 5 + 17) - 0.5) * 8;
    const bias1 = plant && plant.bias1 !== undefined ? plant.bias1 : bias0 + (stSeed(s.id * 7 + 3) - 0.5) * 5;
    const noise = Math.max(2, Math.abs(bias1 - bias0) * 0.25);
    const prog = n > 1 ? posFromLatest / (n - 1) : 0;                     // 0 = 最近一次，1 = 最早一次

    let d = bias1 + (bias0 - bias1) * prog + (stSeed(s.id * 41 + idx * 13) - 0.5) * 2 * noise;
    if (mode === 'wave' && posFromLatest === 2) d = -(ST_STATUS_RULES.B + 3) - stSeed(s.id * 3) * 3;      // 仅此一次骤降
    if (mode === 'anomaly' && posFromLatest === 0) d = -ST_STATUS_RULES.B * 2 - 6 - stSeed(s.id * 3) * 4;  // 最近一次骤降（待核实）

    // 得分按 0.5 分取整后再回算得分率：满分越小，1 分的取整误差被放大得越厉害（15 分卷 = 6.7 个百分点）
    const rate0 = Math.min(100, Math.max(0, task.classRate + d));
    const score = Math.round(rate0 / 100 * task.full * 2) / 2;
    const mine = Math.round(score / task.full * 1000) / 10;
    return { mine, cls: task.classRate, missed: false, noData: false };
}

// 状态定义：六种可见状态 + 平稳，全部只看当前选中范围
// watch=true 计入「需关注」；hint = 教师语言的一句话判定口径（供图例浮层复用）；advice = 对应教学动作
// 文案纪律：只写「当前范围」，不写「近两周 / 平时 / 近期窗 / 基线窗」——范围就是教师自己选的那段，不需要第二套时间概念
const ST_STATUS_DEFS = {
    absent:  { label: '未交提醒', cls: 'wtag-absent', watch: true,  advice: '先联系学生 / 家长确认原因，再判断学业状态', hint: '当前范围内有作业未交或考试缺考' },
    pending: { label: '数据不足', cls: 'wtag-pend',   watch: false, advice: '满 2 次有效任务后再判断趋势', hint: '当前范围内有效任务不足 2 次，不判断趋势' },
    down:    { label: '下滑',     cls: 'wtag-down',   watch: true,  advice: '查看失分任务，生成前序补偿练习，安排个别辅导', hint: '当前范围内后半段比前半段低 10 个百分点以上' },
    up:      { label: '进步',     cls: 'wtag-up',     watch: false, advice: '适度提高任务挑战度，保持当前节奏', hint: '当前范围内后半段比前半段高 10 个百分点以上' },
    lag:     { label: '持续落后', cls: 'wtag-low',    watch: true,  advice: '系统性补基础：先做前置诊断，再安排同点巩固', hint: '当前范围内平均低于班级 5 个百分点以上，且没有明显趋势' },
    wave:    { label: '波动',     cls: 'wtag-wave',   watch: false, advice: '不进预警名单，下一次任务继续观察', hint: '当前范围内最高与最低相差 20 个百分点以上，起伏较大' },
    flat:    { label: '平稳',     cls: '',            watch: false, advice: '按既有教学节奏推进', hint: '当前范围内没有明显上涨、下跌或起伏' }
};

// 演示植入：只决定「生成哪一条模拟序列」，状态仍由当前范围的六态规则真实算出（不是硬编码状态名单）
// bias0 = 最早一次与班级平均的差（百分点），bias1 = 最近一次与班级平均的差
const ST_STATUS_PLANT = {
    40320: { mode: 'down',    bias0: 10,  bias1: -16 },  // 孙壮峰：从高 10 个百分点滑到低 16（下滑）
    40316: { mode: 'down',    bias0: 9,   bias1: -12 },  // 马天翼
    40315: { mode: 'lag',     bias0: -9,  bias1: -10 },  // 吕馨凝：长期落后
    40305: { mode: 'lag',     bias0: -11, bias1: -8 },   // 杜新泽
    40313: { mode: 'lagUp',   bias0: -14, bias1: 4 },    // 刘鸿锦：落后 → 赶上（默认选中学生，演示正向关注）
    40319: { mode: 'up',      bias0: -12, bias1: 12 },   // 史津谊：明显进步
    40311: { mode: 'up',      bias0: -11, bias1: 9 },    // 李世贤
    40317: { mode: 'rise',    bias0: -9,  bias1: 1 },    // 马馨然：从落后回到班级附近
    40306: { mode: 'thin',    bias0: 3,   bias1: 4 },    // 甘子玉：新转入，部分范围内有效任务不足 2 次
    40307: { mode: 'anomaly', bias0: 3,   bias1: 2 },    // 韩冰月：最近一次骤降，仍由六态规则判定
    40308: { mode: 'none' },                             // 韩秉正：本周期全部未交（未学习 + 未交提醒）
    40314: { mode: 'absent',  bias0: -3,  bias1: -5 },   // 刘星宇：最近连续 2 次未交
    40312: { mode: 'wave',    bias0: 1,   bias1: 0 }     // 李梓轩：成绩起伏
};

// 单生状态：只吃「当前选中统计范围」内的任务，不再有自己的基准日与长窗。
// 算法刻意保持一句话可向教师复述：把范围内的任务按时间排成前后两半，后半比前半差 10 个百分点以上就是下滑。
// 同一份任务序列既出状态又出证据数字，两者天然自洽、可手算复核。
function stSimStatus(s, subject) {
    const R = ST_STATUS_RULES;
    const tasks = stScopeTasks(subject);

    // 1) 逐次记录（最新在前，保持 rec.tasks 的阅读顺序；前后半切分时再反转）
    const records = tasks.map(t => {
        const rr = stTaskRates(s, t);
        const mine = rr.mine;
        return {
            name: t.name, type: t.type, date: t.date, full: t.full,
            classRate: rr.cls, classAvg: Math.round(rr.cls / 100 * t.full * 10) / 10,
            score: mine === null ? null : Math.round(mine / 100 * t.full * 2) / 2,
            rate: mine,
            d: mine === null ? null : Math.round((mine - rr.cls) * 10) / 10,
            missed: rr.missed, noData: rr.noData
        };
    }).reverse();

    const valid = records.filter(r => !r.missed && !r.noData);
    const missedN = records.filter(r => r.missed).length;
    const n = valid.length;
    const mean = (list, get) => list.length ? list.reduce((a, r) => a + get(r), 0) / list.length : null;

    // 2) 平均得分率 = 范围内算术平均。不做时间衰减：范围已是教师框定的，再按天数加权无法向他解释
    // 无有效任务时保留 null：未知不能落成 0 分，也不能被后续等级规则误判为「待合格」
    const avgRateMean = mean(valid, r => r.rate);
    const avgRate = avgRateMean === null ? null : Math.round(avgRateMean * 10) / 10;
    const avgD = mean(valid, r => r.d);

    // 3) 前后半：n=2 → 前 1 后 1；n=3 → 前 1 后 2；n=5 → 前 2 后 3（后半多一次，趋势看新不看旧）
    const asc = valid.slice().reverse();
    const half = Math.floor(n / 2);
    const preList = asc.slice(0, half), postList = asc.slice(half);
    const preD = mean(preList, r => r.d), postD = mean(postList, r => r.d);
    const delta = (preD === null || postD === null) ? null : Math.round((postD - preD) * 10) / 10;
    const spread = n ? Math.round((Math.max.apply(null, valid.map(r => r.d)) - Math.min.apply(null, valid.map(r => r.d))) * 10) / 10 : null;

    const allMissed = records.length > 0 && missedN === records.length;
    const distLevel = allMissed ? '未学习' : avgRate === null ? '—' : (avgRate >= 85 ? '优秀' : avgRate >= 70 ? '良好' : avgRate >= 60 ? '合格' : '待合格');
    const level = avgRate === null ? 'none' : avgRate < 60 ? 'low' : avgRate < 85 ? 'mid' : 'high';

    // 4) 显示态（命中即停）：未交 > 数据不足 > 下滑 > 进步 > 持续落后 > 波动 > 平稳
    const key = !records.length ? 'pending'
        : missedN >= 1 ? 'absent'
            : n < 2 ? 'pending'
                : delta <= -R.B ? 'down'
                    : delta >= R.B ? 'up'
                        : avgD <= -R.lagEdge ? 'lag'
                            : spread >= R.waveRange ? 'wave'
                                : 'flat';
    const def = ST_STATUS_DEFS[key];

    const rec = {
        id: s.id, name: s.name, subject,
        assigned: records.length, missed: missedN,
        submitRate: records.length ? Math.round((records.length - missedN) / records.length * 10000) / 100 : null,
        validN: n, thinLevel: n < 2,
        avgRate, distLevel, level, allMissed,
        avgD: avgD === null ? null : Math.round(avgD * 10) / 10,
        preD: preD === null ? null : Math.round(preD * 10) / 10,
        postD: postD === null ? null : Math.round(postD * 10) / 10,
        delta, spread,
        key,
        label: def.label, cls: def.cls, watch: def.watch, advice: def.advice, hint: def.hint,
        tasks: records, reason: ''
    };

    // 5) 悬停说明：一句话 + 具体数字，全部来自当前范围；不写「近两周 / 平时」这类第二套时间概念
    const fmt = v => (v > 0 ? '+' : '') + v.toFixed(1);
    const md = d => d ? d.slice(5) : '—';
    const scope = stScopeText();
    const missedNames = records.filter(r => r.missed).map(r => r.name).join('、');
    const segNames = list => list.map(r => md(r.date)).join(' / ');
    if (!records.length) {
        rec.reason = `当前范围（${scope}）内没有${subject}任务，不做判断。`;
    } else if (key === 'absent') {
        rec.reason = allMissed
            ? `当前范围（${scope}）内 ${records.length} 次任务全部未交，先确认原因再判断学业状态。`
            : `当前范围（${scope}）内 ${missedN} 次未交 / 缺考（${missedNames}），先确认原因再判断学业状态。`;
    } else if (key === 'pending') {
        rec.reason = `当前范围（${scope}）内只有 ${n} 次有效任务，满 2 次后再判断趋势。`;
    } else if (key === 'down' || key === 'up') {
        rec.reason = `后半段（${segNames(postList)}）与班级的平均差是 ${fmt(postD)} 个百分点，前半段（${segNames(preList)}）是 ${fmt(preD)} 个，${key === 'down' ? '低' : '高'}了 ${Math.abs(delta)} 个。`;
    } else if (key === 'lag') {
        rec.reason = `当前范围（${scope}）内平均比班级低 ${Math.abs(rec.avgD)} 个百分点（${n} 次有效任务），前后半段没有明显变化。`;
    } else if (key === 'wave') {
        const hi = valid.reduce((a, r) => r.d > a.d ? r : a, valid[0]);
        const lo = valid.reduce((a, r) => r.d < a.d ? r : a, valid[0]);
        rec.reason = `当前范围内起伏 ${spread} 个百分点：「${hi.name}」（${md(hi.date)}）${fmt(hi.d)}，「${lo.name}」（${md(lo.date)}）${fmt(lo.d)}，没有形成单向趋势。`;
    } else {
        rec.reason = `当前范围（${scope}）内与班级的平均差是 ${fmt(rec.avgD)} 个百分点，前后半段差 ${fmt(rec.delta)} 个，没有明显起伏。`;
    }
    return rec;
}

// ===== 当前统计学科 + 状态表重建 =====
// 学生学情页与知识点分析页共用同一个入口：状态引擎一次只为一个学科、当前统计范围算一套表。
// 下面的数组/对象/Set 全部原地清空重填（不重新赋值），所以所有读 ST_STATUS_LIST / ST_STATUS_BY_ID / WATCH_*
// 的渲染函数都不用改签名，也不会拿到旧学科的残留引用。
const ST_STATUS_DEFAULT_SUBJECT = '数学';
const ST_STATUS_STATE = { subject: ST_STATUS_DEFAULT_SUBJECT };
const ST_STATUS_LIST = [];
const ST_STATUS_BY_ID = {};

// 名单口径：需关注 = 未交提醒 ∪ 下滑 ∪ 持续落后；正向关注 = 进步（不计入需关注）；
// 数据不足、波动与平稳不计入需关注名单
const WATCH_KEYS = ['absent', 'down', 'lag'];
const WATCH_FOCUS_ID_SET = new Set();
const POSITIVE_ID_SET = new Set();
const stCountByKey = k => ST_STATUS_LIST.filter(r => r.key === k).length;
let WATCH_GROUPS = [];

// 弹层分组：与名单口径一一对应，组内逐人给出判定依据（非硬编码名单）
function stBuildWatchGroups() {
    return [
        { key: 'absent', note: '', list: ST_STATUS_LIST.filter(r => r.key === 'absent') },
        { key: 'down', note: '', list: ST_STATUS_LIST.filter(r => r.key === 'down') },
        { key: 'lag', note: '', list: ST_STATUS_LIST.filter(r => r.key === 'lag') },
        { key: 'pending', note: '数据不足 · 不计入需关注', list: ST_STATUS_LIST.filter(r => r.key === 'pending') },
        { key: 'wave', note: '起伏较大 · 不计入需关注', list: ST_STATUS_LIST.filter(r => r.key === 'wave') },
        { key: 'up', note: '正向关注 · 不计入需关注', list: ST_STATUS_LIST.filter(r => r.key === 'up') }
    ].map(g => ({
        key: g.key, note: g.note,
        label: ST_STATUS_DEFS[g.key].label,
        watch: ST_STATUS_DEFS[g.key].watch, advice: ST_STATUS_DEFS[g.key].advice, students: g.list
    }));
}

// 重建当前学科状态表：学科切换的唯一入口（换学科 = 换一份任务池切片，绝不改判定阈值）
function stRebuildStatus(subject) {
    ST_STATUS_STATE.subject = subject;
    const list = ST_STUDENTS.map(s => stSimStatus(s, subject));
    ST_STATUS_LIST.length = 0;
    ST_STATUS_LIST.push(...list);
    Object.keys(ST_STATUS_BY_ID).forEach(k => { delete ST_STATUS_BY_ID[k]; });
    list.forEach(r => { ST_STATUS_BY_ID[r.id] = r; });
    WATCH_FOCUS_ID_SET.clear();
    list.filter(r => WATCH_KEYS.indexOf(r.key) >= 0).forEach(r => WATCH_FOCUS_ID_SET.add(r.id));
    POSITIVE_ID_SET.clear();
    // 名单按最终徽章 key 归组：需关注 = 未交提醒 ∪ 下滑 ∪ 持续落后；正向关注 = 进步
    list.filter(r => r.key === 'up').forEach(r => POSITIVE_ID_SET.add(r.id));
    WATCH_GROUPS = stBuildWatchGroups();
    return list;
}

stRebuildStatus(ST_STATUS_DEFAULT_SUBJECT);

// 「需关注学生」卡 hover 弹层：按状态分组 + 逐人判定依据（与算法同源，非硬编码名单）
// 0 人时不再罗列三组「本周期无」，改为一句结论 + 旁证组：0 人可能是真的无人需介入，
// 也可能是全员数据不足（没证据 ≠ 没风险），后者必须在弹层里把人数摆出来，否则 0 会被读成「全班很稳」。
function watchStudentsPopHtml() {
    const focusN = WATCH_FOCUS_ID_SET.size;
    const groupHtml = g => `
            <div class="wpg-group wpg-${g.key}">
                <div class="wpg-label">${g.label} <b>${g.students.length}</b>${g.note ? `<span class="wpg-note">${g.note}</span>` : ''}</div>
                <div class="wpg-names">${g.students.length ? g.students.map(r => `<span class="wpg-stu" title="${r.reason}">${r.name}</span>`).join('、') : '<span class="wpg-none">本周期无</span>'}</div>
            </div>`;
    const watchGroups = WATCH_GROUPS.filter(g => g.watch);
    const otherGroups = WATCH_GROUPS.filter(g => !g.watch);
    const gap = ((WATCH_GROUPS.find(g => g.key === 'pending') || { students: [] }).students || []).length;
    // 六组全空（含旁证）：再列三行「本周期无」只是噪音，换成一句说明
    const allEmpty = WATCH_GROUPS.every(g => !g.students.length);
    return `<div class="pk-watch-pop${focusN ? '' : ' pk-watch-pop-zero'}">
        <div class="wpg-head">${focusN
            ? `<b>${focusN}</b> 名需关注学生 · 点击卡片查看名单`
            : `本周期无需关注学生<div class="wpg-head-note">未交提醒 / 下滑 / 持续落后 均为 0</div>`}</div>
        ${focusN ? watchGroups.map(groupHtml).join('') : ''}
        ${focusN || !gap ? '' : `<div class="wpg-zero-tip">全班有 <b>${gap}</b> 人数据不足：本卡 0 人只代表证据不够，不代表风险为零。</div>`}
        ${allEmpty
            ? '<div class="wpg-zero-tip">本周期无人命中任何状态（含旁证）：范围内可能没有任务，或全员数据尚未积累。</div>'
            : otherGroups.map(groupHtml).join('')}
    </div>`;
}

// 「需关注学生」弹层定位：横向右侧放不下则右对齐；纵向上方空间不足则向下弹。
// 弹层是 .content-body 滚动容器内的绝对定位元素，向上越界会被容器 overflow 裁切（表现为名单顶部被切）。
function placeWatchPop(card, pop) {
    if (!card || !pop) return;
    const rect = card.getBoundingClientRect();
    pop.classList.toggle('pk-pop-right', rect.left + 300 > window.innerWidth - 8);

    // 未悬停时弹层为 display:none，读不到高度：临时可见测量一次后按元素缓存（宽度定值 300，高度仅随名单长度变化）
    let h = Number(pop.dataset.popH || 0);
    if (!h) {
        const prevDisplay = pop.style.display;
        const prevVisibility = pop.style.visibility;
        const prevMaxHeight = pop.style.maxHeight;
        pop.style.display = 'block';
        pop.style.visibility = 'hidden';
        pop.style.maxHeight = 'none';
        h = pop.offsetHeight;
        pop.style.display = prevDisplay;
        pop.style.visibility = prevVisibility;
        pop.style.maxHeight = prevMaxHeight;
        pop.dataset.popH = String(h);
    }

    // 弹出方向：上方放得下优先向上（不遮卡片下方内容）；上方不足且下方更宽裕则向下；
    // 两侧都放不下时按较大一侧限高 + 内部滚动，保证弹层头部（表头与首组名单）不被容器裁掉
    const gap = 8;
    const clipEl = document.querySelector('.content-body');
    const clip = clipEl ? clipEl.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
    const spaceAbove = rect.top - clip.top;
    const spaceBelow = clip.bottom - rect.bottom;
    const down = spaceAbove < h + gap && spaceBelow > spaceAbove;
    pop.classList.toggle('pk-pop-down', down);
    // 3px = 卡片 hover 上浮位移（.period-kpi:hover transform），向上弹时需从可用高度中扣除，否则弹层顶部会溢出 3px
    const avail = (down ? spaceBelow : spaceAbove - 3) - gap;
    pop.style.maxHeight = avail < h ? Math.max(140, avail) + 'px' : '';
}


// 周期指标卡：六项指标全部实时计算——分母 / 分子均来自题目挂接集合与作答数据，无硬编码结果
function renderPeriodKpis() {
    const el = El.periodKpiGrid;
    if (!el) return;
    const m = ensurePeriodModel();
    const s = calcPeriodStats();
    const leafStubs = periodLeafStubs();

    // 达标分布（分母 = 题目挂接集合 mSet；达标线 =「掌握」档下限，未掌握线 = 最低档上界，随档位配置联动）
    // 三类一律正算，禁用「总数 − 达标 − 薄弱」反算：反算会把无值节点静默算进「未掌握」
    const nodes = periodLeafNodes();
    const goodLine = reachLine();
    const lowLine = unmasteredThreshold();
    const goodCnt = nodes.filter(n => n.mastery >= goodLine).length;
    const weakCnt = nodes.filter(n => n.mastery >= lowLine && n.mastery < goodLine).length;
    const poorCnt = nodes.filter(n => n.mastery < lowLine).length;
    const reachRate = nodes.length ? Math.round(goodCnt / nodes.length * 1000) / 10 : 0;

    // 年级均（与本页期间得分率同口径：各次得分率算术平均，两边都只算已批改场次）
    const gradeAvg = s.gRate;

    // 提交率由任务清单的实交人次求和得出（应交 = 班级人数 × 任务数）
    const submit = m.submit;

    // 需关注学生卡 0 人态：0 是有效结论，但要区分「真的无人需介入」与「全员数据不足」
    const watchN = WATCH_FOCUS_ID_SET.size;
    const evidenceGapN = ((WATCH_GROUPS.find(g => g.key === 'pending') || { students: [] }).students || []).length;

    const cards = [
        {
            label: '平均得分率', ic: 'fa-chart-line', value: s.pRate === null ? '—' : s.pRate, unit: s.pRate === null ? '' : '%', tone: '',
            tip: '周期内各次任务得分率的算术平均（按任务次数平均，非按分值加权）；未批改场次不计入分母',
            sub: `年级均 <b>${gradeAvg === null ? '—' : gradeAvg + '%'}</b> · 已批改 <b>${s.scored}</b> 次` +
                (s.pending ? ` · 未批改 <b>${s.pending}</b> 次（不计入）` : '')
        },
        {
            label: '稳定度', ic: 'fa-balance-scale', value: s.stable === null ? '—' : s.stable, unit: '', tone: '',
            tip: '100 − 周期内各次得分率的标准差；越高越稳。至少需选择两次作业或考试，仅 1 次时无法计算波动',
            sub: s.sd === null
                ? `已批改 <b>${s.scored}</b> 次，不足 2 次无波动可算 · 至少选择两次作业或考试`
                : `标准差 <b>${s.sd}</b> · 最高 <b>${s.max}%</b> · 最低 <b>${s.min}%</b>`
        },
        {
            label: '知识点达标率', ic: 'fa-compass', value: reachRate, unit: '%', tone: '', goto: 'analysis',
            tip: `题目挂接集合（mSet，${nodes.length} 个末级节点）中掌握度 ≥${goodLine}% 的节点数 ÷ 挂接节点总数；按作业/考试整体统计，不随维度切换`,
            sub: `挂接末级节点 <b>${nodes.length}</b> 个 · 达标 <b>${goodCnt}</b> · 薄弱 <b>${weakCnt}</b> · 未掌握 <b>${poorCnt}</b><span class="pk-goto-cta"><i class="fas fa-arrow-right"></i> 查看明细</span>`
        },
        {
            label: '顽固薄弱知识点', ic: 'fa-cubes', value: leafStubs.length, unit: '个', tone: 'tone-bad', goto: 'analysis-heat',
            tip: '题目挂接集合内，同一节点在 ≥3 次不同任务失分率 ≥40%（含能力维度）；按作业/考试整体统计，不随维度切换',
            sub: `失分率 ≥40% 且命中 ≥3 次任务<span class="pk-goto-cta"><i class="fas fa-arrow-right"></i> 查看顽固项</span>`
        },
        {
            label: '提交率', ic: 'fa-inbox', value: submit.rate, unit: '%', tone: '',
            tip: '周期内任务实交人次 ÷ 应交人次（应交 = 班级人数 × 任务数；无迟交单列口径）',
            sub: `应交 <b>${submit.should}</b> 人次 · 已交 <b>${submit.done}</b> · 未交 <b>${submit.missing}</b>`
        },
        {
            label: '需关注学生', ic: 'fa-user-clock', value: watchN, unit: '人', tone: '',
            watch: true, zero: watchN === 0, goto: watchN ? 'students' : '', prd: 'XK-04',
            tip: '统计班级与顶部筛选栏的班级一致；周期内命中「未交提醒 / 下滑 / 持续落后」任一状态的学生数（同一学生只计一次），与「学生学情」页签的需关注名单同一份状态引擎，「数据不足」「起伏较大」与「进步」不计入',
            sub: watchN
                ? `全班 <b>${ST_STUDENTS.length}</b> 人 · 命中未交 / 下滑 / 持续落后<span class="pk-watch-cta"><i class="fas fa-arrow-right"></i> 查看学生学情</span>`
                : `全班 <b>${ST_STUDENTS.length}</b> 人 · ` + (evidenceGapN
                    ? (evidenceGapN >= ST_STUDENTS.length
                        ? '全员数据不足，本周期不足以判定风险'
                        : `其中 <b>${evidenceGapN}</b> 人数据不足，本周期不足以判定风险`)
                    : '本周期无人命中未交 / 下滑 / 持续落后')
        }
    ];

    el.innerHTML = cards.map((c, i) => `
        <div class="period-kpi ${c.tone}${c.watch ? ' pk-watch-card' : ''}${c.zero ? ' pk-watch-zero' : ''}${c.goto ? ' pk-goto-card' : ''}"${c.goto ? ` data-goto="${c.goto}"` : ''}>
            ${c.prd ? `<span class="prd-badge pk-prd-badge" data-prd="${c.prd}" title="查看 PRD ${c.prd}：学情汇总 · 需关注学生卡">${c.prd}</span>` : ''}
            <div class="pk-label"><span>${c.label}</span><span class="kpi-tip ${i === cards.length - 1 ? 'tip-end' : ''}" tabindex="0" data-tip="${c.tip}">?</span></div>
            <div class="pk-value">${c.value}<span class="pk-unit">${c.unit}</span>${c.delta ? `<span class="pk-delta ${c.deltaCls}"${c.deltaTip ? ` tabindex="0" data-tip="${c.deltaTip}"` : ''}>${c.delta}</span>` : ''}</div>
            <div class="pk-sub">${c.sub}</div>
            ${c.watch ? watchStudentsPopHtml() : ''}
        </div>`).join('');


    // 达标率 / 顽固薄弱卡：下钻知识点分析页签（明细模块 / 热力演进视图，与摘要卡5 同口径）
    const gotoHandlers = {
        analysis: () => {
            switchMainTab('analysis');
            document.getElementById('analysisSection').scrollIntoView({ behavior: 'smooth' });
        },
        'analysis-heat': () => {
            switchMainTab('analysis');
            setHeatFocus({ stubborn: true });   // 定位当前维度顽固行（PRD：切换热力演进并定位模块），行级滚动由 renderHeatView 完成
            switchView('heat');
        },
        // 需关注学生卡：跳到学生学情页签并激活「需关注」筛选（与卡上人数同一份名单）
        students: () => {
            switchMainTab('students');
            if (window.StudentBridge && typeof window.StudentBridge.gotoWatchStudents === 'function') window.StudentBridge.gotoWatchStudents();
        }
    };
    el.querySelectorAll('.pk-goto-card').forEach(card => {
        const fn = gotoHandlers[card.dataset.goto];
        if (!fn) return;
        // 编号徽章只负责打开 PRD 抽屉：文档级委托里的 stopPropagation 拦不住卡片自身的监听（冒泡先到卡片），须在此短路
        card.addEventListener('click', (e) => {
            if (e.target.closest('.prd-badge')) return;
            fn();
        });
    });

    // 需关注学生卡：hover 弹层按视口位置选向；悬停问号（口径气泡）时不弹名单，避免两套说明叠在一起
    el.querySelectorAll('.pk-watch-card').forEach(card => {
        const pop = card.querySelector('.pk-watch-pop');
        if (!pop) return;
        card.addEventListener('mouseenter', () => placeWatchPop(card, pop));
        const tip = card.querySelector('.pk-label .kpi-tip');
        if (tip) {
            tip.addEventListener('mouseenter', () => card.classList.add('pk-watch-tip-hover'));
            tip.addEventListener('mouseleave', () => card.classList.remove('pk-watch-tip-hover'));
        }
    });
}

// 任务清单「首要薄弱点」：该场已考查的末级知识点中得分率最低者（= 失分率最高）；
// 并列最低的全部返回（保持题库顺序），该场无挂接返回空数组——不猜值
function periodTaskWeakAtoms(ti) {
    const atoms = ensurePeriodModel().atoms.filter(a => a.values[ti] != null);
    if (!atoms.length) return [];
    const worst = Math.max(...atoms.map(a => a.values[ti]));
    return atoms.filter(a => a.values[ti] === worst).map(a => a.name);
}

// 单元格单行容量约 11 个全角字符（列宽约 190px − 内边距 32px，14px 字号），超出截断、留给悬停气泡
const WK_KP_CELL_CHARS = 11;
function wkKpCellText(names) {
    const full = names.join('、');
    return full.length > WK_KP_CELL_CHARS ? full.slice(0, WK_KP_CELL_CHARS - 1) + '…' : full;
}
function wkKpTipText(names) {
    return `本次得分率最低的末级知识点${names.length > 1 ? `（并列 ${names.length} 项）` : ''}：${names.join('、')}`;
}

// 期间任务清单（迁移自校级学情报告平台 · 班级周期分析报告第 3 节，列字段全量对齐）
function renderPeriodTaskTable() {
    const el = El.periodTaskTableWrap;
    if (!el) return;
    const s = calcPeriodStats();
    // 年级均与本页期间得分率同口径（各次得分率算术平均，两边都只算已批改场次）
    const gradeAvg = s.gRate;
    const diff = (s.pRate === null || gradeAvg === null) ? null : Math.round((s.pRate - gradeAvg) * 10) / 10;
    const scoreSum = periodTasks.reduce((a, t) => a + (t.score || 0), 0);
    const submitSum = periodTasks.reduce((a, t) => a + (t.submitted || 0), 0);
    const shouldSum = CLASS_SIZE * s.total;   // 每次任务全员应交（应交人次 = 班级人数 × 任务数，与提交率卡同口径）
    const leafStubs = periodLeafStubs();   // 合计行薄弱项与周期概览同口径：全维度末级节点
    const worstKp = leafStubs.length ? leafStubs[0].name : '—';

    let html = '<div class="table-scroll-wrap"><table class="analysis-table period-task-table"><thead><tr>' +
        '<th>日期</th><th>任务名称</th><th>类型</th>' +
        '<th>满分</th><th>已交</th>' +
        `<th class="sortable" onclick="sortPeriodTask('classRate')">班级得分率 (%)${sortArrow('classRate')}</th>` +
        `<th class="sortable" onclick="sortPeriodTask('gradeRate')">年级得分率 (%)${sortArrow('gradeRate')}</th>` +
        '<th>差值</th>' +
        '<th>首要薄弱点</th><th>操作</th></tr></thead><tbody>';
    // 排序：复制后排序（不改原数组），合计行固定在末尾
    let rows = periodTasks.slice();
    if (periodTaskSort.key) {
        const k = periodTaskSort.key, dir = periodTaskSort.dir;
        // 未批改（null）恒排末尾且不参与数值比较：Number(null)=0 升序时会被顶到最前，看着像「考了 0 分」
        rows.sort((a, b) => {
            const an = (a[k] == null || !isFinite(a[k])), bn = (b[k] == null || !isFinite(b[k]));
            if (an && bn) return 0;
            if (an) return 1;
            if (bn) return -1;
            return (a[k] - b[k]) * dir;
        });
    }
    rows.forEach(t => {
        const ok = periodScored(t), gOk = periodGradeScored(t);
        const d = (ok && gOk) ? Math.round((t.classRate - t.gradeRate) * 10) / 10 : null;
        const weakNames = periodTaskWeakAtoms(periodTasks.indexOf(t));
        html += `<tr${ok ? '' : ' class="task-unscored"'}>` +
            `<td>${t.date}</td>` +
            `<td class="task-name" title="${escapeHTML(t.full)}">${escapeHTML(t.name)}</td>` +
            `<td><span class="badge ${t.type === 'exam' ? 'badge-danger' : 'badge-primary'}">${t.type === 'exam' ? '考试' : '作业'}</span></td>` +
            `<td>${t.score ?? '—'}</td>` +
            `<td>${t.submitted ?? '—'}/${CLASS_SIZE}</td>` +
            `<td class="rate-cell">${ok ? t.classRate : '<span class="rate-pending">未批改</span>'}</td>` +
            `<td class="rate-cell muted">${gOk ? t.gradeRate : '—'}</td>` +
            (d === null
                ? '<td class="rate-cell muted">—</td>'
                : `<td class="rate-cell ${d >= 0 ? 'td-up' : 'td-down'}">${d > 0 ? '+' : ''}${d}%</td>`) +
            (weakNames.length
                ? `<td class="left-cell weak-kp" data-wk-tip="${escapeHTML(wkKpTipText(weakNames))}">${escapeHTML(wkKpCellText(weakNames))}</td>`
                : '<td class="left-cell weak-kp">—</td>') +
            '<td><span class="task-link" onclick="showProtoToast(\'打开作业详情\')">查看明细</span></td>' +
            '</tr>';
    });
    html += '<tr class="sum-row">' +
        '<td>合计</td>' +
        `<td>${s.scored === s.total ? `${s.total} 次任务` : `${s.scored}/${s.total} 次已批改`}</td>` +
        '<td>—</td>' +
        `<td>${scoreSum}</td>` +
        `<td>${submitSum}/${shouldSum}</td>` +
        `<td class="rate-cell">${s.pRate === null ? '—' : s.pRate}</td>` +
        `<td class="rate-cell muted">${gradeAvg === null ? '—' : gradeAvg}</td>` +
        (diff === null
            ? '<td class="rate-cell muted">—</td>'
            : `<td class="rate-cell ${diff >= 0 ? 'td-up' : 'td-down'}">${diff > 0 ? '+' : ''}${diff}%</td>`) +
        (leafStubs.length
            ? `<td class="left-cell weak-kp" data-wk-tip="周期内累计失分率最高的顽固薄弱项（考核项口径）：${escapeHTML(worstKp)}">${escapeHTML(worstKp)}</td>`
            : '<td class="left-cell weak-kp">—</td>') +
        '<td>—</td>' +
        '</tr>';
    html += '</tbody></table></div>';

    el.innerHTML = html;
}

// 任务清单「查看明细」：原型阶段不跳转，仅 Toast 提示（首次调用时动态创建 toast 元素）
let protoToastTimer = null;
function showProtoToast(msg) {
    let t = document.getElementById('protoToast');
    if (!t) {
        t = document.createElement('div');
        t.id = 'protoToast';
        t.className = 'proto-toast';
        document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(protoToastTimer);
    protoToastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* 首要薄弱点气泡：单元格文本按列宽截断，悬停显示全部并列项。
   表格容器 overflow 会裁剪 CSS ::after 气泡，故用 body 级 fixed 浮层 */
let wkKpTipEl = null;
function wkKpTipNode() {
    if (!wkKpTipEl) {
        wkKpTipEl = document.createElement('div');
        wkKpTipEl.className = 'wk-kp-tip';
        document.body.appendChild(wkKpTipEl);
    }
    return wkKpTipEl;
}
function moveWkKpTip(x, y) {
    const tip = wkKpTipNode();
    const box = tip.getBoundingClientRect();
    const pad = 14;
    let left = x + pad, top = y + pad;
    if (left + box.width > window.innerWidth - 8) left = x - box.width - pad;
    if (top + box.height > window.innerHeight - 8) top = y - box.height - pad;
    tip.style.left = Math.max(8, left) + 'px';
    tip.style.top = Math.max(8, top) + 'px';
}
function hideWkKpTip() {
    if (wkKpTipEl) wkKpTipEl.classList.remove('show');
}
// 事件委托挂一次：单元格随排序 / 重渲染重建，无需逐次绑定
function wkKpTipTargetOf(e) {
    return e.target && e.target.closest ? e.target.closest('.period-task-table .weak-kp[data-wk-tip]') : null;
}
document.addEventListener('mousemove', e => {
    const cell = wkKpTipTargetOf(e);
    if (!cell) { hideWkKpTip(); return; }
    const tip = wkKpTipNode();
    if (tip.innerText !== cell.dataset.wkTip) tip.innerText = cell.dataset.wkTip;
    tip.classList.add('show');
    moveWkKpTip(e.clientX, e.clientY);
});
window.addEventListener('scroll', hideWkKpTip, true);   // 页面 / 表格滚动时气泡不留在旧位置

// 任务清单得分率列排序状态：升序 → 降序 → 恢复默认（三态切换）
let periodTaskSort = { key: null, dir: 1 };
function sortPeriodTask(key) {
    if (periodTaskSort.key === key) {
        if (periodTaskSort.dir === 1) periodTaskSort.dir = -1;
        else periodTaskSort = { key: null, dir: 1 };
    } else {
        periodTaskSort = { key: key, dir: 1 };
    }
    renderPeriodTaskTable();
}

// 排序表头箭头：未激活显示淡色双向箭头，激活显示 ▲ / ▼
function sortArrow(key) {
    if (periodTaskSort.key !== key) return '<span class="sort-arrow">↕</span>';
    return periodTaskSort.dir === 1
        ? '<span class="sort-arrow asc">▲</span>'
        : '<span class="sort-arrow desc">▼</span>';
}

/* ---------------- 共性错题清单（摘要卡 3 下钻目标 · 与卡面数字同口径：得分率 ≤60%） ---------------- */

// 勾选状态：key = 题号 id；维度切换时按新清单过滤，避免 kp / ability 题号串选
let mistakeSel = new Set();

function commonMistakes() {
    return mistakeSource().filter(m => m.classRate >= 0 && m.classRate <= 60);
}

function renderCommonMistakes() {
    const body = document.getElementById('mistakeListBody');
    if (!body) return;
    const list = commonMistakes();
    mistakeSel = new Set([...mistakeSel].filter(id => list.some(m => m.id === id)));
    const th = document.getElementById('mistakeKpTh');
    if (th) th.innerText = `关联${dimensionLabel()}`;

    body.innerHTML = list.map(m => {
        const color = kpTagColors[m.kp] || '#3b82f6';
        return `<tr>
            <td class="ck-cell"><input type="checkbox" class="mistake-ck" data-id="${m.id}" ${mistakeSel.has(m.id) ? 'checked' : ''}></td>
            <td class="m-title-cell" title="${escapeHTML(m.content)}"><span class="m-qid">${m.id}</span>${escapeHTML(m.content)}</td>
            <td class="muted">${escapeHTML(m.source)}</td>
            <td class="rate-cell td-down">${m.classRate}</td>
            <td class="rate-cell muted">${m.gradeRate}</td>
            <td><span class="m-kp-chip" style="color:${color};background:${color}1a;border-color:${color}55">${escapeHTML(m.kp)}</span></td>
            <td><span class="task-link" data-act="origin" data-id="${m.id}">查看原卷</span></td>
        </tr>`;
    }).join('') || '<tr><td colspan="7" class="m-empty">本周期无共性错题（班级得分率 ≤60%）</td></tr>';

    const ckAll = document.getElementById('mistakeCheckAll');
    if (ckAll) {
        ckAll.checked = list.length > 0 && mistakeSel.size === list.length;
        ckAll.indeterminate = mistakeSel.size > 0 && mistakeSel.size < list.length;
    }
    updateMistakeSelInfo();
}

function updateMistakeSelInfo() {
    const info = document.getElementById('mistakeSelInfo');
    if (info) info.innerText = `已选 ${mistakeSel.size} 道`;
}

// 热力等级（失分率 → 色阶档位）
function heatLevelClass(v) {
    if (v === 0) return 'h0';
    if (v < 20) return 'h1';
    if (v < 40) return 'h2';
    if (v < 60) return 'h3';
    if (v < 75) return 'h4';
    return 'h5';
}

// 热力演进行判定（B1）：顽固 → 反复 → 偶发 → 恶化/回升/稳定；趋势 = 有效值前后两半均值差
function heatVerdictOf(r) {
    const heavyCnt = r.values.filter(v => v !== null && v >= 40).length;
    if (heavyCnt >= 3) return { key: 'stubborn', text: `顽固 · ${heavyCnt} 次`, cls: 'hv-stubborn', tip: `${heavyCnt} 次失分 ≥40%，结构性薄弱，重复讲题无效，建议专项课时` };
    const valid = r.values.filter(v => v !== null);
    let diff = 0;
    if (valid.length >= 2) {
        const half = Math.floor(valid.length / 2);
        const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
        diff = Math.round((mean(valid.slice(half)) - mean(valid.slice(0, half))) * 10) / 10;
    }
    if (heavyCnt === 2) return { key: 'repeat', text: '反复', cls: 'hv-repeat', tip: '2 次失分 ≥40%，顽固苗头，需盯紧后续任务' };
    if (heavyCnt === 1) return { key: 'occ', text: '偶发', cls: 'hv-occ', tip: '仅 1 次重度失分，倾向偶发（题难/粗心），暂不专项处理' };
    if (diff >= 5) return { key: 'worse', text: '恶化', cls: 'hv-worse', tip: `后半段失分均值较前半段 +${diff}%，失分加重，建议尽快介入` };
    if (diff <= -5) return { key: 'better', text: '回升', cls: 'hv-better', tip: `后半段失分均值较前半段 ${diff}%，失分收窄，前期干预在起效` };
    return { key: 'stable', text: '稳定', cls: 'hv-stable', tip: diff ? `前后两半均值差 ${diff > 0 ? '+' : ''}${diff}%，基本稳定` : '前后两半均值持平' };
}

// 行叙事 tooltip（B4）：把矩阵翻译成教师语言，整行悬停即读
function heatNarrativeOf(r, verdict) {
    const valid = r.values.filter(v => v !== null);
    const last = valid.length ? valid[valid.length - 1] : null;
    const base = `${r.name}：${periodTasks.length} 次任务中考查 ${valid.length} 次，累计失分率 ${r.avg}%`;
    if (verdict.key === 'stubborn') return `${base}；最近一次 ${last}%，属结构性薄弱，重复讲题无效，建议安排专项课时。`;
    if (verdict.key === 'repeat') return `${base}；最近一次 ${last}%，顽固苗头，需盯紧后续任务。`;
    if (verdict.key === 'occ') return `${base}；最近一次 ${last}%，倾向偶发，暂不专项处理。`;
    if (verdict.key === 'worse') return `${base}；最近一次 ${last}%，失分有加重趋势，建议尽快介入。`;
    if (verdict.key === 'better') return `${base}；最近一次 ${last}%，失分逐步收窄，前期干预在起效。`;
    return `${base}；最近一次 ${last}%，波动不大，保持现有节奏。`;
}

// 下钻定位焦点（B2）：{ names:Set } 点名高亮 或 { stubborn:true } 高亮全部顽固行；渲染后脉冲定位，随后自动清除
let heatFocus = null;
let heatFocusTimer = null;
function setHeatFocus(focus) {
    heatFocus = focus || null;
    if (heatFocusTimer) { clearTimeout(heatFocusTimer); heatFocusTimer = null; }
}

// 热力演进视图：考核项 × 任务失分率矩阵（行按累计降序，顽固标记）
function renderHeatView() {
    if (!El.heatView) return;
    const label = dimensionLabel();
    // 口径说明（XK-06.4）：热力演进 = 周期内实际考查的考核项 × 任务矩阵，不随「查看全部知识点」范围开关变化
    // （矩阵行仅含已考查项，未检测知识点无失分率数据，不在本图展示——如需查看全体系覆盖请用树状图/关联图谱）
    // 渲染层过滤：目录中关闭的一级节点对应考核项不展示（未命中索引的行默认保留）
    const shown = dirStateOf();
    const heatRows = heatData[currentDimension].filter(r => {
        // 行数据自带 module（由题库派生时写入），优先取之；缺失时回退图谱索引
        const mod = r.module != null
            ? r.module
            : (currentDimension === 'kp' ? (kgIndex.byName[r.name] && kgIndex.byName[r.name].module) : ablIndex.byName[r.name]);
        return mod == null || shown[mod] !== false;
    });
    const rows = heatRows.map(r => {
        const valid = r.values.filter(v => v !== null);
        const avg = valid.length ? Math.round(valid.reduce((a, b) => a + b, 0) / valid.length) : 0;
        const heavyCnt = r.values.filter(v => v !== null && v >= 40).length;
        return { name: r.name, values: r.values, avg, stubborn: heavyCnt >= 3, heavyCnt };
    }).sort((a, b) => b.avg - a.avg);

    // 下钻焦点命中：点名命中优先；点名未命中当前维度时回退高亮全部顽固行，仍无则回退置顶行
    let focusMode = null;
    if (heatFocus) {
        if (heatFocus.names && heatFocus.names.size) {
            if (rows.some(r => heatFocus.names.has(r.name))) focusMode = { names: heatFocus.names };
            else if (rows.some(r => r.stubborn)) focusMode = { stubborn: true };
            else focusMode = { top: true };
        } else if (heatFocus.stubborn) {
            focusMode = rows.some(r => r.stubborn) ? { stubborn: true } : { top: true };
        }
    }

    let html = '<div class="heat-axis-note"><i class="fas fa-info-circle"></i>单元格数值 = 班级<b>失分率%</b>，颜色越红丢分越重（得分率 = 100 − 失分率）</div>';
    html += '<div class="heat-table-wrap"><table class="heat-table"><thead><tr>' +
        `<th class="rowhd">${label}</th>` +
        periodTasks.map(t => `<th>${escapeHTML(t.name)}<span>${t.date.slice(5)} · ${t.type === 'exam' ? '考试' : '作业'}</span></th>`).join('') +
        '<th>累计</th><th>判定</th></tr></thead><tbody>';

    rows.forEach((r, idx) => {
        const verdict = heatVerdictOf(r);
        const focused = focusMode ? (focusMode.names ? focusMode.names.has(r.name) : focusMode.stubborn ? r.stubborn : idx === 0) : false;
        html += `<tr data-heat-name="${escapeHTML(r.name)}"${focused ? ' class="heat-focus-row"' : ''} title="${escapeHTML(heatNarrativeOf(r, verdict))}"><th class="rowhd">${escapeHTML(r.name)}${r.stubborn ? '<span class="stub-mark">顽固</span>' : ''}</th>`;
        r.values.forEach((v, i) => {
            if (v === null) {
                html += `<td class="h-none" title="${escapeHTML(periodTasks[i].full)}：该场未考查">·</td>`;
            } else {
                html += `<td class="${heatLevelClass(v)}" title="${escapeHTML(periodTasks[i].full)} · ${escapeHTML(r.name)}：失分率 ${v}%">${v}</td>`;
            }
        });
        html += `<td class="${heatLevelClass(r.avg)} heat-avg" title="周期累计失分率 ${r.avg}%">${r.avg}</td>`;
        html += `<td><span class="heat-verdict ${verdict.cls}" title="${escapeHTML(verdict.tip)}">${verdict.text}</span></td></tr>`;
    });
    html += '</tbody></table></div>';

    html += '<div class="heat-legend"><span>失分率（固定五档）：</span>' +
        '<span><i class="sw h0"></i>0% 无失分</span>' +
        '<span><i class="sw h1"></i>&lt;20% 轻度</span>' +
        '<span><i class="sw h2"></i>20~40% 中度</span>' +
        '<span><i class="sw h3"></i>40~60% 较重</span>' +
        '<span><i class="sw h4"></i>60~75% 严重</span>' +
        '<span><i class="sw h5"></i>≥75% 极重</span>' +
        '<span class="legend-note">顽固 = ≥3 次失分率 ≥40% · 「·」= 该场未考查（与无失分区分）</span></div>';

    // 热力结论（动态）
    const stub = rows.filter(r => r.stubborn);
    let conclusion;
    if (!rows.length) {
        // 空态：目录一级模块全部关闭，矩阵无可展示行；不能落入「暂无顽固项、失分偶发」分支（0 行时说偶发不成立）
        conclusion = `当前目录下没有可展示的${label}，请恢复左侧已关闭的模块后再查看。`;
    } else if (stub.length) {
        const worst = rows[0];
        conclusion = `共 ${rows.length} 个${label}，其中 <b>${stub.length}</b> 个命中顽固薄弱：` +
            `<b>${stub.map(k => escapeHTML(k.name)).join('、')}</b>。` +
            `「${escapeHTML(worst.name)}」累计失分率 ${worst.avg}%，为当前最突出短板，建议安排专项课时集中突破。`;
    } else {
        conclusion = `共 ${rows.length} 个${label}，暂无顽固薄弱项（≥3 次失分率 ≥40%），整体失分以偶发性为主，保持当前教学节奏即可。`;
    }
    html += `<div class="heat-conclusion"><i class="fas fa-lightbulb" style="margin-right:6px;color:var(--primary)"></i>${conclusion}</div>`;

    El.heatView.innerHTML = html;

    // 下钻定位（B2）：滚动到首个高亮行（视图切换后已可见），脉冲结束后清除焦点
    if (focusMode) {
        requestAnimationFrame(() => {
            const first = El.heatView.querySelector('.heat-focus-row');
            if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
        heatFocusTimer = setTimeout(() => {
            heatFocus = null;
            El.heatView.querySelectorAll('.heat-focus-row').forEach(tr => tr.classList.remove('heat-focus-row'));
        }, 3400);
    }
}

// 错因结构堆叠图（每行一次任务，段宽 = 错因占比）
function initCauseChart() {
    const dom = document.getElementById('causeStackChart');
    if (!dom) return;
    if (!panelVisible('analysisTabPanel')) return; // 「知识点分析」页签隐藏期间跳过，切换页签时再渲染
    if (!window.echarts) { setTimeout(initCauseChart, 500); return; }
    if (!causeStackChart) causeStackChart = echarts.getInstanceByDom(dom) || echarts.init(dom);

    causeStackChart.setOption({
        // item 触发（与高亮口径一致）：hover 某错因段时 emphasis 高亮该错因全部任务段，
        // tooltip 同步显示「该错因在各次任务的占比 + 周期均值 + 首尾变化」，而非该任务的错因构成
        tooltip: {
            trigger: 'item',
            formatter: (p) => {
                const ci = p.seriesIndex, def = CAUSE_DEFS[ci];
                const rowIdx = causeMatrix.length - 1 - p.dataIndex; // series data 已 reverse（最新在上）
                const first = causeMatrix[0][ci], last = causeMatrix[causeMatrix.length - 1][ci];
                const delta = Math.round((last - first) * 10) / 10;
                const avg = Math.round(causeMatrix.reduce((s, r) => s + r[ci], 0) / causeMatrix.length * 10) / 10;
                const rows = causeMatrix.map((row, ri) => ({ t: periodTasks[ri], v: row[ci], cur: ri === rowIdx })).reverse();
                return `<div class="cause-tip">
                    <div class="cause-tip-hd"><i class="legend-dot" style="background:${causeColorOf(def, ci)}"></i><b>${escapeHTML(def.name)}</b>
                        <span class="cause-tip-avg">周期均值 ${avg}%</span>
                        <span class="cause-delta ${delta > 0 ? 'up' : 'down'}">${delta > 0 ? '+' : ''}${delta}%</span></div>
                    ${rows.map(r => `<div class="cause-tip-row${r.cur ? ' cur' : ''}"><span>${escapeHTML(r.t.name)}</span><b>${r.v}%</b></div>`).join('')}
                </div>`;
            }
        },
        grid: { left: 96, right: 40, top: 12, bottom: 34 },
        xAxis: {
            type: 'value', max: 100,
            axisLabel: { formatter: '{value}%', color: '#94a3b8' },
            splitLine: { lineStyle: { color: '#f1f5f9' } }
        },
        yAxis: {
            type: 'category',
            data: periodTasks.map(t => t.name).reverse(),
            axisLabel: { fontSize: 12, color: '#475569' },
            axisTick: { show: false }, axisLine: { lineStyle: { color: '#e2e8f0' } }
        },
        series: CAUSE_DEFS.map((c, ci) => ({
            name: c.name, type: 'bar', stack: 'total', barWidth: 18,
            itemStyle: { color: causeColorOf(c, ci), borderRadius: ci === CAUSE_DEFS.length - 1 ? [0, 3, 3, 0] : 0 },
            emphasis: { focus: 'series' },
            data: causeMatrix.map(row => row[ci]).reverse()
        }))
    }, true);
    causeStackChart.resize();

    // 自定义图例（与关键发现共用配色）
    const legendEl = document.getElementById('causeLegend');
    if (legendEl) {
        legendEl.innerHTML = CAUSE_DEFS.map((c, ci) =>
            `<span class="legend-item"><i class="legend-dot" style="background:${causeColorOf(c, ci)}"></i>${c.name}</span>`).join('');
    }
}

// 错因关键发现：首尾场占比对比，|Δ|≥3% 列为关键迁移
function renderCauseFindings() {
    const first = causeMatrix[0], last = causeMatrix[causeMatrix.length - 1];
    const diffs = CAUSE_DEFS.map((c, i) => ({
        def: c, from: first[i], to: last[i],
        delta: Math.round((last[i] - first[i]) * 10) / 10,
        series: causeMatrix.map(r => r[i])
    }));
    const significant = diffs.filter(d => Math.abs(d.delta) >= 3).sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
    const stable = diffs.filter(d => Math.abs(d.delta) < 3);

    let html = significant.map(d => {
        const up = d.delta > 0;
        return `<div class="insight-item ${up ? 'i-red' : 'i-green'}">
            <div><b>${d.def.name}</b>：${d.from}% → <b>${d.to}%</b>
            <span class="cause-delta ${up ? 'up' : 'down'}">${up ? '+' : ''}${d.delta}%</span><br>
            <span class="insight-advice">${causeAdviceOf(d)}</span></div>
        </div>`;
    }).join('');

    if (stable.length) {
        // 高位稳定：未迁移 ≠ 无问题，末次占比仍 ≥30% 的稳定错因须提示纳入常态讲评
        const high = stable.filter(d => d.to >= CAUSE_ADVICE_HIGH_SHARE);
        const highTxt = high.length
            ? `其中 <b>${high.map(d => escapeHTML(d.def.name)).join('、')}</b> 末次占比仍 ≥${CAUSE_ADVICE_HIGH_SHARE}%，属高位稳定：建议纳入常态讲评，不因「未迁移」而忽略。`
            : '';
        html += `<div class="insight-item i-blue">
            <div><b>基本稳定</b>：${stable.map(d => escapeHTML(d.def.name)).join('、')} 的占比变化均在 ±3% 以内，错因结构未发生明显迁移。${highTxt}</div></div>`;
    }
    El.causeFindingList.innerHTML = html;
}

/* ---------------- 知识图谱诊断（迁移自校级学情报告平台） ----------------
   5 个子模块：顽固薄弱 / 前序断层归因（F14 证据化）/ 易混淆 / 易错点 / 已达标
   ------------------------------------------------------------- */

// 前序/后序证据状态（F14）：period 周期内考查 / history 周期外历史 / none 暂无证据 / unlearned 未学
// 无证据与未学节点不展示掌握率（未知 ≠ 0%）
function evidenceStateOf(name) {
    const ex = KG_EVIDENCE_EXCEPTIONS[name];
    if (ex) {
        if (ex.state === 'history') return { state: 'history', rate: ex.rate, source: ex.source };
        return { state: ex.state, rate: null };
    }
    const info = kgIndex.byName[name];
    if (!info) return { state: 'none', rate: null };
    return { state: 'period', rate: Math.round(masteryOf(info.node)), count: kgPeriodCountOf(info.node) };
}

// 知识点着色统一口径：按掌握情况取色（档位绿/黄/红），暂无证据 / 未学恒灰。
// 图谱节点、左侧目录、详情面板关系行、诊断卡片与抽屉一律走这里——颜色不再编码模块或关系类型
function kpHexOf(name) {
    const ev = evidenceStateOf(name);
    if (ev.state === 'none' || ev.state === 'unlearned') return '#94a3b8';
    const rate = ev.state === 'history' ? ev.rate : (kgIndex.byName[name] ? masteryOf(kgIndex.byName[name].node) : null);
    return (rate === null || rate === undefined) ? '#94a3b8' : statusOf(rate).hexColor;
}

// 知识点维度覆盖统计（卡1 口径：有检测证据 = period + history；不随「查看全部知识点」开关变化，统计红线）
function kpCoverageTotal() {
    let covered = 0;
    kgIndex.list.forEach(n => {
        const st = evidenceStateOf(n.name).state;
        if (st === 'period' || st === 'history') covered++;
    });
    return { covered, total: kgIndex.list.length };
}

// 一级模块覆盖统计（目录覆盖徽章「已考x/y」：子树任一节点有检测证据即计入分子）
function kpModuleCoverage(moduleName) {
    const info = kgIndex.byName[moduleName];
    const nodes = info ? flattenTree(info.node, true) : [];
    let covered = 0;
    nodes.forEach(n => {
        const st = evidenceStateOf(n.name).state;
        if (st === 'period' || st === 'history') covered++;
    });
    return { covered, total: nodes.length };
}

// 范围保留判定（showAllKp=false 时仅保留周期学情包含的知识点：
// 零覆盖一级模块（子树无任何 period/history 证据）整棵剔除，目录行同步隐藏；
// 有覆盖模块内 none（已学未考）隐藏、history 保留历史线索、unlearned 保留结构完备；
// 勾选后全量显示，未检测/未学灰色标识）
function kpScopeKeep(node) {
    if (showAllKp || currentDimension !== 'kp') return true;
    if (node.level === 0) return true;
    if (node.level === 1) return kpModuleCoverage(node.name).covered > 0;
    return evidenceStateOf(node.name).state !== 'none';
}

// 周期内考查场次数（原型派生：叶子按掌握档 2~4 场，父节点取子树叶子最大值；真实接入按场次×题目命中推导）
function kgPeriodCountOf(node) {
    if (!node.children || !node.children.length) {
        return masteryOf(node) >= 80 ? 4 : masteryOf(node) >= 60 ? 3 : 2;
    }
    return flattenTree(node, false)
        .filter(n => !n.children || !n.children.length)
        .reduce((mx, n) => {
            const ex = KG_EVIDENCE_EXCEPTIONS[n.name];
            if (ex && ex.state !== 'history') return mx;
            return Math.max(mx, masteryOf(n) >= 80 ? 4 : masteryOf(n) >= 60 ? 3 : 2);
        }, 0);
}

// 最弱有证据前置：无证据前置不参与根因比较（未知 ≠ 薄弱），仅触发前置诊断
function weakestPrereqEvidence(name) {
    const rel = kpRelations[name];
    const pres = (rel && rel.prerequisite) || [];
    if (!pres.length) return null;
    let worst = null, noEvidence = false;
    pres.forEach(p => {
        const ev = evidenceStateOf(p);
        if (ev.state === 'none') { noEvidence = true; return; }
        if (ev.state === 'unlearned') return;
        if (!worst || ev.rate < worst.rate) worst = { name: p, rate: ev.rate, state: ev.state, count: ev.count || 0 };
    });
    return { worst, noEvidence };
}

// 学生分组派生（原型模拟：名单池确定性旋转，四组互斥；真实数据按学生粒度作答证据生成）
function deriveStudentGroups(node) {
    const targetState = evidenceStateOf(node.name).state;
    if (targetState === 'none' || targetState === 'unlearned') return { diag: [], pre: [], solid: [], next: [] };
    const off = [...node.name].reduce((s, c) => s + c.charCodeAt(0), 0) % KG_STUDENT_POOL.length;
    const rotated = KG_STUDENT_POOL.slice(off).concat(KG_STUDENT_POOL.slice(0, off));
    const m = masteryOf(node);
    const wp = weakestPrereqEvidence(node.name);
    if (m >= 80) return { diag: [], pre: [], solid: [], next: rotated.slice(0, 8) };
    if (m < 60 && wp && wp.noEvidence) return { diag: rotated.slice(0, 4), pre: [], solid: rotated.slice(4, 9), next: rotated.slice(9, 12) };
    if (m < 60 && wp && wp.worst && wp.worst.state === 'period' && wp.worst.rate < 70) return { diag: [], pre: rotated.slice(0, 4), solid: rotated.slice(4, 9), next: rotated.slice(9, 12) };
    return { diag: [], pre: [], solid: rotated.slice(0, 6), next: rotated.slice(6, 10) };
}

// 分组理由统一由规则和数据生成；演示名单只是分组结果，不在数据层保存展示文案
function relGroupReason(name, key, students) {
    const cnt = students.length;
    if (!cnt) return '';
    const entry = kgEntryOf(name);
    const pres = Object.keys(entry.prerequisite || {});
    const nonePres = pres.filter(p => evidenceStateOf(p).state === 'none');
    const weakPres = pres.map(p => ({ name: p, ev: evidenceStateOf(p) }))
        .filter(x => x.ev.state === 'period' && x.ev.rate < 70)
        .sort((a, b) => a.ev.rate - b.ev.rate);
    const nextNames = Object.keys(entry.followUps || {});
    if (key === 'diag') {
        return `${cnt} 人｜当前点待巩固且直接前置暂无证据：${nonePres.join('、')}；先诊断，不把未知判为薄弱`;
    }
    if (key === 'pre' && weakPres.length) {
        const weak = weakPres[0];
        return `${cnt} 人｜最弱前置「${weak.name}」周期内 ${weak.ev.count} 场汇总 ${weak.ev.rate}% <70%；先补前置再回当前点`;
    }
    if (key === 'solid') {
        const preCondition = pres.length
            ? '个人直接前置均有周期证据且 ≥70%'
            : '当前点无直接前置关系，前置条件豁免';
        return `${cnt} 人｜${preCondition}；个人当前点 <80%；巩固「${name}」本身`;
    }
    if (key === 'next') {
        return `${cnt} 人｜个人当前点周期汇总 ≥80%；后续应用范围：${nextNames.join('、')}`;
    }
    return '';
}

// 统一分组访问：显式样例优先，其余派生；展示理由不在此写死
function groupsOf(name) {
    const explicit = KG_STUDENT_GROUPS[name];
    const node = kgIndex.byName[name] ? kgIndex.byName[name].node : null;
    if (!explicit && !node) return null;
    const raw = explicit || deriveStudentGroups(node);
    return ['diag', 'pre', 'solid', 'next'].reduce((acc, key) => {
        const value = raw[key];
        const students = Array.isArray(value) ? value : ((value && value.students) || []);
        acc[key] = { students, reason: relGroupReason(name, key, students) };
        return acc;
    }, {});
}

// 前序断层归因：对掌握度 <60% 的知识点，沿 kpRelations.prerequisite 链回溯，定位根因层
// F14 证据化修正：暂无证据前置 = 证据断点，不当作根因；根因节点必有周期内或历史证据且 <70%
// 冷启动（关系建设期）：目标无前置关系条目 → noRel=true，「关系未建」与「前序已达标」严格区分，不得归因造假
function kgTraceRoot(name) {
    const noRel = !((kpRelations[name] && kpRelations[name].prerequisite) || []).length;
    const chain = [];
    const breaks = [];
    let cur = name;
    let guard = 0;
    while (cur && guard++ < 8) {
        const info = kgIndex.byName[cur];
        if (!info) break;
        chain.push(info.node);
        const pres = ((kpRelations[cur] && kpRelations[cur].prerequisite) || [])
            .map(p => kgIndex.byName[p]).filter(Boolean);
        if (!pres.length) break;
        // 无证据前置：记录断点（未知 ≠ 薄弱），不参与根因比较（pres 元素为 kgIndex 索引项，名称取 node.name）
        pres.forEach(p => {
            if (evidenceStateOf(p.node.name).state === 'none') breaks.push(p.node.name);
        });
        const known = pres.filter(p => ['period', 'history'].includes(evidenceStateOf(p.node.name).state));
        if (!known.length) break;
        // 取掌握度最低的有证据前序；已达标（≥70%）则回溯终止
        const worst = known.slice().sort((a, b) => masteryOf(a.node) - masteryOf(b.node))[0];
        if (masteryOf(worst.node) >= 70) break;
        cur = worst.node.name;
    }
    const weakUp = chain.slice(1).filter(n => masteryOf(n) < 70);
    const root = weakUp.length ? weakUp[weakUp.length - 1] : chain[chain.length - 1];
    return { chain, root, rootCause: weakUp.length > 0, breaks: [...new Set(breaks)], noRel };
}

// 前置关系标注覆盖度（%）：有作答证据且已建前置关系的知识点 / 有作答证据的知识点数
// 分母只算有证据节点（未考节点建不建关系对当前建议无影响）；能力维度关系不适用，返回 null
function kgRelationCoverage() {
    if (dimensionLabel() === '能力' || !kgIndex.list.length) return null;
    const withEv = kgIndex.list.filter(n => ['period', 'history'].includes(evidenceStateOf(n.name).state));
    if (!withEv.length) return null;
    const withRel = withEv.filter(n => (kpRelations[n.name] && kpRelations[n.name].prerequisite || []).length > 0);
    return Math.round(withRel.length / withEv.length * 100);
}

// 采集当前知识点维度下的前序断层项（掌握度 <60%，按掌握度升序，最多 5 项）
// F14：暂无证据与未学节点不进断层候选（静态掌握率不代表周期表现）
function kgCollectFaults() {
    if (!kgIndex.list.length) return [];
    return kgIndex.list
        .filter(n => n.level >= 2 && masteryOf(n) < 60)
        .filter(n => ['period', 'history'].includes(evidenceStateOf(n.name).state))
        .sort((a, b) => masteryOf(a) - masteryOf(b))
        .slice(0, 5)
        .map(n => ({ node: n, tr: kgTraceRoot(n.name) }));
}

/* ---------------- 顽固薄弱处置（XK-07 · 顽固 · 本期口径） ----------------
   本期不做病型五类判断：所有顽固薄弱项（≥3 次不同任务失分率 ≥40%）共用同一条建议，
   不再按概念 / 基础 / 方法 / 习惯 / 孤立分派动作，界面也不出现病型徽章。
   下方 KG_PATHOLOGY_DEFS / PARAMS / 索引 / kgClassifyPathology 整套算法本期无调用点，
   保留供二期恢复；恢复时只改 renderKgStubList、TEACH_ADVICE_RULES.stub 两处读取 STUB_ADVICE 的位置。 ---------------- */

// 顽固薄弱统一建议（单一来源：四处展示同源，改这里即全局生效）
const STUB_ADVICE = {
    tag: '同点巩固',
    short: '同点巩固 + 变式复测',
    long: '先复盘该考核项各次失分题、归类错因，再用同知识点变式题连续 2 次复测，失分率降到 40% 以下即退出顽固名单'
};

// 病型定义（本期未启用：病型五类不做）：cls 复用 .kg-tag 语义色，action 为处置动作，tip 解释「为什么这个病型要这么处置」
const KG_PATHOLOGY_DEFS = {
    concept: { label: '概念型', cls: 'kg-tag-purple', action: '成对辨析', tip: '学生不是不会，而是把两个概念用反了；成对对比讲解 + 学生互讲差异，刷题收益低' },
    basic: { label: '基础型', cls: 'kg-tag-orange', action: '前序补偿', tip: '本点并非难点，是前置地基不牢；先补最弱前置再回讲本点，直接讲后者学生会卡在前序步骤' },
    method: { label: '方法型', cls: 'kg-tag-blue', action: '方法专题', tip: '解法本身未建立，换题照样错；按方法组卷连排专题课，而非重复练同题' },
    habit: { label: '习惯型', cls: 'kg-tag-pink', action: '审题规范', tip: '同一易错点在多个知识点反复命中，属审题 / 书写习惯问题；统一规范训练，不逐点重复讲题' },
    isolated: { label: '孤立型', cls: 'kg-tag-slate', action: '补标注', tip: '关系标注不足以归因；先由题库补齐前置 / 易混 / 方法 / 易错点标注，补齐后自动升级为具体病型' }
};

// 病型判定参数（历史保留参数；本期顽固建议不区分病型）
const KG_PATHOLOGY_PARAMS = {
    basicDepth: 2,        // 基础型：近端前置回溯层数上限
    basicThreshold: 70,   // 基础型：前置薄弱线（<70% 视为薄弱）
    methodMinKps: 2,      // 方法型：方法关联知识点数下限
    methodWeakRatio: 0.5, // 方法型：顽固 + 断层占比下限
    methodMastery: 65,    // 方法型：方法掌握度下限（关联点得分率算术平均）
    habitMinKps: 3        // 习惯型：同一易错点覆盖知识点数下限（含本点，与规则 5 跨点口径同源）
};

// 病型前置索引（惰性构建）：方法 / 易错点 → 关联知识点反向映射，避免逐条诊断重复遍历
const kgPathologyIndex = { built: false, methodToKps: {}, pitToKps: {} };

function kgBuildPathologyIndex() {
    if (kgPathologyIndex.built) return;
    kgPathologyIndex.built = true;
    // 不按 kgIndex 过滤：学生追踪用的是个人树，反向映射须对全部关系条目可用
    Object.keys(kpRelations).forEach(name => {
        const rel = kpRelations[name] || {};
        (rel.methods || []).forEach(m => {
            if (!m) return;
            (kgPathologyIndex.methodToKps[m] = kgPathologyIndex.methodToKps[m] || []).push(name);
        });
        (rel.errorPoints || []).forEach(p => {
            if (!p) return;
            (kgPathologyIndex.pitToKps[p] = kgPathologyIndex.pitToKps[p] || []).push(name);
        });
    });
}

// 名称 → 掌握度：无索引 / 无证据（none / unlearned）返回 null（未知 ≠ 薄弱，也不等于达标）
function kgMasteryOfName(name) {
    const info = kgIndex.byName[name];
    if (!info) return null;
    const ev = evidenceStateOf(name);
    if (ev.state === 'none' || ev.state === 'unlearned') return null;
    return ev.state === 'history' ? ev.rate : Math.round(masteryOf(info.node));
}

// 病型结果归一：所有分支都走这里，保证 label / cls / action 不散落
function kgPathologyOf(type, reason, evidence) {
    const def = KG_PATHOLOGY_DEFS[type];
    return { type: type, label: def.label, cls: def.cls, action: def.action, tip: def.tip, reason: reason, evidence: evidence || null };
}

// 名称 → 本周期独立得分率：历史、暂无证据和未学均返回 null，不参与正式易混淆判断
function kgPeriodRateOfName(name) {
    const info = kgIndex.byName[name];
    if (!info || evidenceStateOf(name).state !== 'period') return null;
    return Math.round(masteryOf(info.node));
}

// 易混淆分级严格使用 A、B 两侧得分率；任一侧未知即不分级，不用关联知识点顶替。
function kgConfPairLevel(pair, rateOf) {
    const read = rateOf || kgPeriodRateOfName;
    const thr = unmasteredThreshold();
    const line = reachLine();
    const ma = read(pair.a);
    const mb = read(pair.b);
    if (ma === null || ma === undefined || mb === null || mb === undefined) return null;
    if ((ma < thr && mb >= line) || (mb < thr && ma >= line)) return '单弱';
    if (ma < line && mb < line && (ma < thr || mb < thr)) return '双弱';
    return null;
}

// 题库无已审核教研内容时只生成教学动作，不补写定义、公式、口诀或概念差异。
function kgConfAdviceOf(pair, rateOf) {
    if (pair.reviewStatus === 'approved' && pair.reviewedAdvice) {
        return { label: '教研辨析建议', text: pair.reviewedAdvice };
    }
    const read = rateOf || kgPeriodRateOfName;
    let text;
    if (pair.level === '双弱') {
        text = `分别回顾 ${pair.a} 与 ${pair.b} 的适用条件，各选 1 道本周期代表错题，按「判断对象—适用条件—结论」进行对比，再由学生互讲差异。`;
    } else if (pair.level === '单弱') {
        const weakSide = read(pair.a) < unmasteredThreshold() ? pair.a : pair.b;
        text = `以 ${weakSide} 为重点，选取同时涉及 ${pair.a} 与 ${pair.b} 的错题，按「判断对象—适用条件—结论」逐项对比，再完成 1 道变式复测。`;
    } else {
        text = '先基于本周期错题让教师与学生说明判断依据，再确定需要补概念、补方法还是纠正审题。';
    }
    return { label: '通用辨析建议', text };
}

// 同级双端点校验 → 按端点 ID 无序归一 → 双端周期得分率过滤 → 分级与排序。
function kgBuildConfusions() {
    if (!Array.isArray(confusionData)) return [];
    const pairMap = new Map();
    confusionData.forEach(raw => {
        if (!raw || !raw.pairId || !raw.level || !raw.source || !raw.aId || !raw.bId || !raw.a || !raw.b || raw.aId === raw.bId) return;
        const normalizedIds = [raw.aId, raw.bId].slice().sort();
        const pairKey = `${raw.level}::${normalizedIds.join('::')}`;
        if (!pairMap.has(pairKey)) pairMap.set(pairKey, { ...raw, pairKey });
    });
    const thr = unmasteredThreshold();
    const rank = pair => pair.level === '双弱' ? 0 : pair.level === '单弱' ? 1 : 2;
    return [...pairMap.values()].map(pair => ({
        ...pair,
        aRate: kgPeriodRateOfName(pair.a),
        bRate: kgPeriodRateOfName(pair.b)
    })).filter(pair => pair.aRate !== null && pair.bRate !== null && Math.min(pair.aRate, pair.bRate) < thr)
        .map(pair => ({
            ...pair,
            minRate: Math.min(pair.aRate, pair.bRate),
            level: kgConfPairLevel(pair, name => name === pair.a ? pair.aRate : pair.bRate)
        }))
        .sort((a, b) => rank(a) - rank(b) || a.minRate - b.minRate || a.pairId.localeCompare(b.pairId));
}

// 「顽固 ∪ 断层」坏点集合：方法型判定的输入（规则 6 的「顽固或断层占比」），一次构建供全部条目复用
function kgBuildBadSet() {
    const set = new Set();
    if (!kgIndex.list.length) return set;
    const thr = unmasteredThreshold();
    calcPeriodStats().stubSorted.forEach(k => set.add(k.name));
    kgIndex.list.forEach(n => {
        if (n.level >= 2 && masteryOf(n) < thr && ['period', 'history'].includes(evidenceStateOf(n.name).state)) set.add(n.name);
    });
    return set;
}

// 病型主判定：概念 → 基础 → 方法 → 习惯 → 孤立，命中即止
// opts.badSet 可选（批量诊断时共享一次构建结果）
function kgClassifyPathology(kpName, opts) {
    kgBuildPathologyIndex();
    // 口径注入：班级视图用默认（kgIndex / 班级掌握度）；学生追踪注入个人树，避免用班级数据判个人病型
    const o = opts || {};
    const read = o.rateOf || kgMasteryOfName;
    const exists = o.hasNode || (nm => !!kgIndex.byName[nm]);
    if (!exists(kpName)) return kgPathologyOf('isolated', '知识点不在当前知识树索引内');

    const rel = kpRelations[kpName] || {};
    const thr = unmasteredThreshold();
    const line = reachLine();

    // ① 概念型：题库易混淆关系 + 双端得分率；只确定辨析优先级，不判定实际混淆事件
    const confPairs = [];
    (rel.confusable || []).forEach(other => {
        if (!exists(other)) return;
        const ma = read(kpName);
        const mb = read(other);
        if (ma === null || ma === undefined || mb === null || mb === undefined) return;
        const lv = kgConfPairLevel({ a: kpName, b: other }, read);
        if (lv !== '双弱' && lv !== '单弱') return;
        confPairs.push({ a: kpName, b: other, level: lv, minRate: Math.min(ma, mb) });
    });
    if (confPairs.length) {
        const top = confPairs.slice().sort((a, b) => a.minRate - b.minRate)[0];
        return kgPathologyOf('concept', '题库易混淆对「' + top.a + ' vs ' + top.b + '」按双端得分率判定为' + top.level, { confPairs: confPairs });
    }

    // ② 基础型：近端前置 ≤2 层存在 <70% 节点（无证据前置不参与比较，但仍继续向下探查）
    const weakPres = [];
    const seen = new Set([kpName]);
    let frontier = (rel.prerequisite || []).filter(p => exists(p));
    for (let depth = 1; depth <= KG_PATHOLOGY_PARAMS.basicDepth && frontier.length; depth++) {
        const next = [];
        frontier.forEach(p => {
            if (seen.has(p)) return;
            seen.add(p);
            const rate = read(p);
            if (rate !== null && rate < KG_PATHOLOGY_PARAMS.basicThreshold) weakPres.push({ name: p, rate: rate, depth: depth });
            ((kpRelations[p] && kpRelations[p].prerequisite) || []).forEach(pp => {
                if (!seen.has(pp) && exists(pp)) next.push(pp);
            });
        });
        frontier = next;
    }
    if (weakPres.length) {
        const worst = weakPres.slice().sort((a, b) => a.rate - b.rate)[0];
        return kgPathologyOf('basic', '近端前置「' + worst.name + '」掌握 ' + worst.rate + '%（第 ' + worst.depth + ' 层，<' + KG_PATHOLOGY_PARAMS.basicThreshold + '%）', { pres: weakPres });
    }

    // ③ 方法型：关联方法中至少 1 个命中「方法薄弱」（病型·方法型口径，二期保留，本期无调用点）
    const methods = (rel.methods || []).filter(Boolean);
    if (methods.length) {
        const badSet = (opts && opts.badSet) || kgBuildBadSet();
        const weakMethods = methods.map(m => {
            const kps = (kgPathologyIndex.methodToKps[m] || []).filter(nm => exists(nm));
            const rates = kps.map(read).filter(r => r !== null);
            const avg = rates.length ? Math.round(rates.reduce((a, b) => a + b, 0) / rates.length) : null;
            const badCnt = kps.filter(nm => badSet.has(nm)).length;
            const ratio = kps.length ? badCnt / kps.length : 0;
            const weak = kps.length >= KG_PATHOLOGY_PARAMS.methodMinKps &&
                (ratio >= KG_PATHOLOGY_PARAMS.methodWeakRatio || (avg !== null && avg < KG_PATHOLOGY_PARAMS.methodMastery));
            return { method: m, kps: kps, avg: avg, badCnt: badCnt, ratio: ratio, weak: weak };
        }).filter(x => x.weak);
        if (weakMethods.length) {
            const top = weakMethods.slice().sort((a, b) => (a.avg === null ? 999 : a.avg) - (b.avg === null ? 999 : b.avg))[0];
            const avgTxt = top.avg === null ? '—' : top.avg + '%';
            return kgPathologyOf('method', '方法「' + top.method + '」命中方法薄弱（关联 ' + top.kps.length + ' 点，薄弱占比 ' + Math.round(top.ratio * 100) + '%，方法掌握 ' + avgTxt + '）', { methods: weakMethods });
        }
    }

    // ④ 习惯型：命中的易错点在 ≥3 个知识点同时命中（含本点，与规则 5 跨点口径同源）
    const pits = (rel.errorPoints || []).filter(Boolean);
    if (pits.length) {
        const crossPits = pits.map(p => {
            const kps = (kgPathologyIndex.pitToKps[p] || []).filter(nm => exists(nm));
            return { pit: p, kps: kps, total: kps.length };
        }).filter(x => x.total >= KG_PATHOLOGY_PARAMS.habitMinKps);
        if (crossPits.length) {
            const top = crossPits.slice().sort((a, b) => b.total - a.total)[0];
            return kgPathologyOf('habit', '易错点「' + top.pit + '」在 ' + top.total + ' 个知识点同时命中（跨点习惯性错误）', { pits: crossPits });
        }
    }

    // ⑤ 孤立型（兜底）：无任何关系标注，或现有关系不足以归因
    const REL_KEYS = ['prerequisite', 'confusable', 'examAbility', 'requireAbility', 'questionType', 'methods', 'errorPoints'];
    const hasAnyRel = REL_KEYS.some(k => (rel[k] || []).length > 0);
    return kgPathologyOf('isolated', hasAnyRel
        ? '现有关系不足以归因（无前置 / 易混 / 方法 / 易错点标注），待题库补齐'
        : '无任何关系标注，待题库补齐后自动升级为具体病型');
}

// 子模块 1：顽固薄弱知识点（数据源 = calcPeriodStats.stubSorted，与热力图 / 周期结论保持一致）
function renderKgStubList() {
    const box = document.getElementById('kgStubList');
    const cntEl = document.getElementById('kgStubCount');
    if (!box) return;
    const stub = calcPeriodStats().stubSorted.slice(0, 5);
    if (cntEl) cntEl.innerText = stub.length;
    if (!stub.length) {
        box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-check-circle"></i> 本周期暂无顽固薄弱项（≥3 次失分率 ≥40%）</div>';
        return;
    }
    box.innerHTML = stub.map((k, i) => {
        const info = kgIndex.byName[k.name];
        const chap = k.path || (info ? info.path : '—');
        const lvCls = i === 0 ? 'lv1' : i === 1 ? 'lv2' : i === 2 ? 'lv3' : 'lv';
        const recent = k.values ? k.values.filter(v => v !== null).slice(-1)[0] : null;
        return `<div class="kg-stub-item" data-stub="${escapeHTML(k.name)}" title="点击在热力演进视图中定位该考核项">
            <span class="kg-stub-no ${lvCls}">${i + 1}</span>
            <div class="kg-stub-body">
                <div class="kg-stub-title">
                    <b style="color:${kpHexOf(k.name)}">${escapeHTML(k.name)}</b>
                    <span class="kg-tag kg-tag-red">顽固 · ${k.heavyCnt} 次</span>
                    ${i === 0 ? '<span class="kg-tag kg-tag-outline">优先专项</span>' : ''}
                </div>
                <div class="kg-stub-track"><i style="width:${Math.min(100, k.avg)}%"></i></div>
                <div class="kg-stub-meta">
                    <span>累计失分率 <b>${k.avg}%</b></span>
                    <span>· 命中 ${k.heavyCnt}/${periodTasks.length} 任务</span>
                    ${recent !== null && recent !== undefined ? `<span>· 最近一次 ${recent}%</span>` : ''}
                    <span class="kg-stub-act" title="统一建议（本期不区分病型）：${escapeHTML(STUB_ADVICE.long)}">· 建议 <b>${STUB_ADVICE.tag}</b></span>
                    <span class="kg-stub-chap" title="${escapeHTML(chap)}">· ${escapeHTML(chap)}</span>
                </div>
            </div>
            <span class="kg-stub-pct">${k.avg}%</span>
        </div>`;
    }).join('');
    // 顽固条目 → 热力演进行定位（B2 联动）：点名未命中当前维度时由 renderHeatView 回退高亮全部顽固行
    box.querySelectorAll('.kg-stub-item').forEach(item => {
        item.onclick = () => {
            setHeatFocus({ names: new Set([item.dataset.stub]) });
            switchView('heat');
        };
    });
}

// 子模块 2：前序断层归因 TOP（根因在前序 → 先补前序再讲当前；F14：证据断点 + 目的徽章 + 点击入关联诊断）
function renderKgFaultList() {
    const box = document.getElementById('kgFaultList');
    const cntEl = document.getElementById('kgFaultCount');
    if (!box) return;
    const faults = kgCollectFaults();
    const rootCnt = faults.filter(x => x.tr.rootCause).length;
    if (cntEl) cntEl.innerText = `${rootCnt}/${faults.length}`;
    if (!faults.length) {
        box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-check-circle"></i> 本班无掌握度 <60% 且有作答证据的知识点，无需前序回溯</div>';
        return;
    }
    box.innerHTML = faults.map((x, i) => {
        const n = x.node, tr = x.tr, root = tr.root;
        const m = Math.round(masteryOf(n));
        const rootM = Math.round(masteryOf(root));
        // 链路展示：目标 ← 中间层 ← 根因（反转后从左到右为“根因→表现”）；断点节点以虚样式附于链尾；关系未建时无链可回溯
        const chainHtml = tr.noRel
            ? '<span class="kg-fault-node brk">前置关系未建 · 无法回溯</span>'
            : tr.chain.slice().reverse().map((cn, ci) => {
                const cm = Math.round(masteryOf(cn));
                const isRoot = tr.rootCause && cn.name === root.name;
                const cls = isRoot ? 'root' : (cm < 70 ? 'weak' : 'ok');
                return (ci ? '<span class="kg-fault-arrow"><i class="fas fa-arrow-right-long"></i></span>' : '') +
                    `<span class="kg-fault-node ${cls}" title="掌握度 ${cm}%">${escapeHTML(cn.name)}<em>${cm}%</em></span>`;
            }).join('');
        const breakHtml = tr.breaks.length
            ? '<span class="kg-fault-arrow"><i class="fas fa-arrow-right-long"></i></span>' +
              tr.breaks.map(b => `<span class="kg-fault-node brk" title="暂无作答证据，先诊断再归因">${escapeHTML(b)}<em>暂无证据</em></span>`).join('')
            : '';
        // 加练目的徽章：关系未建 → 待标注；根因在前序 → 前置补练；链上有断点 → 前置诊断；否则 → 同点巩固
        const purposeTag = tr.noRel
            ? '<span class="kg-tag kg-tag-slate">待标注</span>'
            : (tr.rootCause
                ? '<span class="kg-tag kg-tag-purple">前置补练</span>'
                : (tr.breaks.length ? '<span class="kg-tag kg-tag-orange">前置诊断</span>' : '<span class="kg-tag kg-tag-blue">同点巩固</span>'));
        // 结果四态：前置关系未建（冷启动，不归因造假）/ 根因在前序 / 根因未知（证据断点）/ 前序已达标
        const tagHtml = tr.noRel
            ? '<span class="kg-tag kg-tag-slate">前置关系未建 · 无法归因</span>'
            : (tr.rootCause
                ? `<span class="kg-tag kg-tag-purple">根因在前序：${escapeHTML(root.name)}</span>`
                : (tr.breaks.length
                    ? '<span class="kg-tag kg-tag-orange">根因未知 · 前置暂无证据</span>'
                    : '<span class="kg-tag kg-tag-cyan">前序已达标 · 本点自身问题</span>'));
        const action = tr.noRel
            ? `处置：<b>可直接针对 ${escapeHTML(n.name)} 做专项巩固</b>；前置归因待题库补充标注后自动升级。`
            : (tr.rootCause
                ? `处置：<b>先补 ${escapeHTML(root.name)}（${rootM}%）</b>，再讲 ${escapeHTML(n.name)}。直接讲后者，学生会卡在前序步骤上。`
                : (tr.breaks.length
                    ? `处置：前置「${escapeHTML(tr.breaks.join('、'))}」<b>暂无作答证据</b>，先诊断再归因，不得直接判定为基础不牢。`
                    : `处置：<b>可直接针对 ${escapeHTML(n.name)} 做专项</b>，前置节点均已达标。`));
        return `<div class="kg-fault-item" data-kp="${escapeHTML(n.name)}" role="button" tabindex="0" title="点击查看关联诊断">
            <div class="kg-fault-hd">
                <span class="kg-fault-rank">${i + 1}</span>
                <b>${escapeHTML(n.name)}</b>
                <span class="kg-tag kg-tag-red">${m}%</span>
                ${tagHtml}
                ${purposeTag}
            </div>
            <div class="kg-fault-chain">${chainHtml}${breakHtml}</div>
            <div class="kg-fault-meta">${action}</div>
            <div class="kg-fault-cta">点击查看关联诊断 <i class="fas fa-chevron-right"></i></div>
        </div>`;
    }).join('');
    box.querySelectorAll('.kg-fault-item').forEach(item => {
        item.onclick = () => openRelDiagDrawer(item.dataset.kp);
    });
}

// 子模块 3：易混淆知识点（题库双端关系 + 双方周期得分率，取优先级 TOP 3）
function renderKgConfList() {
    const box = document.getElementById('kgConfList');
    const cntEl = document.getElementById('kgConfCount');
    if (!box) return;
    const all = kgBuildConfusions();
    if (cntEl) cntEl.innerText = all.length;
    if (!Array.isArray(confusionData) || !confusionData.length) {
        box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-circle-info"></i> 题库尚未提供易混淆关系，暂无法生成此类诊断</div>';
        return;
    }
    if (!all.length) {
        box.innerHTML = '<div class="kg-diag-empty">本周期暂无符合双端得分率条件的易混淆对</div>';
        return;
    }
    const top = all.slice(0, 3);
    box.innerHTML = top.map(c => {
        const advice = kgConfAdviceOf(c);
        const levelTag = c.level ? `<span class="kg-tag kg-tag-orange">${c.level} · 优先辨析</span>` : '';
        const endpointHtml = (name, rate) => `<span class="kg-conf-endpoint" style="color:${kpHexOf(name)}" title="${escapeHTML(name)}：本周期独立得分率 ${rate}%">${escapeHTML(name)}<em>${rate}%</em></span>`;
        return `<div class="kg-conf-pair">
        <div class="kg-conf-hd">
            <span class="kg-conf-vs">${endpointHtml(c.a, c.aRate)}<i>易混</i>${endpointHtml(c.b, c.bRate)}</span>
            <span class="kg-conf-level">${levelTag}</span>
        </div>
        <div class="kg-conf-body"><b>判断依据：</b>题库易混关系 + 双端本周期独立得分率；仅用于确定辨析优先级，不代表学生已发生概念混淆。</div>
        <div class="kg-conf-fix"><i class="fas fa-check"></i> ${advice.label}：${escapeHTML(advice.text)}</div>
    </div>`;
    }).join('');
}

// 易错点先按「知识点 × 易错点」归一并做双未掌握过滤（关系级口径不变）；
// 再按知识点合并为卡片单元：当前知识点关联的多个符合条件易错点同卡列出，各带自身周期得分率，不做均分。
function kgBuildPitfalls() {
    if (!Array.isArray(pitfallRelationData)) return [];
    const relationMap = new Map();
    pitfallRelationData.filter(p => p && p.kp && p.pit && p.pitId && Number.isFinite(p.pitRate)).forEach(p => {
        const key = JSON.stringify([p.kp, p.pit]);
        if (!relationMap.has(key)) relationMap.set(key, { kp: p.kp, pit: p.pit, pitId: p.pitId, pitRate: p.pitRate, qts: [] });
        const relation = relationMap.get(key);
        const qts = Array.isArray(p.qts) ? p.qts : [p.qt];
        qts.filter(Boolean).forEach(qt => {
            if (!relation.qts.includes(qt)) relation.qts.push(qt);
        });
    });
    const thr = unmasteredThreshold();
    const qualified = Array.from(relationMap.values()).map(p => ({
        ...p,
        kpRate: kgPeriodRateOfName(p.kp)
    })).filter(p => p.kpRate !== null && p.kpRate < thr && p.pitRate < thr);
    const kpMap = new Map();
    qualified.forEach(r => {
        if (!kpMap.has(r.kp)) kpMap.set(r.kp, { kp: r.kp, kpRate: r.kpRate, pits: [], qts: [] });
        const g = kpMap.get(r.kp);
        g.pits.push({ pitId: r.pitId, name: r.pit, rate: r.pitRate });
        r.qts.forEach(qt => { if (!g.qts.includes(qt)) g.qts.push(qt); });
    });
    return Array.from(kpMap.values()).map(g => ({
        ...g,
        pits: g.pits.sort((a, b) => a.rate - b.rate || a.pitId.localeCompare(b.pitId))
    })).sort((a, b) => a.kpRate - b.kpRate || a.pits[0].rate - b.pits[0].rate || a.kp.localeCompare(b.kp));
}

// 子模块 4：易错点（双端独立得分率，题型仅作辅助情境）
function renderKgPitList() {
    const box = document.getElementById('kgPitList');
    const cntEl = document.getElementById('kgPitCount');
    if (!box) return;
    if (!Array.isArray(pitfallRelationData)) {
        if (cntEl) cntEl.innerText = 0;
        box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-circle-info"></i> 题库易错点关联关系未接入，暂无法生成易错点诊断</div>';
        return;
    }
    const all = kgBuildPitfalls();
    if (cntEl) cntEl.innerText = all.length;
    if (!all.length) {
        box.innerHTML = `<div class="kg-diag-empty">${pitfallRelationData.length ? '本周期暂无符合双端得分率条件的易错点' : '题库易错点关联关系未接入，暂无法生成易错点诊断'}</div>`;
        return;
    }
    // 跨点口径不变：同一易错点在 ≥3 个知识点的双未掌握关系中出现才提示（按全量符合条件关系统计，不受前 7 项截断影响）
    const pitKpCnt = {};
    all.forEach(g => g.pits.forEach(t => { pitKpCnt[t.name] = (pitKpCnt[t.name] || 0) + 1; }));
    box.innerHTML = all.slice(0, 7).map(p => {
        const cross = p.pits.some(t => pitKpCnt[t.name] >= 3);
        const multi = p.pits.length > 1;
        const primaryQt = p.qts[0];
        const meta = [];
        if (primaryQt) meta.push(`主要出现：${escapeHTML(primaryQt)}${p.qts.length > 1 ? `（共 ${p.qts.length} 类题型）` : ''}`);
        if (cross) meta.push('<b>跨点习惯性错误</b> · 建议开展审题或书写规范训练');
        // 单易错点沿用原块状展示；多易错点逐行列出「名称 + 自身得分率」，不做均分
        const pitHtml = multi
            ? `<div class="kg-pit-target-list">${p.pits.map(t => `<div class="kg-pit-target-item">
                    <span class="kg-pit-name" title="易错点：${escapeHTML(t.name)}">${escapeHTML(t.name)}</span>
                    <span class="kg-pit-end-rate">得分率 <strong>${t.rate}%</strong></span>
                </div>`).join('')}</div>`
            : `<span class="kg-pit-name" title="易错点：${escapeHTML(p.pits[0].name)}">${escapeHTML(p.pits[0].name)}</span>
                    <span class="kg-pit-end-rate">易错点得分率 <strong>${p.pits[0].rate}%</strong></span>`;
        return `<div class="kg-pit-row">
            <div class="kg-pit-relation">
                <div class="kg-pit-end kg-pit-source">
                    <span class="kg-pit-role">知识点</span>
                    <span class="kg-pit-kp-name" style="color:${kpHexOf(p.kp)}" title="知识点：${escapeHTML(p.kp)}">${escapeHTML(p.kp)}</span>
                    <span class="kg-pit-end-rate">知识点得分率 <strong>${p.kpRate}%</strong></span>
                </div>
                <div class="kg-pit-link" aria-label="常见易错关系">
                    <span class="kg-pit-link-line" aria-hidden="true"></span>
                    <span class="kg-pit-link-label">常见易错</span>
                </div>
                <div class="kg-pit-end kg-pit-target">
                    <span class="kg-pit-role">易错点${multi ? `<em>× ${p.pits.length}</em>` : ''}</span>
                    ${pitHtml}
                </div>
            </div>
            ${meta.length ? `<div class="kg-pit-meta">${meta.join(' · ')}</div>` : ''}
        </div>`;
    }).join('');
}

// 子模块 5：已达标与进步（正向展示——存量认可 + 增量可见；达标线随「设置掌握程度」档位联动，统计为全量不受目录筛选影响）
const KG_ACH_RISE_PP = 8;   // 明显进步判定：首末有效场次得分率提升阈值（个百分点）
const KG_ACH_MIN_SCENE = 3; // 判达标最小有效场次（与 XK-07 已达标、CALC-01 §3 判达标场次门槛同口径）

// 已达标统一口径：挂接单元（kp 取 mSet、能力取 ability）+ 掌握度 ≥ 达标线 + 有效场次 ≥3
// 三处共用（XK-07 已达标标签、XK-09 已达标数与减量维持、XK-04 达标率卡不做场次门槛），分开各写一套就会互相打脸
function kgAchSummary() {
    const m = ensurePeriodModel();   // 达标线与正向变化均依赖派生后的 heatData / 树掌握度
    const line = reachLine();            // 达标线（3 档 / 4 档均为 80）
    // 不能拿「全树 derived 节点」当单元：父层是子节点均值、会以层级数量重复命中，未覆盖子树仍带静态基线值
    // （那是演示值不是证据，计入会把「未考查」当成「已达标」，铁律二：未知 ≠ 0）
    const leafRows = currentDimension === 'kp' ? m.mSet : m.ability;
    const leafNames = new Set(leafRows.map(r => r.name));
    const evid = flattenTree(currentTree(), true).filter(n => leafNames.has(n.name));
    // 判达标场次门槛：有效场次 <3 的节点只标「待确认」，不进已达标与已达标数（XK-07 已达标、CALC-01 §3）
    const sceneOf = new Map();
    (heatData[currentDimension] || []).forEach(r => {
        sceneOf.set(r.name, (r.values || []).filter(v => v !== null && v !== undefined).length);
    });
    const judgeable = evid.filter(n => (sceneOf.get(n.name) || 0) >= KG_ACH_MIN_SCENE);
    const good = judgeable.filter(n => masteryOf(n) >= line).sort((a, b) => masteryOf(b) - masteryOf(a));
    return { m, line, evid, judgeable, good, pending: evid.length - judgeable.length };
}

function renderKgAch() {
    const sumEl = document.getElementById('kgAchSummary');
    if (!sumEl) return;
    const { line, judgeable, good } = kgAchSummary();
    const skilledLine = Math.max(90, line);       // 熟练线（默认 90）
    const skilled = good.filter(n => masteryOf(n) >= skilledLine);
    const passed = good.filter(n => masteryOf(n) < skilledLine);

    // 标签徽标 = 已达标节点数（当前维度挂接单元口径，已过 ≥3 场门槛；与达标率卡分子不同源，不可互推）
    const cntEl = document.getElementById('kgAchCount');
    if (cntEl) cntEl.innerText = good.length;

    sumEl.innerHTML = [
        `<b>${good.length}</b> 个已达标`,
        `占可判达标 ${judgeable.length} 个的 <b>${judgeable.length ? Math.round(good.length / judgeable.length * 100) : 0}%</b>`,
        `其中熟练掌握 <b>${skilled.length}</b> 个`
    ].map(t => `<span>${t}</span>`).join('<span class="kg-diag-ov-sep">·</span>');

    // ── 本周期正向变化（heatData 失分率 → 得分率 = 100 − 失分率，仅取有效场次）──
    const trendEl = document.getElementById('kgAchTrend');
    const trendCntEl = document.getElementById('kgAchTrendCnt');
    const stable = [], newly = [], rising = [];
    (heatData[currentDimension] || []).forEach(r => {
        const valid = (r.values || []).filter(v => v !== null && v !== undefined).map(v => Math.round((100 - v) * 10) / 10);
        if (valid.length < KG_ACH_MIN_SCENE) return;   // 证据不足不判达标/进步，1~2 场只标「待确认」
        const item = { name: r.name, first: valid[0], last: valid[valid.length - 1] };
        item.delta = Math.round((item.last - item.first) * 10) / 10;
        if (valid.every(v => v >= line)) stable.push(item);
        else if (item.last >= line) newly.push(item);
        else if (item.delta >= KG_ACH_RISE_PP) rising.push(item);
    });
    const trendTotal = stable.length + newly.length + rising.length;
    if (trendCntEl) trendCntEl.innerText = trendTotal ? `${trendTotal} 项` : '';
    if (trendEl) {
        const trendRow = (it, badge, cls) => `<div class="kg-ach-trend-item" data-kp="${escapeHTML(it.name)}" role="button" tabindex="0" title="查看「${escapeHTML(it.name)}」详情">
            <span class="kg-ach-badge ${cls}">${badge}</span>
            <b>${escapeHTML(it.name)}</b>
            <span class="kg-ach-track">首场 ${it.first}% <i class="fas fa-arrow-right"></i> 末场 ${it.last}%（${it.delta > 0 ? '+' : ''}${it.delta} 个百分点）</span>
            <i class="fas fa-chevron-right"></i>
        </div>`;
        trendEl.innerHTML = trendTotal
            ? stable.map(it => trendRow(it, '稳定达标', 'ach-stable')).join('')
                + newly.map(it => trendRow(it, '新晋达标', 'ach-newly')).join('')
                + rising.map(it => trendRow(it, '明显进步', 'ach-rising')).join('')
            : `<div class="kg-diag-empty"><i class="fas fa-seedling"></i>本周期${dimensionLabel()}维度暂未出现达标或明显进步项——能力养成通常滞后于知识掌握，属正常现象</div>`;
        trendEl.querySelectorAll('.kg-ach-trend-item').forEach(item => {
            item.onclick = () => window.openDetails(item.dataset.kp);
        });
    }

    // ── 已达标清单（chips 云，超过 12 个截断 + 展开全部）──
    const renderChips = (listId, moreId, arr, emptyText) => {
        const listEl = document.getElementById(listId);
        const moreEl = document.getElementById(moreId);
        if (!listEl) return;
        if (!arr.length) {
            listEl.classList.remove('collapsed');
            listEl.innerHTML = `<div class="kg-diag-empty">${emptyText}</div>`;
            if (moreEl) moreEl.hidden = true;
            return;
        }
        listEl.innerHTML = arr.map(n => {
            const icon = iconOf(n.level);
            return `<span class="kg-ach-chip" data-kp="${escapeHTML(n.name)}" role="button" tabindex="0" title="查看「${escapeHTML(n.name)}」详情">
                <span class="tree-node-icon ${icon.c}">${icon.t}</span>${escapeHTML(n.name)} <b>${Math.round(masteryOf(n))}%</b>
            </span>`;
        }).join('');
        listEl.querySelectorAll('.kg-ach-chip').forEach(chip => {
            chip.onclick = () => window.openDetails(chip.dataset.kp);
        });
        const needMore = arr.length > 12;
        listEl.classList.toggle('collapsed', needMore);
        if (moreEl) {
            moreEl.hidden = !needMore;
            moreEl.innerText = `展开全部 ${arr.length} 个`;
            moreEl.onclick = () => { listEl.classList.remove('collapsed'); moreEl.hidden = true; };
        }
    };
    renderChips('kgAchSkilledChips', 'kgAchSkilledMore', skilled, `暂无 ≥${skilledLine}% 的${dimensionLabel()}`);
    renderChips('kgAchPassedChips', 'kgAchPassedMore', passed, `暂无 ${line}%–${skilledLine}% 的${dimensionLabel()}`);

    // 组标题与计数联动达标线
    const setText = (id, text) => { const el = document.getElementById(id); if (el) el.innerText = text; };
    setText('kgAchSkilledTitle', `熟练掌握（≥${skilledLine}%）`);
    setText('kgAchPassedTitle', `达标（${line}%–${skilledLine}%）`);
    setText('kgAchSkilledCnt', skilled.length ? `${skilled.length} 个` : '');
    setText('kgAchPassedCnt', passed.length ? `${passed.length} 个` : '');
}

// 总入口：一次性渲染 5 个子模块（知识点 / 能力维度下均展示，功能一致）
function renderKgDiagnosis() {
    const section = document.getElementById('kgDiagnosisSection');
    if (!section) return;
    if (!kgIndex.list.length) return;   // 索引未构建时跳过，initKnowledgeGraph 会重新触发
    renderKgStubList();
    renderKgFaultList();
    renderKgConfList();
    renderKgPitList();
    renderKgAch();
    updateKgDiagTabStates();
    renderTeachAdvice();
}

/* ---------------- 教学建议（规则表驱动：汇总各诊断模块结论为可执行动作） ---------------- */

// 规则表：when(ctx) 决定条目是否出现，tone 定语义色，why(ctx) 生成数据依据，actions 为右侧按钮
const TEACH_ADVICE_RULES = [
    {
        id: 'stub', tone: 'red', title: '专项突破',
        when: c => c.stubs.length > 0,
        why: c => `${c.stubs.length} 个${dimensionLabel()}命中顽固薄弱（≥3 次失分率 ≥40%）：<b>${c.stubs.map(k => escapeHTML(k.name)).join('、')}</b>。统一建议：<b>${STUB_ADVICE.long}</b>；重复讲题对结构性问题无效，建议安排专项课时。`,
        actions: [{ label: '查看顽固薄弱', ghost: true, run: () => gotoDiagTab('stub') }]
    },
    {
        id: 'fault', tone: 'orange', title: '前序补偿',
        when: c => c.faults.length > 0,
        why: c => {
            const roots = c.faults.filter(f => f.tr.rootCause);
            const ex = roots.length && roots[0].tr.root ? `（如「<b>${escapeHTML(roots[0].tr.root.name)}</b>」）` : '';
            if (roots.length) return `${c.faults.length} 个${dimensionLabel()}掌握度 &lt;60%，其中 <b>${roots.length}</b> 个根因在前序${ex}。直接讲薄弱点无效，须先补前序再讲当前。`;
            const breaks = c.faults.filter(f => f.tr.breaks.length);
            if (breaks.length) return `${c.faults.length} 个${dimensionLabel()}掌握度 &lt;60%，根因暂未定位：<b>${breaks.length}</b> 个前置暂无作答证据，须先诊断再归因。`;
            const cov = c.relCov === null ? '' : `（前置关系标注覆盖 <b>${c.relCov}%</b>）`;
            return `${c.faults.length} 个${dimensionLabel()}掌握度 &lt;60%，前置关系尚未建立${cov}，暂按同点巩固处理；题库补充标注后自动升级为前序归因。`;
        },
        actions: [{ label: '查看断层归因', ghost: true, run: () => gotoDiagTab('fault') }]
    },
    {
        id: 'conf', tone: 'amber', title: '成对辨析',
        when: c => c.confusions.length > 0,
        why: c => {
            const top = c.confusions[0];
            return `${c.confusions.length} 对易混淆需优先辨析，优先「<b>${escapeHTML(top.a)} vs ${escapeHTML(top.b)}</b>」（较低侧 ${top.minRate}%）。建议 10 分钟辨析课 + 学生互讲差异，替代无效刷题。`;
        },
        actions: [{ label: '查看易混淆', ghost: true, run: () => gotoDiagTab('conf') }]
    },
    {
        id: 'cause', tone: 'red', title: '限时短训',
        when: c => c.causeUp.length > 0,
        why: c => {
            const names = c.causeUp.map(d => `${escapeHTML(d.def.name)} +${d.delta}%`);
            const shown = names.slice(0, 3).join('、') + (names.length > 3 ? ` 等 <b>${names.length}</b> 项` : '');
            return `错因迁移：<b>${shown}</b> 占比持续上升。建议安排短时、高频率的针对性讲练，并优先讲解对应错因。`;
        },
        actions: [{ label: '查看错因分析', ghost: true, run: () => gotoCauseSection() }]
    },
    {
        id: 'maintain', tone: 'green', title: '减量维持',
        when: c => c.achCount > 0,
        why: c => `<b>${c.achCount}</b> 个${dimensionLabel()}已达掌握线（≥${reachLine()}%）。建议转为每周 1 次滚动复测防回退，把课时让给薄弱项。`,
        actions: [{ label: '查看已达标', ghost: true, run: () => gotoDiagTab('ach') }]
    },
    {
        id: 'relbuild', tone: 'slate', title: '关系建设引导',
        when: c => c.relGaps.length > 0,
        why: c => {
            const top = c.relGaps.slice(0, 3).map(k => `<b>${escapeHTML(k.name)}</b>`).join('、');
            const confTxt = c.confEmpty ? '；易混淆对数据为空，建议同步补充' : '';
            return `<b>${c.relGaps.length}</b> 个薄弱${dimensionLabel()}尚无前置关系标注，前序归因能力受限。建议题库优先标注：${top}${confTxt}。`;
        },
        actions: [{ label: '查看断层归因', ghost: true, run: () => gotoDiagTab('fault') }]
    }
];

function renderTeachAdvice() {
    const box = document.getElementById('teachAdviceList');
    if (!box) return;
    const s = calcPeriodStats();
    const first = causeMatrix[0], last = causeMatrix[causeMatrix.length - 1];
    const causeUp = CAUSE_DEFS.map((c, i) => ({ def: c, delta: Math.round((last[i] - first[i]) * 10) / 10 }))
        .filter(d => d.delta >= 3).sort((a, b) => b.delta - a.delta);
    const faults = kgIndex.list.length ? kgCollectFaults() : [];
    // 冷启动引导：薄弱（顽固 ∪ 断层）且无前置关系条目的知识点，按失分热度排序供题库优先标注
    const relGaps = [...new Set([
        ...s.stubSorted.map(k => k.name),
        ...faults.map(f => f.node.name)
    ])].filter(n => !((kpRelations[n] && kpRelations[n].prerequisite) || []).length)
        .map(n => {
            const stub = s.stubSorted.find(k => k.name === n);
            const node = kgIndex.byName[n] ? kgIndex.byName[n].node : null;
            return { name: n, hot: stub ? stub.avg : (node ? 100 - masteryOf(node) : 0) };
        }).sort((a, b) => b.hot - a.hot);
    const ctx = {
        stubs: s.stubSorted,
        faults,
        causeUp,
        relCov: kgRelationCoverage(),
        relGaps,
        confusions: kgBuildConfusions(),
        confEmpty: !confusionData.length,
        achCount: kgAchSummary().good.length
    };
    const items = TEACH_ADVICE_RULES.filter(r => r.when(ctx));
    box.innerHTML = items.length ? items.map(r => `
        <div class="advice-item tone-${r.tone}">
            <div class="advice-bd">
                <div class="advice-title">${r.title}</div>
                <div class="advice-why">${r.why(ctx)}</div>
            </div>
            <div class="advice-actions">${r.actions.map((a, i) =>
                `<button type="button" class="advice-btn${a.ghost ? ' ghost' : ''}" data-adv="${r.id}" data-act="${i}">${a.label}</button>`).join('')}
            </div>
        </div>`).join('')
        : '<div class="kg-diag-empty"><i class="fas fa-circle-check"></i> 本周期未生成需要处置的诊断项；未考查内容不作掌握结论</div>';
    box.querySelectorAll('.advice-btn').forEach(b => {
        b.onclick = () => {
            const rule = TEACH_ADVICE_RULES.find(r => r.id === b.dataset.adv);
            if (rule) rule.actions[Number(b.dataset.act)].run(ctx);
        };
    });
    renderTeachAdviceSummary(items, ctx);
}

/* ---------------- 综合教学建议（教学路径 + 关注范围 + 使用场景） ---------------- */

const ADVICE_PLAN_META = {
    stub: { scene: '专项课时（连排 2 课时）' },
    fault: { scene: '新课前 10 分钟前置补偿' },
    conf: { scene: '课中 10 分钟辨析 + 学生互讲' },
    cause: { scene: '课后短时针对性讲练（隔天 1 次）' },
    gap: { scene: '优先补齐低于班级 10% 的差距项' },
    maintain: { scene: '每周 1 次滚动复测（防回退）' }
};
const ADVICE_PLAN_ORDER = ['fault', 'stub', 'conf', 'cause', 'gap', 'maintain'];

// 综合建议明细行：页面渲染与 CSV 导出共用同一口径；关注范围给出去重后全量名单，展示层自行截断为 3 项
function advicePlanRowsOf(items, ctx, opts) {
    const defaultScopeOf = id => {
        if (id === 'stub') return calcPeriodStats().stubSorted.map(k => k.name);
        if (id === 'maintain') return kgAchSummary().good.map(n => n.name);
        if (id === 'fault') {
            const faults = kgCollectFaults();
            const roots = faults.filter(x => x.tr.rootCause).map(x => x.tr.root.name);
            return roots.length ? roots : faults.map(x => x.node.name);
        }
        if (id === 'conf') return ctx.confusions.slice(0, 3).map(c => `${c.a} vs ${c.b}`);
        if (id === 'cause') {
            const first = causeMatrix[0], last = causeMatrix[causeMatrix.length - 1];
            return CAUSE_DEFS.map((c, i) => ({ name: c.name, delta: last[i] - first[i] })).filter(d => d.delta >= 3).map(d => d.name);
        }
        return [];
    };
    const scopeOf = id => [...new Set(opts && opts.scopeOf ? opts.scopeOf(id) : defaultScopeOf(id))];
    return ADVICE_PLAN_ORDER.map(id => items.find(r => r.id === id)).filter(Boolean)
        .map((r, i) => ({
            no: i + 1,
            id: r.id,
            tone: r.tone,
            title: r.title,
            scene: (ADVICE_PLAN_META[r.id] || {}).scene || '—',
            scope: scopeOf(r.id),
            why: r.why(ctx)
        }));
}

function renderTeachAdviceSummary(items, ctx, opts) {
    const box = document.getElementById((opts && opts.boxId) || 'teachAdviceSummary');
    if (!box) return;
    const plan = advicePlanRowsOf(items, ctx, opts);
    if (!plan.length) {
        box.innerHTML = '';
        box.style.display = 'none';
        return;
    }
    box.style.display = '';
    const steps = plan.map(p =>
        `<span class="adv-plan-step"><span class="adv-plan-no tone-${p.tone}">${p.no}</span>${p.title}</span>`)
        .join('<i class="fas fa-arrow-right adv-plan-arrow"></i>');
    const parts = opts && opts.parts ? opts.parts : buildDefaultAdviceParts(items, ctx);
    const covNote = plan.some(p => p.id === 'fault') && ctx.relCov !== null && ctx.relCov < 60
        ? `<div class="adv-summary-cov"><i class="fas fa-circle-info"></i> 前置关系标注覆盖 <b>${ctx.relCov}%</b> · 前序补偿按同点巩固口径，归因能力受限</div>`
        : '';
    const rows = plan.map(p => {
        const scopeTxt = p.scope.length
            ? escapeHTML(p.scope.slice(0, 3).join('、')) + (p.scope.length > 3 ? ` 等 <b>${p.scope.length}</b> 项` : '')
            : '—';
        return `<tr>
            <td><span class="adv-plan-dot tone-${p.tone}"></span>${p.title}</td>
            <td class="adv-plan-scope" title="${escapeHTML(p.scope.join('、'))}">${scopeTxt}</td>
            <td class="adv-plan-scene">${p.scene}</td>
        </tr>`;
    }).join('');
    const summaryTitle = (opts && opts.title) || '综合教学建议';
    box.innerHTML = `
        <div class="adv-summary-hd">
            <div class="adv-summary-title">${summaryTitle}</div>
            <div class="adv-summary-sub">将上方 ${plan.length} 条建议按「先补差、再突破、后巩固」整合为一周期执行建议</div>
        </div>
        ${covNote}
        <div class="adv-plan-path">${steps}</div>
        <div class="adv-summary-text"><b>综合建议：</b>${parts.join('；')}。</div>
        <div class="adv-plan-table-wrap">
            <table class="adv-plan-table">
                <thead><tr><th>教学动作</th><th>关注范围</th><th>使用场景</th></tr></thead>
                <tbody>${rows}</tbody>
            </table>
        </div>
        <div class="adv-summary-actions">
            <button type="button" class="advice-btn ghost" id="btnExportAdvice"><i class="fas fa-file-export"></i> 导出综合建议</button>
        </div>`;
    // 导出按钮就在被导出的卡片上：无入选条目时整块（含按钮）隐藏，没有可执行方案就不给入口
    // 同一 id 可能同时存在于班级 / 个人两个容器，必须限定在 box 内查询绑定
    const expBtn = box.querySelector('#btnExportAdvice');
    if (expBtn) expBtn.onclick = () => exportAdviceCSV(items, ctx, opts);
}

/* ---------------- 教学建议导出（CSV：带 BOM，Excel 双击直开不乱码） ---------------- */

// 数据依据在原型里是 HTML 片段，进 CSV 前先去标签、还原实体、压空白，避免单元格里冒出 <b>
function advicePlainText(html) {
    return String(html == null ? '' : html)
        .replace(/<br\s*\/?>/gi, ' ')
        .replace(/<[^>]*>/g, '')
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
        .replace(/\s+/g, ' ')
        .trim();
}

function adviceExportStamp() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return {
        day: `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`,
        time: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`
    };
}

// CSV 抬头块：首列写标题与口径，导出后可直接当纸质清单的表头
function adviceExportHead(title, stamp, ctx, plan) {
    const rows = [[title], ['维度', dimensionLabel()], ['导出时间', stamp.time]];
    if (plan && plan.some(p => p.id === 'fault') && ctx && ctx.relCov !== null && ctx.relCov < 60) {
        rows.push(['前置关系标注覆盖', `${ctx.relCov}%（前序补偿按同点巩固口径，归因能力受限）`]);
    }
    rows.push([]);
    return rows;
}

// 教学建议导出（唯一入口）：只导「综合教学建议」执行方案；数据依据不进表格，一律回页面查看
// 关注范围给去重后全量名单，不套页面「前 3 项」截断；无教学动作时不给导出，避免产出空表
function exportAdviceCSV(items, ctx, opts) {
    if (!items || !items.length) {
        showProtoToast('本周期各项诊断均无异常，暂无可导出的建议');
        return;
    }
    const plan = advicePlanRowsOf(items, ctx, opts);
    if (!plan.length) {
        showProtoToast('本周期无可纳入教学路径的教学动作，建议依据请在页面查看');
        return;
    }
    const itemMap = {};
    items.forEach(r => { itemMap[r.id] = r; });
    // 「页面入口」列是导出后回页面核对依据的唯一落点，依据本身不进 CSV
    const entryOf = id => (itemMap[id] ? itemMap[id].actions.map(a => a.label).join(' / ') : '—');
    const parts = opts && opts.parts ? opts.parts : buildDefaultAdviceParts(items, ctx);
    const stamp = adviceExportStamp();
    const rows = adviceExportHead(`综合教学建议（${dimensionLabel()}维度）`, stamp, ctx, plan);
    rows.push(['教学路径', plan.map(p => `${p.no}.${p.title}`).join(' → ')]);
    rows.push(['综合建议', advicePlainText(parts.join('；')) + '。']);
    rows.push([]);
    rows.push(['序号', '类型', '关注范围', '关注项数', '使用场景', '页面入口']);
    plan.forEach(p => rows.push([
        p.no,
        p.title,
        p.scope.length ? p.scope.join('、') : '—',
        p.scope.length,
        p.scene,
        entryOf(p.id)
    ]));
    const filename = `学科学情_综合教学建议_${dimensionLabel()}_${stamp.day}.csv`;
    downloadCSV(filename, rows);
    showProtoToast(`综合教学建议已导出 CSV（${plan.length} 条动作，依据请在页面查看）`);
}

// 班级版综合建议文案模板：把各条 why 压缩为一句执行顺序（个人视角由 opts.parts 覆盖）
function buildDefaultAdviceParts(items, ctx) {
    const parts = [];
    if (items.find(r => r.id === 'fault')) {
        const rootCnt = ctx.faults.filter(f => f.tr.rootCause).length;
        parts.push(rootCnt
            ? `先补 <b>${rootCnt}</b> 个前序根因，否则当前薄弱点讲不透`
            : `直接对 <b>${ctx.faults.length}</b> 个断层点做同点巩固（前置关系未建，暂不归因）`);
    }
    if (items.find(r => r.id === 'stub')) parts.push(`再对 <b>${ctx.stubs.length}</b> 个顽固薄弱做同点巩固 + 变式复测`);
    if (items.find(r => r.id === 'conf')) parts.push('课中穿插成对辨析，替代重复刷题');
    if (items.find(r => r.id === 'cause')) parts.push('课后限时短训压制上升错因');
    if (items.find(r => r.id === 'maintain')) parts.push(`已达标 <b>${ctx.achCount}</b> 项转为滚动复测，让出课时`);
    return parts;
}

// 直达入口：教学建议 / 图谱详情 → 诊断区对应标签（切页签 + 切标签 + 滚动定位）
function gotoDiagTab(key) {
    switchMainTab('analysis');
    switchKgDiagTab(key);
    const sec = document.getElementById('kgDiagnosisSection');
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function gotoCauseSection() {
    switchMainTab('analysis');
    const sec = document.getElementById('causeSection');
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------------- 图谱诊断：标签切换与状态同步/* ---------------- 图谱诊断：标签切换与状态同步 ---------------- */

// 5 类诊断标签的计数读取口径（fault 计数为「根因数/断层总数」格式，断层总数取第二段）
const KG_DIAG_TAB_DEFS = [
    { key: 'stub', countId: 'kgStubCount', label: '顽固' },
    { key: 'fault', countId: 'kgFaultCount', label: '断层', parse: v => v.split('/')[1] },
    { key: 'conf', countId: 'kgConfCount', label: '混淆' },
    { key: 'pit', countId: 'kgPitCount', label: '易错' },
    { key: 'ach', countId: 'kgAchCount', label: '已达标' }
];

function switchKgDiagTab(key) {
    document.querySelectorAll('#kgDiagTabs .kg-diag-tab').forEach(t => {
        const on = t.dataset.diag === key;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
    });
    document.querySelectorAll('#kgDiagnosisSection .kg-diag-panel').forEach(p => {
        p.classList.toggle('active', p.dataset.diag === key);
    });
}

// 渲染后同步：计数为 0 的标签灰显（仍可点击查看空态）+ 右侧诊断摘要（点击直跳对应标签）
function updateKgDiagTabStates() {
    const overview = document.getElementById('kgDiagOverview');
    const parts = [];
    KG_DIAG_TAB_DEFS.forEach(d => {
        const cntEl = document.getElementById(d.countId);
        if (!cntEl) return;
        const raw = (cntEl.textContent || '0').trim();
        const num = parseInt(d.parse ? d.parse(raw) : raw, 10) || 0;
        const tab = document.querySelector(`#kgDiagTabs .kg-diag-tab[data-diag="${d.key}"]`);
        if (tab) tab.classList.toggle('is-empty', num === 0);
        parts.push(`<span class="kg-diag-ov-item" data-diag="${d.key}" title="查看${d.label}类诊断"><b>${num}</b> ${d.label}</span>`);
    });
    if (overview) {
        overview.innerHTML = parts.join('<span class="kg-diag-ov-sep">·</span>');
        overview.querySelectorAll('.kg-diag-ov-item').forEach(item => {
            item.onclick = () => switchKgDiagTab(item.dataset.diag);
        });
    }
}

/* ---------------- F14：关联诊断抽屉与分目的加练抽屉 ---------------- */

let relDiagTarget = null;   // 当前关联诊断抽屉目标知识点
let relDiagStudentCtx = null;   // 个人视角上下文（学生追踪图谱入口传入 { student, resolve }；班级口径入口为 null）
let drillTarget = null;     // 当前加练建议抽屉目标知识点
const drillState = { scopes: {}, retest: true };   // 各目的布置范围与复测开关

function evBadgeHtml(ev) {
    const d = REL_EVIDENCE_DEFS[ev.state];
    let text = d.label;
    if (ev.state === 'period') text = `周期内 ${ev.count} 场 · ${ev.rate}%`;
    if (ev.state === 'history') text = `历史证据 ${ev.rate}%（${ev.source}）`;
    // 徽章底色/文字色 = 该知识点掌握档位色（与图谱节点同源）；无证据 / 未学 无可比分数，沿用状态色
    const hex = (ev.state === 'period' || ev.state === 'history') ? statusOf(ev.rate).hexColor : null;
    const style = hex ? ` style="color:${hex};background:${hex}1f"` : '';
    return `<span class="kg-ev-badge ${d.cls}"${style} title="${d.label}">${text}</span>`;
}

// 行说明统一为「数值 + 阈值 + 是否建议练习」；按钮仍由实际建议区决定。
function relPracticeNoteHtml(rate, threshold, shouldPractice) {
    let shownRate = Math.round(rate * 10) / 10;
    if (rate < threshold && shownRate >= threshold) {
        shownRate = (Math.floor(rate * 10) / 10).toFixed(1);
    }
    const operator = rate < threshold ? '&lt;' : '≥';
    const okClass = !shouldPractice && rate >= threshold ? ' ok' : '';
    return `<span class="rd-rel-note${okClass}">${shownRate}% ${operator}${threshold}%，${shouldPractice ? '建议练习' : '不触发练习'}</span>`;
}

// 前序区：关联点 <70% 建议练习，≥70% 不触发练习；无证据仍可进入前置诊断。
function prereqActionHtml(target, ev, availablePurposes) {
    if (ev.state === 'unlearned') return '<span class="rd-rel-note">未学：不触发练习</span>';
    if (ev.state === 'none') {
        return availablePurposes.has('diag')
            ? `<button type="button" class="rd-mini-btn rd-btn-diag" data-act="diag" data-kp="${escapeHTML(target)}">查看分组建议</button>`
            : '';
    }
    if (ev.state === 'history') return '<span class="rd-rel-note">历史证据仅参考，不触发练习</span>';
    if (ev.state === 'period') {
        const shouldPractice = ev.rate < 70;
        const note = relPracticeNoteHtml(ev.rate, 70, shouldPractice);
        const btn = shouldPractice && availablePurposes.has('pre')
            ? `<button type="button" class="rd-mini-btn rd-btn-pre" data-act="pre" data-kp="${escapeHTML(target)}">查看分组建议</button>`
            : '';
        return note + btn;
    }
    return '';
}

// 后序区：当前点 ≥80% 建议练习，<80% 不触发练习；建议区非空时才显示入口。
function followUpActionHtml(target, ev, currentM, currentEv, availablePurposes) {
    if (ev.state === 'unlearned') return '<span class="rd-rel-note">未学：不触发练习</span>';
    if (ev.state === 'none' || currentEv.state !== 'period') return '';
    const shouldPractice = currentM >= 80;
    const note = relPracticeNoteHtml(currentM, 80, shouldPractice);
    const btn = shouldPractice && availablePurposes.has('next')
        ? `<button type="button" class="rd-mini-btn rd-btn-next" data-act="next" data-kp="${escapeHTML(target)}">查看分组建议</button>`
        : '';
    return note + btn;
}

function openRelDiagDrawer(name, focusRelName, studentCtx) {
    if (!name || !kgIndex.byName[name]) return;
    closeDrillDrawer();   // 两抽屉互斥
    relDiagTarget = name;
    relDiagStudentCtx = studentCtx || null;   // 班级口径入口不传 → 无个人视角横幅
    renderRelDiagBody(name);
    const overlay = document.getElementById('relDiagOverlay');
    const drawer = document.getElementById('relDiagDrawer');
    if (overlay && drawer) {
        overlay.classList.add('open');
        drawer.classList.add('open');
        document.getElementById('relDiagBody').scrollTop = 0;
    }
    if (focusRelName) {
        setTimeout(() => {
            const row = document.querySelector(`#relDiagBody .rd-rel-row[data-kp="${focusRelName}"]`);
            if (row) {
                row.scrollIntoView({ block: 'center', behavior: 'smooth' });
                row.classList.add('rd-focus');
                setTimeout(() => row.classList.remove('rd-focus'), 2400);
            }
        }, 280);
    }
}

function closeRelDiagDrawer() {
    const overlay = document.getElementById('relDiagOverlay');
    const drawer = document.getElementById('relDiagDrawer');
    if (overlay) overlay.classList.remove('open');
    if (drawer) drawer.classList.remove('open');
}

// 关联诊断抽屉内容：头部 → 前序区 → 易混淆区 → 后序区 → 分组建议 → 判断红线
function renderRelDiagBody(name) {
    const body = document.getElementById('relDiagBody');
    if (!body) return;
    const info = kgIndex.byName[name];
    const node = info.node;
    const m = masteryOf(node);
    const st = statusOf(m);
    const ev = evidenceStateOf(name);
    const entry = kgEntryOf(name);
    const groups = groupsOf(name);
    const drillSecs = drillSectionsOf(name).secs;
    const availablePurposes = new Set(drillSecs.map(sec => sec.key));
    const confPairs = kgBuildConfusions().filter(c => c.a === name || c.b === name);
    const genBtn = document.getElementById('relDiagGenDrill');
    if (genBtn) genBtn.hidden = !drillSecs.length;

    const ownRate = ev.state === 'period'
        ? `<b style="color:${st.color}">${m.toFixed(1)}%</b>`
        : (ev.state === 'history'
            ? `<b style="color:${st.color}">${ev.rate}%</b> <em>（历史 ${escapeHTML(ev.source)}）</em>`
            : '<b>—</b> <em>（暂无周期证据，未知 ≠ 未掌握）</em>');

    const relSection = (title, color, keys, rowsHtml) => keys.length ? `
        <div class="rd-sec">
            <div class="rd-sec-title" style="color:${color}">${title} <span>${keys.length}</span></div>
            ${rowsHtml}
        </div>` : '';

    const preKeys = Object.keys(entry.prerequisite || {});
    const preRows = preKeys.map(t => {
        const evT = evidenceStateOf(t);
        const src = (entry.prerequisite[t] || []).filter(s => s !== name && s !== t);
        return `<div class="rd-rel-row" data-kp="${escapeHTML(t)}" ${src.length ? `title="来源子知识点：${escapeHTML(src.join('、'))}"` : ''}>
            <span class="rd-rel-name" style="color:${kpHexOf(t)}">${escapeHTML(t)}</span>
            ${evBadgeHtml(evT)}
            <span class="rd-rel-act">${prereqActionHtml(t, evT, availablePurposes)}</span>
        </div>`;
    }).join('');

    const confKeys = Object.keys(entry.confusable || {});
    const confRows = confKeys.map(t => {
        const evT = evidenceStateOf(t);
        const pair = confPairs.find(c => c.a === t || c.b === t);
        const pairHtml = pair ? `<span class="rd-conf-level">${pair.level} · 优先辨析</span>` : '';
        return `<div class="rd-rel-row" data-kp="${escapeHTML(t)}">
            <span class="rd-rel-name" style="color:${kpHexOf(t)}">${escapeHTML(t)}</span>
            ${evBadgeHtml(evT)}
            ${pairHtml}
            <span class="rd-rel-act">${availablePurposes.has('confuse') ? `<button type="button" class="rd-mini-btn rd-btn-confuse" data-act="confuse" data-kp="${escapeHTML(t)}">查看分组建议</button>` : ''}</span>
        </div>`;
    }).join('');

    const nextKeys = Object.keys(entry.followUps || {});
    const nextRows = nextKeys.map(t => {
        const evT = evidenceStateOf(t);
        return `<div class="rd-rel-row" data-kp="${escapeHTML(t)}">
            <span class="rd-rel-name" style="color:${kpHexOf(t)}">${escapeHTML(t)}</span>
            ${evBadgeHtml(evT)}
            <span class="rd-rel-act">${followUpActionHtml(t, evT, m, ev, availablePurposes)}</span>
        </div>`;
    }).join('');

    const GROUP_DEFS = [
        { key: 'diag' }, { key: 'pre' }, { key: 'solid' }, { key: 'next' }
    ];
    const groupsHtml = groups ? GROUP_DEFS.filter(g => availablePurposes.has(g.key)).map(g => {
        const grp = groups[g.key];
        const md = DRILL_PURPOSE_META[g.key];
        const cnt = grp.students.length;
        const chips = grp.students.map(s => `<span class="rd-chip">${escapeHTML(s)}</span>`).join('');
        return `<div class="rd-group-card g-${g.key}">
            <div class="rd-group-hd">
                <span class="rd-group-tag" style="background:${md.color}">${md.label}</span>
                <span class="rd-group-cnt">${cnt} 人</span>
            </div>
            <div class="rd-group-reason">${escapeHTML(grp.reason)}</div>
            <div class="rd-group-chips">${chips}</div>
            <button type="button" class="rd-mini-btn rd-btn-${g.key}" data-act="${g.key}" data-kp="${escapeHTML(name)}">查看分组建议</button>
        </div>`;
    }).join('') : '';

    body.innerHTML = `
        ${(() => {
            // 个人视角横幅（学生追踪图谱入口）：resolve 按当前目标点实时取个人值，抽屉内切换知识点后横幅同步更新
            if (!relDiagStudentCtx) return '';
            const sd = relDiagStudentCtx.resolve ? relDiagStudentCtx.resolve(name) : null;
            if (!sd) return '';
            const sdDiff = Math.round((sd.mastery - sd.classMastery) * 10) / 10;
            return `<div class="rd-student-banner">
                <i class="fas fa-user-graduate"></i>
                个人视角：<b>${escapeHTML(relDiagStudentCtx.student)}</b> · 个人掌握 <b style="color:${statusOf(sd.mastery).color}">${sd.mastery.toFixed(1)}%</b> · 与班级差 ${sdDiff > 0 ? '+' : ''}${sdDiff}pp${sd.faultRoot ? ` · 个人断层根因 <b>${escapeHTML(sd.faultRoot)}</b> 未牢固` : ' · 该点无个人断层根因'}
                <span class="rd-student-banner-note">下方证据链与分组为班级口径</span>
            </div>`;
        })()}
        <div class="rd-head">
            <div class="rd-head-top">
                <span class="rd-level">${['', '一级', '二级', '三级'][node.level]}知识点</span>
                ${evBadgeHtml(ev)}
                <button type="button" class="rd-close-x" id="rdCloseX" aria-label="关闭关联诊断"><i class="fas fa-times"></i></button>
            </div>
            <h3 class="rd-title">${escapeHTML(name)}</h3>
            <div class="rd-path">${escapeHTML(info.path)}</div>
            <div class="rd-stats">
                <span>周期汇总 ${ownRate}</span>
                <span>档位 <b>${st.name}</b></span>
                <span>未掌握 <b>${node.unmasteredCount || 0}</b> 人</span>
            </div>
        </div>
        ${relSection('前置知识', KP_RELATION_DEFS.prerequisite.color, preKeys, preRows)}
        ${relSection('易混淆知识点', KP_RELATION_DEFS.confusable.color, confKeys, confRows)}
        ${relSection('后续知识', '#22c55e', nextKeys, nextRows)}
        ${groupsHtml ? `<div class="rd-sec">
            <div class="rd-sec-title" style="color:#0f172a">学生分组建议 <span>按知识点作答证据，非总分分层</span></div>
            <div class="rd-groups">${groupsHtml}</div>
        </div>` : ''}
        <div class="rd-redline">
            <i class="fas fa-shield-halved"></i>
            判断边界：综合题失分 ≠ 全关联薄弱；班级均值 ≠ 人人有问题；无作答证据 = 未知，先诊断再下结论。
        </div>`;

    const closeX = document.getElementById('rdCloseX');
    if (closeX) closeX.onclick = closeRelDiagDrawer;
    // 快捷按钮 → 分目的加练抽屉定位对应目的区
    body.querySelectorAll('.rd-mini-btn').forEach(btn => {
        btn.onclick = (e) => {
            e.stopPropagation();
            openDrillDrawer(name, btn.dataset.act);
        };
    });
    // 关系行名称点击 → 抽屉内切换目标知识点
    body.querySelectorAll('.rd-rel-row .rd-rel-name').forEach(el => {
        el.onclick = () => {
            const t = el.closest('.rd-rel-row').dataset.kp;
            if (t && kgIndex.byName[t]) {
                relDiagTarget = t;
                renderRelDiagBody(t);
                body.scrollTop = 0;
            }
        };
    });
}

// 分组教学建议范围：各目的练的知识点不同（与关联诊断抽屉前序/混淆/后续行同源）
// diag=暂无证据前置（未知先诊断）/ pre=有证据且<70%前置（升序，最弱在前）/ confuse=当前点+易混淆项（成对）
// solid=当前点+子知识点 / next=后序知识点 / 其余（retest）=当前点（同点换情境红线）
function drillSecScope(name, secKey) {
    const entry = kgEntryOf(name);
    const pres = Object.keys(entry.prerequisite || {});
    switch (secKey) {
        case 'diag':
            return pres.filter(p => evidenceStateOf(p).state === 'none');
        case 'pre':
            return pres
                .map(p => ({ p, ev: evidenceStateOf(p) }))
                .filter(x => x.ev.state === 'period' && x.ev.rate < 70)
                .sort((a, b) => a.ev.rate - b.ev.rate)
                .map(x => x.p);
        case 'confuse':
            return [name, ...Object.keys(entry.confusable || {})];
        case 'solid': {
            const kids = (kgIndex.byName[name].node.children || []).map(c => c.name).filter(n => kgIndex.byName[n]);
            return [name, ...kids];
        }
        case 'next':
            return Object.keys(entry.followUps || {});
        default:
            return [name];
    }
}

// 分目的加练抽屉：目的区派生（diag→pre→confuse→solid→next，非空才显示；触发条件见 PRD 9.4.6）
function drillSectionsOf(name) {
    const node = kgIndex.byName[name].node;
    const m = masteryOf(node);
    const groups = groupsOf(name) || {
        diag: { students: [], reason: '' }, pre: { students: [], reason: '' },
        solid: { students: [], reason: '' }, next: { students: [], reason: '' }
    };
    const entry = kgEntryOf(name);
    const confKeys = Object.keys(entry.confusable || {});
    const confPairs = kgBuildConfusions().filter(c => c.a === name || c.b === name);

    const targetEv = evidenceStateOf(name);
    const secs = [];
    const diagScope = drillSecScope(name, 'diag');
    const preScope = drillSecScope(name, 'pre');
    const nextScope = drillSecScope(name, 'next');
    const canGroup = targetEv.state === 'period' && m < 80;
    if (canGroup && groups.diag.students.length && diagScope.length) {
        secs.push({ key: 'diag', students: groups.diag.students, basis: groups.diag.reason, scopeKps: diagScope });
    }
    if (canGroup && groups.pre.students.length && preScope.length) {
        secs.push({ key: 'pre', students: groups.pre.students, basis: groups.pre.reason, scopeKps: preScope });
    }
    if (targetEv.state !== 'unlearned' && confKeys.length) {
        const pairTxt = confPairs.length
            ? `；${confPairs.length} 个易混对按双端得分率需优先辨析`
            : '；双端得分率未形成优先辨析条件，仅作预防性辨析';
        secs.push({ key: 'confuse', students: null, scope: 'class', basis: `教研标注易混淆：${confKeys.join('、')}${pairTxt}；成对对比替代无效刷题`, scopeKps: drillSecScope(name, 'confuse') });
    }
    if (canGroup && groups.solid.students.length) {
        secs.push({ key: 'solid', students: groups.solid.students, basis: `${groups.solid.reason}；目标班级周期汇总 ${Math.round(m)}% <80%`, scopeKps: drillSecScope(name, 'solid') });
    }
    if (targetEv.state === 'period' && groups.next.students.length && nextScope.length) {
        secs.push({
            key: 'next', students: groups.next.students, basis: groups.next.reason,
            warn: m < 80 ? `目标班级周期汇总 ${Math.round(m)}% <80%，名单学生可先行，班级整体先完成同点巩固` : '',
            scopeKps: nextScope
        });
    }
    return { secs, m, groups };
}

// 布置名单：仅名单学生 → chips；全班关注 → 统一文案（概念辨析无学生粒度名单，固定全班）
function drillRosterHtml(sec, scope) {
    if (!sec.students) return '<div class="drill-roster all"><i class="fas fa-users"></i> 全班关注</div>';
    if (scope === 'class') return '<div class="drill-roster all"><i class="fas fa-users"></i> 全班关注（名单学生重点讲解）</div>';
    return `<div class="drill-roster">${sec.students.map(s => `<span class="rd-chip">${escapeHTML(s)}</span>`).join('')}</div>`;
}

function drillSectionHtml(sec) {
    const md = DRILL_PURPOSE_META[sec.key];
    const scope = drillState.scopes[sec.key] || sec.scope || 'list';
    const cnt = sec.students ? sec.students.length : null;
    const warnHtml = sec.warn ? `<div class="drill-warn"><i class="fas fa-triangle-exclamation"></i>${escapeHTML(sec.warn)}</div>` : '';
    const focus = sec.scopeKps && sec.scopeKps.length ? sec.scopeKps.join('、') : '按课堂诊断结果确定';
    return `<div class="drill-sec" data-act="${sec.key}">
        <div class="drill-sec-hd">
            <span class="drill-sec-tag" style="background:${md.color}">${md.label}</span>
        </div>
        <div class="drill-sec-desc">${escapeHTML(md.desc)}</div>
        ${cnt !== null ? `<div class="drill-scope">
            <label><input type="radio" name="scope_${sec.key}" value="list" ${scope === 'list' ? 'checked' : ''}> 仅名单学生 ${cnt} 人</label>
            <label><input type="radio" name="scope_${sec.key}" value="class" ${scope === 'class' ? 'checked' : ''}> 全班关注</label>
        </div>` : ''}
        ${drillRosterHtml(sec, scope)}
        ${warnHtml}
        <div class="drill-basis">关注范围：${escapeHTML(focus)}</div>
        <div class="drill-basis">依据：${escapeHTML(sec.basis)}</div>
    </div>`;
}

// 效果验证区：// 复测区：存在任一补练类目的时自动附带，开关可控（关闭仅不纳入计数与导出）
function drillRetestHtml(secs) {
    if (!secs.length) return '';
    const md = DRILL_PURPOSE_META.retest;
    return `<div class="drill-sec drill-sec-retest ${drillState.retest ? '' : 'off'}" data-act="retest">
        <div class="drill-sec-hd">
            <span class="drill-sec-tag" style="background:${md.color}">${md.label}</span>
            <label class="drill-toggle"><input type="checkbox" id="drillRetestChk" ${drillState.retest ? 'checked' : ''}> 附带效果验证建议</label>
        </div>
        <div class="drill-sec-desc">${escapeHTML(md.desc)}</div>
        <div class="drill-basis">原题订正只记订正完成，不直接计为掌握；须结合后续表现再次确认。</div>
    </div>`;
}

// 分组教学建议抽屉内容：// 分目的加练抽屉内容：头部 → 目的区 → 复测区 → 汇总计数
function renderDrillBody(name) {
    const body = document.getElementById('drillBody');
    if (!body) return;
    const info = kgIndex.byName[name];
    const node = info.node;
    const m = masteryOf(node);
    const st = statusOf(m);
    const ev = evidenceStateOf(name);
    const { secs } = drillSectionsOf(name);
    if (!secs.length) {
        body.innerHTML = `<div class="drill-empty"><i class="fas fa-circle-info"></i>当前没有满足生成规则的教学建议<br><em>仅在关系、作答证据、建议对象与关注范围同时满足对应条件时显示</em></div>`;
        updateDrillSummary([]);
        return;
    }
    const ownRate = ev.state === 'period'
        ? `<b style="color:${st.color}">${m.toFixed(1)}%</b>（周期内 ${ev.count} 场汇总）`
        : (ev.state === 'history'
            ? `<b style="color:${st.color}">${ev.rate}%</b>（历史证据 · ${escapeHTML(ev.source)}）`
            : '<b>—</b>（暂无周期证据）');
    body.innerHTML = `
        <div class="rd-head">
            <div class="rd-head-top">
                <span class="rd-level">${['', '一级', '二级', '三级'][node.level]}知识点</span>
                ${evBadgeHtml(ev)}
            </div>
            <h3 class="rd-title">${escapeHTML(name)} · 分组教学建议</h3>
            <div class="rd-path">${escapeHTML(info.path)}</div>
            <div class="rd-stats">
                <span>周期汇总 ${ownRate}</span>
                <span>档位 <b>${st.name}</b></span>
                <span>未掌握 <b>${node.unmasteredCount || 0}</b> 人</span>
            </div>
            <div class="rd-agg-tip">本页仅输出教学动作、关注范围、建议对象与判定依据，不包含题目内容。</div>
        </div>
        ${secs.map(sec => drillSectionHtml(sec)).join('')}
        ${drillRetestHtml(secs)}
        <div class="drill-summary" id="drillSummary"></div>`;
    bindDrillBodyEvents(secs);
    updateDrillSummary(secs);
}

// 抽屉内交互：// 抽屉内交互：布置范围切换（局部更新名单，不动滚动位置）/ 复测开关（联动计数）
function bindDrillBodyEvents(secs) {
    const body = document.getElementById('drillBody');
    if (!body) return;
    body.querySelectorAll('.drill-scope input[type="radio"]').forEach(radio => {
        radio.onchange = () => {
            const key = radio.name.replace('scope_', '');
            drillState.scopes[key] = radio.value;
            const sec = secs.find(s => s.key === key);
            const box = radio.closest('.drill-sec').querySelector('.drill-roster');
            if (box && sec) box.outerHTML = drillRosterHtml(sec, radio.value);
        };
    });
    const chk = document.getElementById('drillRetestChk');
    if (chk) chk.onchange = () => {
        drillState.retest = chk.checked;
        chk.closest('.drill-sec-retest')?.classList.toggle('off', !chk.checked);
        updateDrillSummary(secs);
    };
}

// 底部摘要：仅汇总建议类别，不输出题量或组卷信息
function updateDrillSummary(secs) {
    const el = document.getElementById('drillSummary');
    if (!el) return;
    if (!secs || !secs.length) {
        el.classList.add('empty');
        el.innerText = '暂无需分组干预的教学建议';
        return;
    }
    el.classList.remove('empty');
    el.innerHTML = `共 <b>${secs.length}</b> 类教学建议${drillState.retest ? ' · 含效果验证' : ''}`;
}

function openDrillDrawer(name, purposeKey) {
    if (!name || !kgIndex.byName[name]) return;
    closeRelDiagDrawer();   // 两抽屉互斥
    drillTarget = name;
    renderDrillBody(name);
    const overlay = document.getElementById('drillOverlay');
    const drawer = document.getElementById('drillDrawer');
    if (overlay && drawer) {
        overlay.classList.add('open');
        drawer.classList.add('open');
        document.getElementById('drillBody').scrollTop = 0;
    }
    // 从关联诊断前序 / 分组快捷按钮进入时，定位并高亮对应目的区
    if (purposeKey) {
        setTimeout(() => {
            const sec = document.querySelector(`#drillBody .drill-sec[data-act="${purposeKey}"]`);
            if (sec) {
                sec.scrollIntoView({ block: 'center', behavior: 'smooth' });
                sec.classList.add('rd-focus');
                setTimeout(() => sec.classList.remove('rd-focus'), 2400);
            }
        }, 280);
    }
}

function closeDrillDrawer() {
    const overlay = document.getElementById('drillOverlay');
    const drawer = document.getElementById('drillDrawer');
    if (overlay) overlay.classList.remove('open');
    if (drawer) drawer.classList.remove('open');
}

// 导出分组教学建议 CSV（不包含题量、题型、难度或题目内容）
function exportDrillAdvice() {
    if (!drillTarget || !kgIndex.byName[drillTarget]) return;
    const { secs } = drillSectionsOf(drillTarget);
    if (!secs.length) return;
    const verifyNote = drillState.retest ? '结合后续课堂反馈或既有任务验证掌握情况' : '';
    const rows = [['教学动作', '目标知识点', '关注范围', '建议对象', '学生名单', '判定依据', '效果验证']];
    secs.forEach(sec => {
        const md = DRILL_PURPOSE_META[sec.key];
        const scope = drillState.scopes[sec.key] || sec.scope || 'list';
        const focus = sec.scopeKps && sec.scopeKps.length ? sec.scopeKps.join('、') : '按课堂诊断结果确定';
        rows.push([
            md.label, drillTarget, focus,
            scope === 'class' ? '全班关注' : '仅名单学生',
            sec.students ? sec.students.join('、') : '全班',
            sec.basis, verifyNote
        ]);
    });
    downloadCSV(`学科学情_分组教学建议_${drillTarget}.csv`, rows);
}

// 复制纯文本建议摘要// 复制纯文本建议摘要（剪贴板 API，失败降级 execCommand）
function copyDrillAdvice(btn) {
    if (!drillTarget || !kgIndex.byName[drillTarget]) return;
    const { secs, m } = drillSectionsOf(drillTarget);
    if (!secs.length) return;
    const lines = [`【${drillTarget} · 分组教学建议】周期汇总 ${m.toFixed(1)}%`];
    secs.forEach(sec => {
        const md = DRILL_PURPOSE_META[sec.key];
        const scope = drillState.scopes[sec.key] || sec.scope || 'list';
        const roster = sec.students
            ? (scope === 'list' ? `名单 ${sec.students.length} 人：${sec.students.join('、')}` : '全班关注（名单学生重点讲解）')
            : '全班关注';
        const focus = sec.scopeKps && sec.scopeKps.length ? sec.scopeKps.join('、') : '按课堂诊断结果确定';
        lines.push(`· ${md.label}｜关注范围：${focus}｜${roster}`);
        lines.push(`  教学建议：${md.desc}`);
        lines.push(`  依据：${sec.basis}`);
        if (sec.warn) lines.push(`  提示：${sec.warn}`);
    });
    if (drillState.retest) lines.push('· 效果验证｜结合后续课堂反馈或既有任务确认掌握情况');
    const text = lines.join('\n');
    const done = () => {
        if (!btn) return;
        const old = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> 已复制';
        setTimeout(() => { btn.innerHTML = old; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
        fallbackCopy(text, done);
    }
}

function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* 原型环境忽略 */ }
    document.body.removeChild(ta);
}

/* ---------------- 详情视图 ---------------- */

function openDetails(name) {
    El.detailsView.classList.add('show');
    currentDetailType = 'all';
    document.querySelectorAll('#detailsTypeFilter span').forEach(s => s.classList.toggle('active', s.dataset.type === 'all'));
    renderDetailsSidebar(name);
}
window.openDetails = openDetails;

function renderDetailsSidebar(initialActiveName) {
    const list = currentTree().children || [];
    El.detailsSidebarList.innerHTML = '';
    El.detailsSidebarLabel.innerText = dimensionLabel();

    list.forEach((node, index) => {
        const mastery = masteryOf(node);
        const icon = iconOf(1);
        const isActive = initialActiveName ? node.name === initialActiveName : index === 0;
        const div = document.createElement('div');
        div.className = `details-sidebar-item ${isActive ? 'active' : ''}`;
        div.dataset.name = node.name;
        div.innerHTML = `
            <div class="sidebar-item-left">
                <span class="tree-node-icon ${icon.c}" style="transform: scale(0.85);">${icon.t}</span>
                <span>${escapeHTML(node.name)}</span>
            </div>
            <span style="font-weight: 700; flex-shrink:0; color:${statusOf(mastery).color}">${formatRate(mastery)}</span>
        `;
        div.onclick = () => {
            El.detailsSidebarList.querySelectorAll('.details-sidebar-item').forEach(el => el.classList.remove('active'));
            div.classList.add('active');
            selectDetailItem(node);
        };
        El.detailsSidebarList.appendChild(div);
    });

    const active = list.find(n => n.name === initialActiveName) || list[0];
    if (active) selectDetailItem(active);
}

function selectDetailItem(node) {
    currentDetailItem = node;
    renderDetailsTable(node);
    if (document.getElementById('btnDetailsChart').classList.contains('active')) {
        renderDetailsChart(node);
        myDetailsChart?.resize();
    }
}

function detailRowsOf(name) {
    return detailSource()[name] || [];
}

function renderDetailsTable(node) {
    const all = detailRowsOf(node.name);
    const list = currentDetailType === 'all' ? all : all.filter(t => t.type === currentDetailType);

    El.detailsTableBody.innerHTML = list.length
        ? list.map(t => `<tr>
            <td style="text-align:left;">${escapeHTML(t.name)}</td>
            <td>${t.qno || '--'}</td>
            <td style="color:${statusOf(t.rate).color}; font-weight:700;">${t.rate}%</td>
            <td>${t.gradeRate}%</td>
            <td><span class="action-link" style="justify-content:center;" onclick="window.openReviewPage('${t.name}', '${t.type === 'exam' ? '试卷讲评页' : '作业讲评页'}')" title="跳转至该次${t.type === 'exam' ? '考试' : '作业'}讲评页（原型演示）">查看详情</span></td>
        </tr>`).join('')
        : `<tr><td colspan="5" style="padding: 40px; color: var(--text-muted);">暂无数据</td></tr>`;
}

// XK-11 操作列：行内「查看详情」→ 跳转该次作业 / 考试的讲评页
// 原型阶段仅 toast 提示；真实接入后按任务名路由至讲评模块（对接口径同「选题与布置由题库 / 讲评页承接」）
function openReviewPage(taskName, pageLabel) {
    mainToast(`已跳转至${pageLabel}：${taskName}（原型演示，待接入讲评模块）`);
}
window.openReviewPage = openReviewPage;

function renderDetailsChart(node) {
    if (!window.echarts) {
        setTimeout(() => renderDetailsChart(node), 500);
        return;
    }
    if (!myDetailsChart) myDetailsChart = echarts.getInstanceByDom(El.detailsChartContainer) || echarts.init(El.detailsChartContainer);

    const all = detailRowsOf(node.name);
    const list = currentDetailType === 'all' ? all : all.filter(t => t.type === currentDetailType);

    if (!list.length) {
        myDetailsChart.clear();
        myDetailsChart.setOption({
            title: { text: '暂无趋势数据', left: 'center', top: 'middle', textStyle: { color: '#94a3b8', fontSize: 14, fontWeight: 'normal' } }
        });
        return;
    }

    const names = list.map(t => t.name);
    myDetailsChart.setOption({
        tooltip: { trigger: 'axis' },
        legend: { data: ['班级得分率', '年级得分率'], top: 0 },
        grid: { left: 60, right: 40, top: 48, bottom: 72 },
        xAxis: {
            type: 'category',
            data: names,
            axisLabel: {
                interval: 0,
                rotate: names.length > 2 ? 15 : 0,
                formatter: (v) => v.length > 10 ? v.slice(0, 10) + '…' : v
            }
        },
        yAxis: { type: 'value', max: 100, name: '得分率(%)' },
        series: [
            {
                name: '班级得分率', type: 'line', data: list.map(t => t.rate), smooth: true,
                lineStyle: { width: 3 }, itemStyle: { color: '#3b82f6' },
                areaStyle: { color: 'rgba(59, 130, 246, 0.08)' }
            },
            {
                name: '年级得分率', type: 'line', data: list.map(t => t.gradeRate), smooth: true,
                lineStyle: { width: 2, type: 'dashed' }, itemStyle: { color: '#94a3b8' }
            }
        ]
    }, true);
    myDetailsChart.resize();
}

/* ---------------- 弹窗：学情来源 ---------------- */

// 两栏合并的任务集与配额：上限对「作业 + 考试」总数生效
function sourceItems() {
    return ModalData.assignments.concat(ModalData.exams);
}
function sourceSelectedCount() {
    return sourceItems().filter(i => i.checked).length;
}
function sourceQuotaLeft() {
    return Math.max(0, SOURCE_MAX_SELECT - sourceSelectedCount());
}

// 栏头全选的两段式意图：配额截断后栏头仍是半选态，若不记录意图，第二次点击又会走「全选」并再次被拦下，
// 栏头就永远卡在半选、整栏取消无从下手。故约定：第一次点击 = 全选（按配额补入最近若干份），
// 被截断后紧接着的第二次点击 = 清空本栏；任何单行勾选变化或一键恢复都会清掉该意图。
const sourceAllIntent = { assign: false, exam: false };

// 默认 / 一键恢复：按日期从新到旧选中前 SOURCE_MAX_SELECT 份，其余全部取消
function applyRecentSourceDefault() {
    const all = sourceItems();
    all.forEach(i => { i.checked = false; });
    all.slice().sort(sourceDateDesc).slice(0, SOURCE_MAX_SELECT).forEach(i => { i.checked = true; });
    sourceAllIntent.assign = false;
    sourceAllIntent.exam = false;
}

// 配额回显（轻量化）：标题旁小字上限说明 + 底栏内联剩余/已达上限徽章；勾选被拦下时抖动底栏回显
function updateSourceQuota() {
    const total = sourceSelectedCount();
    const left = SOURCE_MAX_SELECT - total;
    const state = document.getElementById('sourceQuotaState');
    const echo = document.getElementById('sourceScopeEcho');
    const note = document.getElementById('sourceCapNote');
    if (state) {
        state.textContent = left === 0 ? '已达上限' : `还可再选 ${left} 份`;
        state.className = 'modal-scope-state' + (left === 0 ? ' is-full' : (left <= 3 ? ' is-near' : ''));
    }
    if (echo) echo.classList.toggle('is-full', left === 0);
    if (note) note.classList.toggle('is-full', left === 0);
    // 栏头全选框：悬停说明全选同样受配额约束；已截断时说明第二次点击是清空本栏
    [[El.checkAllAssignments, 'assign'], [El.checkAllExams, 'exam']].forEach(([cb, key]) => {
        if (!cb) return;
        cb.title = sourceAllIntent[key]
            ? `全选已被 ${SOURCE_MAX_SELECT} 份上限截断，再次点击栏头可清空本栏勾选`
            : (left === 0
                ? `已达 ${SOURCE_MAX_SELECT} 份上限，需先取消已选项才能继续勾选`
                : `全选本栏（受 ${SOURCE_MAX_SELECT} 份总上限约束，剩余配额 ${left} 份，超出部分只补入最近的若干份）`);
    });
}

let sourceQuotaFlashTimer = null;
function flashSourceQuota() {
    const echo = document.getElementById('sourceScopeEcho');
    if (!echo) return;
    echo.classList.remove('flash');
    void echo.offsetWidth;   // 强制重排，保证连续拦截时动画能重新播放
    echo.classList.add('flash');
    clearTimeout(sourceQuotaFlashTimer);
    sourceQuotaFlashTimer = setTimeout(() => echo.classList.remove('flash'), 600);
}

function renderModalList() {
    renderSourceColumn(ModalData.assignments, El.modalAssignList, El.checkAllAssignments, El.assignEmpty, 'assign');
    renderSourceColumn(ModalData.exams, El.modalExamList, El.checkAllExams, El.examEmpty, 'exam');
    updateSourceCounts();
    updateSourceQuota();
    syncScopeEcho();   // 勾选变化即时同步弹窗底栏与外部胶囊的已选份数
}

function renderSourceColumn(list, container, checkAll, emptyEl, key) {
    if (!container) return;
    if (list.length === 0) {
        container.innerHTML = '';
        checkAll.checked = false;
        checkAll.indeterminate = false;
        emptyEl.style.display = 'flex';
        return;
    }
    emptyEl.style.display = 'none';
    const checkedN = list.filter(i => i.checked).length;
    checkAll.checked = checkedN === list.length;
    checkAll.indeterminate = checkedN > 0 && checkedN < list.length;

    // 配额用尽后，未选项置灰并给出悬停原因；仍可点击，点击时由 onchange 拦下并提示
    const full = sourceQuotaLeft() === 0;
    container.innerHTML = list.map(item => {
        const capped = full && !item.checked;
        return `
        <label class="check-item${capped ? ' is-capped' : ''}"${capped ? ` title="已达 ${SOURCE_MAX_SELECT} 份上限，请先取消部分已选项"` : ''}>
            <input type="checkbox" class="modal-item-checkbox" data-id="${item.id}" ${item.checked ? 'checked' : ''}>
            <i class="fas fa-folder"></i>
            <span title="${escapeHTML(item.name)}">${escapeHTML(item.name)}</span>
            ${item.date ? `<span class="item-date">${item.date}</span>` : ''}
        </label>`;
    }).join('');

    container.querySelectorAll('.modal-item-checkbox').forEach(cb => {
        cb.onchange = (e) => {
            const item = list.find(i => i.id === e.target.dataset.id);
            if (!item) return;
            // 超上限：回滚勾选态，不写入数据，并给出明确原因与下一步动作
            if (e.target.checked && sourceQuotaLeft() === 0) {
                e.target.checked = false;
                flashSourceQuota();
                mainToast(`最多同时统计 ${SOURCE_MAX_SELECT} 份（作业 + 考试合计），请先取消部分已选项`);
                return;
            }
            sourceAllIntent[key] = false;   // 手动改过单行，栏头回到「第一次点击 = 全选」
            item.checked = e.target.checked;
            renderModalList();
        };
    });
}

// 栏头全选：取消不受限；勾选时只把剩余配额按日期从新到旧补入本栏，超出部分明确告知；
// 被截断后的下一次点击视为「清空本栏」，保证配额用尽时整栏取消仍然可达
function checkAllSourceColumn(list, on, key) {
    if (!on) {
        sourceAllIntent[key] = false;
        list.forEach(i => { i.checked = false; });
        renderModalList();
        return;
    }
    if (sourceAllIntent[key]) {
        sourceAllIntent[key] = false;
        const cleared = list.filter(i => i.checked).length;
        list.forEach(i => { i.checked = false; });
        renderModalList();
        mainToast(`已清空本栏 ${cleared} 份勾选，腾出的配额可换入其他任务`);
        return;
    }
    const hadChecked = list.filter(i => i.checked).length;
    let left = sourceQuotaLeft();
    const pending = list.filter(i => !i.checked).slice().sort(sourceDateDesc);
    let added = 0;
    pending.forEach(i => {
        if (left <= 0) return;
        i.checked = true;
        left--;
        added++;
    });
    // 本栏一份都没选上时不进入「再点清空」态（清空 0 份无意义），只提示配额已满
    sourceAllIntent[key] = added < pending.length && (hadChecked + added) > 0;
    renderModalList();
    if (added < pending.length) {
        flashSourceQuota();
        const tail = sourceAllIntent[key] ? '；再次点击栏头可清空本栏' : '';
        mainToast((added
            ? `已达 ${SOURCE_MAX_SELECT} 份上限，本栏仅补入最近 ${added} 份，其余 ${pending.length - added} 份未选`
            : `已达 ${SOURCE_MAX_SELECT} 份上限，请先取消部分已选项再全选本栏`) + tail);
    }
}

function updateSourceCounts() {
    const aChecked = ModalData.assignments.filter(i => i.checked).length;
    const eChecked = ModalData.exams.filter(i => i.checked).length;
    const elA = document.getElementById('labelAssignCount');
    const elE = document.getElementById('labelExamCount');
    if (elA) elA.innerText = `(${aChecked}/${ModalData.assignments.length})`;
    if (elE) elE.innerText = `(${eChecked}/${ModalData.exams.length})`;
}

// ISO 自然周解析：'2026-W38' → { year:2026, week:38, monday, sunday, start:'09-14', end:'09-20' }
// 周一=1 … 周日=7；周口径回显与弹窗周选择器右侧的起止日期提示共用这一份算法，避免两处各算一遍算出不同日期
function isoWeekRange(value) {
    const m = /^(\d{4})-W(\d{1,2})$/.exec(value || '');
    if (!m) return null;
    const jan4 = new Date(Number(m[1]), 0, 4);
    const day = jan4.getDay() || 7;
    const monday = new Date(jan4);
    monday.setDate(jan4.getDate() - (day - 1) + (Number(m[2]) - 1) * 7);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    const fmt = (d) => `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { year: Number(m[1]), week: Number(m[2]), monday, sunday, start: fmt(monday), end: fmt(sunday) };
}

// 时间范围回显文案：按当前激活档位与对应日期控件生成（弹窗内设定 → 外部胶囊同源回显）
function timeScopeText() {
    const active = document.querySelector('#timeSegment .segment-btn.active');
    const seg = active ? active.textContent.trim() : '月';
    const val = id => { const el = document.getElementById(id); return el ? el.value : ''; };
    if (seg === '学年') return val('yearPickSelect') || '—';
    if (seg === '月') {
        const m = val('monthPickInput');
        if (!m) return '—';
        const parts = m.split('-');
        return `${parts[0]}年${Number(parts[1])}月`;
    }
    if (seg === '周') {
        // 周口径回显只给「年 + 第 x 周 + 起始日期」：结束日由自然周隐含（周一 ~ 周日共 7 天），
        // 完整起止区间仍显示在弹窗周选择器右侧的 .week-hint 里
        const wk = isoWeekRange(val('weekPickInput'));
        return wk ? `${wk.year}年第${wk.week}周（${wk.start}）` : '—';
    }
    const s = val('customDateStart'), e = val('customDateEnd');
    return s && e ? `${s} ~ ${e}` : '—';
}

// 回显同步：筛选栏胶囊（时间范围 · 已选 N 份）与弹窗底栏已选份数，两处同读一份口径
function syncScopeEcho() {
    const total = ModalData.assignments.filter(a => a.checked).length + ModalData.exams.filter(e => e.checked).length;
    const range = timeScopeText();
    const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    set('filterRangeText', range);
    set('filterCountText', `已选 ${total} 份`);
    set('modalCountEcho', `已选 ${total} / ${SOURCE_MAX_SELECT} 份`);
    // 三个页签共用同一份范围：title 明确写出共用关系，避免教师在学生学情页再找第二个范围入口
    if (El.filterCount) El.filterCount.title = `统计范围 ${range} · 已选 ${total} / ${SOURCE_MAX_SELECT} 份（作业 + 考试合计上限 ${SOURCE_MAX_SELECT} 份）· 学情汇总 / 知识点分析 / 学生学情共用，点击设置时间范围与学情来源`;
}

function updateFilterCount() {
    syncScopeEcho();
}

/* ---------------- 筛选栏：年级/班级二级菜单 ---------------- */

function updateCascadeValue() {
    El.cascadeValue.textContent = cascadeState.class === '全部班级'
        ? `${cascadeState.grade}·全部班级`
        : `${cascadeState.grade}${cascadeState.class}`;
}

function renderCascadeClasses() {
    const classes = gradeClassData[browseGrade] || [];
    const isSelectedGrade = browseGrade === cascadeState.grade;
    El.cascadeClasses.innerHTML = classes.map(c => `
        <li data-class="${c}" class="${isSelectedGrade && c === cascadeState.class ? 'active' : ''}">${c}</li>
    `).join('');
    El.cascadeClasses.querySelectorAll('li').forEach(li => {
        li.onclick = (e) => {
            e.stopPropagation();
            cascadeState.grade = browseGrade;
            cascadeState.class = li.dataset.class;
            updateCascadeValue();
            renderCascadeClasses();
            El.gradeClassCascade.classList.remove('open');
            // 班级是三个页签共用的事实源：学生追踪名册必须切成同一个班，
            // 否则周期概览「需关注学生」卡会按另一份名册出人数（与前 5 张卡不同班）
            if (window.StudentBridge && typeof window.StudentBridge.applyClass === 'function') {
                window.StudentBridge.applyClass(cascadeState.grade + '|' + cascadeState.class);
            }
        };
    });
}

function initCascadeMenu() {
    El.cascadeGrades.querySelectorAll('li').forEach(li => {
        li.classList.toggle('active', li.dataset.grade === browseGrade);
        li.onclick = (e) => {
            e.stopPropagation();
            browseGrade = li.dataset.grade;
            El.cascadeGrades.querySelectorAll('li').forEach(x => x.classList.remove('active'));
            li.classList.add('active');
            renderCascadeClasses();
        };
    });
    renderCascadeClasses();
    updateCascadeValue();
}

/* ---------------- 弹窗：掌握程度 ---------------- */

/* 姓名脱敏：姓 + 中间字星号（每字一个 *）+ 名末字 +（账号后四位）
 * 两字姓名：张伟 / T10032 → 张*（0032）（中间字为零时固定给一个 *，避免完全裸露）
 * 三字姓名：王建国 / T10088 → 王*国（0088）；四字：欧阳建国 → 欧**国
 * 单字姓名按两字规则处理（李 → 李*）；账号后四位是对同性同名、同掩码的最终区分手段 */
function desensitizeName(name, account) {
    const s = String(name || '').trim();
    const rawAcc = String(account || '').trim();
    const tail = rawAcc.length >= 4 ? rawAcc.slice(-4) : rawAcc.padStart(4, '0');
    if (!s) return `（${tail}）`;
    if (s.length === 1) return `${s}*（${tail}）`;
    if (s.length === 2) return `${s.charAt(0)}*（${tail}）`;
    return `${s.charAt(0)}${'*'.repeat(s.length - 2)}${s.charAt(s.length - 1)}（${tail}）`;
}

function currentRoleInfo() {
    return AUTH_ROLES[currentRoleKey] || AUTH_ROLES.teacher;
}

// 写权限：仅学科组长及以上（学科组长 / 教研主任）
function canEditMastery() {
    return !!currentRoleInfo().canEdit;
}

// 保存时间：yyyy-MM-dd HH:mm（本地时区）
function nowStamp() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

// 最后一次保存留痕：时间 + 脱敏操作人 + 操作时角色
function renderMasteryAudit() {
    const t = document.getElementById('masteryAuditTime');
    const u = document.getElementById('masteryAuditUser');
    if (t) t.textContent = masteryState.time || '—';
    if (u) u.textContent = `${desensitizeName(masteryState.operator, masteryState.account)} · ${masteryState.role}`;
}

/* 权限态同步：入口胶囊（图标 / 文案）+ 弹窗（提示条 / 单选禁用 / 按钮）
 * 只读角色仍可打开弹窗查看当前档位，但无法修改确认 */
function syncMasteryPermissionUI() {
    const role = currentRoleInfo();
    const editable = role.canEdit;

    const btn = document.getElementById('btnMasterySetup');
    if (btn) {
        btn.classList.toggle('is-readonly', !editable);
        btn.title = editable
            ? `当前角色：${role.label} · 可修改掌握程度档位（全校共用）`
            : `当前角色：${role.label}（只读） · 仅学科组长及以上可修改，如需调整请联系学科组长`;
        const icon = document.getElementById('masterySetupIcon');
        if (icon) icon.className = editable ? 'fas fa-cog' : 'fas fa-lock';
        const text = document.getElementById('masterySetupText');
        if (text) text.textContent = editable ? '设置掌握程度' : '查看掌握程度';
            }

    // 弹窗内权限说明条已取消：只读态不再用文案说明，改由「控件禁用 + 隐藏提交按钮」表达
    // 留痕条右侧提示：只读时改为权限引导
    const auditTip = document.getElementById('masteryAuditTip');
    if (auditTip) {
        auditTip.textContent = editable ? '修改将同步全体教师' : '如需调整请联系学科组长';
    }

    const panel = document.getElementById('masterySetupPanel');
    if (panel) panel.classList.toggle('is-readonly', !editable);
    document.querySelectorAll('input[name="masteryLevel"]').forEach(r => { r.disabled = !editable; });

    const confirmBtn = document.getElementById('btnConfirmMastery');
    if (confirmBtn) {
        confirmBtn.disabled = !editable;
        confirmBtn.title = editable ? '' : '当前角色无修改权限';
    }
    // 只读态不渲染取消 / 确认（CSS 隐藏），无需改文案，关闭统一走右上角 ×
}

function renderMasteryLevels(count) {
    const config = MASTERY_PRESETS[count] || MASTERY_PRESETS[3];
    El.masteryLevelContainer.innerHTML = config.map((c, i) => {
        const isLast = i === config.length - 1;
        return `
            <div class="level-config-item">
                <span class="level-name">${c.name}：</span>
                <div class="range-input white">${c.min} %</div>
                <span class="range-symbol">${isLast ? '≤' : '<'}</span>
                <span class="range-text">得分率</span>
                <span class="range-symbol">≤</span>
                <div class="range-input">${c.max} %</div>
            </div>`;
    }).join('');
}

function openMasteryModal() {
    El.masteryModal.classList.add('show');
    // 快照当前版本：确认时与最新版本比对识别并发写入
    masteryModalBaseVersion = masteryState.version;
    // 回填【已生效】档位：上次未保存的选择不残留
    const activeCount = MASTERY_PRESETS[masteryState.levelCount] ? masteryState.levelCount : masteryLevelCount;
    document.querySelectorAll('input[name="masteryLevel"]').forEach(r => { r.checked = Number(r.value) === activeCount; });
    renderMasteryLevels(activeCount);
    renderMasteryAudit();
    hideMasteryConflict();
    syncMasteryPermissionUI();
}
function closeMasteryModal() {
    El.masteryModal.classList.remove('show');
    hideMasteryConflict();
}

/* 保存：统一入口（正常确认 / 冲突时确认覆盖 / 演示模拟他人保存共用）
 * 以最后一次保存为准——每次成功保存都把 version + 1 并覆写留痕 */
function applyMasterySave(levelCount, operator) {
    const who = operator || { name: currentRoleInfo().name, account: currentRoleInfo().account, role: currentRoleInfo().label };
    masteryLevelCount = levelCount;
    masteryLevels = MASTERY_PRESETS[masteryLevelCount].map(l => ({ ...l }));
    masteryState = {
        version: masteryState.version + 1,
        time: nowStamp(),
        operator: who.name,
        account: who.account,
        role: who.role,
        levelCount: masteryLevelCount
    };
    renderMasteryAudit();
    // 档位变更后主面板配色、状态与统计实时刷新
    refreshDashboard();
}

// 冲突提示：打开弹窗后配置已被他人保存（不再静默覆盖）
function showMasteryConflict() {
    const bar = document.getElementById('masteryConflictBar');
    const txt = document.getElementById('masteryConflictText');
    if (txt) {
        txt.textContent = `该设置已于 ${masteryState.time} 被 ${desensitizeName(masteryState.operator, masteryState.account)}·${masteryState.role} 保存为 ${masteryState.levelCount} 档。`;
    }
    if (bar) bar.classList.add('show');
    const confirmBtn = document.getElementById('btnConfirmMastery');
    if (confirmBtn) {
        confirmBtn.disabled = true;
        confirmBtn.title = '请先在冲突提示中选择处理方式';
    }
}

function hideMasteryConflict() {
    const bar = document.getElementById('masteryConflictBar');
    if (bar) bar.classList.remove('show');
    const confirmBtn = document.getElementById('btnConfirmMastery');
    if (confirmBtn) {
        confirmBtn.disabled = !canEditMastery();
        confirmBtn.title = canEditMastery() ? '' : '当前角色无修改权限';
    }
}

function confirmMastery() {
    // 权限护栏：只读角色即使程序绕过按钮也不写档位（纯查看后关闭）
    if (!canEditMastery()) {
        closeMasteryModal();
        return;
    }
    // 并发护栏：打开弹窗后配置被他人保存 → 先提示，由用户决定覆盖或采用最新
    if (masteryState.version !== masteryModalBaseVersion) {
        showMasteryConflict();
        return;
    }
    const checked = document.querySelector('input[name="masteryLevel"]:checked');
    applyMasterySave(Number(checked ? checked.value : masteryLevelCount));
    closeMasteryModal();
}

/* 原型演示：模拟另一位组长在当前用户打开弹窗期间保存档位
 * 真实系统由后端推送 / 轮询触发同一冲突判定，上线时直接删除本函数与 btnSimulatePeerSave */
function simulatePeerSave() {
    const peers = [
        { name: '王建国', account: 'T10088', role: '学科组长', levelCount: 4 },
        { name: '李静', account: 'U20017', role: '教研主任', levelCount: 3 }
    ];
    const peer = peers.filter(p => p.account !== currentRoleInfo().account)[0] || peers[0];
    applyMasterySave(peer.levelCount, peer);
}

/* ---------------- 数据导出 ---------------- */

// 当前维度 / 层级 / 统一目录过滤条件下的表格数据
function currentTableRows(mode) {
    const isAll = mode === 0;
    const flat = [];
    const shown = dirStateOf();
    const walk = (n) => {
        if (n.level > 0 && (isAll || n.level === mode)) flat.push(n);
        // 范围开关（渲染层）：默认零覆盖一级模块整棵剔除、有覆盖模块内 none 节点剔除（kpScopeKeep）；勾选后全量
        if (n.children) n.children.filter(kpScopeKeep).forEach(walk);
    };
    // 渲染层过滤：目录中关闭的一级节点整棵子树不进表格；零覆盖模块由 kpScopeKeep 在入口剔除
    (currentTree().children || []).filter(c => shown[c.name] !== false && kpScopeKeep(c)).forEach(walk);
    return flat;
}

function downloadCSV(filename, rows) {
    const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function exportCurrentTable() {
    // 检测状态列与表格视图同口径：能力维度 '—'；模块行「已考x/y」；末级行四态文案；无本期证据的数值列置 —
    const rows = [['名称', '考察频次(次)', '班级得分率(%)', '年级得分率(%)', '得分率差值(%)', '班级未掌握人数', '掌握程度', '检测状态']];
    currentTableRows(currentTableMode).forEach(d => {
        const m = masteryOf(d);
        const grade = d.gradeMastery || 0;
        const ev = currentDimension === 'kp' ? evidenceStateOf(d.name) : null;
        const evState = ev ? ev.state : null;
        const noEv = evState === 'none' || evState === 'unlearned';
        const isHis = evState === 'history';
        const shownRate = isHis ? ev.rate : m;
        const noPeriod = noEv || isHis;
        let evText = '—';
        if (ev) {
            if (d.level === 1) {
                const c = kpModuleCoverage(d.name);
                evText = c.covered === 0 ? '本期未检测' : `已考${c.covered}/${c.total}`;
            } else if (evState === 'period') evText = '本期已检测';
            else if (isHis) evText = `历史证据（${ev.source || '周期外检测'}）`;
            else if (evState === 'none') evText = '本期未检测';
            else evText = '未学';
        }
        rows.push([
            d.name,
            noPeriod ? '—' : (d.freq || 10),
            noEv ? '—' : shownRate.toFixed(1),
            noPeriod ? '—' : grade,
            noPeriod ? '—' : (m - grade).toFixed(1),
            noPeriod ? '—' : (d.unmasteredCount || 0),
            noEv ? '—' : statusOf(shownRate).name,
            evText
        ]);
    });
    downloadCSV(`学科学情_${dimensionLabel()}明细.csv`, rows);
}

function exportDetailsTable() {
    if (!currentDetailItem) return;
    const all = detailRowsOf(currentDetailItem.name);
    const list = currentDetailType === 'all' ? all : all.filter(t => t.type === currentDetailType);
    const rows = [['作业考试名称', '对应题号', '班级得分率(%)', '年级得分率(%)']];
    list.forEach(t => rows.push([t.name, t.qno || '--', t.rate, t.gradeRate]));
    downloadCSV(`学科学情_${currentDetailItem.name}_作业考试明细.csv`, rows);
}

/* ---------------- 主页签切换：学情汇总 / 知识点分析 ---------------- */

// 学情汇总 / 知识点分析 = 选定学科后的两层下钻分析
function switchMainTab(tab) {
    if (!['summary', 'analysis', 'students'].includes(tab) || tab === currentMainTab) return;
    currentMainTab = tab;

    document.querySelectorAll('#subjectMainTabs .subject-main-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.mainTab === tab);
    });
    document.getElementById('summaryTabPanel').hidden = tab !== 'summary';
    document.getElementById('analysisTabPanel').hidden = tab !== 'analysis';
    document.getElementById('studentsTabPanel').hidden = tab !== 'students';
    updateDimGroupVisibility();   // 维度子导航随主页签展开 / 收起

    // 切页签回到顶部，避免停留在上一页签的滚动位置
    const body = document.querySelector('.content-body');
    if (body) body.scrollTop = 0;

    // 缺省态按页签重算（内含图表补渲染）：切到「学生学情」必须能摆脱班级层缺省页，
    // 否则语文 / 英语 / 物理下切进来仍是一块「知识体系未接入」的空白
    applySubjectView();
}

// 供学生追踪模块调用的主模块钩子（学科学情-学生学情列表 → 学生追踪-知识点分析联动）
window.switchMainTab = switchMainTab;

// 恢复当前主页签内图表的尺寸（页签切换 / 学科学情视图重新显示后调用：
// 容器隐藏期间发生的 resize 会使 ECharts 图表尺寸失效）
function refreshActiveTabCharts() {
    if (currentMainTab === 'summary') {
        periodTrendChart ? periodTrendChart.resize() : initPeriodTrendChart();
    } else if (currentMainTab === 'students') {
        // 学生学情页签：分布图由学生追踪模块接管，挂载后触发补渲染
        if (window.StudentBridge && typeof window.StudentBridge.onStudentsTabVisible === 'function') {
            window.StudentBridge.onStudentsTabVisible();
        }
    } else {
        myTreeChart ? myTreeChart.resize() : initTreeChart();
        causeStackChart ? causeStackChart.resize() : initCauseChart();
        kgRender();   // 力导向 / 放射布局依赖画布实际尺寸，整体重渲染
    }
    window.dispatchEvent(new Event('resize'));
}

/* ---------------- 视图切换 ---------------- */

function switchView(view) {
    currentView = view;
    document.getElementById('btnTree').classList.toggle('active', view === 'tree');
    document.getElementById('btnHeat').classList.toggle('active', view === 'heat');
    document.getElementById('btnTable').classList.toggle('active', view === 'table');
    document.getElementById('btnGraph').classList.toggle('active', view === 'graph');

    El.treeView.style.display = view === 'tree' ? 'block' : 'none';
    El.heatView.style.display = view === 'heat' ? 'block' : 'none';
    El.tableView.style.display = view === 'table' ? 'block' : 'none';
    document.getElementById('kgView').style.display = view === 'graph' ? 'block' : 'none';

    // 图谱专属控件（布局切换 / 适应画布 / 工具栏 / 详情面板）与三栏布局随视图切换
    document.getElementById('analysisSection').classList.toggle('graph-view', view === 'graph');
    El.analysisLayout.classList.toggle('view-graph', view === 'graph');
    // 目录数据源可能随视图变化（能力维度下图谱视图固定知识点模块）
    kgRenderModules();

    if (view === 'tree') {
        // 无条件重设 option：从其它视图切回时状态可能已变（如范围开关在图谱/表格视图勾选），
        // 仅 resize 会沿用旧数据；initTreeChart 幂等且带 panelVisible 门控
        initTreeChart();
        myTreeChart?.resize();
    } else if (view === 'heat') {
        renderHeatView();
    } else if (view === 'graph') {
        kgRender();   // 力导向 / 放射布局依赖画布实际尺寸，从隐藏恢复必须整体重渲染
    } else {
        renderTable(currentTableMode);
    }
    window.dispatchEvent(new Event('resize'));
}

function setChapterSidebarExpanded(expanded) {
    chapterSidebarExpanded = expanded;
    // 章节目录不再随维度隐藏：知识点 / 能力均为知识点类型，两个维度功能保持一致
    const visible = expanded;
    El.chapterSidebar.hidden = !visible;
    El.chapterToggle.hidden = false;
    El.chapterToggle.setAttribute('aria-expanded', String(visible));
    El.chapterToggle.setAttribute('aria-label', visible ? '收起章节目录' : '展开章节目录');
    El.chapterToggle.querySelector('span').textContent = visible ? '收起目录' : '展开目录';
    El.chapterToggle.querySelector('i').className = visible ? 'fas fa-outdent' : 'fas fa-indent';
    El.analysisLayout.classList.toggle('chapters-collapsed', !visible);

    // 等待布局更新后适配图表宽度，不刷新或修改分析数据。
    requestAnimationFrame(() => {
        if (currentView === 'tree') myTreeChart?.resize();
    });
}

/* ---------------- 学科切换：三页签共用顶部学科（PRD XK-13 / ST-04） ----------------
   演示口径：教务权限内 4 个学科（数学 / 语文 / 英语 / 物理），不存在「无学科」形态。
   只有数学接入班级层周期数据（periodTasks）与知识体系；其余三科有任务、有批改，但
   学情汇总与知识点分析无数据可算 → 走缺省说明；学生学情读 ST_TASK_POOL，任何学科都可用
   （有任务无体系 ≠ 无数据：既不显示 0，也不拿数学数据冒充该学科）。 */
const SUBJECT_OFFLINE_TASKS = {
    语文: [
        { name: '语文同步作业(一)', type: '作业', date: '2026-10-11', classRate: 70.2, gradeRate: 68.9 },
        { name: '语文学科周测', type: '考试', date: '2026-10-25', classRate: 66.5, gradeRate: 65.1 }
    ],
    英语: [
        { name: 'Unit 1 词汇检测', type: '作业', date: '2026-09-10', classRate: 76.0, gradeRate: 74.2 },
        { name: '书面表达限时练', type: '作业', date: '2026-09-23', classRate: 69.0, gradeRate: 67.5 }
    ],
    物理: [
        { name: '力学综合小测', type: '作业', date: '2026-09-12', classRate: 67.0, gradeRate: 65.8 },
        { name: '机械能专项检测', type: '作业', date: '2026-09-26', classRate: 71.0, gradeRate: 69.4 }
    ]
};

function currentSubjectValue() {
    const el = document.getElementById('subjectSelect');
    return el ? el.value : '数学';
}

// 已勾选的任务份数：与筛选栏「已选：N 份」同一口径
function currentSourceTotal() {
    return ModalData.assignments.filter(a => a.checked).length
        + ModalData.exams.filter(e => e.checked).length;
}

function applySubjectView(subject) {
    subject = subject || currentSubjectValue();
    const section2a = document.getElementById('subjectOfflineSection');
    const section0b = document.getElementById('sourceEmptySection');
    if (!section2a || !section0b) return;
    const tabs = document.getElementById('subjectMainTabs');
    // 三个面板必须一起参与显隐：只列 summary / analysis 时，学生学情页签下的空态与恢复逻辑会把
    // 「学情汇总」重新叠回来（两面板同时可见）
    const panels = ['summaryTabPanel', 'analysisTabPanel', 'studentsTabPanel']
        .map(id => document.getElementById(id)).filter(Boolean);
    const offline = SUBJECT_OFFLINE_TASKS[subject];

    // 页面级空态：已选 0 份（L0-b）压过一切——学情来源全取消时三个页签都没有分析对象
    if (currentSourceTotal() === 0) {
        section0b.hidden = false;
        section2a.hidden = true;
        if (tabs) tabs.style.display = 'none';
        panels.forEach(p => { p.hidden = true; });
        return;
    }
    section0b.hidden = true;
    if (tabs) tabs.style.display = '';

    const tab = currentMainTab || 'summary';
    const dimGroup = document.getElementById('dimGroup');

    // 学生学情：读学生层任务池（ST_TASK_POOL），不依赖知识体系与班级层周期数据 → 任何学科都必须可用。
    // 「无知识体系」只遮蔽班级层两层分析，不能连带吞掉学生学情（有任务无体系 ≠ 无数据）。
    if (tab === 'students') {
        section2a.hidden = true;
        if (dimGroup) dimGroup.classList.add('dim-collapsed');
        panels.forEach(p => { p.hidden = p.id !== 'studentsTabPanel'; });
        if (typeof refreshActiveTabCharts === 'function') refreshActiveTabCharts();
        return;
    }

    // 班级层两页签：只有已接入班级层周期数据的学科（当前仅数学）才可看
    if (!offline) {
        section2a.hidden = true;
        panels.forEach(p => { p.hidden = p.id !== (tab === 'analysis' ? 'analysisTabPanel' : 'summaryTabPanel'); });
        // 面板隐藏期间被 window resize 压成 0：必须补渲染当前页签图表（力导向 / 放射布局仅 resize 不够），
        // refreshActiveTabCharts 内部已广播一次 window resize
        if (typeof refreshActiveTabCharts === 'function') refreshActiveTabCharts();
        return;
    }

    // 无班级层分析数据：两页签共用一块缺省说明，文案按页签区分。
    // 不拿数学数据冒充该学科，也不隐藏页签入口（页签消失会让人以为功能坏了）。
    panels.forEach(p => { p.hidden = true; });
    if (dimGroup) dimGroup.classList.add('dim-collapsed');
    section2a.hidden = false;

    const n = offline.length;
    const kicker = document.getElementById('subjectOfflineKicker');
    const title = document.getElementById('subjectOfflineTitle');
    const desc = document.getElementById('subjectOfflineDesc');
    if (tab === 'analysis') {
        if (kicker) kicker.textContent = '知识点分析';
        if (title) title.textContent = `${subject}学科知识体系未接入`;
        if (desc) desc.textContent = `本周期已有 ${n} 份${subject}学科任务完成批改，但题库尚未接入${subject}学科知识体系，暂不提供知识点分析；${subject}的学生状态可在「学生学情」页签查看。`;
    } else {
        if (kicker) kicker.textContent = '学情汇总';
        if (title) title.textContent = `${subject}暂无班级层周期分析`;
        if (desc) desc.textContent = `本周期已有 ${n} 份${subject}学科任务完成批改，但班级层周期概览与趋势目前只覆盖数学，暂不提供${subject}的周期指标与结论；${subject}的学生状态可在「学生学情」页签查看。`;
    }
}

/* ---------------- 事件绑定 ---------------- */

function bindEvents() {
    // 筛选栏 → 学情来源弹窗
    El.filterCount.onclick = () => {
        syncScopeEcho();
        El.filterModal.classList.add('show');
        renderModalList();
    };
    const closeFilterModal = () => El.filterModal.classList.remove('show');
    document.getElementById('closeModalIcon').onclick = closeFilterModal;
    document.getElementById('btnCancelModal').onclick = closeFilterModal;
    document.getElementById('btnConfirmModal').onclick = () => {
        updateFilterCount();
        closeFilterModal();
        // 勾选结果变化后重新判定页面级空态（已选 0 份 → L0-b）
        applySubjectView();
        document.dispatchEvent(new CustomEvent('st:scopechange'));
    };

    // 两栏全选（受 20 份总配额约束：只补入最近的若干份，超出部分提示）
    El.checkAllAssignments.onchange = (e) => checkAllSourceColumn(ModalData.assignments, e.target.checked, 'assign');
    El.checkAllExams.onchange = (e) => checkAllSourceColumn(ModalData.exams, e.target.checked, 'exam');

    // 一键恢复默认口径：按日期从新到旧重选最近 20 份（覆盖当前勾选）
    const btnSourceRecent = document.getElementById('btnSourceRecent');
    if (btnSourceRecent) {
        btnSourceRecent.onclick = () => {
            applyRecentSourceDefault();
            renderModalList();
            mainToast(`已恢复为最近 ${SOURCE_MAX_SELECT} 份（按日期从新到旧）`);
        };
    }

    // 学科筛选：顶部学科是三页签共用的唯一学科入口（演示四科）。
    // 切换后不仅要重算当前页签的缺省态，还要把学生学情的判定学科切到同一个学科，
    // 否则会出现「顶部说英语、徽章还按数学算」的错位
    const subjectSelectEl = document.getElementById('subjectSelect');
    if (subjectSelectEl) {
        subjectSelectEl.onchange = () => {
            const s = subjectSelectEl.value;
            applySubjectView(s);
            if (window.StudentBridge && typeof window.StudentBridge.onSubjectChanged === 'function') {
                window.StudentBridge.onSubjectChanged(s);
            }
            // 需关注学生卡读的是状态表（学科切片）：学科换完必须重算，否则卡片人数还停在旧学科
            renderPeriodKpis();
        };
    }
    // L0-b 缺省页出口：重新打开学情来源弹窗（自助恢复，不依赖刷新页面）
    const btnReselect = document.getElementById('btnReselectTasks');
    if (btnReselect) {
        btnReselect.onclick = () => {
            syncScopeEcho();
            El.filterModal.classList.add('show');
            renderModalList();
        };
    }

    // 年级 / 班级二级垂直菜单
    initCascadeMenu();
    El.cascadeTrigger.onclick = (e) => {
        e.stopPropagation();
        El.gradeClassCascade.classList.toggle('open');
        if (El.gradeClassCascade.classList.contains('open')) {
            renderCascadeClasses();   // 打开时同步当前选中高亮
        }
    };
    document.addEventListener('click', (e) => {
        if (!El.gradeClassCascade.contains(e.target)) {
            El.gradeClassCascade.classList.remove('open');
        }
    });

    // 章节目录展开 / 收起，仅影响明细模块布局
    El.chapterToggle.onclick = () => setChapterSidebarExpanded(!chapterSidebarExpanded);

    // 时间筛选分段（学年/月/周/自定义）——选中档位联动显示对应日期控件
    const timeSegment = document.getElementById('timeSegment');
    const customDateRange = document.getElementById('customDateRange');
    if (timeSegment && customDateRange) {
        // 自然周提示：由 ISO 周号推算周一~周日日期范围（与回显文案共用 isoWeekRange）
        const updateWeekHint = () => {
            const input = document.getElementById('weekPickInput');
            const hint = document.getElementById('weekPickHint');
            if (!input || !hint) return;
            const wk = isoWeekRange(input.value);
            hint.innerText = wk ? `${wk.start} ~ ${wk.end}` : '--';
        };
        const pickers = {
            '学年': document.getElementById('yearRangePicker'),
            '月': document.getElementById('monthPicker'),
            '周': document.getElementById('weekPicker'),
            '自定义': customDateRange
        };
        const showPicker = (label) => {
            Object.entries(pickers).forEach(([name, el]) => {
                if (el) el.style.display = name === label ? 'flex' : 'none';
            });
            if (label === '周') updateWeekHint();
        };
        const timeBtns = timeSegment.querySelectorAll('.segment-btn');
        timeBtns.forEach(btn => {
            btn.onclick = () => {
                timeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                showPicker(btn.textContent.trim());
                syncScopeEcho();      // 档位变化即时回显时间范围（弹窗内设定，外部胶囊同步）
                refreshDashboard();   // 档位切换后重算周期模块
                document.dispatchEvent(new CustomEvent('st:scopechange'));
            };
        });
        // 自定义区间 / 月 / 周 / 学年 picker 变更：统计区间变化 → 重算周期模块
        ['customDateStart', 'customDateEnd', 'monthPickInput', 'weekPickInput', 'yearPickSelect'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.onchange = () => {
                if (id === 'weekPickInput') updateWeekHint();   // 周档内改周号时同步起止日期提示（原先只在切到周档时更新）
                syncScopeEcho();
                refreshDashboard();
                document.dispatchEvent(new CustomEvent('st:scopechange'));
            };
        });
        // 初始档位（默认"周"）同步显示对应日期控件，并把时间范围回显到胶囊与弹窗底栏
        const initBtn = timeSegment.querySelector('.segment-btn.active');
        if (initBtn) showPicker(initBtn.textContent.trim());
        syncScopeEcho();
    }

    // 学年下拉：只切换查询学年。班级范围恒取当前学年任教班级，不做年级-班级联动、不在页面呈现历史学年的年级班级
    const yearAuthSelect = document.getElementById('yearAuthSelect');
    if (yearAuthSelect) {
        yearAuthSelect.onchange = () => {
            const y = TEACHER_AUTH_YEARS.find(it => it.label === yearAuthSelect.value);
            if (!y) return;
            refreshDashboard();
            mainToast(`已切换至${y.label}，已按当前任教班级回查该学年数据`);
        };
    }

    // 主页签切换：学情汇总 / 知识点分析
    document.querySelectorAll('#subjectMainTabs .subject-main-tab').forEach(tab => {
        tab.onclick = () => switchMainTab(tab.dataset.mainTab);
    });

    // 图谱诊断标签切换
    document.querySelectorAll('#kgDiagTabs .kg-diag-tab').forEach(tab => {
        tab.onclick = () => switchKgDiagTab(tab.dataset.diag);
    });

    // 维度切换（chip 组事件委托，替代原 tabKp/tabAbility 行内标签；知识点 / 能力均为知识点类型，两维度功能一致）
    const dimChipGroup = document.getElementById('dimChipGroup');
    if (dimChipGroup) {
        dimChipGroup.onclick = (e) => {
            const chip = e.target.closest('.dim-chip');
            if (!chip) return;
            const key = chip.dataset.dim;
            if (!key || currentDimension === key) return;
            currentDimension = key;
            refreshDashboard();
        };
    }

    // 视图切换（树状 / 热力 / 表格 / 关联图谱）
    document.getElementById('btnTree').onclick = () => switchView('tree');
    document.getElementById('btnHeat').onclick = () => switchView('heat');
    document.getElementById('btnTable').onclick = () => switchView('table');
    document.getElementById('btnGraph').onclick = () => switchView('graph');

    // 层级 Tab
    El.kpTableTabs.querySelectorAll('span').forEach(tab => {
        tab.onclick = () => {
            currentTableMode = Number(tab.dataset.mode);
            El.kpTableTabs.querySelectorAll('span').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderTable(currentTableMode);
        };
    });

    // 统计卡片下钻（卡1 / 卡2 取消下钻：集合统计与单节点详情 / 过滤清单维度不统一）
    // 顽固薄弱卡下钻：高亮行并切到热力视图（与诊断区顽固名单同源）
    document.getElementById('cardSummary5').onclick = () => {
        setHeatFocus({ stubborn: true });   // 高亮当前维度全部顽固行并滚动定位（与诊断区顽固名单同源）
        switchView('heat');
    };
    // 共性错题卡下钻：切页签 → 滚动到共性错题清单 → 高亮脉冲提示落点
    document.getElementById('cardSummary3').onclick = () => {
        switchMainTab('analysis');
        const sec = document.getElementById('mistakeSection');
        sec.scrollIntoView({ behavior: 'smooth' });
        sec.classList.remove('pulse-flash');
        void sec.offsetWidth;   // 强制回流以重启动画
        sec.classList.add('pulse-flash');
    };
    // 共性错题清单：全选 / 单选 / 行操作（一期仅保留历史数据）
    document.getElementById('mistakeCheckAll').onchange = (e) => {
        mistakeSel = e.target.checked ? new Set(commonMistakes().map(m => m.id)) : new Set();
        renderCommonMistakes();
    };
    document.getElementById('mistakeListBody').onclick = (e) => {
        const ck = e.target.closest('.mistake-ck');
        if (ck) {
            if (ck.checked) mistakeSel.add(ck.dataset.id); else mistakeSel.delete(ck.dataset.id);
            const list = commonMistakes();
            const ckAll = document.getElementById('mistakeCheckAll');
            ckAll.checked = mistakeSel.size === list.length && list.length > 0;
            ckAll.indeterminate = mistakeSel.size > 0 && mistakeSel.size < list.length;
            updateMistakeSelInfo();
            return;
        }
        if (e.target.closest('[data-act="origin"]')) showProtoToast('打开原卷查看作答分布（原型演示）');
    };

    // 掌握程度
    document.getElementById('btnMasterySetup').onclick = openMasteryModal;
    document.getElementById('btnCancelMastery').onclick = closeMasteryModal;
    document.getElementById('closeMasteryIcon').onclick = closeMasteryModal;
    document.getElementById('btnConfirmMastery').onclick = confirmMastery;
    document.querySelectorAll('input[name="masteryLevel"]').forEach(radio => {
        radio.onchange = (e) => renderMasteryLevels(Number(e.target.value));
    });
    // 掌握程度权限：角色切换（原型演示） + 首屏权限态渲染
    const masteryRoleSelect = document.getElementById('masteryRoleSelect');
    if (masteryRoleSelect) {
        masteryRoleSelect.value = currentRoleKey;
        masteryRoleSelect.onchange = (e) => {
            currentRoleKey = e.target.value;
            syncMasteryPermissionUI();
        };
    }
    // 并发冲突：以我的修改为准（覆盖）/ 使用最新设置（放弃本次）
    const btnConflictOverwrite = document.getElementById('btnConflictOverwrite');
    if (btnConflictOverwrite) {
        btnConflictOverwrite.onclick = () => {
            const checked = document.querySelector('input[name="masteryLevel"]:checked');
            const levelCount = Number(checked ? checked.value : masteryState.levelCount);
            hideMasteryConflict();
            applyMasterySave(levelCount);
            closeMasteryModal();
        };
    }
    const btnConflictDiscard = document.getElementById('btnConflictDiscard');
    if (btnConflictDiscard) {
        btnConflictDiscard.onclick = () => {
            // 采用最新：丢弃本次选择，档位与区间回填为对方已保存的结果
            hideMasteryConflict();
            masteryLevelCount = masteryState.levelCount;
            masteryLevels = MASTERY_PRESETS[masteryLevelCount].map(l => ({ ...l }));
            document.querySelectorAll('input[name="masteryLevel"]').forEach(r => { r.checked = Number(r.value) === masteryState.levelCount; });
            renderMasteryLevels(masteryState.levelCount);
            closeMasteryModal();
        };
    }
    // 原型演示：模拟他人并发保存（上线删除）
    const btnSimulatePeerSave = document.getElementById('btnSimulatePeerSave');
    if (btnSimulatePeerSave) btnSimulatePeerSave.onclick = simulatePeerSave;
    syncMasteryPermissionUI();

    // 导出
    document.getElementById('btnExport').onclick = exportCurrentTable;
    document.getElementById('btnExportDetails').onclick = exportDetailsTable;

    // 详情视图
    document.getElementById('closeDetails').onclick = () => El.detailsView.classList.remove('show');
    document.querySelectorAll('#detailsTypeFilter span').forEach(span => {
        span.onclick = () => {
            currentDetailType = span.dataset.type;
            document.querySelectorAll('#detailsTypeFilter span').forEach(s => s.classList.remove('active'));
            span.classList.add('active');
            if (currentDetailItem) {
                renderDetailsTable(currentDetailItem);
                if (document.getElementById('btnDetailsChart').classList.contains('active')) renderDetailsChart(currentDetailItem);
            }
        };
    });
    document.getElementById('btnDetailsTable').onclick = () => {
        document.getElementById('btnDetailsTable').classList.add('active');
        document.getElementById('btnDetailsChart').classList.remove('active');
        El.detailsChartContainer.style.display = 'none';
        El.detailsTableWrapper.style.display = 'block';
    };
    document.getElementById('btnDetailsChart').onclick = () => {
        document.getElementById('btnDetailsChart').classList.add('active');
        document.getElementById('btnDetailsTable').classList.remove('active');
        El.detailsChartContainer.style.display = 'block';
        El.detailsTableWrapper.style.display = 'none';
        if (currentDetailItem) renderDetailsChart(currentDetailItem);
    };

    // F14：关联诊断抽屉 / 分目的加练抽屉（两抽屉互斥，Esc 关闭最上层）
    document.getElementById('relDiagClose').onclick = closeRelDiagDrawer;
    document.getElementById('relDiagGenDrill').onclick = () => { if (relDiagTarget) openDrillDrawer(relDiagTarget); };
    // 分目的加练抽屉顶部面包屑：返回上一层「前后序关联诊断」（同一目标点；学生追踪入口的个人视角上下文保留）
    document.getElementById('drillBackRelDiag').onclick = () => {
        if (drillTarget && kgIndex.byName[drillTarget]) openRelDiagDrawer(drillTarget, null, relDiagStudentCtx);
    };
    document.getElementById('drillClose').onclick = closeDrillDrawer;
    document.getElementById('drillCopy').onclick = (e) => copyDrillAdvice(e.currentTarget);
    document.getElementById('drillExport').onclick = exportDrillAdvice;
    [['relDiagOverlay', closeRelDiagDrawer], ['drillOverlay', closeDrillDrawer]].forEach(([id, fn]) => {
        const ov = document.getElementById(id);
        if (ov) ov.addEventListener('click', (e) => { if (e.target === ov) fn(); });
    });
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (document.getElementById('drillDrawer').classList.contains('open')) closeDrillDrawer();
        else if (document.getElementById('relDiagDrawer').classList.contains('open')) closeRelDiagDrawer();
    });

    // 全局 resize
    window.addEventListener('resize', () => {
        myTreeChart?.resize();
        myDetailsChart?.resize();
        periodTrendChart?.resize();
        causeStackChart?.resize();
        kgChart?.resize();
    });
}

/* ---------------- Init ---------------- */

// 状态判定说明浮层（学生列表标题旁问号）限高：CSS 的 max-height: 60vh 按整屏高度算，
// 而浮层从标题行下方展开，起点在页面中下部时仍会长出视口底部，把「需关注 = …」那行连同圆角一起裁掉。
// 改为按「标题行底部 → 视口底部」的实测距离限高，超出交给已有的 overflow-y: auto 内滚。
function bindWatchLegendFit() {
    const wrap = document.querySelector('.stu-watch-wrap');
    const legend = wrap && wrap.querySelector('.stu-watch-legend');
    if (!legend) return;
    const fit = () => {
        // 浮层的包含块不是 .stu-watch-wrap（它没有 position: relative），top: 100% 参照的是外层已定位祖先，
        // 所以不能拿 wrap 的底部当起点——直接用浮层自身 top 量，未展开（display: none）时退化为 wrap 底部估算。
        const box = legend.getBoundingClientRect();
        const top = box.height > 0 ? box.top : wrap.getBoundingClientRect().bottom + wrap.offsetHeight;
        const avail = window.innerHeight - top - 12;
        legend.style.maxHeight = Math.max(120, Math.round(avail)) + 'px';
    };
    wrap.addEventListener('mouseenter', fit);
    wrap.addEventListener('focusin', fit);
    window.addEventListener('resize', fit);
    // 滚动容器是 .content-body：scroll 不冒泡但在捕获阶段能被 document 收到；浮层未展开时 offsetParent 为 null，跳过
    document.addEventListener('scroll', () => { if (legend.offsetParent) fit(); }, { capture: true, passive: true });
}

function init() {
    applyRecentSourceDefault();   // 学情来源默认选中最近 20 份（作业 + 考试合计上限）
    kgBuildIndex();   // 证据索引提前构建：refreshDashboard 卡1 覆盖口径依赖 evidenceStateOf（幂等）
    bindEvents();
    bindWatchLegendFit();   // 状态判定说明浮层按视口剩余高度限高（否则底部被裁）
    renderModalList();        // 首屏即把底栏配额回显 / 置灰态 / 栏头半选态 / 已选计数渲染到位，不等到开弹窗才一致
    refreshDashboard();
    switchView('tree');       // 默认树状图
    renderCauseFindings();    // 错因关键发现（与维度无关，初始化一次）
    initKnowledgeGraph();     // 知识点关联图谱（echarts 延迟加载，内部自动重试）

    // 重型图表延后渲染，保证首屏速度
    setTimeout(() => {
        initTreeChart();
        initPeriodTrendChart();   // 周期趋势图
        initCauseChart();         // 错因结构堆叠图
        window.dispatchEvent(new Event('resize'));
        // 图表渲染引发的布局变化可能导致容器滚动，复位到首屏
        document.querySelector('.content-body').scrollTop = 0;
    }, 300);
}

init();

/* ============================================================
   学生追踪模块（sub-nav「学生追踪」tab）
   依据原型截图还原：左侧学生列表 + 作业表格 + 得分变化曲线
   ============================================================ */
(function () {
    'use strict';

    /* ---------------- 工具 ---------------- */
    const st$ = (id) => document.getElementById(id);
    const stEsc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const stFmtDiff = (v) => { const n = Math.round(v * 100) / 100; return n === 0 ? '0' : String(n); };

    let stToastTimer = null;
    function stToast(msg) {
        const t = st$('stToast');
        if (!t) return;
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(stToastTimer);
        stToastTimer = setTimeout(() => t.classList.remove('show'), 2200);
    }

    /* ---------------- 演示数据 ----------------
       注：ST_STUDENTS（学生名册）与 stSeed（稳定伪随机）已上移至顶层，
       供「学生状态判定引擎」与周期概览 KPI 卡共用，此处直接引用不再重复定义 */

    // 刘鸿锦 英语作业（截图精确数据：均分差 = 得分 - 班级平均分）
    const ST_HW_EN_LIU = [
        { subject: '英语', name: '3.21作文限时练', date: '2026-09-29 10:44:29', rank: 4, full: 40, score: 32, classAvg: 30.62, gradeAvg: 29.8 },
        { subject: '英语', name: '书面表达', date: '2026-09-28 11:11:26', rank: 1, full: 15, score: 12, classAvg: 12, gradeAvg: 11.4 }
    ];

    // 刘鸿锦 物理作业（学科切换演示数据）
    const ST_HW_PHY_LIU = [
        { subject: '物理', name: '机械能守恒定律 课时练', date: '2026-09-25 09:12:40', rank: 12, full: 100, score: 78, classAvg: 74.5, gradeAvg: 72.1 },
        { subject: '物理', name: '功和功率 随堂检测', date: '2026-09-18 15:02:11', rank: 23, full: 60, score: 45, classAvg: 47.8, gradeAvg: 46.2 },
        { subject: '物理', name: '重力势能 课时作业', date: '2026-09-11 10:35:00', rank: 8, full: 50, score: 42, classAvg: 38.9, gradeAvg: 37.5 }
    ];

    // 考试分析数据（依据原型截图还原）
    // 学科页签序列（截图：总分/语文/数学/英语/物理/化学/生物/政治/历史/物化生/文科综合-1）
    const ST_EXAM_SUBJECTS = ['总分', '语文', '数学', '英语', '物理', '化学', '生物', '政治', '历史', '物化生', '文科综合-1'];
    // 历次考试时间轴（截图 8 个日期）
    const ST_EXAM_DATES = ['2025-10-13', '2025-11-05', '2025-12-16', '2025-12-31', '2026-03-05', '2026-03-25', '2026-05-25', '2026-08-24'];
    const ST_EXAM_NAMES = ['月考（一）', '期中考试', '周测（12月）', '月考（二）', '开学摸底考', '月考（三）', '期中考试（下）', '暑期返校考'];

    // 刘鸿锦考试数据（按截图精确复刻：95/D · 95/95 · 95/95 · 1/1 · T 分数 50）
    const ST_EXAM_HUB_LIU = {
        latest: {
            name: '0924测试1', trend: 'up', trendLabel: '连续上升',
            score: 95, grade: 'D',
            classAvg: 95, gradeAvg: 95,
            classMax: 95, gradeMax: 95,
            classRank: 1, gradeRank: 1,
            tScore: 50
        },
        subjects: [
            { name: '总分', score: 95, classAvg: 95, classMax: 95, classMin: 95, classMedian: 95 },
            { name: '英语', score: 95, classAvg: 95, classMax: 95, classMin: 95, classMedian: 95 }
        ],
        history: {
            '总分': { scores: [62, 71, 58, 75, 68, 80, 74, 95], classRanks: [28, 22, 30, 19, 24, 15, 18, 1], gradeRanks: [130, 112, 141, 96, 118, 84, 95, 6] },
            '英语': { scores: [55, 66, 60, 70, 65, 76, 71, 92], classRanks: [31, 25, 27, 21, 23, 14, 17, 2], gradeRanks: [150, 121, 133, 104, 115, 80, 90, 11] }
        }
    };

    // 为任意学生生成稳定的考试分析演示数据
    function stGenExamHub(student) {
        if (student.id === 40313) return ST_EXAM_HUB_LIU;
        const extra = ['数学', '物理', '化学'][Math.floor(stSeed(student.id * 5) * 3)];
        const history = {};
        const mkScores = (off) => {
            const arr = [];
            let v = 55 + stSeed(student.id + off) * 25;
            for (let i = 0; i < ST_EXAM_DATES.length; i++) {
                v = Math.max(40, Math.min(98, v + (stSeed(student.id * 3 + i * 7 + off) - 0.45) * 18));
                arr.push(Math.round(v));
            }
            return arr;
        };
        const mkRanks = (off, max) => ST_EXAM_DATES.map((_, i) => 1 + Math.floor(stSeed(student.id * 7 + i * 11 + off) * max));
        ['总分', '英语', extra].forEach((sub, idx) => {
            history[sub] = { scores: mkScores(idx + 1), classRanks: mkRanks(idx + 21, 44), gradeRanks: mkRanks(idx + 41, 200) };
        });
        const lastScore = history['总分'].scores[7];
        const prev = history['总分'].scores.slice(0, 7);
        const trend = (lastScore > prev[6] && prev[6] >= prev[5]) ? 'up' : ((lastScore < prev[6] && prev[6] <= prev[5]) ? 'down' : 'flat');
        const classAvg = Math.round(60 + stSeed(student.id * 13) * 30);
        return {
            latest: {
                name: '0924测试1',
                trend,
                trendLabel: trend === 'up' ? '连续上升' : (trend === 'down' ? '连续下降' : '波动变化'),
                score: lastScore,
                grade: lastScore >= 85 ? 'A' : (lastScore >= 70 ? 'B' : (lastScore >= 55 ? 'C' : 'D')),
                classAvg,
                gradeAvg: Math.max(40, classAvg - 3),
                classMax: 98, gradeMax: 100,
                classRank: history['总分'].classRanks[7],
                gradeRank: history['总分'].gradeRanks[7],
                tScore: Math.round(50 + (lastScore - classAvg) * 0.8)
            },
            subjects: ['总分', '英语', extra].map((sub) => ({
                name: sub,
                score: history[sub].scores[7],
                classAvg: Math.round(60 + stSeed(student.id * 17 + sub.length) * 30),
                classMax: 98, classMin: 35, classMedian: 65
            })),
            history
        };
    }

    // 刘鸿锦 错题本
    const ST_MISTAKES_LIU = [
        { subject: '英语', source: '书面表达', date: '2026-09-28', stem: '书面表达（建议信）：开头段未点明写信目的，第二段建议要点缺少衔接词，句式单一。', kps: ['应用文写作', '衔接与连贯'], rate: 60, wrongCnt: '得分 12/15' },
        { subject: '英语', source: '3.21作文限时练', date: '2026-09-29', stem: '读后续写：情节推进与前文伏笔衔接不足，动作描写链条断裂，结尾升华突兀。', kps: ['读后续写', '细节描写'], rate: 70, wrongCnt: '得分 32/40' },
        { subject: '物理', source: '机械能守恒定律 课时练', date: '2026-09-25', stem: '第 7 题：链条/圆弧轨道机械能守恒问题，漏算重力势能参考面导致方程列式错误。', kps: ['机械能守恒定律', '能量守恒思想'], rate: 55, wrongCnt: '错 3 空' },
        { subject: '物理', source: '功和功率 随堂检测', date: '2026-09-18', stem: '第 4 题：机车以额定功率启动的加速度求解，误将匀加速阶段公式用于变加速阶段。', kps: ['功率', '牛顿第二定律'], rate: 40, wrongCnt: '错 5 空' }
    ];

    const ST_HW_POOL = {
        '英语': ['书面表达', '3.21作文限时练', 'Unit 1 词汇检测', '阅读理解限时练', '语法填空专项'],
        '物理': ['机械能守恒定律 课时练', '功和功率 随堂检测', '重力势能 课时作业', '牛顿运动定律 章末练习']
    };
    const ST_PAGE_SIZE = 10;

    // 为任意学生生成稳定的演示作业记录
    function stGenHomework(student, subject) {
        if (student.id === 40313) return subject === '英语' ? ST_HW_EN_LIU : ST_HW_PHY_LIU;
        const pool = ST_HW_POOL[subject];
        const cnt = 2 + Math.floor(stSeed(student.id + (subject === '英语' ? 1 : 2)) * 3); // 2~4 条
        const list = [];
        for (let i = 0; i < cnt; i++) {
            const r1 = stSeed(student.id * 7 + i * 13 + (subject === '英语' ? 3 : 5));
            const r2 = stSeed(student.id * 11 + i * 29 + (subject === '英语' ? 7 : 9));
            const full = subject === '英语' ? [15, 40][i % 2] : [50, 60, 100][i % 3];
            const score = Math.max(1, Math.round(full * (0.55 + r1 * 0.4)));
            const classAvg = Math.round(full * (0.6 + r2 * 0.2) * 100) / 100;
            const gradeAvg = Math.round((classAvg - 1.2 + r1 * 2.4) * 100) / 100;
            const day = 25 - i * 7 - Math.floor(r2 * 4);
            list.push({
                subject, name: pool[i % pool.length],
                date: '2026-09-' + (day < 10 ? '0' + day : day) + ' ' + (8 + i) + ':' + (10 + Math.floor(r1 * 40)) + ':' + (10 + Math.floor(r2 * 40)),
                rank: 1 + Math.floor(r2 * 40), full, score, classAvg, gradeAvg
            });
        }
        return list;
    }

    function stGenMistakes(student) {
        if (student.id === 40313) return ST_MISTAKES_LIU;
        const out = [];
        for (let i = 0; i < 4; i++) {
            const r = stSeed(student.id * 13 + i * 31);
            out.push({
                subject: i % 2 === 0 ? '英语' : '物理',
                source: ST_HW_POOL[i % 2 === 0 ? '英语' : '物理'][i % 3],
                date: '2026-09-' + (26 - i * 3),
                stem: '演示错题题干：本题考查' + (i % 2 === 0 ? '英语写作篇章结构' : '物理基本规律应用') + '，学生作答在关键步骤出现偏差，失分集中于第 ' + (i + 1) + ' 问。',
                kps: ['演示知识点A', '演示知识点B'],
                rate: 30 + Math.floor(r * 45), wrongCnt: '错 ' + (1 + Math.floor(r * 3)) + ' 空'
            });
        }
        return out;
    }


    /* ---------------- 学生学情面板（学科学情-【学生学情】页签） ---------------- */

    // 学情分布等级（对齐原型截图：优秀/良好/合格/待合格/未学习）
    const ST_STU_LEVELS = ['优秀', '良好', '合格', '待合格', '未学习'];
    const ST_STU_LEVEL_CLS = { '优秀': 'stu-lv-good', '良好': 'stu-lv-fine', '合格': 'stu-lv-pass', '待合格': 'stu-lv-weak', '未学习': 'stu-lv-none', '—': 'stu-lv-none' };
    const ST_STU_PAGE_SIZE = 10;
    // 排序：默认平均得分率降序；未提交次数 / 提交率 / 平均得分率三列表头可切换（见 stRenderStuSortHead）
    const stStuState = { level: 'all', search: '', page: 1, sort: { key: 'avgRate', dir: 'desc' } };
    let stuDistChart = null;

    // 等级阈值（教师可改，localStorage 持久化）：只决定「学情分布」列与左侧分布图 / 筛选按钮，
    // 不参与状态徽章判定（六态规则见 PRD XK-10）——绝对等级与相对状态必须各走各的
    const ST_STU_LEVEL_CFG_KEY = 'stStuLevelCfg';
    const ST_STU_LEVEL_CFG_DEFAULT = { excellent: 85, good: 70, pass: 60 };
    const stStuLevelCfg = (function () {
        const c = { excellent: 85, good: 70, pass: 60 };
        try {
            const raw = window.localStorage.getItem(ST_STU_LEVEL_CFG_KEY);
            const o = raw ? JSON.parse(raw) : null;
            // 只接受合法配置，否则回退默认（避免手工改坏 localStorage 后整页等级错乱）
            if (o && o.excellent > o.good && o.good > o.pass && o.pass >= 1 && o.excellent <= 100) {
                c.excellent = Number(o.excellent); c.good = Number(o.good); c.pass = Number(o.pass);
            }
        } catch (e) { /* 隐私模式 / 损坏值：静默回退默认阈值 */ }
        return c;
    })();

    // 等级判定唯一入口：分布图 / 筛选按钮 / 表格徽章 / 导出四处都读这一份，避免各自算
    // cfg 可缺省（默认取全局 stStuLevelCfg）；传入临时阈值时只做单次判定，不写回全局
    function stStuLevelOf(avgRate, allMissed, cfg) {
        if (allMissed) return '未学习';
        if (avgRate === null) return '—';
        const c = cfg || stStuLevelCfg;
        if (avgRate >= c.excellent) return '优秀';
        if (avgRate >= c.good) return '良好';
        if (avgRate >= c.pass) return '合格';
        return '待合格';
    }

    // 学生作业画像：提交口径与状态判定同源（直接取状态引擎的 assigned / missed / submitRate / avgRate）
    // 不再用独立伪随机生成「未提交次数」：避免与未交提醒、未学习两个口径互相矛盾
    // 等级不再取引擎的 distLevel（那是写死 85/70/60 算的），改为按教师可配阈值实时判定
    function stProfile(s) {
        const st = ST_STATUS_BY_ID[s.id];
        return {
            assigned: st.assigned, missed: st.missed, submitRate: st.submitRate, avgRate: st.avgRate,
            level: stStuLevelOf(st.avgRate, st.allMissed),
            validN: st.validN, thinLevel: st.thinLevel
        };
    }

    function stStuCounts() {
        const counts = {};
        ST_STU_LEVELS.forEach(l => counts[l] = 0);
        ST_STUDENTS.forEach(s => { const p = stProfile(s); counts[p.level] = (counts[p.level] || 0) + 1; });
        return counts;
    }

    function stStuRowsFiltered() {
        const kw = stStuState.search.trim().toLowerCase();
        let rows = ST_STUDENTS.map(s => ({ s, p: stProfile(s) }));
        if (stStuState.level === 'watch') rows = rows.filter(r => WATCH_FOCUS_ID_SET.has(r.s.id));
        else if (stStuState.level !== 'all') rows = rows.filter(r => r.p.level === stStuState.level);
        if (kw) rows = rows.filter(r => r.s.name.toLowerCase().indexOf(kw) >= 0 || String(r.s.id).indexOf(kw) >= 0);
        // 排序（表头三列可切换；同值时以平均得分率降序兜底，保证翻页顺序稳定）
        const sk = stStuState.sort.key;
        const sign = stStuState.sort.dir === 'asc' ? 1 : -1;
        // 未知值始终排在最后，不按 0 分参与升降序；同为主排序值时再按平均得分率降序兜底
        const nullLast = (a, b) => a === null || b === null ? (a === b ? 0 : a === null ? 1 : -1) : null;
        rows.sort((a, b) => {
            const primaryNull = nullLast(a.p[sk], b.p[sk]);
            if (primaryNull !== null) return primaryNull;
            const d = (a.p[sk] - b.p[sk]) * sign;
            if (d !== 0) return d;
            const fallbackNull = nullLast(a.p.avgRate, b.p.avgRate);
            return fallbackNull !== null ? fallbackNull : b.p.avgRate - a.p.avgRate;
        });
        return rows;
    }

    // 等级口径说明（由当前阈值生成，与分布图 / 筛选计数 / 表格徽章同源；未学习 = 当前范围内有任务且全部未交）
    function stStuLevelHints() {
        const c = stStuLevelCfg;
        return {
            '优秀': '得分率 ≥' + c.excellent + '%',
            '良好': '得分率 ' + c.good + '~' + c.excellent + '%',
            '合格': '得分率 ' + c.pass + '~' + c.good + '%',
            '待合格': '得分率 &lt;' + c.pass + '%',
            '未学习': '区间内均未提交'
        };
    }

    // 左侧等级筛选按钮（全部学生/优秀/良好/合格/待合格/未学习 + 人数；等级按钮附口径说明）
    function stRenderStuLevelBtns() {
        const counts = stStuCounts();
        const hints = stStuLevelHints();
        stRenderStuLevelTip();   // 问号浮层与按钮口径同源刷新，避免改阈值后两处文案打架
        // 「需关注」与周期概览 KPI 卡名单同源（状态引擎 WATCH_FOCUS_ID_SET：未交提醒 ∪ 下滑 ∪ 持续落后）
        const items = [
            { key: 'all', label: '全部学生', n: ST_STUDENTS.length },
            { key: 'watch', label: '需关注', hint: '未交 / 下滑 / 持续落后', n: WATCH_FOCUS_ID_SET.size, watch: true }
        ].concat(ST_STU_LEVELS.map(l => ({ key: l, label: l, hint: hints[l] || '', n: counts[l] || 0 })));
        st$('stuLevelBtns').innerHTML = items.map(it =>
            '<button type="button" class="stu-level-btn' + (it.watch ? ' stu-level-watch' : '') + (stStuState.level === it.key ? ' active' : '') + '" data-level="' + it.key + '">' +
            '<span class="stu-level-name">' + it.label + (it.hint ? ' <span class="stu-level-hint">' + it.hint + '</span>' : '') + '</span>' +
            '<span class="stu-level-n">' + it.n + '</span>人</button>').join('');
    }

    // 等级柱色（与标题问号气泡 · 等级徽章同源配色）
    const ST_STU_LEVEL_COLORS = { '优秀': '#10b981', '良好': '#3b82f6', '合格': '#d9822b', '待合格': '#ef4444', '未学习': '#64748b' };

    // 左侧分布柱状图：各等级学生数（柱顶标人数，悬浮显示人数与占比；y 轴按人数自适应）
    function stRenderStuDist() {
        const dom = st$('stuDistChart');
        if (!dom || dom.offsetWidth === 0) return;   // 页签隐藏期间跳过，切页签时补渲染
        if (!window.echarts) { setTimeout(stRenderStuDist, 500); return; }
        if (!stuDistChart) stuDistChart = echarts.getInstanceByDom(dom) || echarts.init(dom);
        const counts = stStuCounts();
        const values = ST_STU_LEVELS.map(l => counts[l] || 0);
        const total = Math.max(1, values.reduce((a, b) => a + b, 0));
        const max = Math.max(3, Math.max.apply(null, values) + 1);
        stuDistChart.setOption({
            tooltip: {
                trigger: 'item',
                confine: true,
                formatter: p => `${p.name}：<b>${p.value}</b> 人（${Math.round(p.value / total * 100)}%）`
            },
            grid: { left: 28, right: 10, top: 24, bottom: 22 },
            xAxis: {
                type: 'category',
                data: ST_STU_LEVELS,
                axisTick: { show: false },
                axisLine: { lineStyle: { color: '#e2e8f0' } },
                axisLabel: { color: '#64748b', fontSize: 10, interval: 0 }
            },
            yAxis: {
                type: 'value',
                min: 0,
                max,
                minInterval: 1,
                axisLabel: { color: '#94a3b8', fontSize: 10 },
                splitLine: { lineStyle: { color: '#eef2f7' } }
            },
            series: [{
                type: 'bar',
                barWidth: 20,
                label: { show: true, position: 'top', fontSize: 11, fontWeight: 700, color: '#334155' },
                data: ST_STU_LEVELS.map((l, i) => ({
                    value: values[i],
                    itemStyle: { color: ST_STU_LEVEL_COLORS[l], borderRadius: [5, 5, 0, 0] }
                }))
            }]
        }, true);
    }

    // 学生列表表格：标记/姓名/学号/未提交次数/提交率/平均得分率/学情分布/操作
    function stRenderStuTable() {
        const rows = stStuRowsFiltered();
        const pages = Math.max(1, Math.ceil(rows.length / ST_STU_PAGE_SIZE));
        if (stStuState.page > pages) stStuState.page = 1;
        const slice = rows.slice((stStuState.page - 1) * ST_STU_PAGE_SIZE, stStuState.page * ST_STU_PAGE_SIZE);

        st$('stuTableBody').innerHTML = slice.length ? slice.map((r) => {
            const s = r.s, p = r.p;
            const rateCls = p.submitRate !== null && p.submitRate < stStuLevelCfg.pass ? ' stu-num-danger' : '';
            const avgCls = p.avgRate !== null && p.avgRate < stStuLevelCfg.pass ? ' stu-num-danger' : '';
            const thinLevel = p.thinLevel && p.validN > 0 && p.level !== '—';
            const levelTitle = p.level === '—' ? '当前范围内无有效任务，不判定等级'
                : thinLevel ? '有效任务仅 ' + p.validN + ' 次（不足 2 次），等级仅供参考' : '';
            const st = ST_STATUS_BY_ID[s.id];
            const watchTag = (st && st.key !== 'flat')
                ? '<span class="stu-watch-tag ' + st.cls + '">' + st.label +
                    '<span class="stu-watch-tip">' + stEsc(st.reason) + '</span>'
                : '';
            return '<tr>' +
                '<td class="stu-col-star"><i class="' + (s.starred ? 'fas' : 'far') + ' fa-star stu-star-btn' + (s.starred ? ' starred' : '') + '" data-star="' + s.id + '" title="' + (s.starred ? '取消关注' : '关注学生') + '"></i></td>' +
                '<td class="stu-th-name"><span class="st-name-link" data-gostudent="' + s.id + '">' + stEsc(s.name) + '</span>' + watchTag + '</td>' +
                '<td class="stu-th-id">' + stEsc(String(s.id)) + '</td>' +
                '<td class="stu-num">' + (p.missed > 0
                    ? '<span class="stu-missed-link" data-missed="' + s.id + '" title="查看未提交任务清单">' + p.missed + '</span>'
                    : '—') + '</td>' +
                '<td class="stu-num' + rateCls + '">' + (p.submitRate === null ? '—' : p.submitRate.toFixed(2)) + '</td>' +
                '<td class="stu-num' + avgCls + '">' + (p.avgRate === null ? '—' : p.avgRate.toFixed(1)) + '</td>' +
                '<td><span class="stu-level-badge ' + (ST_STU_LEVEL_CLS[p.level] || '') + (thinLevel ? ' stu-lv-thin' : '') + '"' +
                    (levelTitle ? ' title="' + levelTitle + '"' : '') + '>' +
                    stEsc(p.level) + '</span></td>' +
                '<td><span class="st-op-link" data-gostudent="' + s.id + '">详情</span></td>' +
                '</tr>';
        }).join('') : '<tr><td colspan="8"><div class="st-empty">当前筛选条件下暂无学生</div></td></tr>';

        st$('stuListTitle').textContent = '学生列表 (' + rows.length + '人)';

        let pg = '<span class="st-page-arrow' + (stStuState.page <= 1 ? ' disabled' : '') + '" data-pg="prev"><i class="fas fa-angle-left"></i></span>';
        for (let p = 1; p <= pages; p++) {
            pg += '<span class="st-page-num' + (p === stStuState.page ? ' active' : '') + '" data-pg="' + p + '">' + p + '</span>';
        }
        pg += '<span class="st-page-arrow' + (stStuState.page >= pages ? ' disabled' : '') + '" data-pg="next"><i class="fas fa-angle-right"></i></span>';
        st$('stuPagination').innerHTML = pg;
        stRenderStuSortHead();
    }

    /* ---- 学生学情：排序箭头 / 等级阈值设置 / 未提交下钻 / 导出 ---- */

    // 表头排序态回写：只在当前排序列显示升/降箭头，其余列保持 fa-sort 灰态
    function stRenderStuSortHead() {
        const table = st$('stuTable');
        if (!table) return;
        table.querySelectorAll('th.stu-th-sort').forEach((th) => {
            const on = th.dataset.sort === stStuState.sort.key;
            th.classList.toggle('active', on);
            const ico = th.querySelector('i');
            if (ico) ico.className = 'fas ' + (on ? (stStuState.sort.dir === 'asc' ? 'fa-sort-up' : 'fa-sort-down') : 'fa-sort');
        });
    }

    // 等级口径浮层（左图标题的小问号）：正文由当前阈值实时生成，改阈值后自动同步
    function stRenderStuLevelTip() {
        const tip = st$('stuLevelTip');
        if (!tip) return;
        const c = stStuLevelCfg;
        const row = (color, name, text) => '<span class="stu-help-row"><i class="stu-help-dot" style="background:' + color + ';"></i><b>' + name + '</b>' + text + '</span>';
        tip.innerHTML =
            '<b class="stu-help-tip-title">等级划分说明<span class="stu-help-tip-cfg">可点「等级设置」调整</span></b>' +
            row('var(--success)', '优秀', '平均得分率 ≥ ' + c.excellent + '%') +
            row('var(--primary)', '良好', c.good + '% ≤ 平均得分率 < ' + c.excellent + '%') +
            row('#d9822b', '合格', c.pass + '% ≤ 平均得分率 < ' + c.good + '%') +
            row('var(--danger)', '待合格', '平均得分率 < ' + c.pass + '%') +
            row('var(--text-muted)', '未学习', '统计范围内有任务但一次都没交（与徽章「未交提醒」是两套口径：这里只看提交，徽章还看趋势与相对位置）') +
            '<span class="stu-help-note">平均得分率：当前统计范围内已提交有效任务得分率的算术平均值（作业与考试同时纳入），起止日期均包含。无有效任务且并非全部未交时，平均得分率与等级显示「—」，不进入五档分布；无任务时提交率也显示「—」。</span>';
    }

    // 读弹窗里的三个分界值：必须满足 优秀 > 良好 > 合格 且在 1~100 内，否则拒绝应用（宁可不改也不能把等级算坏）
    // 四档区间首尾相接，三个分界值就是「优秀下限 = 良好上限」「良好下限 = 合格上限」「合格下限 = 待合格上限」
    function stStuReadCfgInputs() {
        const out = {};
        ['excellent', 'good', 'pass'].forEach((k) => {
            const el = st$('stuCfg' + k);
            out[k] = el ? Number(el.value) : NaN;
        });
        if (isNaN(out.excellent) || isNaN(out.good) || isNaN(out.pass)) return { ok: false, msg: '三个分界值都必须是数字', cfg: out };
        if (!(out.excellent > out.good && out.good > out.pass)) {
            return { ok: false, msg: '分界值必须严格递增（待合格上限 ' + out.pass + '% < 合格上限 ' + out.good + '% < 优秀下限 ' + out.excellent + '%），当前顺序不满足，相邻两档已交叉', cfg: out };
        }
        if (out.pass < 1 || out.excellent > 100) return { ok: false, msg: '分界值需落在 1 ~ 100 之间', cfg: out };
        return { ok: true, msg: '', cfg: out };
    }

    // 相邻档共用分界值：同一 data-cfg 的输入框（主控 + 镜像）写同一个数，改任一端另一端立即同步
    function stStuSyncCfg(key, srcEl) {
        const body = st$('stModalBody');
        if (!body || !key) return;
        const boxes = body.querySelectorAll('[data-cfg="' + key + '"]');
        if (!boxes.length) return;
        const src = srcEl || boxes[0];
        const raw = src.value;
        if (raw === '' || isNaN(Number(raw))) return;   // 输入中间态（空格 / 半个数）不同步，交给校验行提示
        Array.prototype.forEach.call(boxes, (b) => { if (b !== src) b.value = raw; });
    }

    // 实时校验：只把不合法原因写到弹窗底部错误行（不写回全局，点「应用」才生效）
    function stStuCheckCfg() {
        const err = st$('stuCfgErr');
        if (!err) return;
        const r = stStuReadCfgInputs();
        err.textContent = r.ok ? '' : r.msg;
    }

    function stStuOpenCfg() {
        const c = stStuLevelCfg;
        // 弹窗按「四档区间」展示：相邻两档首尾相接、共用同一个分界值（同一 data-cfg → 改任一端两端同步），
        // 首尾两个端点固定（优秀上限 100 / 待合格下限 0），区间就不会出现遗漏或交叉。
        // 三个可写入的分界值仍是 stStuLevelCfg 的 excellent / good / pass，判定入口与存储结构不变。
        const dot = (lvl) => '<i style="background:' + (ST_STU_LEVEL_COLORS[lvl] || 'var(--text-muted)') + ';"></i>';
        const input = (id, cfgKey, val, extra) =>
            '<input type="number" id="' + id + '"' + (cfgKey ? ' data-cfg="' + cfgKey + '"' : '') +
            ' min="1" max="100" step="0.5" value="' + val + '"' + (extra || '') + '>';
        const fixed = (id, val) => '<input type="number" id="' + id + '" value="' + val + '" readonly class="stu-cfg-bound" title="区间固定端点，不可修改">';
        const mirror = (id, cfgKey, val, tip) => input(id, cfgKey, val, ' class="stu-cfg-mirror" title="' + tip + '"');
        const row = (lvl, loHtml, hiHtml) =>
            '<div class="stu-cfg-range">' +
            '<span class="stu-cfg-range-name">' + dot(lvl) + lvl + '</span>' +
            '<span class="stu-cfg-range-inputs">' + loHtml + '<span class="stu-cfg-tilde">~</span>' + hiHtml + '</span>' +
            '<span class="stu-cfg-unit">%</span>' +
            '</div>';
        stOpenModal('学情分布 · 等级设置',
            row('优秀', input('stuCfgexcellent', 'excellent', c.excellent), fixed('stuCfgTopHi', 100)) +
            row('良好', input('stuCfggood', 'good', c.good), mirror('stuCfggoodHi', 'excellent', c.excellent, '与「优秀」共用分界值：改这里等于改优秀下限')) +
            row('合格', input('stuCfgpass', 'pass', c.pass), mirror('stuCfgpassHi', 'good', c.good, '与「良好」共用分界值：改这里等于改良好下限')) +
            row('待合格', fixed('stuCfgBottomLo', 0), mirror('stuCfgBottomHi', 'pass', c.pass, '与「合格」共用分界值：改这里等于改合格下限')) +
            '<div class="stu-cfg-tip" id="stuCfgErr"></div>' +
            '<div class="st-mb-op-row">' +
            '<button class="st-mb-btn ghost" data-cfg-reset="1">恢复默认 85 / 70 / 60</button>' +
            '<button class="st-mb-btn primary" data-cfg-apply="1">应用</button>' +
            '</div>');
        stStuCheckCfg();
    }

    function stStuApplyCfg() {
        const r = stStuReadCfgInputs();
        if (!r.ok) {
            const err = st$('stuCfgErr');
            if (err) err.textContent = r.msg;
            return;
        }
        stStuLevelCfg.excellent = r.cfg.excellent;
        stStuLevelCfg.good = r.cfg.good;
        stStuLevelCfg.pass = r.cfg.pass;
        try { window.localStorage.setItem(ST_STU_LEVEL_CFG_KEY, JSON.stringify(stStuLevelCfg)); } catch (e) { /* 存不下不影响当次生效 */ }
        stCloseModal();
        stRenderStuLevelBtns();   // 内部会同步问号浮层
        stRenderStuDist();
        stRenderStuTable();
        stToast('等级阈值已更新：优秀 ≥ ' + stStuLevelCfg.excellent + '% · 良好 ≥ ' + stStuLevelCfg.good + '% · 合格 ≥ ' + stStuLevelCfg.pass + '%');
    }

    function stStuResetCfg() {
        ['excellent', 'good', 'pass'].forEach((k) => {
            const el = st$('stuCfg' + k);
            if (el) el.value = ST_STU_LEVEL_CFG_DEFAULT[k];
            stStuSyncCfg(k);   // 恢复默认时相邻档的镜像框同步回同一分界值
        });
        stStuCheckCfg();
    }

    // 未提交次数下钻：只列未交 / 缺考的任务（「未提交」≠「得 0 分」，不进平均得分率）
    function stStuOpenMissed(id) {
        const s = ST_STUDENTS.find((x) => x.id === id);
        const st = ST_STATUS_BY_ID[id];
        if (!s || !st) return;
        const miss = st.tasks.filter((t) => t.missed).slice().reverse();   // 任务序列最新在前，反转成时间正序
        const rows = miss.map((t) =>
            '<tr><td class="stu-mb-name">' + stEsc(t.name) + '</td>' +
            '<td>' + stEsc(t.type) + '</td>' +
            '<td>' + stEsc(t.date) + '</td>' +
            '<td>' + t.full + ' 分</td>' +
            '<td>' + t.classAvg + ' 分</td>' +
            '<td><span class="stu-mb-miss">未提交</span></td></tr>').join('');
        stOpenModal('未提交明细 · ' + s.name,
            '<div class="st-mb-meta">' +
            '<span>学生：<b>' + stEsc(s.name) + '（' + s.id + '）</b></span>' +
            '<span>未提交：<b>' + st.missed + ' / ' + st.assigned + ' 次</b></span>' +
            '<span>提交率：<b>' + st.submitRate.toFixed(2) + '%</b></span>' +
            '<span>统计范围：<b>' + stScopeText() + '</b></span>' +
            '<span>状态：<b>未交提醒</b>（当前范围内有未交即触发）</span>' +
            '</div>' +
            '<div class="st-mb-section-title">未提交任务清单</div>' +
            '<table class="stu-mb-table"><thead><tr><th>任务名称</th><th>类型</th><th>日期</th><th>满分</th><th>班级均分</th><th>状态</th></tr></thead><tbody>' + rows + '</tbody></table>' +
            '<div class="st-mb-op-row"><button class="st-mb-btn ghost" data-st-close="1">关闭</button>' +
            '<button class="st-mb-btn primary" data-stu-jump="' + s.id + '">进入学生详情</button></div>');
    }

    // 导出：当前筛选 + 当前排序的全体行（不只当前页），列与页面一一对应，供线下复核 / 交差
    function stStuExport() {
        const rows = stStuRowsFiltered();
        if (!rows.length) { stToast('当前筛选条件下没有可导出的学生'); return; }
        const csv = [['学生姓名', '学号', '学情状态', '已关注', '未提交次数', '任务总数', '提交率(%)', '平均得分率(%)', '等级']];
        rows.forEach((r) => {
            const st = ST_STATUS_BY_ID[r.s.id] || {};
            csv.push([
                r.s.name, r.s.id, st.label || '平稳', r.s.starred ? '是' : '',
                r.p.missed, r.p.assigned,
                r.p.submitRate === null ? '—' : r.p.submitRate.toFixed(2),
                r.p.avgRate === null ? '—' : r.p.avgRate.toFixed(1), r.p.level
            ]);
        });
        const lv = stStuState.level === 'all' ? '全部学生' : (stStuState.level === 'watch' ? '需关注' : stStuState.level);
        const d = new Date();
        const pad = (n) => ('0' + n).slice(-2);
        stExportCsv('学生学情-' + lv + '-' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '.csv', csv);
    }

    /* ---------------- 下钻：学科学情筛选条件 → 学生追踪（新标签页） ----------------
       学生学情列表是班级层「一处筛选、两处统计」的产物：教师先在筛选栏选定班级与学情来源，
       点学生下钻时若学生追踪仍用自己的一套默认（无班级标识、学科/时间/勾选各记一份），
       就会出现「列表按高二1班·数学·近 20 份算，进来变成高二·英语·本周 2 份」的口径断裂。
       跳转分两步走，两步读同一份快照（stReadSubjectScope）：
         A. 发起页：读筛选栏 → 序列化进 URL（班级/年级/学科/档位/取值/已排除日期）→ window.open 新标签页；
         B. 目标页：解析 URL → stApplyScope 写回 → 直接以「学生追踪-知识点分析」为初始视图。
       勾选不按任务名映射（两套任务池不同：ModalData 是班级层演示池、ST_KP_TASKS 是学生追踪池），
       而按日期：班级层某日期已无任何纳入任务 → 学生追踪同日任务同步取消勾选。 */

    // 只读快照：主模块筛选栏当前条件（不改任何状态；发起页与目标页共用同一结构）
    function stReadSubjectScope() {
        const val = (id) => { const el = document.getElementById(id); return el ? el.value : ''; };
        const scope = { classLabel: '', grade: '', subject: '', time: { mode: '' }, offDates: [] };

        // 1) 班级：与学科学情筛选栏同源（年级 + 班级，「全部班级」时带全称）
        if (typeof cascadeState !== 'undefined' && cascadeState) {
            scope.classLabel = cascadeState.class === '全部班级'
                ? cascadeState.grade + ' · 全部班级'
                : cascadeState.grade + cascadeState.class;
            scope.grade = cascadeState.grade;
        }

        // 2) 学科
        scope.subject = val('subjectSelect');

        // 3) 时间档位与取值（主模块弹窗控件的值在关闭态也常驻 DOM）
        const active = document.querySelector('#timeSegment .segment-btn.active');
        const modeMap = { '学年': 'year', '月': 'month', '周': 'week', '自定义': 'custom' };
        const mode = active ? modeMap[active.textContent.trim()] : '';
        if (mode) {
            scope.time.mode = mode;
            if (mode === 'month') scope.time.month = val('monthPickInput');
            if (mode === 'week') scope.time.week = val('weekPickInput');
            if (mode === 'year') scope.time.year = val('yearPickSelect');
            if (mode === 'custom') { scope.time.customFrom = val('customDateStart'); scope.time.customTo = val('customDateEnd'); }
        }

        // 4) 已排除日期：班级层该日期所有任务都未勾选 → 交给学生追踪取消同日任务
        if (typeof ModalData !== 'undefined' && ModalData) {
            const byDate = {};
            (ModalData.assignments || []).concat(ModalData.exams || []).forEach((item) => {
                const rec = byDate[item.date] || (byDate[item.date] = { on: 0 });
                if (item.checked) rec.on += 1;
            });
            Object.keys(byDate).forEach((d) => { if (!byDate[d].on) scope.offDates.push(d); });
        }
        return scope;
    }

    /* ---- 学科切换：状态表的唯一入口 ----
       换学科 = 在当前统计范围内换一份任务池切片（阈值一个不动）。
       两个学科下拉（学生学情页 / 知识点分析筛选条）互为镜像，任何一处切换都必须同步另一处显示，
       否则会出现「学生学情说数学、知识点分析说英语」的错位。 ---- */

    // 主模块「学情汇总 · 需关注学生」卡与学生学情同源：名册 / 学科变化后同步重渲染该卡
    // （不做成 stRebuildStatus 的副作用：初始化早期它就已经执行，那时周期模型还没就绪）
    function stSyncMainWatchKpi() {
        if (typeof renderPeriodKpis === 'function') renderPeriodKpis();
    }

    // 纯数据入口：重建状态表 + 同步两个学科下拉，不做渲染（渲染由调用方决定，避免重复重绘）
    function stSyncStatusSubject(subject) {
        if (!subject || subject === ST_STATUS_STATE.subject) return false;
        stRebuildStatus(subject);
        // 学生学情页已不再有自己的学科下拉（学科合并到顶部筛选栏），这里只同步学生追踪筛选条
        ['stKpSubjectSelect'].forEach((id) => {
            const el = st$(id);
            if (el && el.value !== subject && Array.prototype.some.call(el.options, (o) => o.text === subject)) el.value = subject;
        });
        return true;
    }

    // 完整入口（界面开关用）：数据重建 + 所有读状态表的界面刷新
    // 消费面：学生学情页（等级按钮含需关注人数 / 分布图 / 表格徽章 / 未提交下钻）、
    //        学生追踪页（周期概览 KPI 与需关注弹层、任务表、知识点分析页签徽章）
    function stApplyStatusSubject(subject) {
        if (!stSyncStatusSubject(subject)) return false;
        stRenderStuLevelBtns();
        stRenderStuDist();
        stRenderStuTable();
        stRefreshData();   // 内部含 stKpRenderAll → 周期概览 KPI / 任务表 / 知识点页签徽章
        stSyncMainWatchKpi();
        return true;
    }

    // 公用弹窗的时间或来源变化：即使学科没变，也必须强制重建整表并刷新所有消费面。
    function stRefreshStatusScope() {
        stRebuildStatus(ST_STATUS_STATE.subject);
        stRenderStuLevelBtns();
        stRenderStuDist();
        stRenderStuTable();
        stRefreshData();
        stSyncMainWatchKpi();
    }
    document.addEventListener('st:scopechange', stRefreshStatusScope);

// 写回学生追踪：班级行 / 年级下拉 / 学科 / 时间档位与取值 / 任务勾选
    function stApplyScope(scope) {
        if (!scope) return;

        // 班级：下钻带入的班级同时决定名册（新名册里没有该生学号时落到首名学生，不渲染空详情）
        if (scope.classLabel) {
            stState.classLabel = scope.classLabel;
            const clsKey = stParseClassLabel(scope.classLabel).key;
            if (clsKey !== stState.rosterKey && stClassKeyValid(clsKey)) {
                stState.rosterKey = clsKey;
                stLoadRoster(clsKey);
                if (!ST_STUDENTS.some((s) => s.id === stState.studentId)) stState.studentId = ST_STUDENTS[0].id;
                stRebuildStatus(ST_STATUS_STATE.subject);
            }
        }
        const gradeSel = st$('stGradeSelect');
        if (scope.grade && gradeSel && Array.prototype.some.call(gradeSel.options, (o) => o.text === scope.grade)) gradeSel.value = scope.grade;

        // 学科：知识点分析筛选条的学科下拉跟着走（无演示知识体系的学科进空态，不显示 0）
        // 同时重建状态表：否则徽章 / 等级 / 需关注名单仍按默认学科算，与被下钻带入的学科对不上
        const subjSel = st$('stKpSubjectSelect');
        if (scope.subject && subjSel && Array.prototype.some.call(subjSel.options, (o) => o.text === scope.subject)) {
            subjSel.value = scope.subject;
            stKpState.time.subject = scope.subject;
            stSyncStatusSubject(scope.subject);
            // 学科已合并到顶部筛选栏：下钻带入的学科必须写回顶部下拉并重算缺省态，
            // 否则会出现「顶部还写数学、学生学情已经按语文算」的错位
            const mainSubjSel = document.getElementById('subjectSelect');
            if (mainSubjSel && Array.prototype.some.call(mainSubjSel.options, (o) => o.text === scope.subject)) {
                mainSubjSel.value = scope.subject;
                applySubjectView(scope.subject);
            }
        }

        // 时间档位与取值：同步写回学生追踪弹窗控件，重开弹窗不打架
        const t = stKpState.time;
        const mode = scope.time ? scope.time.mode : '';
        if (mode) {
            t.mode = mode;
            if (mode === 'month' && scope.time.month) { t.month = scope.time.month; st$('stKpMonthInput').value = t.month; }
            if (mode === 'week' && scope.time.week) { t.week = scope.time.week; st$('stKpWeekInput').value = t.week; }
            if (mode === 'year' && scope.time.year) { t.year = scope.time.year; st$('stKpYearSelect').value = t.year; }
            if (mode === 'custom' && scope.time.customFrom && scope.time.customTo) {
                t.customFrom = scope.time.customFrom;
                t.customTo = scope.time.customTo;
                st$('stKpCustomFrom').value = t.customFrom;
                st$('stKpCustomTo').value = t.customTo;
            }
            st$('stKpTimeSegment').querySelectorAll('.segment-btn').forEach((b) => b.classList.toggle('active', b.dataset.tmode === mode));
            stKpShowTimePicker(mode);
        }

        // 作业/考试勾选：按日期对齐（已排除日期 → 取消勾选，其余纳入）
        const off = scope.offDates || [];
        ST_KP_TASKS.forEach((task) => { task.checked = off.indexOf(task.date) < 0; });
        stSyncMainWatchKpi();
    }

    // 直接进入学生追踪（不经学生学情下钻）：全部查询条件回到默认教务权限口径。
    // 与 stApplyScope 的分工：下钻 = 带入发起页条件（哪怕它已被改得不是默认值）；直接进入 = 不带任何旧条件。
    function stResetScopeToDefault() {
        // 班级与名册
        stState.classLabel = stClassLabelOf(stDefaultClassKey());
        if (stState.rosterKey !== stDefaultClassKey()) {
            stState.rosterKey = stDefaultClassKey();
            stLoadRoster(stDefaultClassKey());
        }

        // 学生：回默认生；默认生不在当前名册时落首名
        stState.studentId = ST_STUDENTS.some((s) => s.id === ST_DEFAULT_STUDENT_ID)
            ? ST_DEFAULT_STUDENT_ID : ST_STUDENTS[0].id;
        stState.hwPage = 1;

        // 搜索与关注筛选：清空回「全部」
        stState.search = '';
        stState.group = 'all';
        const searchEl = st$('stSearchInput');
        if (searchEl) searchEl.value = '';

        // 学科：回到默认修读学科（只动学生追踪自己的学科，不反向改学科学情顶部下拉）
        stKpState.time.subject = ST_STATUS_DEFAULT_SUBJECT;
        const subjSel = st$('stKpSubjectSelect');
        if (subjSel && Array.prototype.some.call(subjSel.options, (o) => o.text === ST_STATUS_DEFAULT_SUBJECT)) subjSel.value = ST_STATUS_DEFAULT_SUBJECT;
        stRebuildStatus(ST_STATUS_DEFAULT_SUBJECT);   // 学科 / 班级 / 学生都回默认，状态表必须按默认条件重建

        // 时间档位与取值
        Object.assign(stKpState.time, ST_DEFAULT_KP_TIME);
        const setVal = (id, v) => { const el = st$(id); if (el) el.value = v; };
        setVal('stKpMonthInput', stKpState.time.month);
        setVal('stKpWeekInput', stKpState.time.week);
        setVal('stKpYearSelect', stKpState.time.year);
        setVal('stKpCustomFrom', stKpState.time.customFrom);
        setVal('stKpCustomTo', stKpState.time.customTo);
        const seg = st$('stKpTimeSegment');
        if (seg) seg.querySelectorAll('.segment-btn').forEach((b) => b.classList.toggle('active', b.dataset.tmode === stKpState.time.mode));
        stKpShowTimePicker(stKpState.time.mode);

        // 任务勾选：全部纳入（清掉手工取消的勾选）
        ST_KP_TASKS.forEach((task) => { task.checked = true; });

        // 全量重渲染
        stRenderStuLevelBtns();
        stRenderStuDist();
        stRenderStuTable();
        stRenderStudentList();
        stRenderStudentHeader();
        stRefreshData();
        stSyncMainWatchKpi();
    }

    // 发起页：把快照 + 学号编进 URL（file:// 下 location.origin 为 "null"，因此以 href 去 query 为基址）
    function stBuildStuJumpUrl(id, scope) {
        const s = scope || stReadSubjectScope();
        const q = new URLSearchParams();
        q.set('view', 'track');
        q.set('sid', String(id));
        if (s.classLabel) q.set('cls', s.classLabel);
        if (s.grade) q.set('grade', s.grade);
        if (s.subject) q.set('sub', s.subject);
        if (s.time.mode) q.set('tm', s.time.mode);
        if (s.time.month) q.set('mv', s.time.month);
        if (s.time.week) q.set('wv', s.time.week);
        if (s.time.year) q.set('yv', s.time.year);
        if (s.time.customFrom) q.set('cf', s.time.customFrom);
        if (s.time.customTo) q.set('ct', s.time.customTo);
        if (s.offDates.length) q.set('off', s.offDates.join(','));
        return location.href.replace(/[?#].*$/, '') + '?' + q.toString();
    }

    // 跳转入口：学生学情列表 → 新标签页的学生追踪-知识点分析（弹窗被拦时退化为当前页切换）
    function stStuGoStudent(id) {
        const scope = stReadSubjectScope();
        const stu = ST_STUDENTS.find((s) => s.id === id) || { name: '', id: id };
        const win = window.open(stBuildStuJumpUrl(id, scope), '_blank');
        if (win) {
            stToast('已在新标签页打开学生追踪 · 知识点分析：' + stu.name + ' · ' + scope.classLabel);
            return;
        }
        // 弹窗被浏览器拦截：退化为当前页切换，功能不丢（条件同样生效）
        stApplyScope(scope);
        stShowView('track');   // 先显示学生追踪视图，保证知识点分析图表容器可测量
        if (id !== stState.studentId) {
            stState.studentId = id;
            stState.hwPage = 1;
        }
        stState.tab = 'knowledge';
        stRenderStudentList();
        stRenderStudentHeader();
        stRefreshData();
        stToast('新标签页被浏览器拦截，已在当前页打开：' + stu.name + ' · ' + stState.classLabel);
    }

    // 目标页：解析 URL 快照并直接以「学生追踪-知识点分析」为初始视图；无参数时返回 false 走默认首页
    function stApplyJumpFromUrl() {
        let q = null;
        try { q = new URLSearchParams(location.search); } catch (e) { return false; }
        if (!q || q.get('view') !== 'track') return false;

        stApplyScope({
            classLabel: q.get('cls') || '',
            grade: q.get('grade') || '',
            subject: q.get('sub') || '',
            time: {
                mode: q.get('tm') || '',
                month: q.get('mv') || '',
                week: q.get('wv') || '',
                year: q.get('yv') || '',
                customFrom: q.get('cf') || '',
                customTo: q.get('ct') || ''
            },
            offDates: (q.get('off') || '').split(',').filter(Boolean)
        });

        const sid = Number(q.get('sid'));
        // 学号只在该班名册内才认：否则保留 stApplyScope 的「不在名册落首名」兜底，
        // 无条件写回会把 studentId 置成一个不存在的学号，列表无选中项、详情空白
        if (sid && ST_STUDENTS.some((s) => s.id === sid)) { stState.studentId = sid; stState.hwPage = 1; }
        stState.tab = 'knowledge';
        stShowView('track');
        stRenderStudentList();
        stRenderStudentHeader();
        stRefreshData();
        // 应用后清掉 query：避免在新标签页里切走页签后一刷新又被拉回本视图
        if (window.history && history.replaceState) history.replaceState(null, '', location.href.replace(/[?#].*$/, ''));
        return true;
    }

    /* ---------------- 默认查询条件（直接进入学生追踪时的口径） ----------------
       直接点「学生追踪」= 用默认教务权限条件进来：默认班级 + 默认学生 + 默认学科 + 默认统计周 + 全部任务。
       不继承学科学情页当前筛选（那是另一页的查询条件），也不沿用上次在追踪页手改的条件——
       否则「学科学情看语文 3 班 → 切到学生追踪」会把两个页面的口径串在一起。 */
    // 默认班级 = 学科学情筛选栏的当前班级（班级是三个页签共用的事实源）。
    // 不冻结成常量：顶部换到高三2班后，「直接进入学生追踪 = 默认条件」也应是高三2班，
    // 否则重置默认会把名册拉回首屏那个班，周期概览卡又与学生学情不同班
    function stDefaultClassKey() {
        return (typeof cascadeState !== 'undefined' && cascadeState)
            ? cascadeState.grade + '|' + cascadeState.class : '高二|1班';
    }
    const ST_DEFAULT_STUDENT_ID = 40313;
    const ST_DEFAULT_KP_TIME = { mode: 'week', month: '2026-09', week: '2026-W38', year: '2026-2027学年', customFrom: '2026-09-01', customTo: '2026-09-15' };

    /* ---------------- 状态 ---------------- */
    const stState = {
        studentId: ST_DEFAULT_STUDENT_ID,
        tab: 'homework',        // homework | exam | mistake
        subject: '英语',        // 表格学科筛选
        chartSubject: '英语',   // 图表学科筛选
        metric: 'score',       // score | rate
        examSubject: '总分',    // 考试分析当前学科
        examView: 'table',      // 考试历次统计视图：table | line
        examMetric: 'score',   // 考试图表指标：score | classRank | gradeRank
        rankVisible: true,
        rangeStart: '2026-03-29',
        rangeEnd: '2026-09-29',
        hwPage: 1,
        search: '',
        group: 'all',
        mistakeSubject: 'all',
        classLabel: stClassLabelOf(stDefaultClassKey()),  // 当前班级：默认取学科学情筛选栏当前班级，下钻时由 stApplyScope 覆写
        rosterKey: stDefaultClassKey()   // 当前名册指针：与 classLabel 同步，两者不一致时整份重载名册
    };

    function stCurrentStudent() {
        return ST_STUDENTS.find((s) => s.id === stState.studentId) || ST_STUDENTS[0];
    }

    function stHomeworkInRange(list) {
        const s = stState.rangeStart.replace(/-/g, '');
        const e = stState.rangeEnd.replace(/-/g, '');
        return list.filter((r) => {
            const d = r.date.slice(0, 10).replace(/-/g, '');
            return d >= s && d <= e;
        });
    }

    /* ---------------- 学生列表 ---------------- */
    // 班级标签 ⇄ 下拉值（key = 年级|班级，例：高二|1班）；「全部班级」回显为「高二 · 全部班级」
    function stParseClassLabel(label) {
        const s = String(label || '').trim();
        const grade = (s.match(/^(高一|高二|高三)/) || [null, '高二'])[1];
        const isAll = s.indexOf('全部班级') >= 0;
        const cls = isAll ? '全部班级' : (s.slice(grade.length) || '1班');
        return { grade: grade, cls: cls, key: grade + '|' + cls };
    }

    function stClassLabelOf(key) {
        const parts = String(key).split('|');
        return parts[1] === '全部班级' ? parts[0] + ' · 全部班级' : parts[0] + (parts[1] || '');
    }

    // 班级 key 是否在班级表内（防止把下钻带入的不存在班级当真去建名册）
    function stClassKeyValid(key) {
        const parts = String(key).split('|');
        return !!gradeClassData[parts[0]] && gradeClassData[parts[0]].indexOf(parts[1]) >= 0;
    }

    // 学生追踪换班级 → 写回顶部筛选栏：班级是三个页签共用的唯一事实源（周期概览卡、
    // 提交率与名字册都按它），只在追踪页单方面换班会让同一屏的六张卡混用两个班的数据。
    // 反向（顶部换班级 → 追踪名册）由 StudentBridge.applyClass 负责，两处互为唯一的双向同步点。
    function stSyncCascadeFromRoster(key) {
        if (typeof cascadeState === 'undefined' || !cascadeState || !key) return;
        const parts = String(key).split('|');
        if (!parts[0] || !parts[1]) return;
        if (cascadeState.grade === parts[0] && cascadeState.class === parts[1]) return;
        cascadeState.grade = parts[0];
        cascadeState.class = parts[1];
        if (typeof browseGrade !== 'undefined') browseGrade = parts[0];
        if (typeof updateCascadeValue === 'function') updateCascadeValue();
        if (typeof renderCascadeClasses === 'function') renderCascadeClasses();
    }

    // 年级/班级下拉：选项与学科学情筛选栏同一份班级表（年级 + 班级平铺，值 = 年级|班级）
    function stSyncClassSelect() {
        const sel = st$('stClassSelect');
        if (!sel) return;
        const key = stParseClassLabel(stState.classLabel).key;
        const html = Object.keys(gradeClassData).map((g) => (gradeClassData[g] || []).map((c) =>
            '<option value="' + g + '|' + c + '">' + g + ' / ' + c + '</option>'
        ).join('')).join('');
        if (sel.innerHTML !== html) sel.innerHTML = html;
        sel.value = key;
        // 下钻带入的班级不在班级表里（理论上不会出现）：补一个选项，避免下拉与名册对不上
        if (sel.value !== key) {
            const opt = document.createElement('option');
            opt.value = key;
            opt.textContent = stClassLabelOf(key);
            sel.appendChild(opt);
            sel.value = key;
        }
    }

    // 人数直接写在筛选选项上（全部 17 / 已关注 4），侧栏不再单设人数行；换班级后自动跟上
    function stSyncGroupFilter() {
        const sel = st$('stGroupFilter');
        if (!sel || sel.options.length < 2) return;
        const starred = ST_STUDENTS.filter((s) => s.starred).length;
        sel.options[0].textContent = '全部（' + ST_STUDENTS.length + '）';
        sel.options[1].textContent = '已关注（' + starred + '）';
        sel.value = stState.group;
    }

    function stRenderStudentList() {
        const kw = stState.search.trim().toLowerCase();
        const list = ST_STUDENTS.filter((s) => {
            if (stState.group === 'starred' && !s.starred) return false;
            if (kw && s.name.toLowerCase().indexOf(kw) < 0 && String(s.id).indexOf(kw) < 0) return false;
            return true;
        });
        const html = list.map((s) => {
            // 关注状态即行首星标，可点切换（title 与 aria-pressed 同步当前状态）
            const star = '<button type="button" class="st-stu-star' + (s.starred ? ' starred' : '') + '" data-act="star"' +
                ' title="' + (s.starred ? '已关注 · 点击取消关注' : '未关注 · 点击关注') + '"' +
                ' aria-pressed="' + (s.starred ? 'true' : 'false') + '">' +
                '<i class="' + (s.starred ? 'fas' : 'far') + ' fa-star"></i></button>';
            return '<li class="st-student-item' + (s.id === stState.studentId ? ' active' : '') + '" data-id="' + s.id + '">' +
                star + '<span class="st-stu-name">' + stEsc(s.name) + '</span>' +
                '<span class="st-stu-no">' + s.id + '</span></li>';
        }).join('');
        const box = st$('stStudentList');
        box.innerHTML = html || '<div class="st-stu-empty">未找到匹配学生</div>';
        // 年级/班级下拉与关注筛选项（含人数）都由同一份当前名册驱动
        stSyncClassSelect();
        stSyncGroupFilter();
        const active = box.querySelector('.st-student-item.active');
        if (active) active.scrollIntoView({ block: 'nearest' });
    }

    // 班级切换：换班级 = 换名册 + 重建状态表 + 刷新全部消费面（阈值与学科一个不动）
    function stApplyClass(key) {
        const label = stClassLabelOf(key);
        if (!key || label === stState.classLabel) return;
        stState.classLabel = label;
        stState.rosterKey = key;
        stLoadRoster(key);
        stSyncCascadeFromRoster(key);   // 名册一旦换，顶部筛选栏的班级跟着换（两处不能各记一份）
        stState.studentId = ST_STUDENTS[0].id;
        stState.hwPage = 1;
        stState.search = '';
        stState.group = 'all';
        const si = st$('stSearchInput');
        if (si) si.value = '';
        // 状态表按新名册整表重建：徽章、需关注名单、等级人数、分布图与各数据页签一起跟上
        stRebuildStatus(ST_STATUS_STATE.subject);
        stRenderStuLevelBtns();
        stRenderStuDist();
        stRenderStuTable();
        stRenderStudentList();
        stRenderStudentHeader();
        stRefreshData();
        stSyncMainWatchKpi();
        stToast('已切换到「' + label + '」· 名册 ' + ST_STUDENTS.length + ' 人');
    }

    /* ---------------- 学生头部 ---------------- */
    /* ---------------- 学生头部 ---------------- */
    function stRenderStudentHeader() {
        const s = stCurrentStudent();
        st$('stStudentName').textContent = s.name;
        st$('stStudentNo').textContent = '(' + s.id + ')';
        const starBtn = st$('stStarBtn');
        starBtn.classList.toggle('starred', !!s.starred);
        starBtn.querySelector('i').className = s.starred ? 'fas fa-star' : 'far fa-star';

        document.querySelectorAll('.st-data-tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === stState.tab));
        st$('stViewHomework').hidden = stState.tab !== 'homework';
        st$('stViewExam').hidden = stState.tab !== 'exam';
        st$('stViewMistake').hidden = stState.tab !== 'mistake';
        st$('stViewKnowledge').hidden = stState.tab !== 'knowledge';
        // 切到考试页签时激活图表渲染（容器此前 hidden，柱状图被 offsetWidth===0 跳过）
        if (stState.tab === 'exam') stRenderExamView();
        // 切到作业页签时补渲染趋势图（容器 hidden 期间 ECharts 无法测量尺寸）
        if (stState.tab === 'homework') stRenderTrendChart();
        // 切到知识点分析页签时补渲染（容器 hidden 期间 ECharts 无法测量尺寸）
        if (stState.tab === 'knowledge') stKpActivate();
        // 状态徽章：仅知识点分析页签激活时显示于个人周期学情概览标题后（沿用学生列表公用统计范围）
        stRenderKpTabStatus();
    }
    // 状态徽章（仅知识点分析页签激活时显示于个人周期学情概览标题后）：数据与文案与学情页列表徽章同源 ST_STATUS_BY_ID，
    // 悬停只出 st.reason 一句话；统计范围不在气泡里重复，顶部筛选栏已经回显。
    function stRenderKpTabStatus() {
        const slot = st$('stKpTabStatus');
        if (!slot) return;
        if (stState.tab !== 'knowledge') { slot.innerHTML = ''; return; }
        const s = stCurrentStudent();
        const st = ST_STATUS_BY_ID[s.id];
        slot.innerHTML = (st && st.key !== 'flat')
            ? '<span class="stu-watch-tag ' + st.cls + '">' + st.label +
                '<span class="stu-watch-tip">' + stEsc(st.reason) + '</span>'
            : '';
    }

    /* ---------------- 作业表格 ---------------- */
    function stRateClass(rate) {
        if (rate >= 85) return 'rate-good';
        if (rate >= 70) return '';
        if (rate >= 50) return 'rate-mid';
        return 'rate-low';
    }

    function stRowHtml(r) {
        // 未批阅行：得分 / 差值 / 得分率一律「—」+ 未批阅标签，不写 0（未知 ≠ 0）；无得分也就无「作答详情」
        if (!stScored(r)) {
            return '<tr>' +
                '<td>' + stEsc(r.subject) + '</td>' +
                '<td class="st-th-name"><span class="st-name-link" data-hw="' + stEsc(r.name) + '">' + stEsc(r.name) + '</span></td>' +
                '<td>' + stEsc(r.date) + '</td>' +
                '<td class="st-col-rank">—</td>' +
                '<td>' + r.full + '</td>' +
                '<td><span class="st-pending">未批阅</span></td>' +
                '<td class="st-diff-zero">—</td>' +
                '<td>—</td>' +
                '<td><span class="st-op-link" data-image="' + stEsc(r.name) + '">作答图像</span></td>' +
                '</tr>';
        }
        const rate = Math.round(r.score / r.full * 1000) / 10;
        const diff = Math.round((r.score - r.classAvg) * 100) / 100;
        const diffCls = diff > 0 ? 'st-diff-pos' : (diff < 0 ? 'st-diff-neg' : 'st-diff-zero');
        return '<tr>' +
            '<td>' + stEsc(r.subject) + '</td>' +
            '<td class="st-th-name"><span class="st-name-link" data-hw="' + stEsc(r.name) + '">' + stEsc(r.name) + '</span></td>' +
            '<td>' + stEsc(r.date) + '</td>' +
            '<td class="st-col-rank">' + r.rank + '</td>' +
            '<td>' + r.full + '</td><td>' + r.score + '</td>' +
            '<td class="' + diffCls + '">' + stFmtDiff(diff) + '</td>' +
            '<td><span class="st-rate-wrap"><span class="st-rate-bar"><i class="' + stRateClass(rate) + '" style="width:' + Math.min(100, rate) + '%"></i></span>' + rate + '%</span></td>' +
            '<td><span class="st-op-link" data-detail="' + stEsc(r.name) + '">作答详情</span><span class="st-op-link" data-image="' + stEsc(r.name) + '">作答图像</span></td>' +
            '</tr>';
    }

    function stRenderHomeworkTable() {
        const records = stHomeworkInRange(stGenHomework(stCurrentStudent(), stState.subject))
            .sort((a, b) => (a.date < b.date ? 1 : -1)); // 最新在前，与截图一致
        const pages = Math.max(1, Math.ceil(records.length / ST_PAGE_SIZE));
        if (stState.hwPage > pages) stState.hwPage = 1;
        const slice = records.slice((stState.hwPage - 1) * ST_PAGE_SIZE, stState.hwPage * ST_PAGE_SIZE);

        const body = st$('stHwBody');
        body.innerHTML = slice.length
            ? slice.map(stRowHtml).join('')
            : '<tr><td colspan="9"><div class="st-empty">当前筛选条件下暂无作业记录</div></td></tr>';

        // 班名列显隐（表头 + 单元格同步）
        document.querySelectorAll('#stHwTable .st-col-rank').forEach((cell) => {
            cell.style.display = stState.rankVisible ? '' : 'none';
        });

        // 分页
        let pg = '<span class="st-page-arrow' + (stState.hwPage <= 1 ? ' disabled' : '') + '" data-pg="prev"><i class="fas fa-angle-left"></i></span>';
        for (let p = 1; p <= pages; p++) {
            pg += '<span class="st-page-num' + (p === stState.hwPage ? ' active' : '') + '" data-pg="' + p + '">' + p + '</span>';
        }
        pg += '<span class="st-page-arrow' + (stState.hwPage >= pages ? ' disabled' : '') + '" data-pg="next"><i class="fas fa-angle-right"></i></span>';
        st$('stHwPagination').innerHTML = pg;
    }

    /* ---------------- 考试分析（依据原型截图：最近考试汇总 / 学科成绩柱状图 / 历次学情统计） ---------------- */
    let stExamBarChart = null;
    let stExamTrendEChart = null;
    const ST_EXAM_METRIC_LABELS = { score: '个人得分', classRank: '班级排名', gradeRank: '年级排名' };

    function stExamHub() {
        return stGenExamHub(stCurrentStudent());
    }

    // 1. 最近考试成绩汇总：考试名 + 趋势标记 + 5 张指标卡
    function stRenderExamKpis() {
        const L = stExamHub().latest;
        st$('stExamLatestName').textContent = L.name;
        const trendEl = st$('stExamLatestTrend');
        trendEl.className = 'st-exam-trend ' + (L.trend || 'flat');
        const icon = L.trend === 'up' ? 'fa-arrow-trend-up' : (L.trend === 'down' ? 'fa-arrow-trend-down' : 'fa-arrow-right-long');
        trendEl.innerHTML = '<i class="fas ' + icon + '"></i> ' + stEsc(L.trendLabel);

        const kpis = [
            { label: '总分/等级', value: L.score + '/' + L.grade },
            { label: '平均分（班级/年级）', value: L.classAvg + '/' + L.gradeAvg },
            { label: '最高分（班级/年级）', value: L.classMax + '/' + L.gradeMax },
            { label: '排名（班级/年级）', value: L.classRank + '/' + L.gradeRank },
            { label: 'T分数', value: L.tScore }
        ];
        st$('stExamKpis').innerHTML = kpis.map((k) =>
            '<div class="st-exam-kpi"><div class="st-exam-kpi-label">' + k.label + '</div><div class="st-exam-kpi-value">' + k.value + '</div></div>'
        ).join('');
    }

    // 1.1 学科成绩汇总：五系列柱状图
    function stRenderExamBarChart() {
        const dom = st$('stExamBarChart');
        if (!dom || dom.offsetWidth === 0) return; // 容器不可见时跳过，待激活后渲染
        if (!window.echarts) { setTimeout(stRenderExamBarChart, 500); return; }
        if (!stExamBarChart) stExamBarChart = echarts.getInstanceByDom(dom) || echarts.init(dom);
        const subs = stExamHub().subjects;
        const bar = (name, key, color) => ({
            name, type: 'bar', data: subs.map((s) => s[key]),
            itemStyle: { color, borderRadius: [3, 3, 0, 0] }, barGap: '20%'
        });
        stExamBarChart.setOption({
            grid: { left: 48, right: 24, top: 30, bottom: 36 },
            tooltip: { trigger: 'axis' },
            xAxis: {
                type: 'category', data: subs.map((s) => s.name),
                axisLabel: { color: '#6b7487', fontSize: 12 },
                axisLine: { lineStyle: { color: '#dfe4ec' } },
                axisTick: { alignWithLabel: true }
            },
            yAxis: {
                type: 'value', max: 100,
                axisLabel: { color: '#97a0b3' },
                splitLine: { lineStyle: { color: '#eef1f6' } }
            },
            series: [
                bar('得分', 'score', '#3b82f6'),
                bar('班级平均', 'classAvg', '#06b6d4'),
                bar('班级最高', 'classMax', '#10b981'),
                bar('班级最低', 'classMin', '#ef4444'),
                bar('班级中位数', 'classMedian', '#8b5cf6')
            ]
        }, true);
    }

    // 2. 历次学情统计：学科页签 + 表格/折线图切换
    function stRenderExamHistory() {
        const hub = stExamHub();
        st$('stExamSubjectTabs').innerHTML = ST_EXAM_SUBJECTS.map((sub) => {
            const has = !!hub.history[sub];
            return '<span class="st-exam-sub-tab' + (sub === stState.examSubject ? ' active' : '') + (has ? '' : ' disabled') +
                '" data-sub="' + sub + '"' + (has ? '' : ' title="该生未参加此学科考试"') + '>' + sub + '</span>';
        }).join('');

        const h = hub.history[stState.examSubject];
        const body = st$('stExamHistoryBody');
        body.innerHTML = h
            ? ST_EXAM_DATES.map((d, i) =>
                '<tr><td>' + d + '</td><td>' + stEsc(ST_EXAM_NAMES[i]) + '</td>' +
                '<td class="st-exam-val-col">' + h.scores[i] + '</td>' +
                '<td class="st-exam-val-col">' + h.classRanks[i] + '</td>' +
                '<td class="st-exam-val-col">' + h.gradeRanks[i] + '</td></tr>'
            ).join('')
            : '<tr><td colspan="5"><div class="st-empty">该生未参加此学科考试</div></td></tr>';

        st$('stExamBtnTable').classList.toggle('active', stState.examView === 'table');
        st$('stExamBtnLine').classList.toggle('active', stState.examView === 'line');
        st$('stExamHistoryTableWrap').hidden = stState.examView !== 'table';
        st$('stExamChartWrap').hidden = stState.examView !== 'line';
        if (stState.examView === 'line') stRenderExamTrendChart();
    }

    // 历次折线：指标随下拉切换（个人得分 / 班级排名 / 年级排名），排名采用倒轴（第 1 名在顶部）
    function stRenderExamTrendChart() {
        const dom = st$('stExamTrendChart');
        if (!dom || dom.offsetWidth === 0) return;
        if (!window.echarts) { setTimeout(stRenderExamTrendChart, 500); return; }
        if (!stExamTrendEChart) stExamTrendEChart = echarts.getInstanceByDom(dom) || echarts.init(dom);

        const title = ST_EXAM_METRIC_LABELS[stState.examMetric] || '个人得分';
        st$('stExamChartTitle').textContent = title;
        const h = stExamHub().history[stState.examSubject];
        if (!h) { stExamTrendEChart.clear(); return; }

        const key = stState.examMetric === 'score' ? 'scores' : (stState.examMetric === 'classRank' ? 'classRanks' : 'gradeRanks');
        const isRank = key !== 'scores';
        stExamTrendEChart.setOption({
            grid: { left: 48, right: 24, top: 30, bottom: 64 },
            tooltip: {
                trigger: 'axis',
                backgroundColor: 'rgba(48, 59, 86, 0.92)', borderWidth: 0,
                textStyle: { color: '#fff', fontSize: 12 }
            },
            xAxis: {
                type: 'category', data: ST_EXAM_DATES,
                axisLabel: { color: '#97a0b3', interval: 0, rotate: 30 },
                axisLine: { lineStyle: { color: '#dfe4ec' } }
            },
            yAxis: {
                type: 'value',
                inverse: isRank,
                max: isRank ? (value) => value.max + 1 : 100,
                axisLabel: { color: '#97a0b3' },
                splitLine: { lineStyle: { color: '#eef1f6' } }
            },
            series: [{
                name: title, type: 'line', data: h[key],
                symbol: 'circle', symbolSize: 7,
                lineStyle: { width: 2, color: '#3b82f6' },
                itemStyle: { color: '#3b82f6' },
                label: { show: true, position: 'top', fontSize: 11, fontWeight: 600, color: '#3b82f6' }
            }]
        }, true);
    }

    // 考试视图汇总刷新（图表仅在视图可见时渲染）
    function stRenderExamView() {
        stRenderExamKpis();
        stRenderExamHistory();
        if (!st$('stViewExam').hidden) {
            setTimeout(() => {
                stRenderExamBarChart();
                if (stState.examView === 'line') stRenderExamTrendChart();
                stExamBarChart?.resize();
                stExamTrendEChart?.resize();
            }, 0);
        }
    }

    // 历次学情统计导出 CSV
    function stExportExamHistory() {
        const h = stExamHub().history[stState.examSubject];
        const rows = [['考试日期', '考试名称', '个人得分', '班级排名', '年级排名']];
        if (h) {
            ST_EXAM_DATES.forEach((d, i) => {
                rows.push([d, ST_EXAM_NAMES[i], h.scores[i], h.classRanks[i], h.gradeRanks[i]]);
            });
        }
        stExportCsv(stCurrentStudent().name + '-' + stState.examSubject + '历次学情统计.csv', rows);
    }

    /* ---------------- 错题本 ---------------- */
    function stRenderMistakeList() {
        let records = stGenMistakes(stCurrentStudent());
        if (stState.mistakeSubject !== 'all') {
            records = records.filter((m) => m.subject === stState.mistakeSubject);
        }
        const box = st$('stMistakeList');
        box.innerHTML = records.length ? records.map((m, idx) =>
            '<div class="st-mistake-item">' +
            '<div class="st-mi-index">' + (idx + 1) + '</div>' +
            '<div class="st-mi-main">' +
            '<div class="st-mi-top"><span class="st-mi-subject">' + stEsc(m.subject) + '</span><span class="st-mi-source">来源：' + stEsc(m.source) + '</span><span class="st-mi-source">' + stEsc(m.date) + '</span></div>' +
            '<div class="st-mi-stem">' + stEsc(m.stem) + '</div>' +
            '<div class="st-mi-bottom"><span class="st-mi-kp">知识点：<b>' + m.kps.map(stEsc).join('</b>、<b>') + '</b></span><span>' + stEsc(m.wrongCnt) + '</span></div>' +
            '</div>' +
            '<div class="st-mi-right"><div class="st-mi-rate">' + m.rate + '%</div><div class="st-mi-rate-sub">得分率</div></div>' +
            '</div>'
        ).join('') : '<div class="st-empty">当前筛选条件下暂无错题</div>';
    }


    /* ---------------- 知识点分析视图（学生追踪-【知识点分析】数据页签） ----------------
       分析范围：当前学生；结构与学科学情-知识点分析对齐（维度切换/摘要卡/章节目录/树状图/表格） */

    // 默认时间档位 = 周（与学科学情顶部时间筛选一致）；week 默认取 2026-W38，该周内含 3 次数学任务，可支撑「≥3 次任务」类判定
    const stKpState = { dimension: 'kp', view: 'tree', tableMode: 0, chapters: true, modules: {}, abilityModules: null, diagTab: 'stub',
    time: Object.assign({ subject: ST_STATUS_DEFAULT_SUBJECT }, ST_DEFAULT_KP_TIME) };
    const stKpCache = { tree: null, byName: null };
    let stKpTreeChart = null;
    let stShowAllKp = false;   // 「查看全部知识点」范围开关（同步主模块 showAllKp；默认仅周期学情包含的模块，渲染层过滤，不动统计口径）

    /* ---- 时间筛选 + 纳入统计的任务清单（同学科学情顶部时间筛选） ---- */

    // 任务池已上移到顶层 ST_TASK_POOL（唯一数据源：状态引擎与页面统计读同一份），此处仅保留别名不重复定义。
    // 历史上这里是一份独立的 14 条多学科任务池，与徽章用的 6 条英语任务并存——两份池使学生被两个不同的基准日、
    // 两个不同的任务集分别评判，徽章与页面的 KPI 天然不同源。
    // 知识点演示树（AppData.kpTree）仅覆盖数学，但徽章已按各学科自己的任务池切片计算。
    const ST_KP_TASKS = ST_TASK_POOL;

    // 周字符串（YYYY-Www）→ [周一, 周日]（ISO 日期，同主模块周选控件算法）
    function stKpWeekDates(weekStr) {
        const m = /^(\d{4})-W(\d{1,2})$/.exec(weekStr || '');
        if (!m) return null;
        const jan4 = new Date(Number(m[1]), 0, 4);
        const day = jan4.getDay() || 7;               // 周一=1 … 周日=7
        const monday = new Date(jan4);
        monday.setDate(jan4.getDate() - (day - 1) + (Number(m[2]) - 1) * 7);
        const sunday = new Date(monday);
        sunday.setDate(monday.getDate() + 6);
        const fmt = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        return [fmt(monday), fmt(sunday)];
    }

    // 当前时间筛选档位对应的统计区间 [from, to]（yyyy-mm-dd，可直接字典序比较）
    function stKpTimeRange() {
        const t = stKpState.time;
        if (t.mode === 'month') {
            const [y, m] = (t.month || '2026-09').split('-').map(Number);
            const last = new Date(y, m, 0).getDate();
            return [t.month + '-01', y + '-' + String(m).padStart(2, '0') + '-' + String(last).padStart(2, '0')];
        }
        if (t.mode === 'week') return stKpWeekDates(t.week) || ['0000-01-01', '9999-12-31'];
        if (t.mode === 'custom') {
            const from = t.customFrom || '0000-01-01', to = t.customTo || '9999-12-31';
            return from <= to ? [from, to] : [to, from];
        }
        const y1 = Number((t.year || '2026-2027学年').slice(0, 4));   // 学年 y1 → y1-09-01 ~ (y1+1)-08-31
        return [y1 + '-09-01', (y1 + 1) + '-08-31'];
    }

    // 每任务个人/班级得分率：直接委托顶层的统一评分入口 stTaskRates（徽章引擎用的是同一个函数），
    // 保证「徽章里的数字」与「页面 KPI 里的数字」不可能来自两套发生器。
    // idx 参数为历史调用签名保留，统一入口内部自己定位任务在全池的位置。
    function stKpTaskRates(student, idx, task) {
        return stTaskRates(student, task);
    }

    // 时间范围内的任务列表（含个人/班级得分率）：先按学科筛选，再按时间范围过滤，最后剔除学情来源弹窗中取消勾选的任务
    function stKpTaskList(student) {
        const [from, to] = stKpTimeRange();
        const subject = stKpState.time.subject;
        return ST_KP_TASKS
            .map((task, idx) => ({ task, idx, rates: stKpTaskRates(student, idx, task) }))
            .filter(x => x.task.subject === subject && x.task.date >= from && x.task.date <= to && x.task.checked !== false)
            .map(x => ({ type: x.task.type, name: x.task.name, subject: x.task.subject, date: x.task.date, mine: x.rates.mine, cls: x.rates.cls }));
    }

    /* 二期学生学情不做同期环比：所有个人周期指标只统计当前选中的周期范围（学科 + 时间档位/区间 + 已选任务），
       不再推导「同档上一周期」基准，也不存在「无上一周期数据 → 回退 / 不显示」的分支。 */

    // 时间范围回显文案（随当前档位与对应日期控件生成，格式与班级侧 timeScopeText 对齐）
    function stKpTimeScopeText() {
        const t = stKpState.time;
        if (t.mode === 'year') return t.year || '—';
        if (t.mode === 'month') {
            const p = (t.month || '').split('-');
            return p.length === 2 ? Number(p[0]) + '年' + Number(p[1]) + '月' : '—';
        }
        if (t.mode === 'week') {
            const r = stKpWeekDates(t.week);
            return t.week + (r ? '（' + r[0].slice(5) + ' ~ ' + r[1].slice(5) + '）' : '');   // 短格式对齐班级侧 weekPickHint
        }
        return t.customFrom && t.customTo ? t.customFrom + ' ~ ' + t.customTo : '—';
    }

    // 双处同源回显：筛选条胶囊 + 弹窗底栏（份数 = 池内已勾选任务数，与 stKpTaskList 的学科+时间+勾选三重过滤等价）
    function stKSyncScopeEcho() {
        const total = stKpModalPool().filter(stKpTaskOn).length;
        const range = stKpTimeScopeText();
        const count = '已选 ' + total + ' 份';
        const set = (id, txt) => { const el = st$(id); if (el) el.textContent = txt; };
        set('stKpRangeText', range);
        set('stKpFilterCountText', count);
        set('stKpModalRangeEcho', range);
        set('stKpModalCountEcho', count);
        const btn = st$('stKpFilterCount');
        if (btn) btn.title = '统计范围 ' + range + ' · ' + count + '（点击设置时间范围与学情来源）';
    }

    // 已选份数回显（点击胶囊打开「学情来源与统计范围」弹窗；口径 = 当前学科 + 时间范围内且未取消勾选的任务数）
    function stKpRenderTasks() {
        stKSyncScopeEcho();
    }

    /* ---- 个人周期学情概览（参考班级周期学情概览：KPI + 周期结论；无独立趋势图，得分趋势并入学情来源弹窗） ---- */

    // 个人周期统计：基于该生周期内任务序列（stKpTaskList 含个人/班级得分率，按日期升序）；
    // 不做同期环比 → 趋势判定按周期内首末进步（与班级「环比缺失回退首尾」同逻辑）
    function stKpPeriodStats() {
        const list = stKpTaskList(stCurrentStudent());
        // 未交 / 无数据的任务不进得分率统计（「未交」≠「得 0 分」），但仍计入任务总数与行为口径
        const scored = list.filter(t => t.mine !== null);
        const mine = scored.map(t => t.mine);
        const n = mine.length;
        const avgMine = n ? Math.round(mine.reduce((a, b) => a + b, 0) / n * 10) / 10 : 0;
        const avgCls = n ? Math.round(scored.reduce((a, t) => a + t.cls, 0) / n * 10) / 10 : 0;
        const delta = Math.round((avgMine - avgCls) * 10) / 10;
        const prog = n > 1 ? Math.round((mine[n - 1] - mine[0]) * 10) / 10 : null;
        // 稳定度需要 ≥2 次才有波动可算（同班级版 calcPeriodStats）：n=1 时 σ 恒为 0、稳定度恒为 100
        const sd = n > 1 ? Math.round(Math.sqrt(mine.reduce((a, v) => a + (v - avgMine) ** 2, 0) / n) * 10) / 10 : null;
        const max = n ? Math.max(...mine) : null;
        const min = n ? Math.min(...mine) : null;
        const range = n > 1 ? Math.round((max - min) * 10) / 10 : 0;
        const winCnt = scored.filter(t => t.mine > t.cls).length;
        const assignCnt = scored.filter(t => t.type === 'assignment').length;
        const taskN = list.length;
        let trend = '—';
        if (prog !== null) {
            if (prog >= 3) trend = '显著回升';
            else if (prog >= 1) trend = '缓慢回升';
            else if (prog > -1) trend = '基本持平';
            else if (prog > -3) trend = '缓慢下滑';
            else trend = '明显下滑';
        }
        const stub = stKpStubList();
        return { list, n, taskN, avgMine, avgCls, delta, prog, sd, stable: sd === null ? null : Math.round((100 - sd) * 10) / 10, max, min, range, winCnt, assignCnt, examCnt: n - assignCnt, trend, stub };
    }

    // 个人周期结论规则表（when/cls/build 与班级 INSIGHT_RULES 同构；不做同期环比 → prog 直接参与趋势判定）
    const PERSON_INSIGHT_RULES = [
        {
            // prog 为 null 表示周期内只有 1 次有效任务：首末变化与趋势无从判定（同稳定度，至少需两次）。
            // 不加这层分流，n=1 时会拼出「最近一次较最早一次 null%，趋势判定「—」」这种脏句
            id: 'trend', when: s => s.n > 0, cls: () => 'i-blue',
            build: s => s.prog === null
                ? `个人平均得分率 <b>${s.avgMine}%</b>（班级基准 <b>${s.avgCls}%</b>，差 <b class="${s.delta >= 0 ? 'up' : 'down'}">${s.delta > 0 ? '+' : ''}${s.delta}%</b>）；周期内仅 1 次有效任务，首末变化与趋势无从判定（至少需两次作业或考试）。`
                : `个人平均得分率 <b>${s.avgMine}%</b>（班级基准 <b>${s.avgCls}%</b>，差 <b class="${s.delta >= 0 ? 'up' : 'down'}">${s.delta > 0 ? '+' : ''}${s.delta}%</b>）；周期内最近一次较最早一次 <b class="${s.prog >= 0 ? 'up' : 'down'}">${s.prog > 0 ? '+' : ''}${s.prog}%</b>，趋势判定「<b>${s.trend}</b>」（按当前周期内首末两次任务判定）。`
        },
        {
            // 仅 1 次任务时 σ / 稳定度不可算，这条结论整条不出（不写「稳定度 —…表现稳定」）
            id: 'stable', when: s => s.sd !== null,
            cls: s => s.sd >= 5 ? 'i-red' : (s.sd >= 3 ? 'i-amber' : 'i-green'),
            build: s => `稳定度 <b>${s.stable}</b>（标准差 ${s.sd}），最高 <b>${s.max}%</b> / 最低 <b>${s.min}%</b>，极差 ${s.range}%，${s.sd >= 5 ? '波动偏大，提升尚未稳定' : (s.sd >= 3 ? '波动中等，需关注状态起伏' : '表现稳定')}。`
        },
        {
            id: 'vsClass', when: s => s.n > 0,
            cls: s => s.winCnt >= s.n * 0.6 ? 'i-green' : (s.winCnt < s.n * 0.4 ? 'i-amber' : 'i-blue'),
            build: s => {
                const loseList = s.list.filter(t => t.mine !== null && t.mine <= t.cls).map(t => `「${stEsc(t.name)}」（${t.mine}% vs 班级 ${t.cls}%）`);
                return `${s.n} 次任务中 <b>${s.winCnt} 次</b>高于班级均${loseList.length ? `，${loseList.join('、')} 落后` : '，全部领先班级'}；其中作业 ${s.assignCnt} 次 · 考试 ${s.examCnt} 次。`;
            }
        },
        {
            id: 'stub', when: s => s.stub.length > 0, cls: () => 'i-red',
            build: s => `<b>${s.stub.length}</b> 个考核项命中个人顽固薄弱（≥3 次失分率 ≥40%）：<b>${s.stub.map(k => stEsc(k.node.name)).join('、')}</b>，建议安排个人专项加练而非随堂重复讲题。`
        },
        {
            id: 'status', when: s => !!s.statusRec, cls: s => s.statusRec.watch ? 'i-red' : 'i-green',
            build: s => `学生列表状态「<b>${s.statusRec.label}</b>」（公用范围 <b>${stScopeText()}</b> · 有效场次 <b>${s.statusRec.validN}</b> · 平均得分率 <b>${s.statusRec.avgRate}%</b>${s.statusRec.thinLevel ? '，有效任务不足 2 次，绝对水平仅供参考' : ''}，与学生学情页徽章同源；完整规则见 PRD XK-10）：${stEsc(s.statusRec.advice)}。`
        }
    ];

    // 学情状态说明条（趋势图下方）：只显示「状态标签 + 该标签的计算说明」。
    // 说明直接用状态引擎的 rec.reason（与学情页徽章悬停同一份文本，含实际数值，可手算复核），
    // 不再贴通俗建议文案：状态的“然后呢”属于个人教学建议区，这里只回答“是什么、怎么算出来的”。

    // 「个人顽固薄弱」卡副行：首位项 + 掌握度。掌握度允许并列最低，只报一个名字会让人以为另外几项不存在；
    // 并列时写明「并列最低」并按字符预算点出前 2 个名字，其余折成「等 N 项」；完整并列名单与每项的次数 / 章节证据
    // 在下方「个人知识图谱诊断」清单，不在卡里重复（副行宽约 172px，约 17 字/行，最多两行）
    function stKpStubSub(stub) {
        const top = stub[0];
        const ties = stub.filter(k => k.mastery === top.mastery);
        if (ties.length === 1) return `首位「<b>${stEsc(top.node.name)}</b>」掌握度 <b>${top.mastery}%</b>`;
        const picked = [];
        // 名字字符预算：副行宽约 172px、12px 下约 14 字/行，固定文案（并列最低 · 掌握度 x% + 引号）约 14 字，
        // 两行剩约 12 字；超出就只点一个名字并折成「等 N 项」，不把副行顶到三行
        let budget = 12;
        for (const k of ties) {
            if (picked.length >= 2) break;
            if (picked.length && k.node.name.length > budget) break;
            picked.push(k);
            budget -= k.node.name.length;
        }
        const rest = ties.length - picked.length;
        const names = picked.map(k => `「<b>${stEsc(k.node.name)}</b>」`).join('');
        return `并列最低${names}${rest > 0 ? `等 <b>${ties.length}</b> 项` : ''} · 掌握度 <b>${top.mastery}%</b>`;
    }

    // 个人周期概览渲染：KPI 卡（复用班级 period-kpi 样式）+ 周期结论（insight-list）
    function stKpRenderPeriodOverview() {
        const s = stKpPeriodStats();
        s.statusRec = ST_STATUS_BY_ID[stCurrentStudent().id] || null;
        const noData = stKpCache.tree && stKpCache.tree.noData;

        // KPI 卡（4 张）：趋势进退步与状态判定已结论化（见 PERSON_INSIGHT_RULES trend/status 条目），不再单独设卡避免口径重复
        // 不做同期环比：卡1 徽章 = 与班级基准之差，卡2 不带 delta，卡3 / 卡4 副行不带环比基准
        const kpiCards = [
            { label: '个人平均得分率', value: s.n ? s.avgMine : '—', unit: s.n ? '%' : '', tone: '',
              delta: s.n ? (s.delta > 0 ? '+' : '') + s.delta + '%' : null,
              deltaCls: s.delta >= 0 ? 'up' : 'down',
              tip: '与班级基准之差；数值本身为该生周期内各次任务个人得分率的算术平均（按任务次数平均，非按分值加权）',
              sub: `班级基准 <b>${s.n ? s.avgCls + '%' : '—'}</b> · 任务 ${s.n} 次` },
            { label: '稳定度', value: s.stable === null ? '—' : s.stable, unit: '', tone: s.sd !== null && s.sd > 5 ? 'tone-warn' : '',
              tip: '100 − 该生周期内各次得分率的标准差；越高越稳。至少需选择两次作业或考试，仅 1 次时无法计算波动',
              sub: s.sd === null
                  ? (s.n ? '仅纳入 <b>1</b> 次任务，无波动可算 · 至少选择两次作业或考试' : '本周期暂无该生得分数据')
                  : `标准差 <b>${s.sd}</b> · 最高 <b>${s.max !== null ? s.max + '%' : '—'}</b> · 最低 <b>${s.min !== null ? s.min + '%' : '—'}</b>` },
            { label: '个人顽固薄弱', value: noData ? '—' : s.stub.length, unit: noData ? '' : '个', tone: s.stub.length ? 'tone-bad' : '',
              tip: '该生同一考核项在 ≥3 次不同任务中失分率 ≥40%（与个人知识图谱诊断-顽固薄弱同源）；多项掌握度同为最低时副行改写「并列最低」（最多点 2 项，其余折成「等 N 项」），完整名单与各项证据见下方清单',
              sub: (noData ? '该学科演示知识体系未覆盖'
                  : (s.stub.length ? stKpStubSub(s.stub) : '本周期暂无顽固薄弱')) },
            { label: '高于班级场次', value: s.n ? s.winCnt + '/' + s.n : '—', unit: '', tone: '',
              tip: '该生个人得分率高于班级得分率的任务场次 / 周期内任务总数',
              sub: `落后场次 <b>${s.n - s.winCnt}</b> · 作业 ${s.assignCnt} · 考试 ${s.examCnt}` }
        ];
        st$('stKpPeriodKpiGrid').innerHTML = kpiCards.map((c, i) => `
            <div class="period-kpi ${c.tone}">
                <div class="pk-label"><span>${c.label}</span><span class="kpi-tip ${i === kpiCards.length - 1 ? 'tip-end' : ''}" tabindex="0" data-tip="${c.tip}">?</span></div>
                <div class="pk-value">${c.value}<span class="pk-unit">${c.unit}</span>${c.delta ? `<span class="pk-delta ${c.deltaCls}">${c.delta}</span>` : ''}</div>
                <div class="pk-sub">${c.sub}</div>
            </div>`).join('');

        const items = PERSON_INSIGHT_RULES.filter(r => r.when(s)).map(r => ({ cls: r.cls(s), html: r.build(s) }));
        st$('stKpPeriodInsightList').innerHTML = items.length
            ? items.map(it => `<div class="insight-item ${it.cls}"><div>${it.html}</div></div>`).join('')
            : '<div class="insight-item i-blue"><div>当前筛选范围内暂无该生任务数据。</div></div>';

        stKpRenderPeriodTrend();   // 该生周期得分趋势（口径与 KPI/结论同源；容器不可测量时由 stKpActivate 补渲染）

        // 趋势图下方说明条：状态标签 + 计算说明（与该生当前状态动态联动，未交 / 下滑 / 持续落后为红色提醒态）
        const note = st$('stKpPeriodStatusNote');
        const plain = st$('stKpPeriodStatusPlain');
        if (s.statusRec) {
            note.classList.toggle('note-watch', !!s.statusRec.watch);
            plain.innerHTML = '<span class="st-kp-status-plain-label">' + stEsc(s.statusRec.label) + '</span>' +
                '<span class="st-kp-status-calc">' + stEsc(s.statusRec.reason) + '</span>';
        } else {
            note.classList.remove('note-watch');
            plain.innerHTML = '<span class="st-kp-status-calc">当前筛选范围内暂无该生状态判定</span>';
        }
    }

    /* ---- 学情来源弹窗（交互同学科学情 filterModalOverlay：作业/考试双栏 + 栏头全选计数 + 确定/取消） ---- */

    // 默认勾选：ST_KP_TASKS 无 checked 字段即为选中；弹窗内取消勾选写回 checked:false，由 stKpTaskList 过滤
    const stKpTaskOn = (t) => t.checked !== false;

    // 弹窗任务池：当前学科 + 时间范围（含取消勾选项；直接返回 ST_KP_TASKS 原始引用以写回勾选态）
    function stKpModalPool() {
        const [from, to] = stKpTimeRange();
        const subject = stKpState.time.subject;
        return ST_KP_TASKS.filter(t => t.subject === subject && t.date >= from && t.date <= to);
    }

    // 单栏渲染（同学科学情 renderSourceColumn：空列显示空态并清全选；列表项带日期）
    function stKpModalColumn(list, containerId, checkAllId, emptyId) {
        const container = st$(containerId);
        const checkAll = st$(checkAllId);
        const emptyEl = st$(emptyId);
        if (list.length === 0) {
            container.innerHTML = '';
            checkAll.checked = false;
            emptyEl.style.display = 'flex';
            return;
        }
        emptyEl.style.display = 'none';
        checkAll.checked = list.every(stKpTaskOn);
        container.innerHTML = list.map(t => `
            <label class="check-item">
                <input type="checkbox" class="modal-item-checkbox" data-name="${stEsc(t.name)}" ${stKpTaskOn(t) ? 'checked' : ''}>
                <i class="fas fa-folder"></i>
                <span>${stEsc(t.name)}</span>
                <span class="item-date">${t.date}</span>
            </label>
        `).join('');
        container.querySelectorAll('.modal-item-checkbox').forEach(cb => {
            cb.onchange = (e) => {
                const t = list.find(x => x.name === e.target.dataset.name);
                if (t) t.checked = e.target.checked;   // 勾选变更即时写回任务池（同学科学情：取消不回滚，确定后才重算口径）
                stKpRenderFilterModal();
            };
        });
    }

    // 弹窗全量渲染：双栏列表 + 栏头计数「(已选/总数)」
    function stKpRenderFilterModal() {
        const pool = stKpModalPool();
        const assigns = pool.filter(t => t.type === 'assignment');
        const exams = pool.filter(t => t.type === 'exam');
        stKpModalColumn(assigns, 'stKpModalAssignList', 'stKpCheckAllAssignments', 'stKpAssignEmpty');
        stKpModalColumn(exams, 'stKpModalExamList', 'stKpCheckAllExams', 'stKpExamEmpty');
        st$('stKpLabelAssignCount').innerText = '(' + assigns.filter(stKpTaskOn).length + '/' + assigns.length + ')';
        st$('stKpLabelExamCount').innerText = '(' + exams.filter(stKpTaskOn).length + '/' + exams.length + ')';
        stKSyncScopeEcho();   // 勾选/全选/时间变更任一入口都会落到本函数，回显统一在此收口
    }

    // 个人周期得分趋势（原学情来源弹窗趋势图迁入概览）：x = 当前学科+时间范围已勾选任务（stKpTaskList，日期升序）；
    // 折线 = 个人得分率（蓝实线，考试▲/作业●）+ 班级得分率（灰虚线）；与 KPI/结论同口径，勾选变更经确定→stKpRenderAll 刷新；
    // 无 pin 高亮（勾选联动语义属弹窗，概览仅呈现纳入统计任务的整体趋势）
    function stKpRenderPeriodTrend() {
        const dom = st$('stKpPeriodTrendChart');
        if (!dom) return;
        if (st$('stViewKnowledge').hidden || !dom.offsetWidth) return;   // 页签未激活/容器不可测量时跳过，stKpActivate 时补渲染
        if (!window.echarts) { setTimeout(stKpRenderPeriodTrend, 150); return; }
        const chart = echarts.getInstanceByDom(dom) || echarts.init(dom);
        const items = stKpTaskList(stCurrentStudent());
        const emptyEl = st$('stKpPeriodTrendEmpty');
        if (!items.length) {
            chart.clear();
            emptyEl.style.display = 'flex';
            return;
        }
        emptyEl.style.display = 'none';
        chart.setOption({
            animation: false,
            tooltip: {
                trigger: 'axis',
                backgroundColor: 'rgba(48, 59, 86, 0.92)',
                borderWidth: 0,
                textStyle: { color: '#fff', fontSize: 12 },
                formatter: (params) => {
                    const x = items[params[0].dataIndex];
                    return '<div style="font-weight:600;margin-bottom:2px">' + stEsc(x.name) + '</div>' +
                        '<div style="color:#b8c0d4">' + x.date + ' · ' + (x.type === 'exam' ? '考试' : '作业') + '</div>' +
                        params.map(p => p.marker + p.seriesName + '：<b>' + p.value + '%</b>').join('<br>');
                }
            },
            grid: { left: 44, right: 24, top: 36, bottom: 52 },
            xAxis: {
                type: 'category', data: items.map(x => x.name), boundaryGap: false,
                axisLabel: { interval: 0, fontSize: 10, color: '#64748b', lineHeight: 14, formatter: (v) => v.length > 8 ? v.slice(0, 8) + '…' : v },
                axisTick: { show: false }, axisLine: { lineStyle: { color: '#e2e8f0' } }
            },
            yAxis: {
                type: 'value', name: '得分率(%)', min: 0, max: 100,
                nameTextStyle: { color: '#94a3b8', fontSize: 10 },
                splitLine: { lineStyle: { color: '#f1f5f9' } },
                axisLabel: { color: '#94a3b8', fontSize: 10 }
            },
            series: [
                {
                    name: '个人得分率', type: 'line', smooth: true, z: 3,
                    data: items.map(x => ({ value: x.mine, symbol: x.type === 'exam' ? 'triangle' : 'circle', symbolSize: x.type === 'exam' ? 11 : 8 })),
                    lineStyle: { width: 2.5, color: '#3b82f6' },
                    itemStyle: { color: '#3b82f6', borderColor: '#fff', borderWidth: 1.5 },
                    label: { show: true, position: 'top', fontSize: 10, fontWeight: 700, color: '#2563eb', formatter: (p) => p.value + '%' }
                },
                {
                    name: '班级得分率', type: 'line', smooth: true,
                    data: items.map(x => x.cls),
                    symbol: 'circle', symbolSize: 5,
                    lineStyle: { width: 2, type: 'dashed', color: '#94a3b8' },
                    itemStyle: { color: '#94a3b8' }
                }
            ]
        }, true);
    }

    // 周选控件 hint（复用主模块算法文案格式）
    function stKpUpdateWeekHint() {
        const hint = st$('stKpWeekHint');
        const range = stKpWeekDates(stKpState.time.week);
        // 周提示文本格式对齐学科学情周档（短横线，避免两处同义控件一边斜杠一边短横线）
        hint.textContent = range ? range[0].slice(5) + ' ~ ' + range[1].slice(5) : '--';
    }

    // 时间筛选档位对应的日期控件显隐（同学科学情顶部 showPicker 逻辑）；切到学年档时同步下拉当前值防状态不一致
    function stKpShowTimePicker(mode) {
        const map = { year: 'stKpYearPicker', month: 'stKpMonthPicker', week: 'stKpWeekPicker', custom: 'stKpCustomRange' };
        Object.keys(map).forEach(k => { st$(map[k]).style.display = k === mode ? 'flex' : 'none'; });
        if (mode === 'week') stKpUpdateWeekHint();
        if (mode === 'year') stKpState.time.year = st$('stKpYearSelect').value;
    }

    // 时间筛选变更统一出口：重渲染概览派生模块（内含胶囊回显），弹窗打开时同步刷新任务池列表与底栏回显
    function stKpTimeChanged() {
        stKpRenderAll();
        if (st$('stKpFilterModalOverlay').classList.contains('show')) stKpRenderFilterModal();
    }

    // 个人树构造函数（原 stKpTreeOf 内联 clone 抽出）：掌握度只依赖「任务数 + 学号 + 节点名」、与任务明细无关，
    // nTasks 传当前周期已选任务数（证据覆盖度因子：任务越少越贴近班级基准）
    function stKpPersonTree(base, student, nTasks) {
        const coverage = Math.max(0.35, Math.min(1, nTasks / 6));   // 证据覆盖度：<6 份任务时个人特征弱化
        const freqScale = nTasks / 6;
        const clone = (n) => {
            const r = stSeed(student.id * 13 + n.name.length * 7 + n.level * 3);
            const m = Math.max(4, Math.min(99, Math.round((n.mastery + (r - 0.42) * 30 * coverage) * 10) / 10));
            const freq = Math.max(0, Math.round(((n.freq || 10) + Math.floor(stSeed(student.id + n.name.length) * 8)) * freqScale));
            const c = { name: n.name, level: n.level, mastery: m, classMastery: n.mastery, freq, lostCnt: freq ? Math.max(1, Math.round(freq * (100 - m) / 100)) : 0, nTasks };
            if (n.children) c.children = n.children.map(clone);
            return c;
        };
        return clone(base);
    }

    // 学生个人树：克隆班级树，按学号种子重算个人掌握度（确定性，刷新不变）
    // 任务数因子：范围内任务越少，个人偏移越收敛于班级基准（证据不足），频次/失分随任务数缩放
    // 演示知识体系仅覆盖数学：其他学科返回 noData 空树，各模块进入空态（任务清单仍展示该学科任务）
    function stKpTreeOf(student) {
        const subject = stKpState.time.subject;
        if (subject !== '数学') {
            stKpCache.tree = { name: subject + '知识体系', level: 0, mastery: 0, classMastery: 0, children: [], nTasks: stKpTaskList(student).length, noData: true };
            stKpCache.byName = {};
            return stKpCache.tree;
        }
        const base = stKpState.dimension === 'kp' ? AppData.kpTree : AppData.abilityTree;
        const nTasks = stKpTaskList(student).length;
        const tree = stKpPersonTree(base, student, nTasks);
        const byName = {};
        (function walk(n, parent, chapter, path) {
            byName[n.name] = { node: n, parent: parent ? parent.name : null, chapter, path: path.join(' / '), level: n.level };
            (n.children || []).forEach(c => walk(c, n, n.level === 1 ? n.name : chapter, path.concat(n.name)));
        })(tree, null, null, []);
        stKpCache.tree = tree;
        stKpCache.byName = byName;
        return tree;
    }

    function stKpFlatten(tree, excludeRoot) {
        const out = [];
        (function walk(n) { if (!(excludeRoot && n.level === 0)) out.push(n); (n.children || []).forEach(walk); })(tree);
        return out;
    }

    // 学生掌握档位：全校共用「设置掌握程度」档位配置——直接委托学科学情 statusOf（读 masteryLevels），
    // 档位名称/颜色随档位切换（3 档：掌握/一般/未掌握；4 档：优秀/掌握/一般/未掌握）
    function stKpStatus(m) {
        const s = statusOf(m);
        return { name: s.name, color: s.color, hex: s.hexColor, cls: s.cls };
    }

    // 个人知识点着色：按个人掌握档位取色（个人树内无该节点 → 灰），与个人图谱节点 / 目录色点同源
    function stKpKpHexOf(name) {
        const info = stKpCache.byName ? stKpCache.byName[name] : null;
        return info ? stKpStatus(info.node.mastery).hex : '#94a3b8';
    }

    function stKpIcon(level) {
        return stKpState.dimension === 'kp' ? (LEVEL_ICONS[level] || LEVEL_ICONS[1]) : ABILITY_ICON;
    }

    function stKpLabel() {
        return stKpState.dimension === 'kp' ? '知识点' : '能力';
    }

    // 维度切换双入口同步：模块 02「知识点维度分析」头（top-nav-link）与「个人教学建议」卡片头（kg-chip）
    // 操作的是同一个 stKpState.dimension，因此两处永远同态；建议条目由 stKpRenderAdvice 按当前维度重算，
    // 与摘要卡 / 诊断卡 / 明细数值逐项同源（不存在「建议一套维度、分析另一套维度」的错位）
    function stKpSyncDimTabs() {
        const isKp = stKpState.dimension === 'kp';
        const noData = !!(stKpCache.tree && stKpCache.tree.noData);   // 演示未覆盖学科不带计数
        const kpText = noData ? '知识点' : '知识点 (' + stKpFlatten(AppData.kpTree, true).length + ')';
        const abText = noData ? '能力' : '能力 (' + stKpFlatten(AppData.abilityTree, true).length + ')';
        // 模块 02 头：带计数的导航式切换
        const tabKp = st$('stKpTabKp'), tabAb = st$('stKpTabAbility');
        if (tabKp) {
            tabKp.textContent = kpText;
            tabKp.classList.toggle('active', isKp);
            tabKp.style.color = isKp ? 'var(--primary)' : 'var(--text-muted)';
        }
        if (tabAb) {
            tabAb.textContent = abText;
            tabAb.classList.toggle('active', !isKp);
            tabAb.style.color = !isKp ? 'var(--primary)' : 'var(--text-muted)';
        }
        // 建议卡头：不带计数（标题行留给维度名与说明），只同步选中态与无障碍属性
        const advKp = st$('stKpAdviceTabKp'), advAb = st$('stKpAdviceTabAbility');
        if (advKp) { advKp.classList.toggle('active', isKp); advKp.setAttribute('aria-selected', String(isKp)); }
        if (advAb) { advAb.classList.toggle('active', !isKp); advAb.setAttribute('aria-selected', String(!isKp)); }
        // 建议卡头文案：显式标出当前维度，避免把建议里的数字误读成另一套维度口径
        const hint = st$('stKpAdviceHint');
        if (hint) hint.textContent = '当前维度：' + (isKp ? '知识点' : '能力') + ' · 基于该生周期作答证据 · 数据与知识点分析同源';
    }

    // 摘要卡：考核项数量 / 未掌握 / 个人失分题次 / 个人均分率（对比班级）/ 顽固薄弱项
    function stKpRenderCards() {
        const student = stCurrentStudent();
        const label = stKpLabel();
        const nodes = stKpFlatten(stKpCache.tree, true);
        const unmastered = nodes.filter(n => n.mastery < unmasteredThreshold()).length;
        const lostTotal = nodes.reduce((a, n) => a + n.lostCnt, 0);
        const avgM = nodes.length ? Math.round(nodes.reduce((a, n) => a + n.mastery, 0) / nodes.length * 10) / 10 : 0;
        const avgC = nodes.length ? Math.round(nodes.reduce((a, n) => a + n.classMastery, 0) / nodes.length * 10) / 10 : 0;
        const delta = Math.round((avgM - avgC) * 10) / 10;
        const stub = stKpStubList();

        st$('stKpTitleText').textContent = label + '分析明细';
        // 卡1：知识点维度覆盖率口径「周期已检测 x / 全体系总数」（同学科学情 XK-05 卡1 逻辑，证据判定
        // stKpEvidenceStateOf 的 period + history；不随「查看全部知识点」范围开关变化——统计红线）；能力维度 = 非根节点总数
        const card1UnitEl = st$('stKpCard1').querySelector('.value-unit');
        const b4 = st$('stKpBadge4');
        if (stKpCache.tree.noData) {
            // 演示知识体系未覆盖该学科：卡片置 '--'，避免误读为 0 个知识点（覆盖率口径不适用，恢复单位）
            st$('stKpTitle1').textContent = label + '数量';
            st$('stKpVal1').textContent = '--';
            if (card1UnitEl) card1UnitEl.style.display = '';
            st$('stKpVal2').textContent = '--';
            st$('stKpVal3').textContent = '--';
            st$('stKpVal4').textContent = '--';
            st$('stKpVal5').textContent = '--';
            b4.textContent = '该学科演示数据未覆盖';
            b4.className = 'badge';
        } else {
            if (stKpState.dimension === 'kp') {
                const covered = nodes.filter(n => {
                    const evidence = stKpEvidenceStateOf(n.name).state;
                    return evidence === 'period' || evidence === 'history';
                }).length;
                st$('stKpTitle1').textContent = '周期已检测知识点';
                st$('stKpVal1').textContent = covered;   // 仅显示已检测数量（覆盖率分母不再并列展示）
                if (card1UnitEl) card1UnitEl.style.display = '';   // 恢复单位「个」
            } else {
                st$('stKpTitle1').textContent = label + '数量';
                st$('stKpVal1').textContent = nodes.length;
                if (card1UnitEl) card1UnitEl.style.display = '';
            }
            st$('stKpTitle2').textContent = '未掌握数量';
            st$('stKpVal2').textContent = unmastered;
            st$('stKpBadge2').innerText = '得分率 < ' + unmasteredThreshold() + '%';   // 徽章随「设置掌握程度」档位联动（同学科学情 badgeMasteryThreshold）
            st$('stKpVal3').textContent = lostTotal;
            // 卡4 = 节点掌握度均值（非任务得分率均值；任务口径得分率见 ST-04 卡1，两者不得同卡混称）
            // 当前隐藏（#stKpCard4 display:none）：节点掌握度均值与任务得分率均值并排容易被读成同一个数；
            // 写入逻辑保留，口径与结构待 PRD ST-06 定后可直接恢复展示
            st$('stKpTitle4').textContent = label + '平均掌握度';
            st$('stKpVal4').textContent = avgM;
            b4.textContent = '与班级 ' + (delta > 0 ? '+' : '') + delta + '%';
            b4.className = 'badge ' + (delta >= 0 ? 'badge-success' : 'badge-danger');
        }
        st$('stKpTitle5').textContent = '顽固薄弱' + label;
        if (!stKpCache.tree.noData) st$('stKpVal5').textContent = stub.length;
        // 卡5 徽章恒为判定口径说明（不做同期环比，不出现「环比新增/减少/持平」）
        (function () {
            const b5 = st$('stKpBadge5');
            if (!b5) return;
            b5.textContent = '≥3次失分率≥40%';
            b5.className = 'badge badge-danger';
        })();

        // 维度切换双入口同步（模块 02 头 + 个人教学建议卡片头），计数与个人树同口径
        stKpSyncDimTabs();

        // 层级页签文案
        const tabs = st$('stKpTableTabs').querySelectorAll('span');
        const labels = ['全部', '一级' + label, '二级' + label, '三级' + label];
        tabs.forEach((t, i) => { t.textContent = labels[i] || t.textContent; });
    }

    // 目录数据源：图谱视图固定知识点树（同步主模块 kgRenderModules 的 useKpDir 逻辑），其余视图跟随当前维度
    function stKpDirTreeOf() {
        return stKpState.view === 'graph' ? stKpGraphTreeOf().tree : stKpCache.tree;
    }

    // 目录开关状态：kp 维度与图谱视图共用 modules，ability 维度独立记忆（对齐主模块 dirStateOf）
    function stKpDirStateOf() {
        if (stKpState.dimension === 'kp' || stKpState.view === 'graph') return stKpState.modules;
        if (!stKpState.abilityModules) stKpState.abilityModules = {};
        return stKpState.abilityModules;
    }

    // 目录/范围开关是否按知识点证据口径消费（知识点维度或图谱固定知识点树；能力维度无证据状态概念，同步主模块 useKpDir）
    function stKpUseKpDir() { return stKpState.dimension === 'kp' || stKpState.view === 'graph'; }

    // 范围开关保留过滤（同步主模块 kpScopeKeep）：未勾选时零覆盖一级模块整棵隐藏、有覆盖模块内 none 节点隐藏
    // （history/unlearned 保留：历史线索 + 结构完备）；勾选后全量；仅渲染层，统计口径不随开关变化
    function stKpScopeKeep(n) {
        if (stShowAllKp || !stKpUseKpDir()) return true;
        if (n.level === 0) return true;
        if (n.level === 1) return kpModuleCoverage(n.name).covered > 0;
        return evidenceStateOf(n.name).state !== 'none';
    }

    // 目录过滤变化后刷新当前视图（渲染层过滤，统计口径不受影响，对齐主模块 refreshViewsForDir）
    function stKpRefreshViewsForDir() {
        if (stKpState.view === 'tree') stKpInitTreeChart();
        else if (stKpState.view === 'table') stKpRenderTable(stKpState.tableMode);
        else if (stKpState.view === 'graph') stKpRenderGraph();
    }

    // 左侧统一目录（同步学科学情 kgRenderModules）：色点 + 名称 + 该生得分率徽章 + 覆盖/计数徽章，点击开关过滤；范围开关联动显隐
    function stKpRenderChapters() {
        const listEl = st$('stKpModuleList');
        if (!listEl) return;
        const useKpDir = stKpUseKpDir();
        const tree = stKpDirTreeOf();
        const state = stKpDirStateOf();
        const modules = (tree && tree.children) || [];
        // 范围开关联动目录（同步主模块）：默认仅显示周期学情包含的知识点模块（零覆盖模块行隐藏，计数随可见集合）；
        // 勾选后显示全部（零覆盖模块琥珀警示 + 可开关）；隐藏模块的开关状态字典保留，恢复显示不丢
        const dirModules = (useKpDir && !stShowAllKp)
            ? modules.filter(m => kpModuleCoverage(m.name).covered > 0)
            : modules;
        listEl.innerHTML = dirModules.map(m => {
            const on = state[m.name] !== false;
            const count = stKpFlatten(m, false).length;
            const st = stKpStatus(m.mastery);
            // 知识点目录：覆盖徽章「已考x/y」（有检测证据 period+history / 子树总数，学科级资产与班级同口径）；
            // 零覆盖模块降饱和 + 得分率徽章替换为「未检测」（未知 ≠ 未掌握）
            const cov = useKpDir ? kpModuleCoverage(m.name) : null;
            const zeroCov = !!cov && cov.covered === 0;
            // 目录色点 = 该模块（或能力）的个人掌握度档位色（无证据灰），不再按模块类型取色
            const dotColor = zeroCov ? '#94a3b8' : st.hex;
            const countHtml = cov
                ? '<span class="kg-mod-cov' + (zeroCov ? ' zero' : '') + '" title="本期已检测 ' + cov.covered + ' / 共 ' + cov.total + ' 个知识点（含周期外历史证据）">已考' + cov.covered + '/' + cov.total + '</span>'
                : '<span class="kg-mod-count">' + count + '</span>';
            const scoreHtml = zeroCov
                ? '<span class="kg-mod-score kg-mod-none" title="本期任务未覆盖该模块，暂无作答证据（未知 ≠ 未掌握）">未检测</span>'
                : '<span class="kg-mod-score" style="color:' + st.hex + ';background:' + st.hex + '1a" title="该生周期汇总得分率">' + Math.round(m.mastery) + '%</span>';
            return '<div class="kg-module-item' + (on ? '' : ' off') + (zeroCov ? ' zero-coverage' : '') + '" data-module="' + stEsc(m.name) + '" title="点击在视图中' + (on ? '隐藏' : '显示') + '该模块">' +
                '<i class="kg-mod-dot" style="background:' + dotColor + '"></i>' +
                '<span class="kg-mod-name">' + stEsc(m.name) + '</span>' +
                scoreHtml +
                countHtml + '</div>';
        }).join('');
        listEl.querySelectorAll('.kg-module-item').forEach(item => {
            item.onclick = () => {
                state[item.dataset.module] = state[item.dataset.module] === false;
                stKpRenderChapters();
                stKpRefreshViewsForDir();
            };
        });
        const onCnt = dirModules.filter(m => state[m.name] !== false).length;
        const cntEl = st$('stKpModuleCount');
        if (cntEl) cntEl.innerText = onCnt + '/' + dirModules.length;
        const titleEl = st$('stKpDirTitle');
        if (titleEl) titleEl.innerText = useKpDir ? '知识模块' : '核心素养';
        // 「查看全部知识点」复选框：仅知识点目录显示（能力树无证据状态概念；noData 学科无模块不渲染）；勾选态与 stShowAllKp 同步
        const showAllWrap = st$('stKpShowAllWrap');
        const showAllBox = st$('stKpShowAll');
        if (showAllWrap) {
            // 用 inline-flex 而非 ''（.kg-check 基类 display:flex 会覆盖 <label> 默认隐藏语义）；能力维度直接隐藏复选框本体
            showAllWrap.style.display = (useKpDir && modules.length) ? 'inline-flex' : 'none';
            if (showAllBox) showAllBox.checked = stShowAllKp;
        }
    }

    // 个人树状图底部图例：随「设置掌握程度」3/4 档实时生成（色块与节点着色同源 stKpStatus→statusOf/masteryLevels，全校共用档位配置）+ 灰色无证据标识
    function stKpRenderTreeLegend() {
        const el = st$('stKpTreeLegend');
        if (!el) return;
        const n = masteryLevels.length;
        const items = masteryLevels.map((lv, i) => {
            const hex = i >= n - 1 ? '#ef4444' : (i === n - 2 ? '#f59e0b' : '#10b981');
            const range = i === 0 ? `≥${lv.min}%` : (i === n - 1 ? `<${lv.max}%` : `${lv.min}~${lv.max}%`);
            return `<span class="tl-item"><i class="tl-sw" style="background:${hex}"></i>${lv.name} ${range}</span>`;
        }).join('');
        el.innerHTML = `<span class="tl-title">掌握程度：</span>${items}`
            + '<span class="tl-item"><i class="tl-sw" style="background:#94a3b8"></i>无作答证据 / 未覆盖</span>'
            + '<span class="legend-note">档位随「设置掌握程度」联动 · 灰色节点不展示个人掌握度（未知 ≠ 未掌握）</span>';
    }

    // 个人树状图：结构与班级版一致，节点色随个人掌握度
    function stKpInitTreeChart() {
        const dom = st$('stKpTreeChart');
        if (!dom || st$('stViewKnowledge').hidden) return;   // 视图隐藏期间跳过，切页签时补渲染
        if (dom.offsetWidth === 0) return;   // 学生追踪视图整体隐藏时容器不可测量，跳过（切回时由 stKpActivate 补渲染）
        if (!window.echarts) { setTimeout(stKpInitTreeChart, 500); return; }
        if (!stKpTreeChart) stKpTreeChart = echarts.getInstanceByDom(dom) || echarts.init(dom);
        // 渲染层过滤：剔除统一目录中关闭的一级模块与范围开关外节点（数据源与统计口径不受影响，对齐主模块 initTreeChart）
        const shown = stKpDirStateOf();
        const fullTree = stKpCache.tree;
        const tree = Object.assign({}, fullTree, { children: (fullTree.children || []).filter(c => shown[c.name] !== false) });
        // 证据四态灰色编码（仅知识点维度，同步主模块）：none/unlearned 恒灰（勾选「查看全部知识点」后仍灰）；
        // 范围开关仅控制 none 显隐（stKpScopeKeep），不影响配色；无证据节点不展示个人掌握度（未知 ≠ 未掌握）
        const useKpEv = stKpState.dimension === 'kp';
        const process = (n) => {
            const ev = (useKpEv && n.level > 0 && !n.noData) ? evidenceStateOf(n.name) : null;
            const gray = !!ev && (ev.state === 'none' || ev.state === 'unlearned');
            const item = {
                name: n.name,
                evState: ev ? ev.state : null,
                value: n.noData ? '--' : (gray ? null : n.mastery.toFixed(1)),
                itemStyle: { color: (n.noData || gray) ? '#94a3b8' : stKpStatus(n.mastery).hex },   // 未覆盖学科/无证据节点置灰，避免红色节点误导为低掌握
                children: n.children ? n.children.filter(stKpScopeKeep).map(process) : []
            };
            if (gray) item.label = { color: '#94a3b8' };
            return item;
        };
        const data = process(tree);
        // 末级节点行距保障：同主模块 initTreeChart，按可见叶子数动态增高容器（每叶 18px，保底 460px）
        const leafCount = (function cnt(n) {
            return (n.children && n.children.length) ? n.children.reduce((s, c) => s + cnt(c), 0) : 1;
        })(data);
        dom.style.height = Math.max(460, Math.ceil(leafCount * 18)) + 'px';
        stKpTreeChart.setOption({
            tooltip: {
                formatter: (p) => {
                    const pd = p.data || {};
                    if (pd.evState === 'none') return stEsc(p.name) + '<br>已学 · 本期暂无作答证据（未知 ≠ 未掌握）';
                    if (pd.evState === 'unlearned') return stEsc(p.name) + '<br>教学进度未到 · 未学（仅衔接，不布置加练）';
                    const info = stKpCache.byName[p.name];
                    const n = info ? info.node : null;
                    const cm = n ? n.classMastery : '--';
                    return stEsc(p.name) + '：个人 ' + p.value + '% · 班级 ' + cm + '%';
                }
            },
            series: [{
                type: 'tree',
                orient: 'LR',
                data: [data],
                left: '13%', right: '24%', top: '2%', bottom: '2%',
                symbolSize: 9,
                label: { position: 'left', align: 'right', verticalAlign: 'middle', fontSize: 12, distance: 8, color: '#334155' },
                leaves: { label: { position: 'right', align: 'left', verticalAlign: 'middle', distance: 8 } },
                lineStyle: { color: '#cbd5e1', width: 1.5, curveness: 0.5 },
                itemStyle: { borderWidth: 1.5, borderColor: '#ffffff' },
                initialTreeDepth: -1,
                expandAndCollapse: true,
                animationDuration: 400
            }]
        }, true);
        dom.classList.add('loaded');
        stKpRenderTreeLegend();   // 底部图例不依赖重渲染，紧随图表渲染同步刷新
        stKpTreeChart.resize();
    }

    // 表格：个人得分率 / 班级得分率 / 与班级差值 / 掌握程度
    // 「个人失分次数」与「操作」两列本期不做（失分题次口径仍在摘要卡与失分明细里）；
    // 详情弹窗入口不随列消失——知识点名本身可点，复用同一条 data-stkp-detail 委托
    function stKpRenderTable(mode) {
        const label = stKpLabel();
        st$('stKpTableHead').innerHTML = '<tr>' +
            '<th>' + label + '</th>' +
            '<th>考察频次 (次)</th>' +
            '<th>个人得分率 (%)</th>' +
            '<th>班级得分率 (%)</th>' +
            '<th>与班级差值 (%)</th>' +
            '<th>掌握程度</th></tr>';

        const isAll = mode === 0;
        // 渲染层过滤：目录中关闭的一级模块整棵子树不进表格 + 范围开关同口径（与树状图/图谱一致，对齐主模块 currentTableRows）
        const shown = stKpDirStateOf();
        let nodes = [];
        ((stKpCache.tree && stKpCache.tree.children) || []).filter(c => shown[c.name] !== false)
            .forEach(c => stKpFlatten(c, true).forEach(n => nodes.push(n)));
        if (stKpUseKpDir()) nodes = nodes.filter(stKpScopeKeep);
        if (mode > 0) nodes = nodes.filter(n => n.level === mode);

        if (!nodes.length) {
            const emptyMsg = (stKpCache.tree && stKpCache.tree.noData)
                ? '该学科知识点演示数据未覆盖，仅任务清单与已选份数可用'
                : '暂无符合条件的数据';
            st$('stKpTableBody').innerHTML = '<tr><td colspan="6" style="padding: 40px; color: var(--text-muted);">' + emptyMsg + '</td></tr>';
            return;
        }
        st$('stKpTableBody').innerHTML = nodes.map(d => {
            const m = d.mastery, cm = d.classMastery;
            const diff = Math.round((m - cm) * 10) / 10;
            const diffColor = diff < 0 ? 'var(--danger)' : (diff > 0 ? 'var(--success)' : 'var(--text-main)');
            const diffText = diff > 0 ? '+' + diff : diff;
            const st = stKpStatus(m);
            const icon = stKpIcon(d.level);
            const paddingLeft = isAll ? (24 + (d.level - 1) * 24) : 24;
            // 无证据节点（none 已学未考 / unlearned 未学，仅知识点维度）：数值列置「—」（未知 ≠ 未掌握，与主模块表格同口径）
            const ev = stKpUseKpDir() && d.level > 0 && !treeNoData() ? evidenceStateOf(d.name) : null;
            const noEv = !!ev && (ev.state === 'none' || ev.state === 'unlearned');
            const cellsHtml = noEv
                ? '<td>—</td><td style="color:#94a3b8">—</td><td>—</td><td>—</td>' +
                  '<td><span class="status-label" style="color:#94a3b8;background:#f1f5f9">' + (ev.state === 'unlearned' ? '未学·仅衔接' : '本期未检测') + '</span></td>'
                : '<td>' + d.freq + '</td>' +
                  '<td style="font-weight:700; color:' + st.color + '">' + m.toFixed(1) + '%</td>' +
                  '<td>' + cm + '%</td>' +
                  '<td style="font-weight:700; color:' + diffColor + '">' + diffText + '%</td>' +
                  '<td><span class="status-label ' + st.cls + '">' + st.name + '</span></td>';
            return '<tr>' +
                '<td style="text-align:left; padding-left: ' + paddingLeft + 'px;">' +
                '<span class="tree-node-icon ' + icon.c + '">' + icon.t + '</span>' +
                '<span class="st-kp-tb-name' + (isAll && d.level === 1 ? ' is-lv1' : '') + '" data-stkp-detail="' + stEsc(d.name) + '" title="查看「' + stEsc(d.name) + '」详情">' + stEsc(d.name) + '</span></td>' +
                cellsHtml +
                '</tr>';
        }).join('');
    }

    // 当前个人树是否为未覆盖学科（表格无证据判定门控）
    function treeNoData() { return !!(stKpCache.tree && stKpCache.tree.noData); }

    function stKpSwitchView(view) {
        stKpState.view = view;
        st$('stKpBtnTree').classList.toggle('active', view === 'tree');
        st$('stKpBtnTable').classList.toggle('active', view === 'table');
        st$('stKpBtnGraph').classList.toggle('active', view === 'graph');
        st$('stKpTreeView').style.display = view === 'tree' ? 'block' : 'none';
        st$('stKpTableView').style.display = view === 'table' ? 'block' : 'none';
        st$('stKpGraphView').style.display = view === 'graph' ? 'block' : 'none';
        // 图谱专属控件（布局切换 / 适应画布 / 工具栏 / 详情面板）与三栏布局随视图切换（同步学科学情 .graph-view 机制）
        st$('stKpAnalysisSection').classList.toggle('graph-view', view === 'graph');
        st$('stKpLayout').classList.toggle('view-graph', view === 'graph');
        stKpRenderChapters();   // 目录数据源随视图变化（图谱视图固定知识点目录，同步主模块 switchView 内 kgRenderModules 调用）
        if (view === 'tree') {
            stKpInitTreeChart();
            // ECharts 在隐藏容器（学生追踪视图整体隐藏 / 树状视图刚切回）上 resize 会把 canvas 回退到 100×dpr，需门控
            if (st$('stKpTreeChart').offsetWidth > 0) stKpTreeChart?.resize();
        } else if (view === 'graph') {
            stKpRenderGraph();   // 力导向 / 放射布局依赖画布实际尺寸，从隐藏恢复必须整体重渲染
            if (stKpGraphChart) stKpGraphChart.resize();
        } else {
            stKpRenderTable(stKpState.tableMode);
        }
        window.dispatchEvent(new Event('resize'));
    }

    function stKpSetChapters(expanded) {
        stKpState.chapters = expanded;
        st$('stKpChapterSidebar').hidden = !expanded;
        const btn = st$('stKpToggleChapters');
        btn.setAttribute('aria-expanded', String(expanded));
        btn.setAttribute('aria-label', expanded ? '收起目录' : '展开目录');
        btn.querySelector('span').textContent = expanded ? '收起目录' : '展开目录';
        btn.querySelector('i').className = expanded ? 'fas fa-outdent' : 'fas fa-indent';
        st$('stKpLayout').classList.toggle('chapters-collapsed', !expanded);
        requestAnimationFrame(() => { if (stKpState.view === 'tree') stKpTreeChart?.resize(); });
    }

    function stKpSwitchDimension(dim) {
        if (stKpState.dimension === dim) return;
        stKpState.dimension = dim;
        stKpRenderAll();
    }

    /* ---- 个人知识图谱诊断 ---- */

    // 顽固薄弱：个人掌握度低于未掌握阈值（unmasteredThreshold，随「设置掌握程度」档位联动，默认 <60）的二/三级节点，按掌握度升序取前 5（命中次数种子生成）
    // 判定前提：范围内 ≥3 次不同任务失分——任务不足时无顽固薄弱
    // 并列规则：掌握度相同即同名次（1 / 1 / 3…）；并列最低组全部标「并列最低」且均按优先专项编排；
    // 截断到 5 条时若第 5 名与其后节点同分，同分组整体保留，不把并列切开（条数可超过 5）
    function stKpStubList() {
        const student = stCurrentStudent();
        const nTasks = (stKpCache.tree && stKpCache.tree.nTasks) || 0;
        if (nTasks < 3) return [];
        const m1 = v => Math.round(v * 10) / 10;   // 掌握度归一到 1 位小数再比较，避免浮点尾差把同分判成不同名次
        const all = stKpFlatten(stKpCache.tree, true)
            .filter(n => n.level >= 2 && n.mastery < unmasteredThreshold())
            .map(n => ({ node: n, heavyCnt: 3 + Math.floor(stSeed(student.id * 17 + n.name.length * 3) * 3) }))
            // 同掌握度时命中次数多者优先，再同则按名称定序：顺序确定，不随遍历顺序漂移
            .sort((a, b) => (m1(a.node.mastery) - m1(b.node.mastery)) || (b.heavyCnt - a.heavyCnt) || (a.node.name < b.node.name ? -1 : 1));
        if (!all.length) return [];
        const top = all.slice(0, 5);
        const cutM = m1(top[top.length - 1].node.mastery);
        const list = top.concat(all.slice(5).filter(x => m1(x.node.mastery) === cutM));
        let rank = 0, prev = null;
        list.forEach((x, i) => {
            const m = m1(x.node.mastery);
            if (prev === null || m !== prev) { rank = i + 1; prev = m; }
            x.rank = rank;
            x.mastery = m;
        });
        const minM = list[0].mastery;
        const ties = list.filter(x => x.mastery === minM);
        list.forEach(x => { x.tie = ties.length > 1 && x.mastery === minM; });   // 仅掌握度等于最低值的项算并列
        return list;
    }

    // 个人口径病型判定（本期未启用：病型五类不做，无调用点，保留供二期）
    // 掌握度取个人树节点，坏点集合取「个人顽固 ∪ 个人薄弱」；不得复用班级 kgBuildBadSet（会把班级薄弱点算进个人病型）
    function stKpPathologyRate(nm) {
        const info = stKpCache.byName[nm];
        return info ? Math.round(info.node.mastery) : null;
    }

    function stKpPathologyBadSet(stub) {
        const set = new Set(stub.map(k => k.node.name));
        const thr = unmasteredThreshold();
        (function walk(n) {
            if (n.level >= 2 && n.mastery < thr) set.add(n.name);
            (n.children || []).forEach(walk);
        })(stKpCache.tree);
        return set;
    }

    function stKpRenderStub() {
        const stub = stKpStubList();
        st$('stKpStubCount').textContent = stub.length;
        const box = st$('stKpStubList');
        if (stKpCache.tree && stKpCache.tree.noData) {
            box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-info-circle"></i> ' + stEsc(stKpState.time.subject) + '知识体系演示数据未覆盖，暂无个人知识图谱诊断</div>';
            return;
        }
        if (!stub.length) {
            box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-check-circle"></i> 该生本周期暂无顽固薄弱项（≥3 次失分率 ≥40%）</div>';
            return;
        }
        const tieCnt = stub.filter(k => k.tie).length;
        box.innerHTML = stub.map(k => {
            const info = stKpCache.byName[k.node.name];
            // 名次颜阶按并列名次取：并列最低的多项同时用一级红底，不再只有第 1 条泛红
            const lvCls = k.rank === 1 ? 'lv1' : (k.rank === 2 ? 'lv2' : (k.rank === 3 ? 'lv3' : 'lv'));
            const lostRate = Math.round(100 - k.mastery);
            return '<div class="kg-stub-item">' +
                '<span class="kg-stub-no ' + lvCls + '">' + k.rank + '</span>' +
                '<div class="kg-stub-body">' +
                '<div class="kg-stub-title"><b style="color:' + stKpStatus(k.mastery).hex + '">' + stEsc(k.node.name) + '</b>' +
                '<span class="kg-tag kg-tag-red">顽固 · ' + k.heavyCnt + ' 次</span>' +
                (k.rank === 1 ? '<span class="kg-tag kg-tag-outline">' + (k.tie ? '并列最低 · 优先专项' : '优先专项') + '</span>' : '') + '</div>' +
                '<div class="kg-stub-track"><i style="width:' + lostRate + '%"></i></div>' +
                '<div class="kg-stub-meta">' +
                '<span>个人掌握度 <b>' + k.mastery + '%</b></span>' +
                '<span>· 班级 ' + k.node.classMastery + '%</span>' +
                '<span class="kg-stub-act" title="统一建议（本期不区分病型）：' + stEsc(STUB_ADVICE.long) + '">· 建议 <b>' + STUB_ADVICE.tag + '</b></span>' +
                '<span class="kg-stub-chap" title="' + stEsc(info ? info.path : '') + '">· ' + stEsc(info ? info.path : '—') + '</span>' +
                '</div></div>' +
                '<span class="kg-stub-pct">' + lostRate + '%</span>' +
                '</div>';
        }).join('');
        // 并列声明：只说清“为何多个第 1 名”与“并列组是否被截断”，不叙事不抒情
        if (tieCnt > 1) {
            box.insertAdjacentHTML('beforeend',
                '<div class="kg-stub-tie"><i class="fas fa-equals"></i>掌握度并列最低（<b>' + stub[0].mastery + '%</b>）共 <b>' + tieCnt + '</b> 项，名次并列、均按<b>优先专项</b>编排，并按失分命中次数降序排列' +
                (stub.length > 5 ? '；同分组完整保留，本次共列出 ' + stub.length + ' 项' : '') + '。</div>');
        }
    }

    // 前序断层：目标低于未掌握阈值（随「设置掌握程度」档位联动，默认 <60）且树内祖先链存在 <70 节点 → 根因在前序；无前置关系条目 → noRel（关系未建，不归因）
    function stKpCollectFaults() {
        const faults = [];
        (function walk(n, ancestors) {
            const next = ancestors.concat(n.level >= 1 ? [n] : []);
            if (n.level >= 2 && n.mastery < unmasteredThreshold()) {
                const chain = next.slice(0, -1);   // 目标之前的祖先链
                const weak = chain.filter(a => a.mastery < 70);
                // 无前置关系条目时祖先链仅为目录顺序，不得当作依赖归因——root 强制置 null，与断层卡第四态同口径
                const noRel = !((kpRelations[n.name] && kpRelations[n.name].prerequisite) || []).length;
                faults.push({ node: n, chain, root: noRel ? null : (weak.length ? weak[weak.length - 1] : null), noRel });
            }
            (n.children || []).forEach(c => walk(c, next));
        })(stKpCache.tree, []);
        return faults.sort((a, b) => a.node.mastery - b.node.mastery).slice(0, 5);
    }

    function stKpRenderFault() {
        const faults = stKpCollectFaults();
        const rootCnt = faults.filter(x => x.root).length;
        st$('stKpFaultCount').textContent = rootCnt + '/' + faults.length;
        const box = st$('stKpFaultList');
        if (stKpCache.tree && stKpCache.tree.noData) {
            box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-info-circle"></i> ' + stEsc(stKpState.time.subject) + '知识体系演示数据未覆盖，暂无前序断层归因</div>';
            return;
        }
        if (!faults.length) {
            box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-check-circle"></i> 该生无掌握度 <' + unmasteredThreshold() + '% 且有作答证据的知识点，无需前序回溯</div>';
            return;
        }
        box.innerHTML = faults.map((x, i) => {
            const n = x.node, root = x.root;
            const m = Math.round(n.mastery * 10) / 10;
            const chainHtml = x.chain.slice().reverse().map((cn, ci) => {
                const cm = Math.round(cn.mastery * 10) / 10;
                const isRoot = root && cn.name === root.name;
                const cls = isRoot ? 'root' : (cm < 70 ? 'weak' : 'ok');
                return (ci ? '<span class="kg-fault-arrow"><i class="fas fa-arrow-right-long"></i></span>' : '') +
                    '<span class="kg-fault-node ' + cls + '" title="掌握度 ' + cm + '%">' + stEsc(cn.name) + '<em>' + cm + '%</em></span>';
            }).join('');
            const tagHtml = x.noRel
                ? '<span class="kg-tag kg-tag-slate">前置关系未建 · 无法归因</span><span class="kg-tag kg-tag-slate">待标注</span>'
                : (root
                    ? '<span class="kg-tag kg-tag-purple">根因在前序：' + stEsc(root.name) + '</span><span class="kg-tag kg-tag-purple">前置补练</span>'
                    : '<span class="kg-tag kg-tag-cyan">前序已达标 · 本点自身问题</span><span class="kg-tag kg-tag-blue">同点巩固</span>');
            const action = x.noRel
                ? '处置：<b>可直接针对 ' + stEsc(n.name) + ' 做个人专项加练</b>；前置归因待题库补充标注后自动升级。'
                : (root
                    ? '处置：<b>先补 ' + stEsc(root.name) + '（' + Math.round(root.mastery) + '%）</b>，再讲 ' + stEsc(n.name) + '。直接讲后者，该生会卡在前序步骤上。'
                    : '处置：<b>可直接针对 ' + stEsc(n.name) + ' 做个人专项加练</b>，前置节点均已达标。');
            return '<div class="kg-fault-item" data-kp="' + stEsc(n.name) + '" role="button" tabindex="0" title="点击查看知识点详情">' +
                '<div class="kg-fault-hd">' +
                '<span class="kg-fault-rank">' + (i + 1) + '</span>' +
                '<b>' + stEsc(n.name) + '</b>' +
                '<span class="kg-tag kg-tag-red">' + m + '%</span>' +
                tagHtml + '</div>' +
                '<div class="kg-fault-chain">' + (x.noRel ? '<span class="kg-fault-node brk">前置关系未建 · 无法回溯</span>' : (chainHtml || '<span class="kg-fault-node ok">无前置链</span>')) + '</div>' +
                '<div class="kg-fault-meta">' + action + '</div>' +
                '<div class="kg-fault-cta">点击查看知识点详情 <i class="fas fa-chevron-right"></i></div>' +
                '</div>';
        }).join('');
        box.querySelectorAll('.kg-fault-item').forEach(item => {
            item.onclick = () => stKpModalDetail(item.dataset.kp);
        });
    }

    /* ---- 易混淆知识点（个人版：题库双端关系 + 该生双端本周期独立得分率，优先级 TOP 3） ----
       口径同步班级层 renderKgConfList / kgBuildConfusions，只把双端得分率换成该生个人值；
       PRD XK-07 / ST-08 新口径：只展示判断依据与教研/通用辨析建议，不生成典型混淆表现。 ---- */

    // 名称 → 该生本周期独立得分率；不在个人树、历史证据、暂无证据、未学均返回 null（不参与正式易混淆判断）
    function stKpPeriodRateOfName(name) {
        const info = stKpCache.byName ? stKpCache.byName[name] : null;
        if (!info) return null;
        if (stKpEvidenceStateOf(name).state !== 'period') return null;
        return Math.round(info.node.mastery);
    }

    // 同级双端点校验 → 按端点 ID 无序归一 → 双端个人周期得分率过滤 → 分级与排序（与班级层同构）
    function stKpBuildConfusions() {
        if (!Array.isArray(confusionData)) return [];
        const pairMap = new Map();
        confusionData.forEach(raw => {
            if (!raw || !raw.pairId || !raw.level || !raw.source || !raw.aId || !raw.bId || !raw.a || !raw.b || raw.aId === raw.bId) return;
            const key = raw.level + '::' + [raw.aId, raw.bId].slice().sort().join('::');
            if (!pairMap.has(key)) pairMap.set(key, Object.assign({}, raw, { pairKey: key }));
        });
        const thr = unmasteredThreshold();
        const rank = p => p.level === '双弱' ? 0 : p.level === '单弱' ? 1 : 2;
        return Array.from(pairMap.values())
            .map(p => Object.assign({}, p, { aRate: stKpPeriodRateOfName(p.a), bRate: stKpPeriodRateOfName(p.b) }))
            .filter(p => p.aRate !== null && p.bRate !== null && Math.min(p.aRate, p.bRate) < thr)
            .map(p => Object.assign({}, p, {
                minRate: Math.min(p.aRate, p.bRate),
                level: kgConfPairLevel(p, nm => nm === p.a ? p.aRate : p.bRate)
            }))
            .sort((a, b) => rank(a) - rank(b) || a.minRate - b.minRate || a.pairId.localeCompare(b.pairId));
    }

    function stKpRenderConf() {
        const box = st$('stKpConfList');
        const cntEl = st$('stKpConfCount');
        if (!box) return;
        if (stKpCache.tree && stKpCache.tree.noData) {
            if (cntEl) cntEl.textContent = 0;
            box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-info-circle"></i> ' + stEsc(stKpState.time.subject) + '知识体系演示数据未覆盖，暂无易混淆分析</div>';
            return;
        }
        if (!Array.isArray(confusionData) || !confusionData.length) {
            if (cntEl) cntEl.textContent = 0;
            box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-circle-info"></i> 题库尚未提供易混淆关系，暂无法生成此类诊断</div>';
            return;
        }
        const all = stKpBuildConfusions();
        if (cntEl) cntEl.textContent = all.length;
        if (!all.length) {
            box.innerHTML = '<div class="kg-diag-empty">该生本周期暂无符合双端得分率条件的易混淆对</div>';
            return;
        }
        const read = stKpPeriodRateOfName;
        box.innerHTML = all.slice(0, 3).map(c => {
            const advice = kgConfAdviceOf(c, read);
            const levelTag = c.level ? '<span class="kg-tag kg-tag-orange">' + c.level + ' · 优先辨析</span>' : '';
            const ep = (name, rate) => '<span class="kg-conf-endpoint" style="color:' + stKpKpHexOf(name) + '" title="' + stEsc(name) + '：本周期独立得分率 ' + rate + '%">' + stEsc(name) + '<em>' + rate + '%</em></span>';
            return '<div class="kg-conf-pair">' +
                '<div class="kg-conf-hd">' +
                '<span class="kg-conf-vs">' + ep(c.a, c.aRate) + '<i>易混</i>' + ep(c.b, c.bRate) + '</span>' +
                '<span class="kg-conf-level">' + levelTag + '</span>' +
                '</div>' +
                '<div class="kg-conf-body"><b>判断依据：</b>题库易混关系 + 双端本周期独立得分率；仅用于确定辨析优先级，不代表学生已发生概念混淆。</div>' +
                '<div class="kg-conf-fix"><i class="fas fa-check"></i> ' + advice.label + '：' + stEsc(advice.text) + '</div>' +
                '</div>';
        }).join('');
    }

    /* ---- 个人易错点（与班级 kgPitList 同构、同口径：双端独立得分率 + 双未掌握过滤 + 按知识点合并一卡）
       个人值 = 基准值按学号种子同法偏移（与 stKpPersonTree 同一套公式与覆盖度因子），不再另派命中次数。 ---- */
    function stKpRenderPit() {
        const student = stCurrentStudent();
        const box = st$('stKpPitList');
        if (!box) return;
        const cntEl = st$('stKpPitCount');
        if (stKpCache.tree && stKpCache.tree.noData) {
            if (cntEl) cntEl.textContent = 0;
            box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-info-circle"></i> ' + stEsc(stKpState.time.subject) + '知识体系演示数据未覆盖，暂无个人易错点分析</div>';
            return;
        }
        const nTasks = (stKpCache.tree && stKpCache.tree.nTasks) || 0;
        if (!nTasks) {
            if (cntEl) cntEl.textContent = 0;
            box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-check-circle"></i> 本周期无该生任务记录，暂无易错点统计</div>';
            return;
        }
        const byName = stKpCache.byName || {};
        const thr = unmasteredThreshold();
        const coverage = Math.max(0.35, Math.min(1, nTasks / 6));   // 与个人树同一覆盖度因子：任务越少越贴近基准
        // 个人易错点得分率：题库易错点自身得分率按学号种子偏移。个人树查不到该知识点时整条关系不参与
        //（未知 ≠ 未掌握，不得拿另一端的得分率代替）；与班级同口径，两端得分率均取整数百分点
        const pitRateOf = (base, pitId) => Number.isFinite(base)
            ? Math.max(4, Math.min(99, Math.round(base + (stSeed(student.id * 13 + pitId.length * 7) - 0.42) * 30 * coverage)))
            : null;
        const kpRateOf = name => (byName[name] ? Math.round(byName[name].node.mastery) : null);

        // 关系归一：同一「知识点 × 易错点」跨题型只留一条，qts 合并（题型只作情境，不参与出卡与排序）
        const relationMap = new Map();
        (Array.isArray(pitfallRelationData) ? pitfallRelationData : []).forEach(p => {
            if (!p || !p.kp || !p.pit || !p.pitId || !Number.isFinite(p.pitRate)) return;
            const key = JSON.stringify([p.kp, p.pit]);
            if (!relationMap.has(key)) relationMap.set(key, { kp: p.kp, pit: p.pit, pitId: p.pitId, pitRate: p.pitRate, qts: [] });
            const rel = relationMap.get(key);
            (Array.isArray(p.qts) ? p.qts : [p.qt]).filter(Boolean).forEach(qt => { if (!rel.qts.includes(qt)) rel.qts.push(qt); });
        });

        // 双未掌握过滤（与班级同一句判断）→ 按知识点合并为一卡，多易错点同卡列出、各带自身得分率，不做均分
        const qualified = Array.from(relationMap.values()).map(r => Object.assign({}, r, {
            kpRate: kpRateOf(r.kp),
            rate: pitRateOf(r.pitRate, r.pitId)
        })).filter(r => r.kpRate !== null && r.kpRate < thr && r.rate !== null && r.rate < thr);
        const kpMap = new Map();
        qualified.forEach(r => {
            if (!kpMap.has(r.kp)) kpMap.set(r.kp, { kp: r.kp, kpRate: r.kpRate, pits: [], qts: [] });
            const g = kpMap.get(r.kp);
            g.pits.push({ pitId: r.pitId, name: r.pit, rate: r.rate });
            r.qts.forEach(qt => { if (!g.qts.includes(qt)) g.qts.push(qt); });
        });
        const all = Array.from(kpMap.values()).map(g => Object.assign({}, g, {
            pits: g.pits.sort((a, b) => a.rate - b.rate || a.pitId.localeCompare(b.pitId))
        })).sort((a, b) => a.kpRate - b.kpRate || a.pits[0].rate - b.pits[0].rate || a.kp.localeCompare(b.kp));

        if (cntEl) cntEl.textContent = all.length;
        if (!all.length) {
            box.innerHTML = '<div class="kg-diag-empty">' + (relationMap.size ? '本周期暂无符合双端得分率条件的易错点' : '题库易错点关联关系未接入，暂无法生成易错点诊断') + '</div>';
            return;
        }
        // 跨点口径与班级一致：同一易错点在 ≥3 个知识点的双未掌握关系中出现才提示（按全量统计，不受前 7 卡截断影响）
        const pitKpCnt = {};
        all.forEach(g => g.pits.forEach(t => { pitKpCnt[t.name] = (pitKpCnt[t.name] || 0) + 1; }));
        box.innerHTML = all.slice(0, 7).map(p => {
            const cross = p.pits.some(t => pitKpCnt[t.name] >= 3);
            const multi = p.pits.length > 1;
            const meta = [];
            if (p.qts.length) meta.push('主要出现：' + stEsc(p.qts[0]) + (p.qts.length > 1 ? '（共 ' + p.qts.length + ' 类题型）' : ''));
            if (cross) meta.push('<b>跨点习惯性错误</b> · 建议开展审题或书写规范训练');
            // 单易错点沿用块状展示；多易错点逐行列出「名称 + 自身得分率」，不做均分（与班级渲染逐行同构）
            const pitHtml = multi
                ? '<div class="kg-pit-target-list">' + p.pits.map(t => '<div class="kg-pit-target-item">' +
                    '<span class="kg-pit-name" title="易错点：' + stEsc(t.name) + '">' + stEsc(t.name) + '</span>' +
                    '<span class="kg-pit-end-rate">得分率 <strong>' + t.rate + '%</strong></span>' +
                    '</div>').join('') + '</div>'
                : '<span class="kg-pit-name" title="易错点：' + stEsc(p.pits[0].name) + '">' + stEsc(p.pits[0].name) + '</span>' +
                  '<span class="kg-pit-end-rate">易错点得分率 <strong>' + p.pits[0].rate + '%</strong></span>';
            return '<div class="kg-pit-row">' +
                '<div class="kg-pit-relation">' +
                    '<div class="kg-pit-end kg-pit-source">' +
                        '<span class="kg-pit-role">知识点</span>' +
                        '<span class="kg-pit-kp-name" style="color:' + stKpKpHexOf(p.kp) + '" title="知识点：' + stEsc(p.kp) + '">' + stEsc(p.kp) + '</span>' +
                        '<span class="kg-pit-end-rate">知识点得分率 <strong>' + p.kpRate + '%</strong></span>' +
                    '</div>' +
                    '<div class="kg-pit-link" aria-label="常见易错关系">' +
                        '<span class="kg-pit-link-line" aria-hidden="true"></span>' +
                        '<span class="kg-pit-link-label">常见易错</span>' +
                    '</div>' +
                    '<div class="kg-pit-end kg-pit-target">' +
                        '<span class="kg-pit-role">易错点' + (multi ? '<em>× ' + p.pits.length + '</em>' : '') + '</span>' +
                        pitHtml +
                    '</div>' +
                '</div>' +
                (meta.length ? '<div class="kg-pit-meta">' + meta.join(' · ') + '</div>' : '') +
            '</div>';
        }).join('');
    }

    /* ---- 个人前后序证据四态判断（证据底座：仅服务于易混淆筛选与断层归因的「是否本周期考查」判定，不再有独立展示标签） ---- */
    function stKpEvidenceStateOf(name) {
        const ex = KG_EVIDENCE_EXCEPTIONS[name];
        if (ex) {
            if (ex.state === 'history') return { state: 'history', rate: ex.rate, source: ex.source };
            return { state: ex.state, rate: null };
        }
        const info = stKpCache.byName ? stKpCache.byName[name] : null;
        if (!info || !info.node.freq) return { state: 'none', rate: null };
        return { state: 'period', rate: Math.round(info.node.mastery), count: info.node.freq };
    }

    /* ---- 个人已达标与进步（同步学科学情 renderKgAch：达标线共享 masteryLevels；正向变化首末场按学号种子确定性派生） ---- */
    function stKpRenderAch() {
        const sumEl = st$('stKpAchSummary');
        if (!sumEl) return;
        const cntEl = st$('stKpAchCount');
        if (stKpCache.tree && stKpCache.tree.noData) {
            cntEl.textContent = 0;
            sumEl.innerHTML = '';
            st$('stKpAchTrend').innerHTML = '<div class="kg-diag-empty"><i class="fas fa-info-circle"></i> 暂无已达标统计</div>';
            st$('stKpAchSkilledChips').innerHTML = '';
            st$('stKpAchPassedChips').innerHTML = '';
            // 清空上一学科残留的计数徽章 / 组标题 / 展开按钮与折叠态
            st$('stKpAchTrendCnt').innerText = '';
            st$('stKpAchSkilledCnt').innerText = '';
            st$('stKpAchPassedCnt').innerText = '';
            st$('stKpAchSkilledTitle').innerText = '熟练掌握';
            st$('stKpAchPassedTitle').innerText = '达标';
            st$('stKpAchSkilledChips').classList.remove('collapsed');
            st$('stKpAchPassedChips').classList.remove('collapsed');
            st$('stKpAchSkilledMore').hidden = true;
            st$('stKpAchPassedMore').hidden = true;
            return;
        }
        const line = masteryLevels[0].min;            // 达标线（默认 3 档 = 80，与学科学情同一配置联动）
        const skilledLine = Math.max(90, line);       // 熟练线
        const nodes = stKpFlatten(stKpCache.tree, true);
        const good = nodes.filter(n => n.mastery >= line).sort((a, b) => b.mastery - a.mastery);
        const skilled = good.filter(n => n.mastery >= skilledLine);
        const passed = good.filter(n => n.mastery < skilledLine);
        cntEl.textContent = good.length;
        sumEl.innerHTML = [
            '<b>' + good.length + '</b> 个已达标',
            '占全部 ' + nodes.length + ' 个的 <b>' + (nodes.length ? Math.round(good.length / nodes.length * 100) : 0) + '%</b>',
            '其中熟练掌握 <b>' + skilled.length + '</b> 个'
        ].map(t => '<span>' + t + '</span>').join('<span class="kg-diag-ov-sep">·</span>');

        // 本周期正向变化：该生有效考查（freq>=2）节点，首末场得分率（首场 = 末场 − 种子扰动，确定性）
        const student = stCurrentStudent();
        const stable = [], newly = [], rising = [];
        nodes.filter(n => n.freq >= 2).forEach(n => {
            const last = Math.round(n.mastery * 10) / 10;
            const first = Math.round(Math.max(4, Math.min(99, last - stSeed(student.id * 31 + n.name.length) * 14)) * 10) / 10;
            const item = { name: n.name, first, last };
            if (first >= line && last >= line) stable.push(item);
            else if (last >= line) newly.push(item);
            else if (last - first >= 8) rising.push(item);
        });
        const trendTotal = stable.length + newly.length + rising.length;
        const trendCntEl = st$('stKpAchTrendCnt');
        if (trendCntEl) trendCntEl.innerText = trendTotal ? trendTotal + ' 项' : '';
        const trendRow = (it, badge, cls) => '<div class="kg-ach-trend-item" data-kp="' + stEsc(it.name) + '" role="button" tabindex="0" title="查看「' + stEsc(it.name) + '」详情">' +
            '<span class="kg-ach-badge ' + cls + '">' + badge + '</span>' +
            '<b>' + stEsc(it.name) + '</b>' +
            '<span class="kg-ach-track">首场 ' + it.first + '% <i class="fas fa-arrow-right"></i> 末场 ' + it.last + '%' + (it.last > it.first ? '（+' + Math.round((it.last - it.first) * 10) / 10 + '%）' : '') + '</span>' +
            '<i class="fas fa-chevron-right"></i>' +
            '</div>';
        const shown = stable.slice(0, 3).map(it => trendRow(it, '稳定达标', 'ach-stable')).join('')
            + newly.slice(0, 3).map(it => trendRow(it, '新晋达标', 'ach-newly')).join('')
            + rising.slice(0, 3).map(it => trendRow(it, '明显进步', 'ach-rising')).join('');
        const shownCnt = Math.min(stable.length, 3) + Math.min(newly.length, 3) + Math.min(rising.length, 3);
        st$('stKpAchTrend').innerHTML = trendTotal
            ? shown + (trendTotal > shownCnt ? '<div class="kg-rel-more">… 及另外 ' + (trendTotal - shownCnt) + ' 项</div>' : '')
            : '<div class="kg-diag-empty"><i class="fas fa-seedling"></i>该生本周期暂未出现达标或明显进步项</div>';
        st$('stKpAchTrend').querySelectorAll('.kg-ach-trend-item').forEach(item => {
            item.onclick = () => stKpModalDetail(item.dataset.kp);
        });

        // 已达标清单（chips 云，超过 12 个截断 + 展开全部）
        const renderChips = (listId, moreId, arr, emptyText) => {
            const listEl = st$(listId), moreEl = st$(moreId);
            if (!listEl) return;
            if (!arr.length) {
                listEl.classList.remove('collapsed');
                listEl.innerHTML = '<div class="kg-diag-empty">' + emptyText + '</div>';
                if (moreEl) moreEl.hidden = true;
                return;
            }
            listEl.innerHTML = arr.map(n => {
                const icon = LEVEL_ICONS[n.level] || LEVEL_ICONS[1];
                return '<span class="kg-ach-chip" data-kp="' + stEsc(n.name) + '" role="button" tabindex="0" title="查看「' + stEsc(n.name) + '」详情">' +
                    '<span class="tree-node-icon ' + icon.c + '">' + icon.t + '</span>' + stEsc(n.name) + ' <b>' + Math.round(n.mastery) + '%</b>' +
                    '</span>';
            }).join('');
            listEl.querySelectorAll('.kg-ach-chip').forEach(chip => {
                chip.onclick = () => stKpModalDetail(chip.dataset.kp);
            });
            const needMore = arr.length > 12;
            listEl.classList.toggle('collapsed', needMore);
            if (moreEl) {
                moreEl.hidden = !needMore;
                moreEl.innerText = '展开全部 ' + arr.length + ' 个';
                moreEl.onclick = () => { listEl.classList.remove('collapsed'); moreEl.hidden = true; };
            }
        };
        renderChips('stKpAchSkilledChips', 'stKpAchSkilledMore', skilled, '暂无 ≥' + skilledLine + '% 的知识点');
        renderChips('stKpAchPassedChips', 'stKpAchPassedMore', passed, '暂无 ' + line + '%–' + skilledLine + '% 的知识点');
        const setText = (id, text) => { const el = st$(id); if (el) el.innerText = text; };
        setText('stKpAchSkilledTitle', '熟练掌握（≥' + skilledLine + '%）');
        setText('stKpAchPassedTitle', '达标（' + line + '%–' + skilledLine + '%）');
        setText('stKpAchSkilledCnt', skilled.length ? skilled.length + ' 个' : '');
        setText('stKpAchPassedCnt', passed.length ? passed.length + ' 个' : '');
    }

    /* ---- 个人错因结构分析（同步学科学情 causeSection：CAUSE_DEFS 共享；该生矩阵 = 班级基准行 + 学号种子偏移 + 特征增益，行内归一） ---- */
    let stKpCauseChart = null;

    function stKpCauseMatrixOf(student, tasks) {
        const feat = student.id % CAUSE_DEFS.length;   // 该生特征错因（占比系统性偏高，确定性）
        return tasks.map((t, i) => {
            const base = causeMatrix[i % causeMatrix.length];
            const vals = CAUSE_DEFS.map((_, ci) => {
                let v = base[ci] + (stSeed(student.id * 37 + i * 7 + ci) - 0.5) * 10;
                if (ci === feat) v += 7;
                return Math.max(2, v);
            });
            const sum = vals.reduce((s, v) => s + v, 0);
            return vals.map(v => Math.round(v / sum * 1000) / 10);
        });
    }

    function stKpRenderCauseFindings(rows) {
        const box = st$('stKpCauseFindingList');
        if (!box) return;
        if (stKpCache.tree && stKpCache.tree.noData) {
            box.innerHTML = '<div class="insight-item i-blue"><div>' + stEsc(stKpState.time.subject) + '知识体系演示数据未覆盖，暂无该生错因分析</div></div>';
            return;
        }
        if (rows.length < 2) {
            box.innerHTML = '<div class="insight-item i-blue"><div>该生本周期任务不足 2 份，无法对比错因迁移</div></div>';
            return;
        }
        const first = rows[0], last = rows[rows.length - 1];
        const diffs = CAUSE_DEFS.map((c, i) => ({ def: c, from: first[i], to: last[i], delta: Math.round((last[i] - first[i]) * 10) / 10 }));
        const significant = diffs.filter(d => Math.abs(d.delta) >= 3).sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
        const stable = diffs.filter(d => Math.abs(d.delta) < 3);
        let html = significant.map(d => {
            const up = d.delta > 0;
            return '<div class="insight-item ' + (up ? 'i-red' : 'i-green') + '">' +
                '<div><b>' + d.def.name + '</b>：' + d.from + '% → <b>' + d.to + '%</b>' +
                '<span class="cause-delta ' + (up ? 'up' : 'down') + '">' + (up ? '+' : '') + d.delta + '%</span><br>' +
                '<span class="insight-advice">' + causeAdviceOf(d.def, up) + '</span></div></div>';
        }).join('');
        if (stable.length) {
            html += '<div class="insight-item i-blue"><div><b>基本稳定</b>：' + stable.map(d => d.def.name).join('、') + ' 的占比变化均在 ±3% 以内，该生错因结构未发生明显迁移。</div></div>';
        }
        box.innerHTML = html;
    }

    function stKpRenderCause() {
        const student = stCurrentStudent();
        const tasks = stKpTaskList(student);
        const rows = stKpCauseMatrixOf(student, tasks);
        stKpRenderCauseFindings(rows);
        // 图表：视图隐藏期间跳过（ECharts 无法测量尺寸），切回知识页签时由 stKpActivate 补渲染
        if (st$('stViewKnowledge').hidden) return;
        const dom = st$('stKpCauseStackChart');
        if (!dom || dom.offsetWidth === 0) return;
        if (!window.echarts) { setTimeout(stKpRenderCause, 500); return; }
        if (!stKpCauseChart) stKpCauseChart = echarts.getInstanceByDom(dom) || echarts.init(dom);
        const legendEl = st$('stKpCauseLegend');
        if (stKpCache.tree && stKpCache.tree.noData) {
            stKpCauseChart.clear();
            stKpCauseChart.setOption({ graphic: [{ type: 'text', left: 'center', top: 'middle', style: { text: stKpState.time.subject + '知识体系演示数据未覆盖，暂无错因结构分析', fill: '#94a3b8', fontSize: 13 } }] });
            if (legendEl) legendEl.innerHTML = '';
            return;
        }
        if (!tasks.length) {
            stKpCauseChart.clear();
            stKpCauseChart.setOption({ graphic: [{ type: 'text', left: 'center', top: 'middle', style: { text: '本周期无该生主观题智批任务，暂无错因结构分析', fill: '#94a3b8', fontSize: 13 } }] });
            if (legendEl) legendEl.innerHTML = '';
            return;
        }
        stKpCauseChart.setOption({
            // item 触发（与班级版错因结构分析同口径）：hover 某错因段时高亮该错因全部任务段，
            // 悬浮显示该错因在各次任务的占比 + 周期均值 + 首尾变化（周期内末次 − 首次；tooltip 与高亮同口径）
            tooltip: {
                trigger: 'item',
                formatter: (p) => {
                    const ci = p.seriesIndex, def = CAUSE_DEFS[ci];
                    const rowIdx = rows.length - 1 - p.dataIndex; // series data 已 reverse（最新在上）
                    const delta = Math.round((rows[rows.length - 1][ci] - rows[0][ci]) * 10) / 10;
                    const avg = Math.round(rows.reduce((s, r) => s + r[ci], 0) / rows.length * 10) / 10;
                    const list = rows.map((row, ri) => ({ t: tasks[ri], v: row[ci], cur: ri === rowIdx })).reverse();
                    return '<div class="cause-tip">' +
                        '<div class="cause-tip-hd"><i class="legend-dot" style="background:' + causeColorOf(def, ci) + '"></i><b>' + stEsc(def.name) + '</b>' +
                        '<span class="cause-tip-avg">周期均值 ' + avg + '%</span>' +
                        '<span class="cause-delta ' + (delta > 0 ? 'up' : 'down') + '">' + (delta > 0 ? '+' : '') + delta + '%</span></div>' +
                        list.map(r => '<div class="cause-tip-row' + (r.cur ? ' cur' : '') + '"><span>' + stEsc(r.t.name) + '</span><b>' + r.v + '%</b></div>').join('') +
                        '</div>';
                }
            },
            grid: { left: 156, right: 40, top: 12, bottom: 34 },   // 个人任务名较长（如「周末专项卷 · 三角恒等变换」），加宽左区防裁切
            xAxis: {
                type: 'value', max: 100,
                axisLabel: { formatter: '{value}%', color: '#94a3b8' },
                splitLine: { lineStyle: { color: '#f1f5f9' } }
            },
            yAxis: {
                type: 'category',
                data: tasks.map(t => t.name).reverse(),
                axisLabel: { fontSize: 12, color: '#475569', width: 146, overflow: 'truncate' },
                axisTick: { show: false }, axisLine: { lineStyle: { color: '#e2e8f0' } }
            },
            series: CAUSE_DEFS.map((c, ci) => ({
                name: c.name, type: 'bar', stack: 'total', barWidth: 18,
                itemStyle: { color: causeColorOf(c, ci), borderRadius: ci === CAUSE_DEFS.length - 1 ? [0, 3, 3, 0] : 0 },
                emphasis: { focus: 'series' },
                data: rows.map(row => row[ci]).reverse()
            }))
        }, true);
        stKpCauseChart.resize();
        if (legendEl) {
            legendEl.innerHTML = CAUSE_DEFS.map((c, ci) =>
                '<span class="legend-item"><i class="legend-dot" style="background:' + causeColorOf(c, ci) + '"></i>' + c.name + '</span>').join('');
        }
    }

    /* ---- 诊断标签切换与状态同步（同步学科学情 KG_DIAG_TAB_DEFS 机制，两侧均为 5 标签；fault 计数为「根因数/断层总数」格式，断层总数取第二段） ---- */
    const ST_KP_DIAG_TAB_DEFS = [
        { key: 'stub', countId: 'stKpStubCount', label: '顽固' },
        { key: 'fault', countId: 'stKpFaultCount', label: '断层', parse: v => v.split('/')[1] },
        { key: 'conf', countId: 'stKpConfCount', label: '混淆' },
        { key: 'pit', countId: 'stKpPitCount', label: '易错' },
        { key: 'ach', countId: 'stKpAchCount', label: '已达标' }
    ];

    function stKpSwitchDiagTab(key) {
        stKpState.diagTab = key;
        document.querySelectorAll('#stKpDiagTabs .kg-diag-tab').forEach(t => {
            const on = t.dataset.diag === key;
            t.classList.toggle('active', on);
            t.setAttribute('aria-selected', String(on));
        });
        document.querySelectorAll('#stKpDiagSection .kg-diag-panel').forEach(p => {
            p.classList.toggle('active', p.dataset.diag === key);
        });
    }

    // 渲染后同步：计数为 0 的标签灰显（仍可点击查看空态）+ 右侧诊断摘要（点击直跳对应标签）
    function stKpUpdateDiagTabStates() {
        const overview = st$('stKpDiagOverview');
        const parts = [];
        ST_KP_DIAG_TAB_DEFS.forEach(d => {
            const cntEl = st$(d.countId);
            if (!cntEl) return;
            const raw = (cntEl.textContent || '0').trim();
            const num = parseInt(d.parse ? d.parse(raw) : raw, 10) || 0;
            const tab = document.querySelector('#stKpDiagTabs .kg-diag-tab[data-diag="' + d.key + '"]');
            if (tab) tab.classList.toggle('is-empty', num === 0);
            parts.push('<span class="kg-diag-ov-item" data-diag="' + d.key + '" title="查看' + d.label + '类诊断"><b>' + num + '</b> ' + d.label + '</span>');
        });
        if (overview) {
            overview.innerHTML = parts.join('<span class="kg-diag-ov-sep">·</span>');
            overview.querySelectorAll('.kg-diag-ov-item').forEach(item => {
                item.onclick = () => stKpSwitchDiagTab(item.dataset.diag);
            });
        }
    }

    function stKpRenderDiag() {
        stKpRenderStub();
        stKpRenderFault();
        stKpRenderConf();
        stKpRenderPit();
        stKpRenderAch();
        stKpUpdateDiagTabStates();
    }

    /* ---- 个人失分明细（摘要卡 3 下钻：与卡片同源 lostCnt 聚合，一期仅保留历史数据） ---- */
    let stKpLostSel = new Set();

    // 失分清单数据源：周期树内 lostCnt>0 的考核项，按个人得分率升序（最薄弱在前）
    function stKpLostList() {
        if (!stKpCache.tree || stKpCache.tree.noData) return [];
        return stKpFlatten(stKpCache.tree, true)
            .filter(n => n.lostCnt > 0)
            .sort((a, b) => a.mastery - b.mastery);
    }

    function stKpRenderLost() {
        const body = st$('stKpLostBody');
        if (!body) return;
        const label = stKpLabel();
        st$('stKpLostTh').textContent = '失分' + label;
        st$('stKpLostLabel').textContent = label;
        const list = stKpLostList();
        // 维度 / 学生 / 周期切换后按当前清单过滤勾选，防止跨口径串选
        stKpLostSel = new Set([...stKpLostSel].filter(name => list.some(n => n.name === name)));
        if (stKpCache.tree && stKpCache.tree.noData) {
            body.innerHTML = '<tr><td colspan="8" class="m-empty">' + stEsc(stKpState.time.subject) + '知识体系演示数据未覆盖，暂无失分明细</td></tr>';
        } else {
            body.innerHTML = list.map(n => {
                const info = stKpCache.byName[n.name];
                const st = stKpStatus(n.mastery);
                return '<tr>' +
                    '<td class="ck-cell"><input type="checkbox" class="st-kp-lost-ck" data-name="' + stEsc(n.name) + '"' + (stKpLostSel.has(n.name) ? ' checked' : '') + '></td>' +
                    '<td class="m-title-cell" title="' + stEsc(n.name) + '"><b>' + stEsc(n.name) + '</b></td>' +
                    '<td class="m-title-cell muted" title="' + stEsc(info ? info.path : '') + '">' + stEsc(info ? info.path : '—') + '</td>' +
                    '<td>' + n.freq + '</td>' +
                    '<td><span style="color:' + st.hex + ';font-weight:700">' + n.mastery + '</span></td>' +
                    '<td class="muted">' + n.classMastery + '</td>' +
                    '<td class="td-down">' + n.lostCnt + '</td>' +
                    '<td><span class="task-link" data-act="detail" data-name="' + stEsc(n.name) + '">查看详情</span></td>' +
                    '</tr>';
            }).join('') || '<tr><td colspan="8" class="m-empty">本周期该生无失分记录，全部达标</td></tr>';
        }
        const ckAll = st$('stKpLostCheckAll');
        ckAll.checked = list.length > 0 && stKpLostSel.size === list.length;
        ckAll.indeterminate = stKpLostSel.size > 0 && stKpLostSel.size < list.length;
        stKpUpdateLostSelInfo();
    }

    function stKpUpdateLostSelInfo() {
        st$('stKpLostSelInfo').textContent = '已选 ' + stKpLostSel.size + ' 项';
    }

    /* ---- 个人教学建议（规则表驱动：汇总该生各诊断结论为可执行动作，与学科学情-教学建议同构） ---- */
    const ST_KP_ADVICE_RULES = [
        {
            id: 'stub', tone: 'red', title: '个人专项突破',
            when: c => c.stubs.length > 0,
            why: c => `<b>${c.stubs.length}</b> 个${c.label}命中顽固薄弱（≥3 次失分率 ≥40%）：<b>${c.stubs.map(k => stEsc(k.node.name)).join('、')}</b>。统一建议：<b>${STUB_ADVICE.long}</b>；个人加练按同点巩固编排，不逐点重复讲题。`,
            actions: [{ label: '查看顽固薄弱', ghost: true, run: () => stKpGoto('stKpDiagSection') }]
        },
        {
            id: 'fault', tone: 'orange', title: '前序补偿',
            when: c => c.faults.length > 0,
            why: c => {
                if (c.faultRoots.length) return `<b>${c.faults.length}</b> 个${c.label}掌握度 &lt;${unmasteredThreshold()}%，其中 <b>${c.faultRoots.length}</b> 个根因在前序（如「<b>${stEsc(c.faultRoots[0])}</b>」）。须先补前序再讲当前。`;
                const cov = c.relCov === null ? '' : `（前置关系标注覆盖 <b>${c.relCov}%</b>）`;
                return `<b>${c.faults.length}</b> 个${c.label}掌握度 &lt;${unmasteredThreshold()}%，前置关系尚未建立${cov}，暂按同点巩固处理；题库补充标注后自动升级为前序归因。`;
            },
            actions: [{ label: '查看断层归因', ghost: true, run: () => stKpGoto('stKpDiagSection') }]
        },
        {
            id: 'conf', tone: 'amber', title: '成对辨析',
            when: c => !c.noData && c.confTop.length > 0,
            why: c => `${c.confTop.length} 对易混淆需优先辨析，优先「<b>${stEsc(c.confTop[0].a)} vs ${stEsc(c.confTop[0].b)}</b>」（较低侧 ${c.confTop[0].minRate}%）。建议成对辨析并让其自己讲出差别，替代重复刷题。`,
            actions: [{ label: '查看易混淆', ghost: true, run: () => stKpGoto('stKpDiagSection') }]
        },
        {
            id: 'gap', tone: 'cyan', title: '追赶班级',
            when: c => !c.noData && c.delta <= -5,
            why: c => `个人平均得分率 <b>${c.avgM}%</b> 低于班级平均 <b>${c.avgC}%</b>（<b>${c.delta}%</b>）。建议结合失分明细定位拖分${c.label}，优先补齐低于班级 10% 以上的差距项。`,
            actions: [
                { label: '导出个人学情单', run: () => stKpExport() },
                { label: '查看失分明细', ghost: true, run: () => stKpGoto('stKpLostSection') }
            ]
        },
        {
            id: 'maintain', tone: 'green', title: '达标维持',
            when: c => !c.noData && c.achCount > 0,
            why: c => `<b>${c.achCount}</b> 个${c.label}已达达标线（≥${masteryLevels[0].min}%）。建议转为每周 1 次滚动复测防回退，把练习时间让给薄弱项。`,
            actions: [{ label: '查看达标项', ghost: true, run: () => stKpSwitchView('table') }]
        },
        {
            id: 'relbuild', tone: 'slate', title: '关系建设引导',
            when: c => c.relGaps.length > 0,
            why: c => {
                const top = c.relGaps.slice(0, 3).map(k => `<b>${stEsc(k.name)}</b>`).join('、');
                const confTxt = c.confEmpty ? '；易混淆对数据为空，建议同步补充' : '';
                return `<b>${c.relGaps.length}</b> 个薄弱${c.label}尚无前置关系标注，前序归因能力受限。建议题库优先标注：${top}${confTxt}。`;
            },
            actions: [{ label: '查看断层归因', ghost: true, run: () => stKpGoto('stKpDiagSection') }]
        }
    ];

    // 直达入口：个人教学建议 / 摘要卡 → 对应模块滚动定位 + 脉冲高亮
    function stKpGoto(id) {
        const sec = st$(id);
        if (!sec) return;
        sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        sec.classList.remove('pulse-flash');
        void sec.offsetWidth;
        sec.classList.add('pulse-flash');
    }

    function stKpRenderAdvice() {
        const box = st$('stKpAdviceList');
        if (!box) return;
        const student = stCurrentStudent();
        const sBox = document.getElementById('stKpAdviceSummary');
        if (stKpCache.tree && stKpCache.tree.noData) {
            box.innerHTML = '<div class="kg-diag-empty"><i class="fas fa-info-circle"></i> ' + stEsc(stKpState.time.subject) + '知识体系演示数据未覆盖，暂无个人教学建议</div>';
            if (sBox) { sBox.innerHTML = ''; sBox.style.display = 'none'; }
            return;
        }
        const nodes = stKpFlatten(stKpCache.tree, true);
        const avgM = nodes.length ? Math.round(nodes.reduce((a, n) => a + n.mastery, 0) / nodes.length * 10) / 10 : 0;
        const avgC = nodes.length ? Math.round(nodes.reduce((a, n) => a + n.classMastery, 0) / nodes.length * 10) / 10 : 0;
        const faults = stKpCollectFaults();
        const stubs = stKpStubList();
        // 冷启动引导：该生薄弱（顽固 ∪ 断层）且无前置关系条目的知识点，按失分热度排序供题库优先标注
        const relGaps = [...new Set([
            ...stubs.map(k => k.node.name),
            ...faults.map(f => f.node.name)
        ])].filter(n => !((kpRelations[n] && kpRelations[n].prerequisite) || []).length)
            .map(n => {
                const node = nodes.find(x => x.name === n);
                return { name: n, hot: node ? 100 - node.mastery : 0 };
            }).sort((a, b) => b.hot - a.hot);
        const ctx = {
            studentName: student.name,
            label: stKpLabel(),
            noData: false,
            stubs,
            faults,
            faultRoots: [...new Set(faults.filter(f => f.root).map(f => f.root.name))],
            // 与诊断区「易混淆」共用同一构造函数（双端本周期独立得分率 + 单弱/双弱分级 + 排序），
            // 保证建议条数、优先对与较低侧得分率与诊断卡逐项一致（旧种子 hits 已随口径废弃）
            confTop: stKpBuildConfusions(),
            avgM, avgC,
            delta: Math.round((avgM - avgC) * 10) / 10,
            achCount: nodes.filter(n => n.mastery >= masteryLevels[0].min).length,   // 达标线随「设置掌握程度」档位联动（同学科学情 maintain 规则口径）
            // 冷启动口径（关系为学科级资产，与班级版同源）
            relCov: kgRelationCoverage(),
            relGaps,
            confEmpty: !confusionData.length,
            // 综合方案数据：差距项（低于班级 10%）/ 已达标项名单（个人口径）
            gapNames: nodes.filter(n => n.classMastery - n.mastery >= 10).map(n => n.name),
            achNames: nodes.filter(n => n.mastery >= masteryLevels[0].min).map(n => n.name)
        };
        const items = ST_KP_ADVICE_RULES.filter(r => r.when(ctx));
        box.innerHTML = items.length ? items.map(r => `
            <div class="advice-item tone-${r.tone}">
                <div class="advice-bd">
                    <div class="advice-title">${r.title}</div>
                    <div class="advice-why">${r.why(ctx)}</div>
                </div>
                <div class="advice-actions">${r.actions.map((a, i) =>
                    `<button type="button" class="advice-btn${a.ghost ? ' ghost' : ''}" data-adv="${r.id}" data-act="${i}">${a.label}</button>`).join('')}
                </div>
            </div>`).join('')
            : '<div class="kg-diag-empty"><i class="fas fa-circle-check"></i> 该生本周期各项诊断均无异常，按既有节奏推进即可</div>';
        box.querySelectorAll('.advice-btn').forEach(b => {
            b.onclick = () => {
                const rule = ST_KP_ADVICE_RULES.find(r => r.id === b.dataset.adv);
                if (rule) rule.actions[Number(b.dataset.act)].run(ctx);
            };
        });
        stKpRenderAdviceSummary(items, ctx);
    }

    // 个人综合教学建议：复用班级版渲染器，关注范围与文案为该生口径
    function stKpRenderAdviceSummary(items, ctx) {
        renderTeachAdviceSummary(items, ctx, {
            boxId: 'stKpAdviceSummary',
            title: '个人综合教学建议',
            scopeOf: id => ({
                stub: ctx.stubs.map(k => k.node.name),
                fault: ctx.faultRoots.length ? ctx.faultRoots : ctx.faults.map(f => f.node.name),
                conf: ctx.confTop.map(x => `${x.a} vs ${x.b}`),
                gap: ctx.gapNames,
                maintain: ctx.achNames
            }[id] || []),
            parts: [
                ctx.faults.length ? (ctx.faultRoots.length
                    ? `先补 <b>${ctx.faultRoots.length}</b> 个前序根因，否则该生会卡在薄弱点的前序步骤`
                    : `直接对 <b>${ctx.faults.length}</b> 个断层点做个人专项巩固（前置关系未建，暂不归因）`) : null,
                ctx.stubs.length ? `再按统一建议加练突破 <b>${ctx.stubs.length}</b> 个顽固薄弱（同点巩固 + 变式复测）` : null,
                ctx.confTop.length ? '易混淆项用成对辨析 + 互讲差异，替代无效刷题' : null,
                ctx.delta <= -5 ? `个人平均低于班级 <b>${Math.abs(ctx.delta)}%</b>，优先补齐拖分差距项` : null,
                ctx.achCount ? `已达标 <b>${ctx.achCount}</b> 项转为滚动复测，让出练习时间` : null
            ].filter(Boolean)
        });
    }

    /* ---- 导出 / 详情弹窗 ---- */

    // 明细行（页面表格 / CSV / 报告同口径）：目录中关闭的一级模块整棵子树不导出 + 范围开关同口径；无证据行数值列置「—」（对齐主模块 exportCurrentTable）
    function stKpDetailRows() {
        const label = stKpLabel();
        const rows = [[label, '考察频次(次)', '个人得分率(%)', '班级得分率(%)', '与班级差值(%)', '掌握程度']];
        const shown = stKpDirStateOf();
        const useKp = stKpUseKpDir();
        const noData = !!(stKpCache.tree && stKpCache.tree.noData);
        ((stKpCache.tree && stKpCache.tree.children) || []).filter(c => shown[c.name] !== false)
            .forEach(c => stKpFlatten(c, true).forEach(n => {
                if (useKp && !stKpScopeKeep(n)) return;
                const ev = useKp && n.level > 0 && !noData ? evidenceStateOf(n.name) : null;
                const noEv = !!ev && (ev.state === 'none' || ev.state === 'unlearned');
                if (noEv) {
                    rows.push([n.name, '—', '—', '—', '—', ev.state === 'unlearned' ? '未学·仅衔接' : '本期未检测']);
                    return;
                }
                const diff = Math.round((n.mastery - n.classMastery) * 10) / 10;
                rows.push([n.name, n.freq, n.mastery, n.classMastery, diff, stKpStatus(n.mastery).name]);
            }));
        return rows;
    }

function stKpExport() {
        const student = stCurrentStudent();
        const label = stKpLabel();
        stExportCsv(student.name + '-' + label + '个人分析.csv', stKpDetailRows());
    }

    /* ---- 个人学情报告导出（PDF）----
       口径 = 当前筛选条件（学科 + 统计范围 + 已选任务），即「该生当前可见范围」，与页面同源（不另建数据发生器）；
       维度分析只出表格：树状图 / 关联图谱是交互视图（依赖画布实例与目录开关），不进报告；
       维度多于一套时按 ST_KP_REPORT_DIMS 顺序分套依次生成（当前：知识点 → 能力）；
       原型阶段先生成可打印的报告页（预览 + 调起系统打印另存 PDF），开发阶段直接输出 PDF，无需中间页面。 */

    // 报告维度套序：后续新增维度只在数组尾部追加，报告自动多一套
    const ST_KP_REPORT_DIMS = [
        { id: 'kp', name: '知识点' },
        { id: 'ability', name: '能力' }
    ];

    // 报告正文样式（预览与打印共用同一份；全部规则以 .st-rpt 前缀限定，不污染页面样式）
    const ST_RPT_CSS = `
.st-rpt { color:#1e293b; font-size:12px; line-height:1.7; background:#fff; font-family:"Segoe UI","Microsoft YaHei",system-ui,-apple-system,sans-serif; }
.st-rpt * { box-sizing:border-box; }
.st-rpt-head { border-bottom:2px solid #2563eb; padding-bottom:10px; margin-bottom:12px; }
.st-rpt-title { font-size:20px; font-weight:700; color:#0f172a; }
.st-rpt-sub { margin-top:4px; font-size:11px; color:#64748b; }
.st-rpt-meta { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px 18px; padding:10px 12px; margin-bottom:16px; background:#f7f9fc; border:1px solid #e5e9f0; border-radius:8px; }
.st-rpt-meta > div { font-size:11px; color:#64748b; }
.st-rpt-meta b { color:#0f172a; font-weight:600; }
.st-rpt-section { margin-bottom:18px; }
.st-rpt-page-break { break-before:page; }
.st-rpt-h2 { display:flex; align-items:center; gap:8px; margin:0 0 10px; padding-left:9px; border-left:3px solid #2563eb; font-size:15px; font-weight:700; color:#0f172a; break-after:avoid; }
.st-rpt-h2 .no { display:inline-flex; align-items:center; justify-content:center; min-width:26px; height:18px; padding:0 6px; border-radius:9px; background:#eff6ff; color:#2563eb; font-size:11px; font-weight:700; }
.st-rpt-set { margin-left:auto; padding:1px 8px; border-radius:10px; background:#eff6ff; color:#2563eb; font-size:11px; font-weight:600; }
.st-rpt-h3 { margin:14px 0 8px; font-size:12px; font-weight:700; color:#334155; break-after:avoid; }
.st-rpt-kpi { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; }
.st-rpt-kpi-item { border:1px solid #e5e9f0; border-radius:8px; padding:9px 11px; }
.st-rpt-kpi-label { font-size:11px; color:#64748b; }
.st-rpt-kpi-val { font-size:19px; font-weight:700; color:#0f172a; line-height:1.3; }
.st-rpt-kpi-val small { margin-left:2px; font-size:11px; font-weight:600; color:#64748b; }
.st-rpt-kpi-delta { margin-left:4px; padding:1px 7px; border-radius:999px; font-size:11px; font-weight:700; }
.st-rpt-kpi-delta.up { color:#10b981; background:rgba(16,185,129,.12); }
.st-rpt-kpi-delta.down { color:#ef4444; background:rgba(239,68,68,.12); }
.st-rpt-kpi-sub { margin-top:3px; font-size:10.5px; color:#64748b; }
.st-rpt-trend { margin:10px 0; padding:8px; border:1px solid #e5e9f0; border-radius:8px; }
.st-rpt-trend img { display:block; width:100%; }
.st-rpt-legend { display:flex; gap:14px; padding:4px 2px 0; font-size:10.5px; color:#64748b; }
.st-rpt-legend i { display:inline-block; width:8px; height:8px; margin-right:4px; border-radius:50%; }
.st-rpt-insight { list-style:none; margin:0; padding:0; border:1px solid #e5e9f0; border-radius:8px; overflow:hidden; }
.st-rpt-insight li { padding:7px 11px; border-bottom:1px solid #f1f4f8; border-left:3px solid #3b82f6; font-size:11.5px; color:#334155; }
.st-rpt-insight li:last-child { border-bottom:0; }
.st-rpt-insight li.i-red { border-left-color:#ef4444; background:rgba(239,68,68,.04); }
.st-rpt-insight li.i-amber { border-left-color:#f59e0b; background:rgba(245,158,11,.05); }
.st-rpt-insight li.i-green { border-left-color:#10b981; background:rgba(16,185,129,.05); }
.st-rpt-insight li.i-blue { border-left-color:#3b82f6; background:rgba(59,130,246,.04); }
.st-rpt-insight b { color:#0f172a; }
.st-rpt-insight b.up { color:#10b981; }
.st-rpt-insight b.down { color:#ef4444; }
.st-rpt-note { margin-top:10px; padding:6px 10px; border:1px solid #fde68a; border-radius:6px; background:#fffbeb; font-size:11px; color:#475569; }
.st-rpt-note .st-kp-status-plain-label { display:inline-block; margin-right:6px; padding:0 8px; border-radius:9px; background:#e0f2fe; color:#0369a1; font-size:10.5px; font-weight:700; }
.st-rpt-note .st-kp-status-calc { color:#64748b; }
.st-rpt-cards { display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:10px; }
.st-rpt-card { border:1px solid #e5e9f0; border-radius:8px; padding:9px 11px; }
.st-rpt-card h4 { margin:0 0 2px; font-size:11px; font-weight:600; color:#64748b; }
.st-rpt-card-v { font-size:18px; font-weight:700; color:#0f172a; }
.st-rpt-card-v small { margin-left:2px; font-size:11px; color:#64748b; }
.st-rpt-card-b { display:inline-block; margin-top:3px; padding:0 6px; border-radius:9px; background:#f1f5f9; font-size:10px; color:#64748b; }
.st-rpt-table { width:100%; border-collapse:collapse; font-size:10.5px; }
.st-rpt-table th, .st-rpt-table td { padding:3px 6px; border:1px solid #e5e9f0; text-align:left; }
.st-rpt-table thead th { background:#f7f9fc; color:#334155; font-weight:600; }
.st-rpt-table tbody tr:nth-child(even) td { background:#fbfcfe; }
.st-rpt-table tr { break-inside:avoid; }
.st-rpt-advice { list-style:none; margin:0; padding:0; }
.st-rpt-advice li { margin-bottom:6px; padding:7px 10px; border-left:3px solid #3b82f6; border-radius:0 6px 6px 0; background:#f8fafc; break-inside:avoid; }
.st-rpt-advice li .t { font-size:11.5px; font-weight:700; color:#0f172a; }
.st-rpt-advice li .w { font-size:11px; color:#475569; }
.st-rpt-advice li.tone-red { border-left-color:#ef4444; background:rgba(239,68,68,.03); }
.st-rpt-advice li.tone-amber { border-left-color:#f59e0b; background:rgba(245,158,11,.04); }
.st-rpt-advice li.tone-green { border-left-color:#10b981; background:rgba(16,185,129,.03); }
.st-rpt-advice li.tone-cyan { border-left-color:#06b6d4; background:rgba(6,182,212,.03); }
.st-rpt-advice li.tone-slate { border-left-color:#64748b; background:rgba(100,116,139,.03); }
/* 个人综合教学建议（页面 #stKpAdviceSummary 的报告版）：跟在规则建议条之后，同属建议区；色值从 app.css 的 tone 取字面值，打印 iframe 不引页面样式 */
.st-rpt-adv { margin-top:8px; padding:10px 12px; border:1px solid #e5e9f0; border-radius:8px; background:#fbfcfe; }
.st-rpt-adv-hd { display:flex; align-items:baseline; gap:8px; flex-wrap:wrap; }
.st-rpt-adv-title { font-size:12.5px; font-weight:700; color:#0f172a; }
.st-rpt-adv-sub { font-size:10.5px; color:#64748b; }
.st-rpt-adv-cov { margin-top:6px; padding:5px 8px; border:1px solid #fde68a; border-radius:6px; background:#fffbeb; font-size:10.5px; color:#475569; }
.st-rpt-adv-path { display:flex; flex-wrap:wrap; align-items:center; gap:6px; margin:8px 0 6px; }
.st-rpt-adv-path .adv-plan-step { display:inline-flex; align-items:center; gap:5px; padding:2px 8px 2px 2px; border:1px solid #e5e9f0; border-radius:999px; background:#fff; font-size:11px; color:#334155; }
.st-rpt-adv-path .adv-plan-no { display:inline-flex; align-items:center; justify-content:center; width:16px; height:16px; border-radius:50%; background:#cbd5e1; color:#fff; font-size:10px; font-weight:700; }
.st-rpt-adv-path .adv-plan-no.tone-red { background:#ef4444; }
.st-rpt-adv-path .adv-plan-no.tone-orange { background:#f97316; }
.st-rpt-adv-path .adv-plan-no.tone-amber { background:#f59e0b; }
.st-rpt-adv-path .adv-plan-no.tone-cyan { background:#06b6d4; }
.st-rpt-adv-path .adv-plan-no.tone-green { background:#10b981; }
.st-rpt-adv-arrow { color:#94a3b8; font-size:11px; }
.st-rpt-adv-text { margin:6px 0; font-size:11.5px; color:#334155; }
.st-rpt-adv-text b { color:#0f172a; }
.st-rpt-adv-table { width:100%; border-collapse:collapse; table-layout:fixed; font-size:10.5px; margin-top:6px; }
.st-rpt-adv-table th, .st-rpt-adv-table td { padding:3px 6px; border:1px solid #e5e9f0; text-align:left; vertical-align:top; word-break:break-word; }
.st-rpt-adv-table th:nth-child(1), .st-rpt-adv-table td:nth-child(1) { width:22%; white-space:nowrap; }
.st-rpt-adv-table th:nth-child(2), .st-rpt-adv-table td:nth-child(2) { width:48%; }
.st-rpt-adv-table th:nth-child(3), .st-rpt-adv-table td:nth-child(3) { width:30%; }
.st-rpt-adv-table thead th { background:#f7f9fc; color:#334155; font-weight:600; }
.st-rpt-adv-table tr { break-inside:avoid; }
.st-rpt-adv-dot { display:inline-block; width:6px; height:6px; margin-right:5px; border-radius:50%; background:#64748b; vertical-align:middle; }
.st-rpt-adv-dot.tone-red { background:#ef4444; }
.st-rpt-adv-dot.tone-orange { background:#f97316; }
.st-rpt-adv-dot.tone-amber { background:#f59e0b; }
.st-rpt-adv-dot.tone-cyan { background:#06b6d4; }
.st-rpt-adv-dot.tone-green { background:#10b981; }
.st-rpt-empty { padding:14px; border:1px dashed #cbd5e1; border-radius:8px; text-align:center; color:#94a3b8; font-size:11.5px; }
.st-rpt-foot { margin-top:14px; padding-top:8px; border-top:1px solid #e5e9f0; font-size:10px; color:#94a3b8; }
.st-rpt-hint { margin:-4px 0 8px; font-size:10.5px; color:#64748b; }
.st-rpt-insight .cause-delta { margin-left:4px; padding:0 5px; border-radius:4px; font-size:10px; font-weight:700; }
.st-rpt-insight .cause-delta.up { color:#ef4444; background:rgba(239,68,68,.1); }
.st-rpt-insight .cause-delta.down { color:#10b981; background:rgba(16,185,129,.1); }
.st-rpt-insight .insight-advice { display:block; margin-top:1px; color:#64748b; }
.st-rpt-legend .legend-item { display:inline-flex; align-items:center; gap:4px; }
/* 个人知识图谱诊断：直接取页面已渲染的五个标签内容，在报告内改为紧凑版（覆盖页面 .kg-* 样式，保证预览与打印同貌） */
.st-rpt-diag-g { margin-bottom:8px; break-inside:avoid; }
.st-rpt-diag-hd { display:flex; align-items:center; gap:6px; margin:8px 0 5px; font-size:12px; font-weight:700; color:#0f172a; }
.st-rpt-diag-hd i { font-style:normal; padding:0 6px; border-radius:9px; background:#f1f5f9; color:#64748b; font-size:10.5px; font-weight:600; }
.st-rpt-kg { padding:2px 10px 4px; border:1px solid #e5e9f0; border-radius:8px; background:#fff; }
.st-rpt-kg .kg-stub-item { display:flex; gap:8px; align-items:flex-start; padding:6px 0; border:0; border-bottom:1px dashed #eef1f6; border-radius:0; background:none; box-shadow:none; transform:none; cursor:default; }
.st-rpt-kg .kg-fault-item { display:block; padding:6px 0; border:0; border-bottom:1px dashed #eef1f6; border-radius:0; background:none; box-shadow:none; transform:none; cursor:default; }
.st-rpt-kg .kg-conf-pair { display:block; padding:6px 0; border:0; border-bottom:1px dashed #eef1f6; border-radius:0; background:none; box-shadow:none; }
.st-rpt-kg .kg-pit-row { display:block; padding:6px 0; border:0; border-bottom:1px dashed #eef1f6; border-radius:0; background:none; box-shadow:none; position:static; }
.st-rpt-kg .kg-stub-item:last-child, .st-rpt-kg .kg-fault-item:last-child,
.st-rpt-kg .kg-conf-pair:last-child, .st-rpt-kg .kg-pit-row:last-child { border-bottom:0; }
.st-rpt-kg .kg-stub-no { width:16px; height:16px; border-radius:4px; background:#94a3b8; color:#fff; display:inline-flex; align-items:center; justify-content:center; font-size:9.5px; font-weight:700; flex-shrink:0; }
.st-rpt-kg .kg-stub-no.lv1 { background:#ef4444; }
.st-rpt-kg .kg-stub-no.lv2 { background:#f97316; }
.st-rpt-kg .kg-stub-no.lv3 { background:#d97706; }
.st-rpt-kg .kg-stub-body { flex:1; min-width:0; }
.st-rpt-kg .kg-stub-title { display:flex; flex-wrap:wrap; align-items:center; gap:5px; margin:0 0 3px; font-size:11px; }
.st-rpt-kg .kg-stub-title b { font-weight:600; }
.st-rpt-kg .kg-stub-track { height:3px; margin:0 0 3px; background:#f1f5f9; border-radius:2px; overflow:hidden; }
.st-rpt-kg .kg-stub-track i { display:block; height:100%; background:linear-gradient(90deg,#fb923c,#ef4444); border-radius:2px; }
.st-rpt-kg .kg-stub-meta { display:flex; flex-wrap:wrap; gap:2px 5px; font-size:9.5px; color:#64748b; line-height:1.5; }
.st-rpt-kg .kg-stub-meta b { color:#ef4444; font-weight:700; }
.st-rpt-kg .kg-stub-chap { max-width:none; white-space:normal; overflow:visible; }
.st-rpt-kg .kg-stub-pct { font-size:11.5px; font-weight:700; color:#ef4444; flex-shrink:0; }
.st-rpt-kg .kg-stub-tie { display:flex; gap:5px; margin-top:5px; padding:5px 8px; background:#f8fafc; border:1px dashed #e5e9f0; border-radius:5px; font-size:9.5px; color:#64748b; }
.st-rpt-kg .kg-stub-tie b { color:#ef4444; }
.st-rpt-kg .kg-tag { display:inline-block; padding:0 5px; border:0; border-radius:8px; background:#f1f5f9; color:#64748b; font-size:9px; font-weight:600; line-height:1.7; }
.st-rpt-kg .kg-tag-red { background:#fee2e2; color:#dc2626; }
.st-rpt-kg .kg-tag-orange { background:#ffedd5; color:#ea580c; }
.st-rpt-kg .kg-tag-purple { background:#ede9fe; color:#7c3aed; }
.st-rpt-kg .kg-tag-cyan { background:#cffafe; color:#0e7490; }
.st-rpt-kg .kg-tag-blue { background:#dbeafe; color:#2563eb; }
.st-rpt-kg .kg-tag-slate { background:#e2e8f0; color:#475569; }
.st-rpt-kg .kg-tag-outline { background:#fff; border:1px solid #fecaca; color:#dc2626; }
.st-rpt-kg .kg-fault-hd { display:flex; flex-wrap:wrap; align-items:center; gap:5px; font-size:11px; }
.st-rpt-kg .kg-fault-hd b { font-size:11px; color:#0f172a; font-weight:600; }
.st-rpt-kg .kg-fault-rank { width:16px; height:16px; border-radius:4px; background:#6366f1; color:#fff; display:inline-flex; align-items:center; justify-content:center; font-size:9.5px; font-weight:700; flex-shrink:0; }
.st-rpt-kg .kg-fault-chain { display:flex; flex-wrap:wrap; align-items:center; gap:4px; margin:3px 0; padding:4px 6px; background:#f8fafc; border-radius:5px; font-size:9.5px; }
.st-rpt-kg .kg-fault-node { display:inline-flex; align-items:center; gap:3px; padding:1px 6px; background:#fff; border:1px solid #e5e9f0; border-radius:9px; font-size:9.5px; color:#1e293b; line-height:1.6; white-space:nowrap; }
.st-rpt-kg .kg-fault-node em { font-style:normal; font-weight:700; font-size:9px; opacity:.85; }
.st-rpt-kg .kg-fault-node.weak { border-color:rgba(239,68,68,.4); background:rgba(239,68,68,.05); color:#dc2626; font-weight:600; }
.st-rpt-kg .kg-fault-node.root { border-color:#ef4444; background:#ef4444; color:#fff; font-weight:700; }
.st-rpt-kg .kg-fault-node.ok { border-color:rgba(16,185,129,.4); background:rgba(16,185,129,.06); color:#059669; }
.st-rpt-kg .kg-fault-node.brk { border-style:dashed; border-color:#f59e0b; background:rgba(245,158,11,.05); color:#b45309; }
.st-rpt-kg .kg-fault-arrow { color:#cbd5e1; font-size:9px; }
.st-rpt-kg .kg-fault-meta { font-size:9.5px; color:#64748b; line-height:1.6; }
.st-rpt-kg .kg-fault-meta b { color:#ef4444; font-weight:700; }
.st-rpt-kg .kg-conf-hd { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin:0 0 3px; }
.st-rpt-kg .kg-conf-vs { display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:600; color:#0f172a; }
.st-rpt-kg .kg-conf-vs i { font-style:normal; padding:0 5px; border-radius:7px; background:rgba(245,158,11,.15); color:#d97706; font-size:9px; font-weight:700; }
.st-rpt-kg .kg-conf-endpoint { display:inline-flex; align-items:baseline; gap:3px; flex-wrap:wrap; }
.st-rpt-kg .kg-conf-endpoint em { font-style:normal; font-weight:700; font-size:10px; white-space:nowrap; }
.st-rpt-kg .kg-conf-body { font-size:10px; color:#475569; line-height:1.6; }
.st-rpt-kg .kg-conf-body b { color:#d97706; font-weight:600; }
.st-rpt-kg .kg-conf-fix { margin-top:3px; padding-top:3px; border-top:1px dashed #e5e9f0; font-size:10px; color:#0f766e; line-height:1.6; }
.st-rpt-kg .kg-pit-relation { display:grid; grid-template-columns:minmax(0,1fr) 54px minmax(0,1fr); align-items:stretch; gap:8px; }
.st-rpt-kg .kg-pit-end { min-width:0; padding:4px 7px; border:1px solid; border-radius:5px; }
.st-rpt-kg .kg-pit-source { background:#f8fbff; border-color:rgba(59,130,246,.2); }
.st-rpt-kg .kg-pit-target { background:#fffafa; border-color:rgba(239,68,68,.2); }
.st-rpt-kg .kg-pit-role { display:block; margin-bottom:2px; font-size:9px; color:#64748b; }
.st-rpt-kg .kg-pit-source .kg-pit-role { color:#2563eb; }
.st-rpt-kg .kg-pit-target .kg-pit-role { color:#ef4444; }
.st-rpt-kg .kg-pit-role em { margin-left:3px; font-style:normal; font-weight:700; }
.st-rpt-kg .kg-pit-kp-name, .st-rpt-kg .kg-pit-name { display:block; font-weight:600; font-size:10.5px; line-height:1.45; color:#1e293b; overflow-wrap:anywhere; }
.st-rpt-kg .kg-pit-end-rate { display:block; margin-top:2px; font-size:9.5px; color:#64748b; }
.st-rpt-kg .kg-pit-end-rate strong { margin-left:2px; color:#ef4444; font-size:10.5px; font-weight:700; }
.st-rpt-kg .kg-pit-link { display:flex; flex-direction:column; align-items:center; justify-content:center; min-width:0; color:#ef4444; }
.st-rpt-kg .kg-pit-link-line { display:flex; width:100%; align-items:center; }
.st-rpt-kg .kg-pit-link-line::before { content:""; height:1px; flex:1; background:rgba(239,68,68,.45); }
.st-rpt-kg .kg-pit-link-line::after { content:"›"; margin-left:2px; font-size:16px; line-height:1; }
.st-rpt-kg .kg-pit-link-label { margin-top:1px; font-size:9px; font-weight:600; white-space:nowrap; }
.st-rpt-kg .kg-pit-target-list { display:flex; flex-direction:column; }
.st-rpt-kg .kg-pit-target-item { display:flex; align-items:baseline; justify-content:space-between; gap:6px; padding:2px 0; border-top:1px dashed rgba(239,68,68,.2); }
.st-rpt-kg .kg-pit-target-item:first-child { padding-top:0; border-top:0; }
.st-rpt-kg .kg-pit-target-item:last-child { padding-bottom:0; }
.st-rpt-kg .kg-pit-meta { margin-top:3px; font-size:9.5px; color:#64748b; line-height:1.6; }
.st-rpt-kg .kg-pit-meta b { color:#ef4444; }
.st-rpt-kg .kg-ach-summary { display:flex; flex-wrap:wrap; align-items:center; gap:4px; padding:6px 9px; background:rgba(16,185,129,.06); border:1px solid rgba(16,185,129,.18); border-radius:6px; font-size:10px; color:#64748b; }
.st-rpt-kg .kg-ach-summary b { color:#10b981; }
.st-rpt-kg .kg-ach-group { display:block; margin:6px 0 0; padding-top:5px; border-top:1px dashed #eef1f6; }
.st-rpt-kg .kg-ach-group-hd { display:flex; align-items:center; gap:5px; margin-bottom:3px; font-size:10.5px; font-weight:700; color:#334155; }
.st-rpt-kg .kg-ach-group-cnt { font-size:9.5px; font-weight:600; color:#64748b; }
.st-rpt-kg .kg-ach-trend { display:block; }
.st-rpt-kg .kg-ach-trend-item { display:flex; flex-wrap:wrap; align-items:center; gap:6px; padding:3px 0; border:0; border-radius:0; font-size:10px; cursor:default; }
.st-rpt-kg .kg-ach-badge { flex-shrink:0; padding:0 6px; border-radius:7px; font-size:9px; font-weight:700; }
.st-rpt-kg .kg-ach-badge.ach-stable { background:rgba(16,185,129,.1); color:#059669; }
.st-rpt-kg .kg-ach-badge.ach-newly { background:rgba(59,130,246,.1); color:#2563eb; }
.st-rpt-kg .kg-ach-badge.ach-rising { background:rgba(245,158,11,.12); color:#b45309; }
.st-rpt-kg .kg-ach-track { font-size:9.5px; color:#64748b; }
.st-rpt-kg .kg-ach-chips { display:flex; flex-wrap:wrap; gap:4px; margin-top:3px; max-height:none; overflow:visible; }
.st-rpt-kg .kg-ach-chip { display:inline-flex; align-items:center; gap:4px; padding:0 8px; background:rgba(16,185,129,.05); border:1px solid rgba(16,185,129,.3); border-radius:999px; font-size:9.5px; color:#1e293b; cursor:default; }
.st-rpt-kg .kg-ach-chip b { color:#10b981; }
.st-rpt-kg .kg-ach-more { display:none; }
.st-rpt-kg .tree-node-icon { display:none; }
.st-rpt-kg .kg-diag-empty { padding:6px 0; font-size:10px; color:#94a3b8; text-align:center; }
.st-rpt-kg .kg-rel-more { padding:3px 0; font-size:9.5px; color:#94a3b8; }
@media print { .st-rpt-h2, .st-rpt-h3 { break-after:avoid; } }
`;

    // 最近一次生成的报告（预览与打印共用同一份 HTML，避免两次生成导致数字漂移）
    let stKpReportDoc = null;

    function stKpReportCss() {
        if (st$('stRptStyle')) return;
        const s = document.createElement('style');
        s.id = 'stRptStyle';
        s.textContent = ST_RPT_CSS;
        document.head.appendChild(s);
    }

    // 明细表（报告只出表格视图：与页面表格 / CSV 同一行数据）
    function stKpReportTable(rows) {
        if (!rows || rows.length < 2) return '<div class="st-rpt-empty">当前筛选范围内无可导出的明细行</div>';
        const head = rows[0];
        return '<table class="st-rpt-table"><thead><tr>' + head.map(h => '<th>' + stEsc(h) + '</th>').join('') + '</tr></thead><tbody>' +
            rows.slice(1).map(r => {
                const info = stKpCache.byName ? stKpCache.byName[r[0]] : null;
                const hex = info ? stKpStatus(info.node.mastery).hex : '';
                return '<tr>' + r.map((v, i) => {
                    // 个人得分率（第 3 列）与掌握程度（末列）按档位色上色，便于在 PDF 里快速定位薄弱点
                    const style = hex && (i === 2 || i === 6) ? ' style="color:' + hex + ';font-weight:600"' : '';
                    return '<td' + style + '>' + stEsc(v) + '</td>';
                }).join('') + '</tr>';
            }).join('') + '</tbody></table>';
    }

    // 概览快照：直接读页面已渲染的 DOM（所见即所得），趋势图由 ECharts 画布转 base64 位图嵌入
    function stKpReportOverview() {
        const kpis = [...document.querySelectorAll('#stKpPeriodKpiGrid .period-kpi')].map((el) => {
            const labelEl = el.querySelector('.pk-label > span');
            const valEl = el.querySelector('.pk-value');
            const unitEl = el.querySelector('.pk-unit');
            const deltaEl = el.querySelector('.pk-delta');
            const subEl = el.querySelector('.pk-sub');
            return {
                label: labelEl ? labelEl.textContent.trim() : '',
                value: valEl && valEl.firstChild ? String(valEl.firstChild.nodeValue).trim() : '—',
                unit: unitEl ? unitEl.textContent.trim() : '',
                delta: deltaEl ? deltaEl.textContent.trim() : '',
                deltaCls: deltaEl ? String(deltaEl.className).replace('pk-delta', '').trim() : '',
                sub: subEl ? subEl.innerHTML : ''
            };
        });
        const insights = [...document.querySelectorAll('#stKpPeriodInsightList .insight-item')].map((el) => {
            const m = String(el.className).match(/i-[a-z]+/);
            const inner = el.firstElementChild;
            return { cls: m ? m[0] : 'i-blue', html: inner ? inner.innerHTML : el.innerHTML };
        });
        const statusEl = st$('stKpPeriodStatusPlain');
        const dom = st$('stKpPeriodTrendChart');
        const chart = dom && window.echarts ? echarts.getInstanceByDom(dom) : null;
        const trendImg = chart && stKpTaskList(stCurrentStudent()).length
            ? chart.getDataURL({ pixelRatio: 2, backgroundColor: '#fff' })
            : '';
        return { kpis, insights, status: statusEl ? statusEl.innerHTML : '', trendImg };
    }

    /* 个人知识图谱诊断：页面上五个标签一次只显示一个，报告逐组全出。
       直接克隆已渲染的面板（与页面同源，不重算口径），只清理 PDF 里无意义的交互外壳：
       字体图标（打印 iframe 不加载 Font Awesome，不清会留空格）、点击提示行、「展开全部」按钮、折叠态；
       断层链的箭头图标先换成字符再清图标，否则前置链会变成一串无分隔的名字。 */
    const ST_RPT_DIAG_TABS = [
        { key: 'stub', title: '顽固薄弱', cntId: 'stKpStubCount', boxId: 'stKpStubList' },
        { key: 'fault', title: '前序断层', cntId: 'stKpFaultCount', boxId: 'stKpFaultList' },
        { key: 'conf', title: '易混淆', cntId: 'stKpConfCount', boxId: 'stKpConfList' },
        { key: 'pit', title: '易错点', cntId: 'stKpPitCount', boxId: 'stKpPitList' },
        { key: 'ach', title: '已达标与进步', cntId: 'stKpAchCount', boxId: '' }   // 已达标无 id，取 ach 面板的 .kg-diag-bd
    ];

    function stKpReportKgClean(src) {
        const box = src.cloneNode(true);
        box.querySelectorAll('.kg-fault-cta, .kg-ach-more').forEach(el => el.remove());
        box.querySelectorAll('.kg-fault-arrow').forEach(el => { el.textContent = '›'; });
        box.querySelectorAll('i[class*="fa"]').forEach(el => el.remove());   // 只清字体图标，保留进度条 <i>
        box.querySelectorAll('.kg-ach-chips').forEach(el => el.classList.remove('collapsed'));
        box.querySelectorAll('[role], [tabindex], [title], [aria-label]').forEach(el => {
            el.removeAttribute('role'); el.removeAttribute('tabindex');
            el.removeAttribute('title'); el.removeAttribute('aria-label');
        });
        return box.innerHTML;
    }

    function stKpReportDiagHtml() {
        const groups = ST_RPT_DIAG_TABS.map(t => {
            const box = t.boxId ? st$(t.boxId)
                : document.querySelector('#stKpDiagSection .kg-diag-panel[data-diag="ach"] .kg-diag-bd');
            if (!box) return '';
            const cntEl = st$(t.cntId);
            const cnt = cntEl ? String(cntEl.textContent).trim() : '';
            return '<div class="st-rpt-diag-g"><div class="st-rpt-diag-hd">' + stEsc(t.title) +
                (cnt ? '<i>' + stEsc(cnt) + '</i>' : '') + '</div>' +
                '<div class="st-rpt-kg">' + stKpReportKgClean(box) + '</div></div>';
        }).filter(Boolean);
        return groups.length ? '<div class="st-rpt-h3">个人知识图谱诊断</div>' + groups.join('') : '';
    }

    // 个人错因结构分析：与维度无关（只依赖周期任务序列），报告里只出一次；堆叠图转 base64 位图 + 页面关键发现
    function stKpReportCauseHtml() {
        const tasks = stKpTaskList(stCurrentStudent());
        const dom = st$('stKpCauseStackChart');
        const chart = dom && window.echarts ? echarts.getInstanceByDom(dom) : null;
        const img = chart && tasks.length ? chart.getDataURL({ pixelRatio: 2, backgroundColor: '#fff' }) : '';
        // 位图按页面实测宽度分配 CSS 宽（位图自身是 2 倍屏分辨率），避免被拉伸到纸张宽度后字与行高被放大
        const imgW = dom && dom.offsetWidth ? dom.offsetWidth : 0;
        const legendEl = st$('stKpCauseLegend');
        const findings = [...document.querySelectorAll('#stKpCauseFindingList .insight-item')].map(el => {
            const m = String(el.className).match(/i-[a-z]+/);
            const inner = el.firstElementChild;
            return { cls: m ? m[0] : 'i-blue', html: inner ? inner.innerHTML : el.innerHTML };
        });
        let html = '';
        if (img) {
            html += '<div class="st-rpt-trend"><img src="' + img + '" alt="个人错因结构"' +
                (imgW ? ' style="width:' + imgW + 'px;max-width:100%"' : '') + '>' +
                (legendEl && legendEl.innerHTML ? '<div class="st-rpt-legend">' + legendEl.innerHTML + '</div>' : '') + '</div>';
        }
        html += findings.length
            ? '<ul class="st-rpt-insight">' + findings.map(it => '<li class="' + it.cls + '">' + it.html + '</li>').join('') + '</ul>'
            : '<div class="st-rpt-empty">本周期暂无该生错因分析</div>';
        return html;
    }

    // 个人综合教学建议（页面 #stKpAdviceSummary）的快照：报告里跟在规则建议条之后导出，与页面同源，
    // 只搬内容不搬交互——「导出综合建议」按钮与字体图标剔除，路径箭头改成文本 →（打印 iframe 无图标字体）；
    // 关注范围在页面是「前 3 项 + 等 N 项」（完整名单挂在 title 上），PDF 不能悬停，所以按 title 全量列出
    function stKpReportAdviceSummaryHtml() {
        const box = st$('stKpAdviceSummary');
        if (!box || box.style.display === 'none' || !box.innerHTML.trim()) return '';
        const title = box.querySelector('.adv-summary-title');
        const sub = box.querySelector('.adv-summary-sub');
        const cov = box.querySelector('.adv-summary-cov');
        const path = box.querySelector('.adv-plan-path');
        const text = box.querySelector('.adv-summary-text');
        const rows = [...box.querySelectorAll('.adv-plan-table tbody tr')].map(tr => {
            const tds = tr.querySelectorAll('td');
            const dot = tds[0] ? tds[0].querySelector('.adv-plan-dot') : null;
            const tone = (String(dot ? dot.className : '').match(/tone-([a-z]+)/) || [null, 'slate'])[1];
            const name = tds[0] ? tds[0].textContent.trim() : '';
            const scopeTitle = tds[1] ? tds[1].getAttribute('title') : '';
            const scope = scopeTitle || (tds[1] ? stEsc(tds[1].textContent.trim()) : '') || '—';
            const scene = tds[2] ? stEsc(tds[2].textContent.trim()) : '—';
            return '<tr><td><span class="st-rpt-adv-dot tone-' + tone + '"></span>' + stEsc(name) + '</td>' +
                '<td>' + scope + '</td><td>' + scene + '</td></tr>';
        }).join('');
        return '<div class="st-rpt-adv">' +
            '<div class="st-rpt-adv-hd"><span class="st-rpt-adv-title">' + stEsc(title ? title.textContent.trim() : '个人综合教学建议') + '</span>' +
            (sub ? '<span class="st-rpt-adv-sub">' + stEsc(sub.textContent.trim()) + '</span>' : '') + '</div>' +
            (cov ? '<div class="st-rpt-adv-cov">' + cov.innerHTML.replace(/<i[^>]*><\/i>/g, '').trim() + '</div>' : '') +
            (path ? '<div class="st-rpt-adv-path">' + path.innerHTML
                .replace(/<i[^>]*adv-plan-arrow[^>]*><\/i>/g, '<span class="st-rpt-adv-arrow">→</span>')
                .replace(/<i[^>]*><\/i>/g, '') + '</div>' : '') +
            (text ? '<div class="st-rpt-adv-text">' + text.innerHTML + '</div>' : '') +
            (rows ? '<table class="st-rpt-adv-table"><thead><tr><th>教学动作</th><th>关注范围</th><th>使用场景</th></tr></thead><tbody>' + rows + '</tbody></table>' : '') +
            '</div>';
    }

    // 维度快照：切到该维度渲染一次后读 DOM（摘要卡 / 明细表 / 建议与页面逐项同源），完成即由调用方还原原维度
    function stKpReportDimSnap(dim) {
        if (stKpState.dimension !== dim.id) { stKpState.dimension = dim.id; stKpRenderAll(); }
        const label = stKpLabel();
        if (stKpCache.tree && stKpCache.tree.noData) {
            return {
                label, noData: true, cardsHtml: '', adviceHtml: '', summaryHtml: '', diagHtml: '',
                tableHtml: '<div class="st-rpt-empty">' + stEsc(stKpState.time.subject) + '知识体系演示数据未覆盖，暂无' + label + '维度分析（概览与任务统计不受影响）</div>'
            };
        }
        // 摘要卡：与页面同源；卡 3 / 卡 4 在页面隐藏，报告同样不出
        const cards = [];
        ['stKpCard1', 'stKpCard2', 'stKpCard3', 'stKpCard4', 'stKpCard5'].forEach((id) => {
            const el = st$(id);
            if (!el || el.style.display === 'none') return;
            const titleEl = el.querySelector('h3');
            const valEl = el.querySelector('.value');
            const unitEl = el.querySelector('.value-unit');
            const badgeEl = el.querySelector('.badge');
            cards.push({
                title: titleEl ? titleEl.textContent.trim() : '—',
                value: valEl && valEl.firstElementChild ? valEl.firstElementChild.textContent.trim() : '—',
                unit: unitEl && unitEl.style.display !== 'none' ? unitEl.textContent.trim() : '',
                badge: badgeEl ? badgeEl.textContent.trim() : ''
            });
        });
        const cardsHtml = cards.length
            ? '<div class="st-rpt-cards">' + cards.map(c =>
                '<div class="st-rpt-card"><h4>' + stEsc(c.title) + '</h4>' +
                '<div class="st-rpt-card-v">' + stEsc(c.value) + (c.unit ? '<small>' + stEsc(c.unit) + '</small>' : '') + '</div>' +
                (c.badge ? '<span class="st-rpt-card-b">' + stEsc(c.badge) + '</span>' : '') + '</div>').join('') + '</div>'
            : '';
        // 建议：只取标题 + 说明，剔除页面操作按钮（PDF 里按钮无意义）
        const adviceNodes = [...document.querySelectorAll('#stKpAdviceList .advice-item')];
        const adviceHtml = adviceNodes.length
            ? '<ul class="st-rpt-advice">' + adviceNodes.map(el => {
                const m = String(el.className).match(/tone-([a-z]+)/);
                const t = el.querySelector('.advice-title');
                const w = el.querySelector('.advice-why');
                return '<li class="tone-' + (m ? m[1] : 'blue') + '"><div class="t">' + (t ? stEsc(t.textContent.trim()) : '') + '</div>' +
                    '<div class="w">' + (w ? w.innerHTML : '') + '</div></li>';
            }).join('') + '</ul>'
            : '<div class="st-rpt-empty">该生本周期各项诊断均无异常，按既有节奏推进即可</div>';
        return { label, noData: false, cardsHtml, tableHtml: stKpReportTable(stKpDetailRows()), adviceHtml, summaryHtml: stKpReportAdviceSummaryHtml(), diagHtml: stKpReportDiagHtml() };
    }

    function stKpReportBuild() {
        const student = stCurrentStudent();
        const subject = stKpState.time.subject;
        const range = stKpTimeScopeText();
        const countEl = st$('stKpFilterCountText');
        const countText = countEl ? countEl.textContent.trim() : '—';
        const now = new Date();
        const p2 = (v) => (v < 10 ? '0' + v : '' + v);
        const stamp = now.getFullYear() + '-' + p2(now.getMonth() + 1) + '-' + p2(now.getDate()) + ' ' + p2(now.getHours()) + ':' + p2(now.getMinutes());

        // 概览与错因都按当前激活维度之外的公共口径取（错因只依赖周期任务序列，与维度无关，报告只出一次），
        // 错因图在此刻已是稳定绘制态（切维度重渲染后的首帧可能未完成，故提前取）；随后依次切维度取各套快照
        const originDim = stKpState.dimension;
        const overview = stKpReportOverview();
        const causeHtml = stKpReportCauseHtml();
        const snaps = ST_KP_REPORT_DIMS.map(d => stKpReportDimSnap(d));
        stKpState.dimension = originDim;
        stKpRenderAll();   // 还原用户原维度与页面状态（同步执行，浏览器不绘制中间态）

        const total = snaps.length;
        const dimFlow = snaps.map(s => s.label).join(' → ');
        let body = '';

        body += '<div class="st-rpt-head">' +
            '<div class="st-rpt-title">' + stEsc(student.name) + ' · ' + stEsc(subject) + '个人学情报告</div>' +
            '<div class="st-rpt-sub">' + stEsc(stState.classLabel) + ' · 学号 ' + stEsc(student.id) + ' · 生成时间 ' + stamp + '</div>' +
            '</div>';
        body += '<div class="st-rpt-meta">' +
            '<div>学科：<b>' + stEsc(subject) + '</b></div>' +
            '<div>统计范围：<b>' + stEsc(range) + '</b></div>' +
            '<div>纳入任务：<b>' + stEsc(countText) + '</b></div>' +
            '<div>班级：<b>' + stEsc(stState.classLabel) + '</b></div>' +
            '<div>维度分析：<b>' + total + ' 套（' + stEsc(dimFlow) + '）</b></div>' +
            '<div>数据口径：<b>当前筛选条件，与页面同源</b></div>' +
            '</div>';

        // 一、个人周期学情概览
        body += '<div class="st-rpt-section"><div class="st-rpt-h2"><span class="no">01</span>个人周期学情概览</div>';
        if (overview.kpis.length) {
            body += '<div class="st-rpt-kpi">' + overview.kpis.map(k =>
                '<div class="st-rpt-kpi-item"><div class="st-rpt-kpi-label">' + stEsc(k.label) + '</div>' +
                '<div class="st-rpt-kpi-val">' + stEsc(k.value) + (k.unit ? '<small>' + stEsc(k.unit) + '</small>' : '') +
                (k.delta ? '<span class="st-rpt-kpi-delta ' + (k.deltaCls || '') + '">' + stEsc(k.delta) + '</span>' : '') + '</div>' +
                '<div class="st-rpt-kpi-sub">' + (k.sub || '') + '</div></div>').join('') + '</div>';
        }
        if (overview.trendImg) {
            body += '<div class="st-rpt-trend"><img src="' + overview.trendImg + '" alt="周期得分趋势">' +
                '<div class="st-rpt-legend"><span><i style="background:#3b82f6"></i>个人得分率</span>' +
                '<span><i style="background:#94a3b8"></i>班级得分率</span><span>▲ 考试 · ● 作业</span></div></div>';
        }
        body += '<div class="st-rpt-h3">个人周期结论</div>' + (overview.insights.length
            ? '<ul class="st-rpt-insight">' + overview.insights.map(it => '<li class="' + it.cls + '">' + it.html + '</li>').join('') + '</ul>'
            : '<div class="st-rpt-empty">当前筛选范围内暂无该生任务数据。</div>');
        if (overview.status) body += '<div class="st-rpt-note">' + overview.status + '</div>';
        body += '</div>';

        // 二、各维度分析（只出表格；多维度分套，第二套起另起一页）——顺序与页面一致：维度分析在错因之前
        snaps.forEach((s, i) => {
            body += '<div class="st-rpt-section' + (i > 0 ? ' st-rpt-page-break' : '') + '">' +
                '<div class="st-rpt-h2"><span class="no">' + p2(i + 2) + '</span>' + stEsc(s.label) + '维度分析' +
                (total > 1 ? '<span class="st-rpt-set">第 ' + (i + 1) + ' 套 / 共 ' + total + ' 套</span>' : '') + '</div>';
            if (s.noData) {
                body += s.tableHtml + '</div>';
                return;
            }
            if (s.cardsHtml) body += '<div class="st-rpt-h3">摘要</div>' + s.cardsHtml;
            body += '<div class="st-rpt-h3">' + stEsc(s.label) + '分析明细（表格）</div>' + s.tableHtml;
            if (s.diagHtml) body += s.diagHtml;
            body += '</div>';   // 建议不再随套出（集中到末段，按维度拆开）
        });

        // 三、个人错因结构分析（与维度无关，只出一份）——页面上它在维度分析之后，报告保持同序
        body += '<div class="st-rpt-section"><div class="st-rpt-h2"><span class="no">' + p2(2 + total) + '</span>个人错因结构分析</div>' +
            '<div class="st-rpt-hint">该生各次任务失分归因占比 · 首尾对比识别错因迁移 · 仅主观题智批支持错因分析</div>' +
            causeHtml + '</div>';

        // 四、个人教学建议：页面最后一节，报告同样收到末段；内部再按维度拆开——
        // 建议口径随维度整块重算（顽固项 / 断层项 / 易混淆对 / 差距项 / 达标项全按当前维度树取），
        // 混在一段里会串维度，拆开才与页面对得齐
        const adviceSegs = snaps.filter(s => s.adviceHtml);
        body += '<div class="st-rpt-section"><div class="st-rpt-h2"><span class="no">' + p2(3 + total) + '</span>个人教学建议' +
            (adviceSegs.length > 1 ? '<span class="st-rpt-set">按维度分 ' + adviceSegs.length + ' 套</span>' : '') + '</div>' +
            '<div class="st-rpt-hint">与页面同源 · 每条附数据依据 · 每维度末附个人综合教学建议（教学路径 + 动作表） · 建议口径随维度整块重算，故按维度分套呈现</div>';
        if (adviceSegs.length) {
            adviceSegs.forEach(s => {
                body += '<div class="st-rpt-h3">' + stEsc(s.label) + '维度建议</div>' + s.adviceHtml + (s.summaryHtml || '');
            });
        } else {
            body += '<div class="st-rpt-empty">该生本周期暂无可用的维度建议</div>';
        }
        body += '</div>';

        body += '<div class="st-rpt-foot">数据口径：当前筛选条件（' + stEsc(subject) + ' · ' + stEsc(range) + ' · ' + stEsc(countText) + '）。' +
            '报告顺序与页面阅读顺序一致（概览 → 维度分析 → 错因结构分析 → 个人教学建议）；明细与知识图谱诊断仅导出表格与清单，' +
            '树状图 / 关联图谱为交互视图不在报告内；错因结构分析取该生周期任务、与维度无关只出一次；个人教学建议集中在末段、按维度分套呈现。' +
            '本报告由学科学情-学生追踪自动生成。</div>';

        const hint = total > 1
            ? '共 ' + total + ' 套维度分析（' + dimFlow + '），按顺序分套生成，建议集中在末段按维度分套 · ' + range + ' · ' + countText + ' · 点「导出 PDF」走系统打印另存'
            : '1 套维度分析（' + dimFlow + '）· 建议在末段 · ' + range + ' · ' + countText + ' · 点「导出 PDF」走系统打印另存';
        return { body, hint, name: student.name + '-' + subject + '个人学情报告' };
    }

    function stKpReportOpen() {
        if (st$('stViewKnowledge').hidden) return;   // 仅在知识点分析页签可用（按钮本身只在该页签可见）
        stKpReportCss();
        const doc = stKpReportBuild();
        stKpReportDoc = doc;
        st$('stKpReportHint').textContent = doc.hint;
        st$('stKpReportBody').innerHTML = '<div class="st-rpt">' + doc.body + '</div>';
        st$('stKpReportBody').scrollTop = 0;
        st$('stKpReportOverlay').classList.add('show');
    }

    function stKpReportClose() {
        st$('stKpReportOverlay').classList.remove('show');
    }

    // 打印：把同一份报告 HTML 写进隐藏 iframe 再调系统打印（另存为 PDF），不依赖页面样式，也不受页面分栏/滚动影响
    function stKpReportPrint() {
        if (!stKpReportDoc) { stToast('请先打开报告预览'); return; }
        const html = '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><title>' + stEsc(stKpReportDoc.name) + '</title>' +
            '<style>@page{size:A4;margin:12mm 10mm}' + ST_RPT_CSS + 'body{margin:0;padding:0;background:#fff}</style>' +
            '</head><body><div class="st-rpt">' + stKpReportDoc.body + '</div></body></html>';
        const fr = document.createElement('iframe');
        fr.setAttribute('aria-hidden', 'true');
        fr.style.cssText = 'position:fixed;left:-10000px;top:0;width:920px;height:1300px;border:0;opacity:0;pointer-events:none';
        document.body.appendChild(fr);
        const win = fr.contentWindow;
        const clean = () => { if (fr.parentNode) fr.parentNode.removeChild(fr); };
        win.addEventListener('afterprint', clean);
        const doc = win.document;
        doc.open(); doc.write(html); doc.close();
        // 报告内只有 base64 位图与内联样式，等一帧排版即可打印
        setTimeout(() => {
            try { win.focus(); win.print(); } catch (err) { stToast('浏览器阻止了打印，请按 Ctrl+P 手动导出'); }
            setTimeout(clean, 60000);   // 兜底：部分浏览器不触发 afterprint
        }, 300);
    }

    // 作答证据（演示数据）：该考点在各次任务（作业/考试）中的作答记录——题号/分值/题面、作答原文节选、我的/班级/年级得分率与失分标注
    // 任务选取：对范围内任务做确定性种子覆盖（覆盖概率随考察频次上升），兜底至少最近 1 次，最多展示最近 4 次（按任务时间倒序）
    function stKpEvidenceHtml(student, n) {
        const tasks = stKpTaskList(student);
        if (!tasks.length) return '<div class="st-mb-essay">当前筛选范围内暂无该考点的作答记录（原型演示）。</div>';
        const ratio = Math.min(0.8, Math.max(0.3, (n.freq || 3) / 30));
        const picked = [];
        tasks.forEach((t, i) => {
            if (stSeed(student.id * 7 + i * 31 + n.name.length * 13) < ratio) picked.push({ t, i });
        });
        if (!picked.length) picked.push({ t: tasks[tasks.length - 1], i: tasks.length - 1 });
        const shown = picked.slice(-4).reverse();   // 最新在前
        const cards = shown.map(({ t, i }) => {
            const sd = k => stSeed(student.id * 11 + i * 41 + n.name.length * 7 + k);
            const qNo = 1 + Math.floor(sd(1) * 18);
            const full = [5, 8, 10, 12, 15][Math.floor(sd(2) * 5)];
            const mine = Math.max(6, Math.min(100, Math.round(n.mastery + (sd(3) - 0.5) * 18)));
            const cls = Math.max(10, Math.min(98, Math.round(n.classMastery + (sd(4) - 0.5) * 8)));
            const grade = Math.max(8, Math.min(96, cls - 2 - Math.round(sd(5) * 6)));
            const stem = ['完成求解，并写出必要的推理过程。', '判断结论并说明依据，标注关键步骤。', '完成计算与检验，说明所用的定义或运算法则。'][Math.floor(sd(6) * 3)];
            const lost = mine < unmasteredThreshold();
            const ans = lost
                ? '解：① 直接套用公式完成求解；② 结果得出但未注明适用条件与检验步骤。（原型演示：作答原文节选）'
                : '解：依据「' + stEsc(n.name) + '」的定义与性质逐步推导：① 明确题设条件；② 关键步骤化简与代入；③ 得出结果并检验，过程完整。（原型演示：作答原文节选）';
            const ci = Math.floor(sd(7) * CAUSE_DEFS.length);
            const lossPiece = ['第②步化简符号处理有误', '关键判断依据混淆（相近概念用反）', '遗漏题干限定条件', '解法选择不当，中途换法', '关键步骤未写出，跳步失分', '末问空白未作答'][ci];
            return '<div class="st-mb-ev-card">' +
                '<div class="st-mb-ev-head"><span class="st-mb-ev-no">第' + qNo + '题</span>' +
                '<span class="st-mb-ev-task">（' + (t.type === 'exam' ? '考试' : '作业') + ' · ' + stEsc(t.name) + '）</span></div>' +
                '<div class="st-mb-ev-stem">（' + full + '分）结合「' + stEsc(n.name) + '」：' + stem + '</div>' +
                '<div class="st-mb-ev-ans">' + ans + '</div>' +
                (lost ? '<div class="st-mb-ev-loss"><i class="fas fa-triangle-exclamation"></i><b>失分步骤：</b>' + lossPiece + ' · <b>错因：</b><span style="color:' + CAUSE_DEFS[ci].color + '">' + CAUSE_DEFS[ci].name + '</span></div>' : '') +
                '<div class="st-mb-ev-foot">' +
                '<div class="st-mb-ev-stats">' +
                '<span class="st-mb-ev-stat"><span class="st-mb-ev-lb">我的得分率：</span><b style="color:' + statusOf(mine).hexColor + '">' + mine + '%</b></span>' +
                '<span class="st-mb-ev-stat"><span class="st-mb-ev-lb">班级得分率：</span><b>' + cls + '%</b></span>' +
                '<span class="st-mb-ev-stat"><span class="st-mb-ev-lb">年级得分率：</span><b>' + grade + '%</b></span>' +
                '</div>' +
                '<div class="st-mb-ev-mine"><button type="button" class="st-mb-ev-mine-btn" data-stkp-answer="1" data-no="' + qNo + '" data-task="' + stEsc(t.name) + '" data-kp="' + stEsc(n.name) + '" data-full="' + full + '" data-type="' + t.type + '"><i class="fas fa-pen"></i> 我的作答</button></div>' +
                '</div></div>';
        }).join('');
        const total = picked.length;
        const note = total > shown.length
            ? '按任务时间倒序 · 仅展示最近 ' + shown.length + ' 次（共 ' + total + ' 条记录，演示数据）'
            : '按任务时间倒序 · 演示数据';
        return '<div class="st-mb-ev-list">' + cards + '</div>' +
            '<div class="st-mb-ev-footbar"><span>' + note + '</span><span>共 ' + total + ' 条</span></div>';
    }

    function stKpModalDetail(name) {
        const info = stKpCache.byName[name];
        if (!info) return;
        const n = info.node;
        const st = stKpStatus(n.mastery);
        const student = stCurrentStudent();
        // 断层判定：与「前序断层归因」诊断卡同口径（stKpCollectFaults）；四态：关系未建 / 根因在前序 / 前序已达标
        const fault = n.mastery < unmasteredThreshold() ? stKpCollectFaults().find(f => f.node.name === name) : null;
        const faultHtml = fault
            ? (fault.noRel
                ? '<div class="st-mb-okpre"><i class="fas fa-circle-info"></i>本点前置关系未建立，暂无法归因；可直接针对本点做专项巩固，题库补充标注后自动升级为前序归因。</div>'
                : (fault.root
                    ? '<div class="st-mb-fault"><i class="fas fa-link-slash"></i><b>前序断层</b>：根因「<b>' + stEsc(fault.root.name) + '</b>」（掌握度 ' + Math.round(fault.root.mastery) + '%）未牢固，直接讲本点该生会卡在前序步骤，建议先补前序。</div>'
                    : '<div class="st-mb-okpre"><i class="fas fa-circle-check"></i>前置链均已达标（≥70%），本点为自身薄弱，可直接针对本点做专项巩固。</div>'))
            : '';
        const practiceBtn = '';
        stOpenModal(stKpLabel() + '个人明细 · ' + n.name,
            '<div class="st-mb-meta">' +
            '<span>学生：<b>' + stEsc(student.name) + ' (' + student.id + ')</b></span>' +
            '<span>层级：<b>' + '一二三'.charAt(n.level - 1) + '级</b></span>' +
            '<span>路径：<b>' + stEsc(info.path) + '</b></span>' +
            '<span>个人得分率：<b style="color:' + st.hex + '">' + n.mastery + '%</b></span>' +
            '<span>班级得分率：<b>' + n.classMastery + '%</b></span>' +
            '<span>掌握程度：<b style="color:' + st.hex + '">' + st.name + '</b></span>' +
            '</div>' +
            faultHtml +
            '<div class="st-mb-section-title">作答证据（历次作答 · 演示数据）</div>' +
            stKpEvidenceHtml(student, n) +
            '<div class="st-mb-op-row"><button class="st-mb-btn ghost" data-st-close="1">关闭</button><button class="st-mb-btn primary" data-st-close="1">查看错题本</button>' + practiceBtn + '</div>');
    }

    /* ---- 关联图谱（同步学科学情：多关系 + 力导向/放射 + 断层警示 + 关联详情，掌握度为该生个人口径） ---- */
    const stKpGraphState = {
        layout: 'force',          // force | radial
        depth: 3,                 // 展示深度：1/2/3 级知识点
        labelMode: 'compact',     // all | compact | none
        onlyRelated: false,       // 仅看有关联的知识点（与学科学情同口径）
        // 关系开关只保留画布可见的三类，四类关联节点池关系仅在详情面板呈现
        rels: { prerequisite: true, confusable: false, structure: true },
        selected: null
    };
    let stKpGraphChart = null;

    // 图谱固定知识点维度（kpRelations 仅维护知识点关系，与学科学情行为一致）；个人树独立缓存，随学生/周期/学科惰性重建
    const stKpGraphCache = { key: null, tree: null, byName: {} };

    function stKpGraphTreeOf() {
        const student = stCurrentStudent();
        const t = stKpState.time;
        const key = [student.id, t.subject, t.mode, t.month, t.week, t.year, t.customFrom, t.customTo].join('|');
        if (stKpGraphCache.key === key) return stKpGraphCache;
        if (t.subject !== '数学') {
            stKpGraphCache.key = key;
            stKpGraphCache.tree = { name: t.subject + '知识体系', level: 0, children: [], noData: true };
            stKpGraphCache.byName = {};
            return stKpGraphCache;
        }
        // 个人掌握度算法与 stKpTreeOf 同源（学号种子 + 证据覆盖度收敛），base 固定知识点树
        const nTasks = stKpTaskList(student).length;
        const coverage = Math.max(0.35, Math.min(1, nTasks / 6));
        const clone = (n) => {
            const r = stSeed(student.id * 13 + n.name.length * 7 + n.level * 3);
            const m = Math.max(4, Math.min(99, Math.round((n.mastery + (r - 0.42) * 30 * coverage) * 10) / 10));
            const c = { name: n.name, level: n.level, mastery: m, classMastery: n.mastery };
            if (n.children) c.children = n.children.map(clone);
            return c;
        };
        const tree = clone(AppData.kpTree);
        const byName = {};
        (function walk(n, parent, chapter, path) {
            byName[n.name] = { node: n, parent: parent ? parent.name : null, chapter, path: path.join(' / '), level: n.level };
            (n.children || []).forEach(c => walk(c, n, n.level === 1 ? n.name : chapter, path.concat(n.name)));
        })(tree, null, null, []);
        stKpGraphCache.key = key;
        stKpGraphCache.tree = tree;
        stKpGraphCache.byName = byName;
        return stKpGraphCache;
    }

    // 图谱断层：目标个人低于未掌握阈值（随「设置掌握程度」档位联动，默认 <60）且祖先链存在 <70（与该生「前序断层归因」诊断卡同算法，跑在图谱个人树上）
    function stKpGraphFaults() {
        const faults = [];
        (function walk(n, ancestors) {
            const next = ancestors.concat(n.level >= 1 ? [n] : []);
            if (n.level >= 2 && n.mastery < unmasteredThreshold()) {
                const chain = next.slice(0, -1);
                const weak = chain.filter(a => a.mastery < 70);
                faults.push({ node: n, chain, root: weak.length ? weak[weak.length - 1] : null });
            }
            (n.children || []).forEach(c => walk(c, next));
        })(stKpGraphTreeOf().tree, []);
        return faults.sort((a, b) => a.node.mastery - b.node.mastery).slice(0, 5);
    }

    function stKpGraphVisibleKpNodes() {
        // 渲染层过滤：目录中关闭的一级模块整棵子树不进图谱 + 范围开关同口径（零覆盖整棵/none 隐藏，对齐主模块 kgRender 的 modules 过滤）；
        // 根节点不进图谱集合（对齐主模块无根口径，否则统计条/结构边数与班级基线不一致）
        const shown = stKpDirStateOf();
        const tree = stKpGraphTreeOf().tree;
        const out = [];
        ((tree && tree.children) || []).filter(c => shown[c.name] !== false && stKpScopeKeep(c))
            .forEach(c => stKpFlatten(c, true).forEach(n => { if (stKpScopeKeep(n)) out.push(n); }));
        return out.filter(n => n.level <= stKpGraphState.depth);
    }

    // 收集关联边（同步主模块 kgCollectEdges）：只收知识点 ↔ 知识点，
    // 能力 / 题型 / 方法 / 易错点类关系不上画布，仅在知识点详情面板可见
    function stKpGraphCollectEdges(kpSet) {
        const edges = [];
        Object.keys(kpRelations).forEach(name => {
            if (!kpSet[name]) return;
            const e = kpRelations[name];
            (e.prerequisite || []).forEach(p => { if (kpSet[p] && stKpGraphState.rels.prerequisite) edges.push({ rel: 'prerequisite', source: p, target: name }); });
            (e.confusable || []).forEach(c => { if (kpSet[c] && stKpGraphState.rels.confusable) edges.push({ rel: 'confusable', source: name, target: c }); });
        });
        return { edges };
    }

    function stKpGraphBuildGraph() {
        const visible = {};
        stKpGraphVisibleKpNodes().forEach(n => { visible[n.name] = n; });
        let kpSet = visible;
        if (stKpGraphState.onlyRelated) {
            const first = stKpGraphCollectEdges(visible);
            const linked = new Set();
            first.edges.forEach(e => { linked.add(e.source); linked.add(e.target); });
            kpSet = {};
            Object.keys(visible).forEach(nm => { if (linked.has(nm)) kpSet[nm] = visible[nm]; });
        }
        const { edges } = stKpGraphCollectEdges(kpSet);
        if (stKpGraphState.rels.structure) {
            Object.keys(kpSet).forEach(name => {
                const parent = stKpGraphCache.byName[name].parent;
                if (parent && kpSet[parent]) edges.push({ rel: 'structure', source: parent, target: name });
            });
        }
        return { kpSet, edges };
    }

    // 放射布局坐标（同步学科学情：知识点按模块扇区径向排布）
    function stKpGraphRadialPositions(nodes, kpSet, dom) {
        const W = dom.clientWidth || 900, H = dom.clientHeight || 600;
        const cx = W / 2, cy = H / 2;
        const R = Math.min(W, H) * 0.42;
        const radius = { 1: R * 0.30, 2: R * 0.62, 3: R * 0.92 };
        const maxL = Math.max(1, ...Object.values(kpSet).map(n => n.level));
        const leavesOf = (n) => {
            let c = 0;
            const walk = (m) => { if (m.level === maxL) c++; (m.children || []).forEach(walk); };
            walk(n);
            return Math.max(c, 1);
        };
        const inSet = (n) => !!kpSet[n.name];
        const pos = {};
        const modules = (stKpGraphTreeOf().tree.children || []).filter(inSet);
        const assign = (n, a0, a1) => {
            const mid = (a0 + a1) / 2;
            pos[n.name] = { x: cx + Math.cos(mid) * (radius[n.level] || R), y: cy + Math.sin(mid) * (radius[n.level] || R), angle: mid };
            const kids = (n.children || []).filter(inSet);
            if (!kids.length) return;
            const tot = kids.reduce((s, k) => s + leavesOf(k), 0) || 1;
            let cur = a0;
            kids.forEach(k => { const sp = (leavesOf(k) / tot) * (a1 - a0); assign(k, cur, cur + sp); cur += sp; });
        };
        if (modules.length) {
            const totalLeaves = modules.reduce((s, m) => s + leavesOf(m), 0) || 1;
            let acc = -Math.PI / 2;
            modules.forEach(m => { const span = (leavesOf(m) / totalLeaves) * Math.PI * 2; assign(m, acc, acc + span); acc += span; });
        } else {
            const names = Object.keys(kpSet);
            names.forEach((nm, i) => {
                const ang = -Math.PI / 2 + (i / names.length) * Math.PI * 2;
                pos[nm] = { x: cx + Math.cos(ang) * R * 0.6, y: cy + Math.sin(ang) * R * 0.6, angle: ang };
            });
        }
        nodes.forEach(nd => { if (nd.kp && pos[nd.name]) { nd.x = pos[nd.name].x; nd.y = pos[nd.name].y; } });
    }

    // 渲染图谱（力导向 / 放射；红节点 = 该生断层薄弱，红边 = 诊断卡根因链）
    function stKpRenderGraph() {
        const dom = st$('stKpGraphChart');
        if (!dom) return;
        if (st$('stViewKnowledge').hidden) return;   // 视图隐藏期间跳过，切回时再渲染
        if (stKpState.view !== 'graph') return;       // 图谱视图未激活时跳过
        if (!window.echarts) { setTimeout(stKpRenderGraph, 500); return; }
        if (!stKpGraphChart) {
            stKpGraphChart = echarts.getInstanceByDom(dom) || echarts.init(dom);
            stKpGraphChart.on('click', (params) => {
                if (params.dataType === 'node' && params.data && params.data.kp) stKpGraphSelectNode(params.data.name);
            });
        }

        const cache = stKpGraphTreeOf();
        const { kpSet, edges } = stKpGraphBuildGraph();
        const statEl = st$('stKpKgStat');
        const kpCount = Object.keys(kpSet).length;
        // 范围内无证据节点计数（none + unlearned）：统计条后缀「含未检测 N」，灰色编码可辨（同步主模块）
        const noEvCount = Object.values(kpSet).filter(n => { const s = evidenceStateOf(n.name).state; return s === 'none' || s === 'unlearned'; }).length;
        if (statEl) statEl.innerHTML = `知识点 <b>${kpCount}</b> · 关联边 <b>${edges.length}</b>` +
            (noEvCount ? `<span style="color:#94a3b8">（含未检测 ${noEvCount}）</span>` : '');

        if (cache.tree.noData || !kpCount) {
            stKpGraphChart.clear();
            stKpGraphChart.setOption({
                graphic: [{ type: 'text', left: 'center', top: 'middle', style: { text: cache.tree.noData ? '该学科知识点演示数据未覆盖' : '请至少开启一类关系或调整深度', fill: '#94a3b8', fontSize: 13 } }]
            });
            stKpGraphSelectNode(null);
            return;
        }

        // 断层警示：节点角标与该生「前序断层归因」诊断卡同源
        const faultNames = new Set(stKpGraphFaults().map(f => f.node.name));

        const nodes = [];
        Object.values(kpSet).forEach(n => {
            const info = stKpGraphCache.byName[n.name];
            // 节点四态灰色编码（同步主模块）：none/unlearned 恒灰 + 降透明度，不展示个人掌握度，也不参与断层着色（未知 ≠ 未掌握）
            const ev = n.level > 0 && !cache.tree.noData ? evidenceStateOf(n.name) : null;
            const noEv = !!ev && (ev.state === 'none' || ev.state === 'unlearned');
            const isFault = !noEv && faultNames.has(n.name);
            const size = stKpGraphState.layout === 'radial' ? [0, 24, 13, 8][n.level] : [0, 28, 15, 9][n.level];
            nodes.push({
                name: n.name, kp: true, level: n.level, module: info.chapter, path: info.path,
                value: noEv ? null : Math.round(n.mastery * 10) / 10, cls: n.classMastery, fault: isFault,
                noEvTip: noEv ? (ev.state === 'unlearned' ? '教学进度未到 · 未学（仅衔接）' : '已学 · 本期暂无作答证据') : null,
                symbol: 'circle', symbolSize: size,
                itemStyle: {
                    // 节点填充色 = 个人掌握度档位色（与主模块同口径）；无证据灰，断层点另加红描边
                    color: noEv ? '#94a3b8' : stKpStatus(n.mastery).hex,
                    opacity: noEv ? 0.55 : 1,
                    borderColor: isFault ? '#b91c1c' : '#fff',
                    borderWidth: isFault ? 3 : (n.level === 1 ? 2 : 1),
                    shadowColor: isFault ? 'rgba(239, 68, 68, 0.5)' : 'transparent',
                    shadowBlur: isFault ? 12 : 0
                },
                label: {
                    show: stKpGraphState.labelMode === 'all' || (stKpGraphState.labelMode === 'compact' && n.level <= 2),
                    position: 'right', distance: 4,
                    color: noEv ? '#94a3b8' : (n.level === 1 ? '#1e293b' : '#475569'),
                    fontSize: n.level === 1 ? 11.5 : 10.5,
                    fontWeight: n.level === 1 ? 700 : 500
                }
            });
        });

        if (stKpGraphState.layout === 'radial') stKpGraphRadialPositions(nodes, kpSet, dom);

        const links = edges.map(e => {
            const def = KP_RELATION_DEFS[e.rel];
            // 断层边：指向断层节点(与诊断卡同口径) 且前置个人掌握度 <70 的前置边，红色加粗警示
            let broken = false;
            if (e.rel === 'prerequisite' && faultNames.has(e.target)) {
                const sInfo = stKpGraphCache.byName[e.source];
                // 无证据前置不算断层（未知 ≠ 未掌握），与主模块 kgRender 红边口径一致
                const sEv = sInfo ? evidenceStateOf(e.source).state : null;
                const sNoEv = sEv === 'none' || sEv === 'unlearned';
                broken = !!(sInfo && !sNoEv && sInfo.node.mastery < 70);
            }
            return {
                source: e.source, target: e.target, rel: e.rel, broken,
                lineStyle: {
                    color: broken ? '#ef4444' : def.color,
                    width: broken ? 2.5 : def.width,
                    type: def.lineType,
                    curveness: e.rel === 'structure' ? 0 : 0.18,
                    opacity: broken ? 1 : (e.rel === 'structure' ? 0.55 : 0.85),
                    shadowColor: broken ? 'rgba(239, 68, 68, 0.35)' : 'transparent',
                    shadowBlur: broken ? 6 : 0
                }
            };
        });

        const series = {
            type: 'graph',
            roam: true,
            draggable: true,
            scaleLimit: { min: 0.25, max: 4 },
            edgeSymbol: ['none', 'arrow'],
            edgeSymbolSize: 6,
            labelLayout: { hideOverlap: true },
            emphasis: { focus: 'adjacency', scale: 1.15 },
            lineStyle: { curveness: 0.18 },
            data: nodes,
            links: links
        };
        if (stKpGraphState.layout === 'force') {
            series.layout = 'force';
            series.force = { repulsion: 170, edgeLength: [40, 120], gravity: 0.15, friction: 0.2 };
        } else {
            series.layout = 'none';
        }

        stKpGraphChart.setOption({
            tooltip: {
                confine: true,
                formatter: (p) => {
                    if (p.dataType === 'edge') {
                        const d = KP_RELATION_DEFS[p.data.rel];
                        const warn = p.data.broken ? '<br><span style="color:#ef4444;font-weight:700">⚠ 前置未牢固、后续已脱节，疑似该生学习断层</span>' : '';
                        return `<b>${d.name}</b><br>${stEsc(p.data.source)} → ${stEsc(p.data.target)}${warn}`;
                    }
                    const d = p.data;
                    const faultTip = d.fault ? '<br><span style="color:#ef4444;font-weight:700">⚠ 断层薄弱（个人掌握度 <' + unmasteredThreshold() + '%），点击查看关联详情</span>' : '';
                    if (d.noEvTip) {
                        return `<b>${stEsc(d.name)}</b><br>${['', '一级', '二级', '三级'][d.level]}知识点 · ${stEsc(d.module)}<br><span style="color:#94a3b8">${d.noEvTip}（未知 ≠ 未掌握）</span>`;
                    }
                    return `<b>${stEsc(d.name)}</b><br>${['', '一级', '二级', '三级'][d.level]}知识点 · ${stEsc(d.module)}<br>个人掌握度：${d.value}% · 班级：${d.cls}%${faultTip}`;
                }
            },
            series: [series]
        }, true);

        // 学生/周期切换后选中节点的个人掌握度已变化：详情面板随数据联动刷新
        if (stKpGraphState.selected && stKpGraphCache.byName[stKpGraphState.selected]) {
            stKpRenderGraphDetail(stKpGraphState.selected);
            stKpGraphChart.dispatchAction({ type: 'highlight', seriesIndex: 0, name: stKpGraphState.selected });
        } else {
            stKpGraphSelectNode(null);
        }
    }

    // 选中知识点：图谱高亮 + 个人关联详情面板
    function stKpGraphSelectNode(name) {
        stKpGraphState.selected = name;
        stKpRenderGraphDetail(name);
        if (stKpGraphChart && name && stKpGraphCache.byName[name]) {
            stKpGraphChart.dispatchAction({ type: 'downplay', seriesIndex: 0 });
            stKpGraphChart.dispatchAction({ type: 'highlight', seriesIndex: 0, name });
        }
    }

    function stKpRenderGraphDetail(name) {
        const panel = st$('stKpKgDetailPanel');
        if (!panel) return;
        if (!name || !stKpGraphCache.byName[name]) {
            panel.innerHTML = `<div class="kg-detail-empty"><i class="fas fa-hand-pointer"></i><p>点击图谱中的节点<br>查看该知识点的个人关联详情</p></div>`;
            return;
        }
        const info = stKpGraphCache.byName[name];
        const n = info.node;
        const children = n.children || [];
        const descCount = stKpFlatten(n, false).length - 1;
        const mastery = n.mastery;
        const st = stKpStatus(mastery);
        const entry = kgEntryOf(name);   // 全局：关系结构数据（kpRelations/kgIndex），与学生无关

        const GROUPS = [
            { key: 'prerequisite', title: '前置知识', color: KP_RELATION_DEFS.prerequisite.color, kp: true },
            { key: 'followUps', title: '后续知识', color: KP_RELATION_DEFS.prerequisite.color, kp: true },
            { key: 'confusable', title: '易混淆知识点', color: KP_RELATION_DEFS.confusable.color, kp: true },
            { key: 'examAbility', title: '考查能力', color: KP_RELATION_DEFS.examAbility.color, tag: '能力' },
            { key: 'requireAbility', title: '依赖能力', color: KP_RELATION_DEFS.requireAbility.color, tag: '能力' },
            { key: 'questionType', title: '考查题型', color: KP_RELATION_DEFS.questionType.color, tag: '题型' },
            { key: 'methods', title: '常用方法', color: KP_RELATION_DEFS.method.color, tag: '方法' },
            { key: 'errorPoints', title: '易错点', color: KP_RELATION_DEFS.errorPoint.color, tag: '易错点' }
        ];

        const relRow = (target, tag, dotColor, count, kMastery, brokenRow) => `
            <div class="kg-rel-row${brokenRow ? ' kg-rel-broken' : ''}" data-target="${stEsc(target)}">
                <span class="kg-rel-dot" style="background:${dotColor}"></span>
                <span class="kg-rel-name">${stEsc(target)}</span>
                <span class="kg-rel-tag">${tag}</span>
                ${kMastery !== null && kMastery !== undefined ? `<span class="kg-rel-mastery" style="color:${stKpStatus(kMastery).hex}" title="个人掌握度">${kMastery.toFixed(0)}%</span>` : ''}
                ${brokenRow ? '<span class="kg-rel-break">断层</span>' : ''}
                ${count ? `<span class="kg-rel-count">${count} 个知识点</span>` : ''}
            </div>`;

        let relHtml = '';
        let relTotal = 0;
        GROUPS.forEach(g => {
            const map = entry[g.key] || {};
            const keys = Object.keys(map);
            if (!keys.length) return;
            relTotal += keys.length;
            const shown = keys.slice(0, 8);
            relHtml += `<div class="kg-rel-group">
                <div class="kg-rel-title" style="color:${g.color}">${g.title} <span>${keys.length}</span></div>` +
                shown.map(k => {
                    const tag = g.kp
                        ? (stKpGraphCache.byName[k] ? ['一级', '二级', '三级'][stKpGraphCache.byName[k].level - 1] + '知识点' : '知识点')
                        : g.tag;
                    // 掌握度徽标：个人口径；前置行命中断层链（当前个人低于未掌握阈值且前置 <70）红底警示
                    const kInfo = g.kp ? stKpGraphCache.byName[k] : null;
                    const kMastery = kInfo ? kInfo.node.mastery : null;
                    const brokenRow = g.key === 'prerequisite' && kMastery !== null && mastery < unmasteredThreshold() && kMastery < 70;
                    // 行首色点 = 目标知识点的个人掌握度档位色（无证据灰），不再按关系类型取色
                    const dotColor = g.kp ? (kMastery === null ? '#94a3b8' : stKpStatus(kMastery).hex) : g.color;
                    return relRow(k, tag, dotColor, g.kp ? 0 : map[k].length, kMastery, brokenRow);
                }).join('') +
                (keys.length > 8 ? `<div class="kg-rel-more">… 及另外 ${keys.length - 8} 项</div>` : '') +
                `</div>`;
        });

        const diff = Math.round((mastery - n.classMastery) * 10) / 10;
        // 个人与班级差值：带名称标签 + 正负着色（与表格「与班级差值」列同口径：正绿负红零中性）
        const diffColor = diff < 0 ? 'var(--danger)' : (diff > 0 ? 'var(--success)' : 'var(--text-main)');
        const diffText = (diff > 0 ? '+' : '') + diff + '%';
        panel.innerHTML = `
            <div class="kg-detail-head">
                <span class="kg-detail-level">${['', '一级', '二级', '三级'][n.level]}知识点</span>
                <span class="kg-detail-mastery" style="color:${st.hex}">${mastery.toFixed(1)}%</span>
            </div>
            <h4 class="kg-detail-title">${stEsc(name)}</h4>
            <div class="kg-detail-path">${stEsc(info.path)}</div>
            <div class="kg-detail-stats">
                <span>个人<b style="color:${st.hex}">${mastery.toFixed(0)}%</b></span>
                <span>班级<b>${n.classMastery}%</b></span>
                <span class="kg-detail-diff" title="与班级差值（个人 − 班级）">差值<b style="color:${diffColor}">${diffText}</b></span>
                <span>关联<b>${relTotal}</b></span>
                <span>子孙<b>${descCount}</b></span>
            </div>
            <button type="button" class="kg-detail-diag-btn" id="stKpKgDiagBtn" title="查看该知识点的前后序证据与分目的加练建议（个人视角横幅 + 班级证据链）">
                <i class="fas fa-diagram-project"></i> 前后序关联诊断
            </button>
            <div class="kg-detail-scroll">
                ${relHtml || '<div class="kg-detail-none">该知识点暂未维护关联关系</div>'}
            </div>`;

        // 点击关系行 → 跳转选中目标知识点 / 高亮关联节点
        panel.querySelectorAll('.kg-rel-row').forEach(row => {
            row.onclick = () => {
                const t = row.dataset.target;
                if (stKpGraphCache.byName[t]) {
                    stKpGraphSelectNode(t);
                } else if (stKpGraphChart) {
                    stKpGraphChart.dispatchAction({ type: 'downplay', seriesIndex: 0 });
                    stKpGraphChart.dispatchAction({ type: 'highlight', seriesIndex: 0, name: t });
                }
            };
        });


        // F14 迁移：前后序关联诊断入口（与主模块同源抽屉；个人视角上下文用 resolve 闭包实时取个人值，抽屉内切换目标点后横幅同步）
        const diagBtn = st$('stKpKgDiagBtn');
        if (diagBtn) diagBtn.onclick = () => openRelDiagDrawer(name, null, {
            student: stCurrentStudent().name,
            resolve: (kpName) => {
                const kInfo = stKpGraphCache.byName[kpName];
                if (!kInfo) return null;
                const kFault = stKpGraphFaults().find(f => f.node.name === kpName);
                return {
                    mastery: kInfo.node.mastery,
                    classMastery: kInfo.node.classMastery,
                    faultRoot: kFault && kFault.root ? kFault.root.name : null
                };
            }
        });
    }

    // 底部图例：节点掌握度色阶 + 画布可见关系线型（与学科学情同源，能力/题型/方法/易错点类关系不入图例）
    function stKpRenderKgLegend() {
        const el = st$('stKpKgLegend');
        if (!el) return;
        const relItems = KG_CANVAS_RELATIONS.map(k => {
            const d = KP_RELATION_DEFS[k];
            return `<span class="legend-item" title="${stEsc(d.name)}">` +
                `<i class="kg-leg-line" style="border-color:${d.color};border-top-style:${d.lineType}"></i>${d.short}</span>`;
        }).join('');
        // 节点颜色 = 个人掌握程度（全校共用档位），不再按模块类型着色
        el.innerHTML = `<span class="legend-item kg-leg-title">节点掌握度</span>` + masteryLegendItemsHtml(true) +
            '<i class="kg-leg-sep"></i>' + relItems +
            `<span class="legend-item" style="margin-left:auto;color:#94a3b8">红描边 = 断层薄弱 · 箭头表示关联方向 · 能力/题型/方法/易错点关系见节点详情</span>`;
    }

    /* ---- 汇总渲染 / 激活 ---- */

    function stKpRenderAll() {
        stKpRenderTasks();   // 时间筛选任务清单与已选份数先行（树数据依赖范围内任务数）
        stKpTreeOf(stCurrentStudent());
        stKpRenderPeriodOverview();   // 个人周期学情概览（顽固薄弱口径依赖 stKpCache.tree，须在 stKpTreeOf 之后）
        stRenderKpTabStatus();        // 状态徽章范围说明随筛选刷新（仅知识点分析页签激活时可见于概览标题后）
        stKpRenderKgLegend();   // 关联图谱图例（静态关系体系，一次渲染）
        stKpRenderCards();
        stKpRenderChapters();
        stKpSetChapters(stKpState.chapters);
        stKpSwitchView(stKpState.view);
        stKpRenderDiag();
        stKpRenderCause(); // 个人错因结构分析（同步学科学情-错因结构分析）
        stKpRenderLost();   // 个人失分明细（摘要卡 3 下钻目标）
        stKpRenderAdvice(); // 个人教学建议
    }

    // 切到知识点分析页签时补渲染（容器 hidden 期间 ECharts 无法测量尺寸）
    function stKpActivate() {
        if (st$('stViewKnowledge').hidden) return;
        stKpRenderAll();
    }
    /* ---------------- 得分变化曲线（ECharts） ---------------- */
    let stTrendChart = null;

    function stChartData() {
        // 按提交时间升序（从早到晚），与截图 X 轴一致
        return stHomeworkInRange(stGenHomework(stCurrentStudent(), stState.chartSubject))
            .sort((a, b) => (a.date > b.date ? 1 : -1));
    }

    // 未批阅判定：得分缺失（null / undefined / 非有限数）或满分为 0 都不参与算分。
    // 关键：null 与 0 必须分开——null / 满分 在 JS 里算出来是 0，折线会直接掉到谷底，
    // 把「老师还没批」画成「考了 0 分」，是这张图最容易误导人的一种错误。
    function stScored(r) {
        return !!r && r.score != null && isFinite(r.score) && r.full > 0;
    }

    function stMetricValue(r, key) {
        const raw = key === 'classAvg' || key === 'gradeAvg' ? r[key] : r.score;
        if (raw == null || !isFinite(raw)) return null;   // null 交给 ECharts 断线，绝不退回 0
        if (stState.metric === 'rate') return stScored(r) ? Math.round(raw / r.full * 1000) / 10 : null;
        return raw;
    }

    function stRenderTrendChart() {
        const dom = st$('stTrendChart');
        if (!dom || dom.offsetWidth === 0) return;   // 页签隐藏期间跳过，切页签时再渲染
        if (!window.echarts) { setTimeout(stRenderTrendChart, 500); return; }
        if (!stTrendChart) stTrendChart = echarts.getInstanceByDom(dom) || echarts.init(dom);

        const data = stChartData();
        const names = data.map((r) => r.name);
        const dates = data.map((r) => r.date);

        let yMax = 100;
        if (stState.metric === 'score' && data.length) {
            let maxV = 0;
            data.forEach((r) => {
                // 未批阅点返回 null，不能让 Math.max 吃到 null（会被当成 0）或 NaN（会把整根 Y 轴算成 NaN）
                ['score', 'classAvg', 'gradeAvg'].forEach((k) => {
                    const v = stMetricValue(r, k);
                    if (v != null) maxV = Math.max(maxV, v);
                });
            });
            yMax = Math.max(35, Math.ceil(maxV * 1.08 / 5) * 5);
        }
        const pendingRows = data.filter((r) => !stScored(r));   // 未批阅：X 轴位置保留，点留空

        const seriesDefs = [
            { key: 'score', name: '个人得分', color: '#10b981' },
            { key: 'classAvg', name: '班级平均分', color: '#f59e0b' },
            { key: 'gradeAvg', name: '年级平均分', color: '#3b82f6' }
        ];
        const showLabel = data.length > 0 && data.length <= 4; // 点位少时直接标值

        stTrendChart.setOption({
            grid: { left: 48, right: 24, top: 40, bottom: 64 },
            tooltip: {
                trigger: 'axis',
                backgroundColor: 'rgba(48, 59, 86, 0.92)',
                borderWidth: 0,
                textStyle: { color: '#fff', fontSize: 12 },
                formatter: (params) => {
                    if (!params || !params.length) return '';
                    const i = params[0].dataIndex;
                    const rows = params.map((p) => {
                        const miss = p.value == null || p.value === '-' || !isFinite(p.value);
                        return '<div>' + p.marker + p.seriesName + '：<b>' +
                            (miss ? '未批阅' : p.value + (stState.metric === 'rate' ? '%' : ' 分')) + '</b></div>';
                    }).join('');
                    return '<div style="font-weight:600;margin-bottom:2px">' + stEsc(data[i].name) + '</div>' +
                        '<div style="color:#b8c0d4">' + stEsc(data[i].date) + '</div>' + rows +
                        (stScored(data[i]) ? '' : '<div style="color:#fca5a5;margin-top:3px">该次作业未批阅：折线在此断开，不计入趋势与均值</div>');
                }
            },
            legend: {
                top: 0, right: 0, icon: 'circle', itemWidth: 10, itemHeight: 10, itemGap: 18,
                textStyle: { fontSize: 12, color: '#64748b' }
            },
            xAxis: {
                type: 'category',
                data: names,
                axisTick: { alignWithLabel: true },
                axisLine: { lineStyle: { color: '#dfe4ec' } },
                axisLabel: {
                    interval: 0,
                    color: '#6b7487',
                    lineHeight: 18,
                    formatter: (v, i) => (v.length > 12 ? v.slice(0, 12) + '…' : v) + '\n' + dates[i]
                }
            },
            yAxis: {
                type: 'value',
                max: yMax,
                name: stState.metric === 'rate' ? '%' : '分',
                nameTextStyle: { color: '#97a0b3', align: 'right', padding: [0, 6, 0, 0] },
                axisLabel: { color: '#97a0b3' },
                splitLine: { lineStyle: { color: '#eef1f6' } }
            },
            series: seriesDefs.map((d) => ({
                name: d.name,
                type: 'line',
                color: d.color,
                data: data.map((r) => stMetricValue(r, d.key)),
                // 未批阅 = null：connectNulls 保持 false，折线在缺口处断开。
                // 跨过缺口连线等于伪造「中间有数据」，比断线更糟
                connectNulls: false,
                symbol: 'circle',
                symbolSize: 7,
                lineStyle: { width: 2 },
                emphasis: { focus: 'series' },
                label: showLabel ? {
                    show: true, position: 'top', distance: 6,
                    fontSize: 11, fontWeight: 600, color: d.color,
                    formatter: (p) => (p.value == null || !isFinite(p.value) ? '' : p.value)
                } : { show: false }
            }))
        }, true);

        // 线断了必须解释为什么断：无未批阅时整条隐藏（不占位、不留空行）
        const pendingNote = st$('stTrendPending');
        if (pendingNote) {
            if (!pendingRows.length) {
                pendingNote.hidden = true;
                pendingNote.innerHTML = '';
            } else {
                const list = pendingRows.slice(0, 3)
                    .map((r) => stEsc(r.name) + '（' + stEsc(String(r.date).slice(0, 10)) + '）').join('、');
                pendingNote.hidden = false;
                pendingNote.innerHTML = '<i class="fas fa-circle-info"></i><span>本区间有 <b>' + pendingRows.length +
                    '</b> 次作业未批阅：' + list + (pendingRows.length > 3 ? ' 等' : '') +
                    '。折线在该处<b>断开</b>，不计入趋势与均值；得分与得分率显示「—」而不是 0（未知 ≠ 0）。</span>';
            }
        }
    }

    /* ---------------- 弹窗 ---------------- */
    function stOpenModal(title, html) {
        st$('stModalTitle').textContent = title;
        st$('stModalBody').innerHTML = html;
        st$('stModalOverlay').classList.add('show');
    }

    function stCloseModal() {
        st$('stModalOverlay').classList.remove('show');
    }

    // 作答图像预览（原型演示：未接入真实作答图，以占位图示意）：点击作答证据卡「我的作答」打开；
    // 关闭路径 = 遮罩空白 / 右上 × / Esc（Esc 由全局处理优先关本层，避免连底层详情弹窗一起关）
    function stKpOpenAnswerPreview(btn) {
        const d = btn.dataset;
        st$('stAnsPreviewTitle').textContent = '我的作答 · 第' + d.no + '题';
        st$('stAnsPreviewMeta').textContent = d.kp + ' · ' + d.task + '（' + (d.type === 'exam' ? '考试' : '作业') + '） · 满分 ' + d.full + ' 分';
        st$('stAnsPreviewNo').textContent = '第 ' + d.no + ' 题';
        st$('stAnsPreviewFull').textContent = d.full + ' 分';
        st$('stAnsPreviewOverlay').classList.add('show');
    }

    function stKpCloseAnswerPreview() {
        st$('stAnsPreviewOverlay').classList.remove('show');
    }


    function stModalDetail(name) {
        const student = stCurrentStudent();
        const pool = stGenHomework(student, stState.subject)
            .concat(stGenHomework(student, stState.subject === '英语' ? '物理' : '英语'));
        const rec = pool.find((r) => r.name === name) || ST_HW_EN_LIU[0];
        const rate = Math.round(rec.score / rec.full * 1000) / 10;
        stOpenModal('作答详情 · ' + rec.name,
            '<div class="st-mb-meta">' +
            '<span>学生：<b>' + stEsc(student.name) + ' (' + student.id + ')</b></span>' +
            '<span>学科：<b>' + stEsc(rec.subject) + '</b></span>' +
            '<span>提交日期：<b>' + stEsc(rec.date) + '</b></span>' +
            '<span>班名：<b>' + rec.rank + '</b></span>' +
            '<span>得分：<b>' + rec.score + ' / ' + rec.full + '</b></span>' +
            '<span>得分率：<b>' + rate + '%</b></span>' +
            '</div>' +
            '<div class="st-mb-section-title">作答内容（演示摘录）</div>' +
            '<div class="st-mb-essay">Dear Jim,<br>How is everything going? I am writing to tell you about our school sports meeting held last Friday. It was a great success. …<br><br>（原型演示：此处展示该生完整作答原文与逐题得分明细）</div>' +
            '<div class="st-mb-op-row"><button class="st-mb-btn ghost" data-st-close="1">关闭</button><button class="st-mb-btn primary" data-st-close="1">查看智批报告</button></div>');
    }

    function stModalImage(name) {
        stOpenModal('作答图像 · ' + name,
            '<div class="st-mb-meta"><span>来源：<b>扫描原图</b></span><span>状态：<b>已识别</b></span></div>' +
            '<div class="st-mb-image-ph"><i class="far fa-image"></i><span>原型演示：此处展示学生作答扫描原图（支持缩放与旋转）</span></div>');
    }

    /* ---------------- 导出 ---------------- */
    function stExportCsv(filename, rows) {
        const csv = '\uFEFF' + rows.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\r\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
        stToast('已导出：' + filename);
    }

    function stExportHomework() {
        const student = stCurrentStudent();
        const records = stHomeworkInRange(stGenHomework(student, stState.subject));
        const rows = [['学科', '作业名称', '提交日期', '班名', '满分', '得分', '均分差', '得分率']];
        records.forEach((r) => {
            rows.push([r.subject, r.name, r.date, r.rank, r.full, r.score,
                stFmtDiff(Math.round((r.score - r.classAvg) * 100) / 100),
                Math.round(r.score / r.full * 1000) / 10 + '%']);
        });
        stExportCsv(student.name + '-' + stState.subject + '作业记录.csv', rows);
    }

    /* ---------------- 视图切换（sub-nav） ---------------- */
    function stShowView(name) {
        const isTrack = name === 'track';
        st$('subjectView').style.display = isTrack ? 'none' : '';
        st$('studentTrackView').hidden = !isTrack;
        document.querySelectorAll('.sub-nav-item').forEach((i) => {
            i.classList.toggle('active', i.dataset.view === name);
        });
        if (isTrack) {
            // ECharts 需容器可见后才能正确测量宽度，下一帧再渲染
            setTimeout(() => { stRenderTrendChart(); if (stTrendChart) stTrendChart.resize(); }, 0);
            const body = document.querySelector('.content-body');
            if (body) body.scrollTop = 0;
        } else {
            // 学科学情视图重新显示：视图隐藏期间的窗口 resize 会使页签内图表尺寸失效
            setTimeout(refreshActiveTabCharts, 0);
        }
    }

    /* ---------------- 事件绑定 ---------------- */
    function stBindEvents() {
        // sub-nav 视图切换
        document.querySelectorAll('.sub-nav-item').forEach((item) => {
            item.addEventListener('click', () => {
                const v = item.dataset.view;
                if (v === 'track') {
                    // 直接点「学生追踪」= 用默认教务权限条件进入；已在本视图再点不重置，避免抹掉刚选的班级
                    const already = !st$('studentTrackView').hidden;
                    stShowView('track');
                    if (!already) {
                        stResetScopeToDefault();
                        stToast('已按默认教务权限条件进入：' + stState.classLabel + ' · ' + stKpState.time.subject);
                    }
                    return;
                }
                if (v === 'subject') { stShowView('subject'); return; }
                stToast('原型演示：「' + item.textContent.trim() + '」模块待接入');
            });
        });

        // 年级/班级筛选：换班级 = 换名册（状态表、需关注名单、各页签同步重算）
        st$('stClassSelect').addEventListener('change', function () {
            stApplyClass(this.value);
        });

        // 学生列表点击（事件委托）：星标 = 切换关注状态，行内其余位置 = 选中该生
        st$('stStudentList').addEventListener('click', (e) => {
            const li = e.target.closest('.st-student-item');
            if (!li) return;
            const id = Number(li.dataset.id);
            // 关注状态（行首星标）：只改关注不改选中，避免误点把右侧内容都刷一遍
            if (e.target.closest('[data-act="star"]')) {
                const stu = ST_STUDENTS.find((x) => x.id === id);
                if (!stu) return;
                stu.starred = !stu.starred;
                stRenderStudentList();
                if (id === stState.studentId) stRenderStudentHeader();
                stToast((stu.starred ? '已关注 ' : '已取消关注 ') + stu.name);
                return;
            }
            if (id !== stState.studentId) {
                stState.studentId = id;
                stState.hwPage = 1;
                stRenderStudentList();
                stRenderStudentHeader();
                stRefreshData();
            }
        });

        // 搜索 / 分组
        st$('stSearchInput').addEventListener('input', function () {
            stState.search = this.value;
            stRenderStudentList();
        });
        st$('stGroupFilter').addEventListener('change', function () {
            stState.group = this.value;
            stRenderStudentList();
        });

        // 星标切换（头部与列表同一份关注状态）
        st$('stStarBtn').addEventListener('click', () => {
            const s = stCurrentStudent();
            s.starred = !s.starred;
            stRenderStudentHeader();
            stRenderStudentList();
            stToast(s.starred ? '已关注 ' + s.name : '已取消关注 ' + s.name);
        });

        // 数据页签：作业 / 考试 / 错题本
        st$('stDataTabs').addEventListener('click', (e) => {
            const tab = e.target.closest('.st-data-tab');
            if (!tab) return;
            stState.tab = tab.dataset.tab;
            stRenderStudentHeader();
        });

        // 考试-历次学情统计：学科页签切换（未参加学科禁用不可点）
        st$('stExamSubjectTabs').addEventListener('click', (e) => {
            const t = e.target.closest('.st-exam-sub-tab');
            if (!t || t.classList.contains('disabled') || t.classList.contains('active')) return;
            stState.examSubject = t.dataset.sub;
            stRenderExamHistory();
        });

        // 考试-历次学情统计：表格 / 折线图视图切换
        st$('stExamBtnTable').addEventListener('click', () => {
            if (stState.examView === 'table') return;
            stState.examView = 'table';
            stRenderExamHistory();
        });
        st$('stExamBtnLine').addEventListener('click', () => {
            if (stState.examView === 'line') return;
            stState.examView = 'line';
            stRenderExamHistory();
        });

        // 考试-折线图指标切换（个人得分 / 班级排名 / 年级排名，排名倒轴）
        st$('stExamRankSelect').addEventListener('change', (e) => {
            stState.examMetric = e.target.value;
            if (stState.examView === 'line') stRenderExamTrendChart();
        });

        // 考试-历次学情统计导出 CSV
        st$('stExamHistoryExport').addEventListener('click', stExportExamHistory);

        // 作业表格学科切换（注意：不能用箭头函数 + this，严格模式下 this 为 undefined）
        st$('stSubjectSwitch').addEventListener('click', (e) => {
            const chip = e.target.closest('.st-sub-chip');
            if (!chip) return;
            stState.subject = chip.dataset.subject;
            stState.hwPage = 1;
            st$('stSubjectSwitch').querySelectorAll('.st-sub-chip').forEach((c) => c.classList.toggle('active', c === chip));
            stRenderHomeworkTable();
        });

        // 日期区间弹层
        st$('stDateDisplay').addEventListener('click', (e) => {
            e.stopPropagation();
            st$('stDatePop').classList.toggle('show');
        });
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.st-date-wrap')) st$('stDatePop').classList.remove('show');
        });
        st$('stDateApply').addEventListener('click', () => {
            const s = st$('stDateStart').value;
            const en = st$('stDateEnd').value;
            if (!s || !en) { stToast('请选择完整的起止日期'); return; }
            if (s > en) { stToast('开始日期不能晚于结束日期'); return; }
            stState.rangeStart = s;
            stState.rangeEnd = en;
            stState.hwPage = 1;
            st$('stDateText').textContent = s + ' ~ ' + en;
            st$('stDatePop').classList.remove('show');
            stRenderHomeworkTable();
            stRenderTrendChart();
        });
        st$('stDateReset').addEventListener('click', () => {
            st$('stDateStart').value = '2026-03-29';
            st$('stDateEnd').value = '2026-09-29';
        });

        // 显示排名
        st$('stRankToggle').addEventListener('change', function () {
            stState.rankVisible = this.checked;
            stRenderHomeworkTable();
        });

        // 分页（事件委托）
        st$('stHwPagination').addEventListener('click', (e) => {
            const el = e.target.closest('[data-pg]');
            if (!el || el.classList.contains('disabled') || el.classList.contains('active')) return;
            const records = stHomeworkInRange(stGenHomework(stCurrentStudent(), stState.subject));
            const pages = Math.max(1, Math.ceil(records.length / ST_PAGE_SIZE));
            if (el.dataset.pg === 'prev') stState.hwPage = Math.max(1, stState.hwPage - 1);
            else if (el.dataset.pg === 'next') stState.hwPage = Math.min(pages, stState.hwPage + 1);
            else stState.hwPage = Number(el.dataset.pg);
            stRenderHomeworkTable();
        });

        // 导出 / 电子作业本（考试视图导出按钮已随二期重构移除，不再绑定）
        st$('stExportBtn').addEventListener('click', stExportHomework);
        st$('stMistakeExport').addEventListener('click', () => stToast('原型演示：错题本导出'));
        st$('stEbookBtn').addEventListener('click', () => stToast('原型演示：打开 ' + stCurrentStudent().name + ' 的电子作业本'));

        // 作业表格操作（事件委托）
        st$('stHwBody').addEventListener('click', (e) => {
            const detail = e.target.closest('[data-detail]');
            if (detail) { stModalDetail(detail.dataset.detail); return; }
            const image = e.target.closest('[data-image]');
            if (image) { stModalImage(image.dataset.image); return; }
            const hw = e.target.closest('[data-hw]');
            if (hw) stModalDetail(hw.dataset.hw);
        });

        // （考试旧表格 stExamBody 已随二期重构移除，操作绑定同步移除）

        // 错题本点击
        st$('stMistakeList').addEventListener('click', () => stToast('原型演示：打开错题详情'));

        // 错题本学科筛选
        st$('stMistakeSubject').addEventListener('click', function (e) {
            const chip = e.target.closest('.st-sub-chip');
            if (!chip) return;
            stState.mistakeSubject = chip.dataset.msub;
            this.querySelectorAll('.st-sub-chip').forEach((c) => c.classList.toggle('active', c === chip));
            stRenderMistakeList();
        });

        // 图表学科切换
        st$('stChartSubject').addEventListener('click', function (e) {
            const chip = e.target.closest('.st-chart-sub');
            if (!chip) return;
            stState.chartSubject = chip.dataset.subject;
            this.querySelectorAll('.st-chart-sub').forEach((c) => c.classList.toggle('active', c === chip));
            stRenderTrendChart();
        });

        // 图表指标切换（得分 / 得分率）
        st$('stMetricSelect').addEventListener('change', function () {
            stState.metric = this.value;
            stRenderTrendChart();
        });



        /* ===== 学生学情面板（学科学情-【学生学情】页签） ===== */
        st$('stuSearchInput').addEventListener('input', function () {
            stStuState.search = this.value;
            stStuState.page = 1;
            stRenderStuTable();
        });
        st$('stuLevelBtns').addEventListener('click', (e) => {
            const btn = e.target.closest('.stu-level-btn');
            if (!btn || btn.classList.contains('active')) return;
            stStuState.level = btn.dataset.level;
            stStuState.page = 1;
            stRenderStuLevelBtns();
            stRenderStuDist();
            stRenderStuTable();
        });
        // 导出（当前筛选 + 当前排序的全部行）
        st$('stuExportBtn').addEventListener('click', stStuExport);
        // 学科切换（学生学情页）：已合并到顶部筛选栏，本页不再有自己的学科下拉。
        // 判定学科的唯一入口见 bindEvents 的 #subjectSelect.onchange ← StudentBridge.onSubjectChanged。
        // 等级设置弹窗入口
        st$('stuLevelCfgBtn').addEventListener('click', stStuOpenCfg);
        // 表头排序：首次点降序，再点切升序（三列：未提交次数 / 提交率 / 平均得分率）
        st$('stuTable').addEventListener('click', (e) => {
            const th = e.target.closest('th.stu-th-sort');
            if (!th) return;
            const key = th.dataset.sort;
            if (stStuState.sort.key === key) stStuState.sort.dir = stStuState.sort.dir === 'desc' ? 'asc' : 'desc';
            else stStuState.sort = { key: key, dir: 'desc' };
            stStuState.page = 1;
            stRenderStuTable();
        });
        st$('stuTableBody').addEventListener('click', (e) => {
            const star = e.target.closest('[data-star]');
            if (star) {
                const s = ST_STUDENTS.find((x) => x.id === Number(star.dataset.star));
                if (s) {
                    s.starred = !s.starred;
                    stRenderStuTable();
                    stToast(s.starred ? '已关注：' + s.name : '已取消关注：' + s.name);
                }
                return;
            }
            // 未提交次数下钻：点数字看具体哪几次没交（有未交才有链接，0 次仍是「—」）
            const miss = e.target.closest('[data-missed]');
            if (miss) { stStuOpenMissed(Number(miss.dataset.missed)); return; }
            const go = e.target.closest('[data-gostudent]');
            if (go) stStuGoStudent(Number(go.dataset.gostudent));
        });
        st$('stuPagination').addEventListener('click', (e) => {
            const el = e.target.closest('[data-pg]');
            if (!el || el.classList.contains('disabled') || el.classList.contains('active')) return;
            const rows = stStuRowsFiltered();
            const pages = Math.max(1, Math.ceil(rows.length / ST_STU_PAGE_SIZE));
            if (el.dataset.pg === 'prev') stStuState.page = Math.max(1, stStuState.page - 1);
            else if (el.dataset.pg === 'next') stStuState.page = Math.min(pages, stStuState.page + 1);
            else stStuState.page = Number(el.dataset.pg);
            stRenderStuTable();
        });

        /* ===== 学生追踪-知识点分析视图 ===== */
        st$('stKpTabKp').addEventListener('click', () => stKpSwitchDimension('kp'));
        st$('stKpTabAbility').addEventListener('click', () => stKpSwitchDimension('ability'));
        // 个人教学建议卡片头维度切换（第二入口，与模块 02 头同一维度状态：切任一处另一处同步高亮）
        st$('stKpAdviceTabKp').addEventListener('click', () => stKpSwitchDimension('kp'));
        st$('stKpAdviceTabAbility').addEventListener('click', () => stKpSwitchDimension('ability'));

        // 学科筛选：切换后任务清单/已选份数/知识点数据全量重算（演示知识体系仅覆盖数学）
        // 同时重建状态表：徽章的判定学科 = 这个下拉，不是写死的默认学科
        st$('stKpSubjectSelect').addEventListener('change', function () {
            stKpState.time.subject = this.value;
            stApplyStatusSubject(this.value);
            stKpRenderAll();   // 同科重复触发（value 未变）时也保证任务清单重算
            // 学科单一事实源：学生追踪筛选条改了学科，学科学情顶部下拉必须同步，
            // 否则切回学科学情会出现「顶部数学、学生学情按语文算」的错位
            const mainSubjSel = document.getElementById('subjectSelect');
            if (mainSubjSel && mainSubjSel.value !== this.value &&
                Array.prototype.some.call(mainSubjSel.options, (o) => o.text === this.value)) {
                mainSubjSel.value = this.value;
                applySubjectView(this.value);
            }
        });

        // 时间筛选：切档（学年/月/周/自定义）→ 显隐对应日期控件 + 重渲染任务清单与个人数据
        st$('stKpTimeSegment').addEventListener('click', (e) => {
            const btn = e.target.closest('.segment-btn');
            if (!btn || btn.classList.contains('active')) return;
            stKpState.time.mode = btn.dataset.tmode;
            st$('stKpTimeSegment').querySelectorAll('.segment-btn').forEach(b => b.classList.toggle('active', b === btn));
            stKpShowTimePicker(btn.dataset.tmode);
            stKpTimeChanged();
        });
        st$('stKpMonthInput').addEventListener('change', function () {
            if (this.value) stKpState.time.month = this.value;
            stKpTimeChanged();
        });
        st$('stKpWeekInput').addEventListener('change', function () {
            if (this.value) stKpState.time.week = this.value;
            stKpUpdateWeekHint();
            stKpTimeChanged();
        });
        st$('stKpYearSelect').addEventListener('change', function () {
            stKpState.time.year = this.value;
            stKpTimeChanged();
        });
        st$('stKpCustomFrom').addEventListener('change', function () {
            if (this.value) stKpState.time.customFrom = this.value;
            stKpTimeChanged();
        });
        st$('stKpCustomTo').addEventListener('change', function () {
            if (this.value) stKpState.time.customTo = this.value;
            stKpTimeChanged();
        });

        // 初始档位与默认周号回显：不依赖 HTML 内联 style，state 与控件显隐 / 提示文本始终自洽
        stKpState.time.week = st$('stKpWeekInput').value || stKpState.time.week;
        stKpShowTimePicker(stKpState.time.mode);

        // 学情来源与统计范围弹窗（交互同学科学情 filterModalOverlay）：点胶囊打开，时间范围 + 双栏勾选同屏一次设定，确定后按勾选任务重算已选份数与证据量因子 nTasks
        const stKpOpenFilterModal = () => {
            st$('stKpFilterModalOverlay').classList.add('show');
            stKpRenderFilterModal();
        };
        st$('stKpFilterCount').addEventListener('click', stKpOpenFilterModal);
        st$('stKpFilterCount').addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stKpOpenFilterModal(); }
        });
        const stKpCloseFilterModal = () => st$('stKpFilterModalOverlay').classList.remove('show');
        st$('stKpFilterModalClose').addEventListener('click', stKpCloseFilterModal);
        st$('stKpBtnCancelModal').addEventListener('click', stKpCloseFilterModal);
        st$('stKpBtnConfirmModal').addEventListener('click', () => {
            if (!st$('stViewKnowledge').hidden) stKpRenderAll(); else stKpRenderTasks();   // 重算任务数证据因子与全部派生模块
            stKpCloseFilterModal();
        });
        st$('stKpCheckAllAssignments').addEventListener('change', function () {
            stKpModalPool().filter(t => t.type === 'assignment').forEach(t => t.checked = this.checked);
            stKpRenderFilterModal();
        });
        st$('stKpCheckAllExams').addEventListener('change', function () {
            stKpModalPool().filter(t => t.type === 'exam').forEach(t => t.checked = this.checked);
            stKpRenderFilterModal();
        });
        st$('stKpBtnTree').addEventListener('click', () => stKpSwitchView('tree'));
        st$('stKpBtnTable').addEventListener('click', () => stKpSwitchView('table'));
        st$('stKpTableTabs').addEventListener('click', (e) => {
            const t = e.target.closest('span[data-mode]');
            if (!t || t.classList.contains('active')) return;
            stKpState.tableMode = Number(t.dataset.mode);
            st$('stKpTableTabs').querySelectorAll('span').forEach((x) => x.classList.toggle('active', x === t));
            if (stKpState.view === 'table') stKpRenderTable(stKpState.tableMode);
        });
        st$('stKpToggleChapters').addEventListener('click', () => stKpSetChapters(!stKpState.chapters));
        st$('stKpExport').addEventListener('click', stKpExport);
        // 个人学情报告导出（PDF）：筛选条右侧「导出」→ 报告预览 → 「导出 PDF」走系统打印另存
        st$('stKpReportExport').addEventListener('click', stKpReportOpen);
        st$('stKpReportExport').addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stKpReportOpen(); }
        });
        st$('stKpReportPrint').addEventListener('click', stKpReportPrint);
        st$('stKpReportClose').addEventListener('click', stKpReportClose);
        st$('stKpReportOverlay').addEventListener('click', (e) => {
            if (e.target === st$('stKpReportOverlay')) stKpReportClose();
        });
        // 「查看全部知识点」范围开关（同步学科学情 kgShowAll）：目录行 + 树状图/表格/图谱/导出渲染层同步过滤，统计口径不动
        const stShowAllBox = st$('stKpShowAll');
        if (stShowAllBox) stShowAllBox.addEventListener('change', function () {
            stShowAllKp = this.checked;
            stKpRenderChapters();      // 零覆盖模块行随开关显隐（勾选态同步在 stKpRenderChapters 内）
            stKpRefreshViewsForDir();  // 当前视图同步重渲染
        });
        // 摘要卡下钻：未掌握数量 → 切表格视图；个人失分题次 → 失分明细清单；顽固薄弱项 → 诊断模块
        st$('stKpCard2').addEventListener('click', () => stKpSwitchView('table'));
        st$('stKpCard3').addEventListener('click', () => stKpGoto('stKpLostSection'));
        st$('stKpCard5').addEventListener('click', () => {
            st$('stKpDiagSection').scrollIntoView({ behavior: 'smooth' });
        });
        // 失分明细：全选 / 单选 / 查看详情 / 生成个人巩固卷
        st$('stKpLostCheckAll').addEventListener('change', (e) => {
            const list = stKpLostList();
            stKpLostSel = e.target.checked ? new Set(list.map(n => n.name)) : new Set();
            stKpRenderLost();
        });
        st$('stKpLostBody').addEventListener('click', (e) => {
            const ck = e.target.closest('.st-kp-lost-ck');
            if (ck) {
                if (ck.checked) stKpLostSel.add(ck.dataset.name); else stKpLostSel.delete(ck.dataset.name);
                const list = stKpLostList();
                const ckAll = st$('stKpLostCheckAll');
                ckAll.checked = list.length > 0 && stKpLostSel.size === list.length;
                ckAll.indeterminate = stKpLostSel.size > 0 && stKpLostSel.size < list.length;
                stKpUpdateLostSelInfo();
                return;
            }
            const d = e.target.closest('[data-act="detail"]');
            if (d) stKpModalDetail(d.dataset.name);
        });
        st$('stKpTableBody').addEventListener('click', (e) => {
            const d = e.target.closest('[data-stkp-detail]');
            if (d) stKpModalDetail(d.dataset.stkpDetail);
        });

        // 个人知识图谱诊断 5 标签切换（与班级「知识图谱诊断」同为 5 类）
        document.querySelectorAll('#stKpDiagTabs .kg-diag-tab').forEach(tab => {
            tab.addEventListener('click', () => stKpSwitchDiagTab(tab.dataset.diag));
        });

        // 关联图谱（同步学科学情）：视图切换 / 布局 / 适应画布 / 深度与标签与关系开关 / 仅看关联
        st$('stKpBtnGraph').addEventListener('click', () => stKpSwitchView('graph'));
        const kgBtnForce = st$('stKpKgBtnForce'), kgBtnRadial = st$('stKpKgBtnRadial');
        kgBtnForce.addEventListener('click', () => {
            stKpGraphState.layout = 'force';
            kgBtnForce.classList.add('active');
            kgBtnRadial.classList.remove('active');
            stKpRenderGraph();
        });
        kgBtnRadial.addEventListener('click', () => {
            stKpGraphState.layout = 'radial';
            kgBtnRadial.classList.add('active');
            kgBtnForce.classList.remove('active');
            stKpRenderGraph();
        });
        st$('stKpKgBtnFit').addEventListener('click', () => {
            if (!stKpGraphChart) return;
            stKpGraphChart.dispatchAction({ type: 'restore' });
            if (stKpGraphState.layout === 'radial') stKpRenderGraph();   // 放射布局重算坐标即自适应
        });
        const bindKgChipGroup = (groupId, handler) => {
            const group = st$(groupId);
            group.querySelectorAll('.kg-chip').forEach(chip => {
                chip.onclick = () => {
                    group.querySelectorAll('.kg-chip').forEach(c => c.classList.remove('active'));
                    chip.classList.add('active');
                    handler(chip.dataset);
                };
            });
        };
        bindKgChipGroup('stKpDepthGroup', (d) => { stKpGraphState.depth = Number(d.depth); stKpRenderGraph(); });
        bindKgChipGroup('stKpLabelGroup', (d) => { stKpGraphState.labelMode = d.label; stKpRenderGraph(); });
        st$('stKpRelationGroup').querySelectorAll('.kg-chip').forEach(chip => {
            chip.onclick = () => {
                const key = chip.dataset.rel;
                stKpGraphState.rels[key] = !stKpGraphState.rels[key];
                chip.classList.toggle('active', stKpGraphState.rels[key]);
                stKpRenderGraph();
            };
        });
        st$('stKpOnlyRelated').addEventListener('change', (e) => { stKpGraphState.onlyRelated = e.target.checked; stKpRenderGraph(); });

        // 弹窗关闭
        st$('stModalClose').addEventListener('click', stCloseModal);
        st$('stModalOverlay').addEventListener('click', (e) => {
            if (e.target === st$('stModalOverlay')) stCloseModal();
        });
        st$('stModalBody').addEventListener('click', (e) => {
            if (e.target.closest('[data-st-close]')) { stCloseModal(); return; }
            // 未提交明细弹窗：一键跳到该生学生追踪-知识点分析
            const jump = e.target.closest('[data-stu-jump]');
            if (jump) { stCloseModal(); stStuGoStudent(Number(jump.dataset.stuJump)); return; }
            // 等级设置弹窗：恢复默认 / 应用
            if (e.target.closest('[data-cfg-reset]')) { stStuResetCfg(); return; }
            if (e.target.closest('[data-cfg-apply]')) { stStuApplyCfg(); return; }
            const ansBtn = e.target.closest('[data-stkp-answer]');
            if (ansBtn) stKpOpenAnswerPreview(ansBtn);
        });
        // 等级设置：输入即联动相邻档共用分界值，并即时校验（不写回全局，点「应用」才生效）
        st$('stModalBody').addEventListener('input', (e) => {
            const box = e.target.closest('[data-cfg]');
            if (!box) return;
            stStuSyncCfg(box.dataset.cfg, box);
            stStuCheckCfg();
        });
        // 作答图像预览弹窗（叠于详情弹窗之上）：遮罩空白 / 右上 × 关闭
        st$('stAnsPreviewOverlay').addEventListener('click', (e) => {
            if (e.target === st$('stAnsPreviewOverlay') || e.target.closest('#stAnsPreviewClose')) stKpCloseAnswerPreview();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                // 报告预览为最顶层：Esc 先关它，避免连带关掉底层详情弹窗
                if (st$('stKpReportOverlay').classList.contains('show')) { stKpReportClose(); return; }
                // 预览层打开时 Esc 仅关预览层，避免把底层详情弹窗一并关掉
                if (st$('stAnsPreviewOverlay').classList.contains('show')) { stKpCloseAnswerPreview(); return; }
                stCloseModal();
            }
        });

        // 窗口尺寸变化同步图表
        // 窗口尺寸变化同步图表
        window.addEventListener('resize', () => {
            if (!st$('studentTrackView').hidden) {
                stTrendChart?.resize();
                stExamBarChart?.resize();
                stExamTrendEChart?.resize();
                if (stState.tab === 'knowledge') {
                    stKpTreeChart?.resize();
                    if (stKpState.view === 'graph') stKpGraphChart?.resize();
                    stKpCauseChart?.resize(); // 个人错因结构堆叠图
                }
            }
            if (st$('subjectView').style.display !== 'none' && !document.getElementById('studentsTabPanel').hidden) {
                stuDistChart?.resize();
            }
        });
    }

    /* ---------------- 汇总刷新 ---------------- */
    function stRefreshData() {
        stRenderHomeworkTable();
        stRenderExamView();
        stRenderMistakeList();
        stRenderTrendChart();
        stKpRenderAll();   // 知识点分析视图数据同步（树图渲染带可见性门控，隐藏期自动跳过）
    }

    /* ---------------- init ---------------- */
    function stInit() {
        stRenderStudentList();
        stRenderStudentHeader();
        stRefreshData();
        stBindEvents();
        // 学生学情面板（位于学科学情视图内，切到「学生学情」页签时激活分布柱状图）
        stRenderStuLevelBtns();
        stRenderStuTable();
        // 由学生学情下钻打开的新标签页：条件已随 URL 带入，直接落到学生追踪-知识点分析
        stApplyJumpFromUrl();
    }

    // 主模块钩子：学科学情-【学生学情】页签激活时补渲染分布柱状图（切页签 / 切回学科学情视图时调用）
    window.StudentBridge = {
        // 主模块钩子：顶部学科切换 → 学生学情判定学科与状态表走同一入口重算
        // （学生追踪筛选条、徽章、等级、需关注名单、范围回显一并跟上）
        onSubjectChanged(subject) {
            if (!subject) return;
            stKpState.time.subject = subject;
            stApplyStatusSubject(subject);
        },
        // 主模块钩子：顶部筛选栏换班级 → 学生追踪名册切到同一个班
        // （周期概览「需关注学生」卡与前 5 张卡必须同班，否则同一行卡片混用两个班的数据）
        applyClass(key) {
            if (!key || key === stState.rosterKey) return;
            stApplyClass(key);
        },
        onStudentsTabVisible() {
            stRenderStuDist();
            stuDistChart?.resize();
        },
        // 主模块钩子：掌握档位变更（confirmMastery 确认）→ 学生追踪-知识点分析全校共用口径重算（图表在视图隐藏时自跳过，切回补渲）
        onMasteryChanged() {
            stKpRenderAll();
        },
        // 主模块钩子：周期概览「需关注学生」卡点击 → 学生学情「需关注」筛选
        gotoWatchStudents() {
            stStuState.level = 'watch';
            stStuState.page = 1;
            stStuState.search = '';
            const si = st$('stuSearchInput');
            if (si) si.value = '';
            stRenderStuLevelBtns();
            stRenderStuDist();
            stRenderStuTable();
            stToast('已筛选「需关注」学生 ' + WATCH_FOCUS_ID_SET.size + ' 人（未交提醒 / 下滑 / 持续落后）');
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', stInit);
    } else {
        stInit();
    }
})();

/* ================= PRD 查看器（内嵌需求文档 + 模块编号徽章联动定位） ================= */
// 与《学科学情（班级层）-PRD.md》同源；章节正文 body 唯一格式为 Markdown（页内渲染 / 编辑 / 导出导入同源）。
// 页面各模块标题旁的编号徽章（XK-nn / ST-nn）点击后自动展开抽屉并定位、高亮对应章节。

(function () {
    'use strict';

    const PRD_GROUPS = [
        { key: 'XK', name: '一、学科学情' },
        { key: 'ST', name: '二、学生追踪' },
        { key: 'CALC', name: '三、指标口径与计算公式' },
        { key: 'CHG', name: '附、更新记录' }
    ];

    // 导出 Markdown 文档的标题与文件名前缀：首行 = PRD_APP_NAME + 产品需求文档（PRD），文件 <PRD_EXPORT_NAME>-yyyyMMdd-HHmm.md
    const PRD_APP_NAME = '学科学情二期（学生学情 + 知识点分析）';
    const PRD_EXPORT_NAME = '学科学情二期-PRD';

    // 章节 body 一律为 Markdown 原文（逐行字符串数组 join('\n')），不要写成 HTML 模板字符串
    const PRD_SECTIONS = [
        {
            id: 'XK-04', group: 'XK', title: '学情汇总 · 需关注学生卡',
            body: [
                '**定位**：学情汇总 · 周期概览的 KPI 卡组末位一张卡，回答「这批任务里谁需要我介入」。平均得分率 / 稳定度 / 知识点达标率 / 顽固薄弱知识点 / 提交率五张卡，以及得分率趋势图、周期结论、任务列表，均属一期交付，本章不复述，算式与阈值见 CALC-01 §4.1。',
                '',
                '### 1 数值口径',
                '',
                '| 项 | 规则 |',
                '| --- | --- |',
                '| 分子 | 状态引擎需关注集合去重后的学生数：最终徽章命中「未交提醒 / 下滑 / 持续落后」中任一，同一学生只计一次 |',
                '| 不计入 | 数据不足、起伏较大（波动）、进步（正向关注）、平稳一律不进分子 |',
                '| 分母（副行） | 「全班 N 人」= 当前班级名册人数，与统计班级同一份名册 |',
                '| 统计班级 | 与顶部筛选栏年级 / 班级一致；学生追踪左栏换班级会写回顶部，反向亦然，不存在两套名册 |',
                '| 统计范围 | 与其余 5 张卡同一段范围（学科 + 时间档位与区间 + 任务勾选），不为本卡另设窗口 |',
                '| 0 的语义 | 0 是有效结论，不显示「—」；但 0 有两种成因，必须在副行与弹层区分：真的无人命中（本周期无人需介入），或全员数据不足（没证据 ≠ 没风险） |',
                '',
                '### 2 卡片文案',
                '',
                '| 位置 | 内容 |',
                '| --- | --- |',
                '| 标题 | 需关注学生 + 问号（口径气泡：统计班级口径、计入哪些状态、哪些不计入） |',
                '| 主值 | 人数 + 单位「人」；0 人时数字降为次要色（与副行同色），不再用强调黑 |',
                '| 副行 · 有需关注 | 「全班 N 人 · 命中未交 / 下滑 / 持续落后」+ 红字「查看学生学情」 |',
                '| 副行 · 0 人且数据不足 > 0 | 「全班 N 人 · 其中 M 人数据不足，本周期不足以判定风险」，不出现「查看学生学情」；M = N 时写「全员数据不足」 |',
                '| 副行 · 0 人且数据不足 = 0 | 「全班 N 人 · 本周期无人命中未交 / 下滑 / 持续落后」 |',
                '| 编号徽章 | 右上角 XK-04，点击只展开 PRD 抽屉并定位本章，不触发整卡下钻 |',
                '',
                '### 3 悬停名单弹层',
                '',
                '| 项 | 规则 |',
                '| --- | --- |',
                '| 触发 | 鼠标进入卡片即弹；弹层是卡片子节点，移入弹层不会关闭 |',
                '| 表头 | N > 0：「N 名需关注学生 · 点击卡片查看名单」；N = 0：「本周期无需关注学生」+ 次行灰字「未交提醒 / 下滑 / 持续落后 均为 0」，不得再写「点击卡片查看名单」 |',
                '| 需关注三组 | 未交提醒 / 下滑 / 持续落后，各带人数与色点（深红 / 红 / 橙）；某组为 0 显示「本周期无」 |',
                '| 旁证三组 | 数据不足 / 起伏较大 / 进步，组名后标注「不计入需关注」或「正向关注 · 不计入需关注」 |',
                '| 0 人时的结构 | 需关注三组不再逐行罗列（三行「本周期无」全是噪音）：表头一句结论 + 数据不足人数提示，后接旁证三组 |',
                '| 0 人时的提示 | 数据不足 > 0 时在旁证组前插一行：「全班有 M 人数据不足：本卡 0 人只代表证据不够，不代表风险为零」；数据不足 = 0 时不出该行；六组（含旁证）全为 0 时不列任何分组，只出一行「本周期无人命中任何状态（含旁证）：范围内可能没有任务，或全员数据尚未积累」 |',
                '| 逐人依据 | 姓名悬停给出该生判定数字与依据句，与「学生学情」状态徽章悬停同一份文本 |',
                '| 选向 | 右侧放不下转右对齐；容器上方空间不足转下弹；两侧都放不下时按较大一侧限高并内部滚动，保证表头与首组不被裁切 |',
                '| 与问号互斥 | 悬停问号（口径气泡）时只出气泡、不弹名单，避免两套说明叠在同一位置 |',
                '| 点击归属 | 弹层为纯展示，不提供独立操作入口；N > 0 时点击弹层文字等同点击整卡（会下钻），N = 0 时点击无动作 |',
                '',
                '### 4 点击下钻',
                '',
                '| 步 | 行为 |',
                '| --- | --- |',
                '| 前提 | 仅 N > 0 时整卡可点；N = 0 时不加可点样式、不绑下钻（跳过去只是一张空的需关注列表），只保留悬停弹层与编号徽章 |',
                '| 1 | 切到「学生学情」页签 |',
                '| 2 | 左侧等级筛选切到「需关注」，同时回到第 1 页并清空搜索词 |',
                '| 3 | 列表人数、分布区与筛选按钮计数必须与卡上主值相等；toast 提示「已筛选「需关注」学生 N 人（未交提醒 / 下滑 / 持续落后）」 |',
                '',
                '### 5 同源与重建时机',
                '',
                '| 项 | 规则 |',
                '| --- | --- |',
                '| 数据源 | 与「学生学情」需关注名单同一份状态表，本卡不另算一遍（名单构成见 XK-10 §8） |',
                '| 学科 | 状态表按学科切片，切换顶部学科后本卡必须重算，不得停在旧学科人数 |',
                '| 班级 | 换班级 = 换名册，本卡与前 5 张卡、学生学情名单同时刷新 |',
                '| 范围 | 时间档位或日期变化、来源勾选点「确定」、下钻返回、追踪页左栏换班级，均整表重建并重渲染本卡 |',
                '| 页签 | 本卡所在页签未激活时也要重算，切回时已是新值，不允许先显示旧值再刷 |',
                '',
                '### 6 边界与验收',
                '',
                '| 情况 | 期望 |',
                '| --- | --- |',
                '| 范围内没有该学科任务 | 卡值 0 人、整卡不可点；弹层只出结论与旁证组（数据不足 M 人照实列出），不逐行罗列三组「本周期无」 |',
                '| 全员数据不足 | 卡值 0 人；不得把「数据不足」当风险计入，且副行必须点名「M 人数据不足」 |',
                '| 同一学生同时命中未交与下滑 | 只计 1 人；一人一态，落在优先级最高的「未交提醒」组，只出现一次 |',
                '| 只有进步的学生 | 不进本卡；只在弹层「进步」旁证组出现 |',
                '| 0 人且数据不足 > 0 | 主值 0 降为次要色；副行写「其中 M 人数据不足，本周期不足以判定风险」；弹层表头「本周期无需关注学生」并在旁证组前提示数据不足 M 人；整卡不可点 |',
                '| 0 人且数据不足 = 0 | 副行写「本周期无人命中未交 / 下滑 / 持续落后」；弹层不出数据不足提示，直接列旁证组 |',
                '| 验收 | N > 0：卡值 = 弹层表头人数 = 下钻后需关注名单人数 = 左侧「需关注」按钮计数，四处逐一对齐；N = 0：卡不可点、弹层表头不出现「点击卡片查看名单」 |',
            ].join('\n')
        },
        {
            id: 'XK-10', group: 'XK', title: '学生学情',
            body: [
                '**定位**：学科学情第三页签，回答「这批任务里谁需要我介入、为什么」。每个学生同时挂两套互不推导的结论——**等级**（绝对水平）与**状态**（相对班级的位置 + 时间上的变化，六种徽章）。等级阈值教师可改，状态参数固定。',
                '',
                '### 1 页面构成',
                '',
                '| 区块 | 内容 |',
                '| --- | --- |',
                '| 左侧 · 学情分布 | 五档柱状图（优秀 / 良好 / 合格 / 待合格 / 未学习）：柱顶标人数，纵轴上限取最大人数加 1 且不低于 3，悬停显示「N 人（M%）」 |',
                '| 左侧 · 等级筛选 | 全部学生 / 需关注 / 优秀 / 良好 / 合格 / 待合格 / 未学习，各带人数与档位口径；点选即时筛表并回到第 1 页 |',
                '| 左侧 · 等级设置 | 改四档分界值，只影响等级、分布与筛选计数，不影响状态徽章 |',
                '| 右侧 · 工具区 | 姓名或学号搜索、导出 CSV；三列表头可排序（未提交次数 / 提交率 / 平均得分率），首次点降序、再点切升序，默认平均得分率降序，每页 10 条 |',
                '| 右侧 · 表格 | 关注星标 / 学生姓名（后接状态徽章）/ 学号 / 未提交次数 / 提交率 / 平均得分率 / 学情分布 / 操作 |',
                '| 标题问号 | 悬停展开「状态判定说明」：三个参数 + 六种状态 + 平稳 + 名单口径，与本章逐条一致 |',
                '',
                '### 2 等级与状态：两套结论不许互推',
                '',
                '| 对比项 | 等级（学情分布列） | 状态（姓名后徽章） |',
                '| --- | --- | --- |',
                '| 回答的问题 | 这个范围内绝对得分率落在哪一档 | 相对班级高多少、后半段比前半段怎么变 |',
                '| 输入 | 平均得分率 | 逐场离班差 d 的时间序列 |',
                '| 阈值 | 教师可配，默认 85 / 70 / 60 | 固定三参数 10 / 5 / 20 个百分点 |',
                '| 取值 | 优秀 / 良好 / 合格 / 待合格 / 未学习 / — | 未交提醒 / 下滑 / 持续落后 / 进步 / 波动 / 数据不足；平稳不出徽章 |',
                '| 能否互相解释 | 不能：等级低不等于状态落后 | 不能：状态不参与等级计算；同一个学生可以同时是「合格」与「下滑」 |',
                '',
                '### 3 等级口径（四档可配）',
                '',
                '| 项 | 规则 |',
                '| --- | --- |',
                '| 默认分界 | 优秀 ≥ 85、良好 70~85、合格 60~70、待合格 < 60；未学习独占一档（范围内有任务但一次未交） |',
                '| 区间联动 | 四档首尾相接，相邻两档共用同一个分界值，改一端另一端同步；优秀上限固定 100、待合格下限固定 0，实际可改三个值（步长 0.5，须满足 1 ≤ 合格 < 良好 < 优秀 ≤ 100） |',
                '| 校验 | 顺序被改乱时弹窗底部错误行直接给出原因并拒绝应用，不静默夹取用户输入 |',
                '| 单一入口 | 分布图 / 筛选计数 / 表格徽章 / 导出 / 问号浮层五处读同一份判定；点「应用」后同步刷新并存在浏览器本地，刷新与切页签后保持 |',
                '| 未学习与未交提醒的边界 | 未学习只看提交（一场都没交）；未交提醒只看是否有一场没交。两者是两套口径，可以只出徽章而不判未学习 |',
                '',
                '### 4 取数（等级与状态共用同一份数据）',
                '',
                '1. 范围取顶部「学情来源与统计范围」：学科 + 时间档位与区间 + 任务勾选。三页签共用，唯一入口；学生学情页不再回显范围，只让结果体现出来。',
                '2. 纳入：当前学科、任务日期落在区间内（含首尾）的作业与考试。学案、通用题卡、听写卡不进池。',
                '3. 排除：某日期的来源被全部取消勾选，该日任务整体排除——按日期对齐，不按任务名映射。',
                '4. 逐场先判提交：未交 / 缺考不参与任何均值，也不折算 0 分；转入前无数据的任务不计入有效任务，但在提交率里按已交处理。',
                '5. 有效任务 n = 已提交且有得分的次数。n 小于 2 时不判趋势，直接进「数据不足」。',
                '',
                '### 5 计算公式',
                '',
                '| 量 | 定义 | 算式 |',
                '| --- | --- | --- |',
                '| 个人得分率 r | 该场个人得分占满分的比例 | 个人得分 ÷ 满分 × 100，保留 1 位小数 |',
                '| 班级得分率 c | 该场全班同值，是任务属性 | 直接取任务记录 |',
                '| 离班差 d | 剥离试卷难度的相对位置，单位为百分点 | d = r − c，保留 1 位小数 |',
                '| 平均得分率 | 驱动等级与五档分布 | 全部有效任务的 r 求算术平均，**不做时间衰减**（衰减只用于知识点与能力掌握度，见 CALC-01） |',
                '| avgD | 范围内相对位置的平均 | 全部有效任务的 d 求算术平均 |',
                '| preD 与 postD | 前半段与后半段的平均 d | 有效任务按日期升序排列，h = ⌊n ÷ 2⌋；前 h 次为前半、其余 n − h 次为后半，两段各自求 d 的算术平均 |',
                '| Δ | 趋势量 | Δ = postD − preD，保留 1 位小数 |',
                '| spread | 起伏量 | 范围内最大 d 减最小 d |',
                '| 提交率 | 交没交，与成绩无关 | （范围内任务数 − 未交次数）÷ 范围内任务数 × 100，保留 2 位小数 |',
                '',
                '> 切分规则：偶数前后等分，奇数后半多一次（前半 ⌊n ÷ 2⌋ 次，其余归后半）：n = 2 时 1 对 1、n = 3 时 1 对 2、n = 4 时 2 对 2、n = 5 时 2 对 3。后半多一次是为了让趋势更看重近期，反过来会让 Δ 迟钝。n = 1 时前半为空、无 Δ 可比，但它在切分之前已被「有效任务不足 2 次」拦成数据不足，不会拿单次数据判趋势。学生整体的量（r、平均得分率、d、avgD、preD / postD）一律算术平均，不做时间衰减；时间衰减只用于知识点与能力的掌握度（见 CALC-01 §2）。不做连续次数确认，不剔粗颗粒任务。',
                '',
                '### 6 三个参数（固定，每个都能一句话讲清）',
                '',
                '| 参数 | 取值 | 作用 |',
                '| --- | --- | --- |',
                '| 趋势带 B | 10 个百分点 | Δ ≤ −10 判下滑，Δ ≥ +10 判进步 |',
                '| 落后线 lagEdge | 5 个百分点 | avgD ≤ −5 判持续落后 |',
                '| 波动带 waveRange | 20 个百分点 | spread ≥ 20 判波动 |',
                '',
                '### 7 六种状态的判定（自上而下，命中即停）',
                '',
                '| 序 | 状态 | 命中条件 | 怎么算出来的 | 徽章 | 计入需关注 | 对应教学动作 |',
                '| --- | --- | --- | --- | --- | --- | --- |',
                '| 1 | 未交提醒 | 范围内任务数 ≥ 1，且未交 / 缺考 ≥ 1 次 | 数「未交 + 缺考」的场次；与分数无关，已交但无得分记录的仍算已交 | 深红实底白字 | 是 | 先联系学生或家长确认原因，再判断学业状态 |',
                '| 2 | 数据不足 | 范围内没有该学科任务；或未交为 0 且有效任务 n 小于 2 | 已交且有个人得分才算 1 次有效任务；未交、缺考、转入前无记录都不算 | 灰底虚线框 | 否 | 满 2 次有效任务后再判趋势 |',
                '| 3 | 下滑 | Δ ≤ −10 | Δ = 后半段平均 d − 前半段平均 d，d = 个人得分率 − 班级得分率；有效任务按日期升序，前 ⌊n ÷ 2⌋ 次为前半 | 浅红底红字 | 是 | 查看失分任务，安排前序补偿练习与个别辅导 |',
                '| 4 | 进步 | Δ ≥ +10 | 用的就是下滑那个 Δ：后半段平均 d 比前半段高 10 个百分点以上 | 浅绿底绿字 | 否（正向关注） | 适度提高任务挑战度，保持当前节奏 |',
                '| 5 | 持续落后 | avgD ≤ −5 | avgD = 范围内各次 d 的算术平均（按任务次数平均，不按分值、不做时间衰减） | 浅黄底橙字 | 是 | 系统性补基础：先前置诊断，再同点巩固 |',
                '| 6 | 波动 | spread ≥ 20 | spread = 范围内最大 d − 最小 d，只看跨度、不看方向 | 灰蓝底 | 否（继续观察） | 不进预警名单，下一次任务再看 |',
                '| 7 | 平稳 | 以上六条全不满足 | 三个量逐条算完都不达阈值，即无趋势、无持续落后、也没有大起伏 | 不出徽章 | 否 | 按既有教学节奏推进 |',
                '',
                '> 前六种会出徽章，平稳是第七个判定结果，只存在不显示（页面上没有徽章，仅导出 CSV 的「学情状态」列写「平稳」）。顺序不是排版偏好：未交是事实标记，必须最先；趋势（下滑 / 进步）先于水平（持续落后），因为正在掉队的中等生比稳定落后的学生更需要立刻介入；起伏放最后，避免把一次考砸当成趋势。同一名学生只落一态。',
                '',
                '> 「范围内有 3 次任务」不等于「有 3 次有效任务」：周档数学 3 次任务里，某学生只交了 1 次、另 2 次没有得分记录，有效任务就是 1，判「数据不足」而不是判趋势——有效任务的定义见本表第 2 行「怎么算出来的」。',
                '',
                '### 8 名单口径',
                '',
                '| 名单 | 构成 | 用在哪 |',
                '| --- | --- | --- |',
                '| 需关注 | 未交提醒 ∪ 下滑 ∪ 持续落后 | 左侧「需关注」筛选按钮与人数 |',
                '| 正向关注 | 进步 | 不计入需关注，状态本身已说明 |',
                '| 不进名单 | 数据不足、波动、平稳 | 只作观察信号，不推名单 |',
                '',
                '名单按最终徽章归组，不另算一遍：读的就是同一份状态表。',
                '',
                '### 9 演算示例',
                '',
                '以 5 次有效任务为例（d 单位为百分点，用于演示公式与优先级，不是页面某学生的真实数据）。',
                '',
                '| 任务顺序 | 第 1 次 | 第 2 次 | 第 3 次 | 第 4 次 | 第 5 次 |',
                '| --- | --- | --- | --- | --- | --- |',
                '| d | +8 | +4 | −2 | −8 | −12 |',
                '',
                '| 步 | 算式 | 结果 |',
                '| --- | --- | --- |',
                '| 切分 | h = ⌊5 ÷ 2⌋ = 2，前 2 次为前半、后 3 次为后半 | — |',
                '| avgD | （+8 +4 −2 −8 −12）÷ 5 | −2.0，未到 −5 落后线 |',
                '| preD | （+8 +4）÷ 2 | +6.0 |',
                '| postD | （−2 −8 −12）÷ 3 | −7.3 |',
                '| Δ | −7.3 −（+6.0） | −13.3，≤ −10 命中下滑 |',
                '| spread | +8 −（−12） | 20，同时达到波动带 |',
                '| 最终 | 优先级 3 先命中 | 下滑，计入需关注 |',
                '',
                '### 10 边界与降级',
                '',
                '| 情况 | 呈现 |',
                '| --- | --- |',
                '| 范围内没有该学科任务 | 数据不足；提交率、平均得分率、等级全部「—」；不记作未学习 |',
                '| 有任务但一次都没交 | 未交提醒，等级「未学习」，提交率 0%；未交不折算 0 分 |',
                '| 只有 1 次有效任务 | 数据不足；等级仍按阈值给出，但徽章改虚线描边，悬停说明「有效任务仅 1 次（不足 2 次），等级仅供参考」 |',
                '| 有未交，同时有效任务不足 2 次 | 未交提醒（优先级更高），不显示数据不足 |',
                '| 同时命中下滑与波动 | 只出下滑，不并列两个结论 |',
                '| 无有效任务但不是全未交 | 平均得分率与等级「—」，不进入五档分布，因此五档人数之和可能小于学生总数 |',
                '| 演示数据 | 逐次得分率先按 0.5 分取整再回算得分率；满分 15 分的卷子 1 分就是 6.7 个百分点，这是单次任务等级仅供参考的原因 |',
                '',
                '### 11 展示与交互',
                '',
                '| 项 | 规则 |',
                '| --- | --- |',
                '| 维度子导航 | 「知识点 / 能力」两枚维度 chip 只在「知识点分析」页签激活且学科维度 ≥ 2 时展开，位置紧跟「知识点分析」页签之后（竖线 + 12px），展开时其后的「学生学情」页签整体右移；其余页签或单维度学科整组收起为 0 宽，三个主页签间距仍是 28px |',
                '| 徽章悬停 | 一句话证据加具体数字，例如「后半段（09-17 / 09-19）与班级的平均差是 −7.3 个百分点，前半段（09-15）是 +6.0 个，低了 13.3 个」；统计范围不在气泡里重复，只由顶部筛选栏「学情来源与统计范围」回显 |',
                '| 问号浮层陈列顺序 | 按「需关注 → 正向关注 → 观察与数据不足 → 平稳」分组陈列，与第 7 节的判定优先级（1→7）不是同一顺序：陈列只管阅读，判定始终按第 7 节自上而下取第一条命中 |',
                '| 未提交次数 | 大于 0 时是红色下划线链接，点开「未提交明细」：姓名与学号、未提交 N / M 次、提交率、统计范围、状态「未交提醒」，加任务清单（名称 / 类型 / 日期 / 满分 / 班级均分 / 状态，按时间正序），底部进入学生详情；为 0 时显示「—」 |',
                '| 姓名与「详情」 | 新标签页打开学生追踪-知识点分析，条件随链接带入，列表的筛选、排序、页码与滚动位置原样保留；被浏览器拦截时退化为当前页切换并提示 |',
                '| 星标列 | 表头只渲染一枚星形图标（悬停提示「关注学生」），行内点击切换并提示已关注 / 已取消关注 |',
                '| 数字转红 | 提交率、平均得分率低于「合格下限」时转红，改阈值后转红线同步移动 |',
                '| 导出 | 当前筛选加当前排序的全部行（不只当前页），CSV 带 BOM：学生姓名 / 学号 / 学情状态 / 已关注 / 未提交次数 / 任务总数 / 提交率 / 平均得分率 / 等级；文件名含筛选档位与日期；空结果只提示不生成文件 |',
                '',
                '### 12 同源约束',
                '',
                '| 消费面 | 读的是 |',
                '| --- | --- |',
                '| 学生学情「需关注」筛选按钮与人数 | 需关注集合（未交提醒 ∪ 下滑 ∪ 持续落后） |',
                '| 学生列表姓名后的状态徽章 | 该生状态 |',
                '| 学生追踪-知识点分析 概览标题后的徽章（仅该页签激活时显示，平稳不显示） | 该生状态，加同一份范围说明 |',
                '| 学生追踪 个人周期结论里的「学生列表状态」条与趋势图下方「学情状态」解读 | 该生状态，加教学动作与同一份范围说明 |',
                '| 学情汇总 周期概览「需关注学生」卡的人数 | 需关注集合的去重计数；悬停名单弹层与点击后跳转到的「需关注」名单同源 |',
                '',
                '- 五处必须读同一份状态表（同一学科、同一统计范围），不得各自计算；知识点分析页自己的任务筛选只作用于该页明细与 KPI，不改这枚徽章的判定范围。',
                '- 班级是三个页签共用的唯一事实源（顶部筛选栏年级/班级）：换班级 = 换名册，两边互相写回，因此周期概览卡与前 5 张卡、学生学情名单永远同班，不存在「卡按追踪页左栏算、前 5 张按顶部算」的两套名册。',
                '- 重建时机：时间档位或日期变化、来源勾选点「确定」、顶部学科切换、下钻返回、学生追踪左侧栏换班级，都整表重建并同步刷新上述五处；周期概览卡与页签不在激活态时也要重算，不得停留在旧学科 / 旧名册的人数上。',
                '',
                '### 13 学科可用范围',
                '',
                '数学 / 语文 / 英语 / 物理都能出状态与等级，有任务即算。知识体系只有数学接入，因此非数学学科只遮蔽「学情汇总」「知识点分析」两层，不影响本页签。',
            ].join('\n')
        },
        {
            id: 'ST-01', group: 'ST', title: '学生列表与下钻带入',
            body: [
                '- 左侧学生列表（年级/班级筛选、姓名与学号搜索、全部/已关注筛选、点行切换学生）是生产既有能力，本章只约定「条件怎么进来」，不复述其交互细节。',
                '- **直接进入**：不经学生学情、直接点「学生追踪」时，一律按默认教务权限条件查询——权限内默认班级与其默认学生、默认学科、默认统计周、范围内全部任务，搜索与关注筛选回「全部」。不继承学科学情页当前的班级 / 学科 / 时间筛选（那是另一页的查询条件），也不沿用上一次在追踪页手改的条件；进入时以 toast 回显当前条件。',
                '- **下钻进入**：学生学情列表打开某生详情 → 新标签页进入学生追踪，并直接落在「知识点分析」页签，不是默认的作业页签。',
                '- **必须带入的上下文**：除学生本人（姓名 / 学号）外，还要带入发起页当前的年级、班级、学科、统计时间范围（周 / 月 / 年 / 自定义起止），以及作业与考试的筛选条件（当前勾选的任务集合，等价于被排除任务日期的补集）。任一项缺失时按学生追踪自身默认值处理，不报错、不空页。',
                '- **带入落点**：学号 → 选中该生并刷新其全部模块；年级 + 班级 → 左侧班级筛选选中同一项并换成该班名册；学科 → 顶部学科与知识点分析学科筛选同时写入，避免「顶部是数学、内容按语文算」的错位；时间范围与任务勾选 → 写回知识点分析的筛选弹窗，重开弹窗与发起页一致。',
                '- **兜底**：带入的学号不在该班名册里时落到该班首名学生，详情不留空；带入的班级不在当前班级表内时保持原班级，不静默换成别的班；带入的学科无知识体系时给空态说明，不显示 0。',
                '- **落地即清参**：参数在初始化后从 URL 移除，避免在新标签页里切走页签再刷新时又被拉回知识点分析。'
            ].join('\n')
        },
        {
            id: 'ST-02', group: 'ST', title: '学生头部与数据页签',
            body: [
                '- 头部：星标按钮（与列表联动）+ 姓名 + 学号 + 竖线分隔 + 四数据页签同行居左；四页签互斥显示，隐藏期间不画图，切到该页签时再补渲染。',
                '- 四页签：**作业（默认）**= 学科筛选 + 日期范围 + 排名开关 + CSV 导出 + 九列表格 + 个人 / 班级 / 年级三线得分曲线；**考试**= 最近考试 KPI 五卡 + 学科成绩柱状图 + 历次学情统计；**错题本**= 学科筛选 + 错题卡片 + 导出；**知识点分析**= 学科与时间筛选条（ST-03）→ 个人周期学情概览（ST-04）→ 维度切换与摘要卡（ST-05 / ST-06）→ 明细（ST-07）→ 个人知识图谱诊断（ST-08）→ 错因结构（ST-09）→ 失分明细（ST-10）→ 个人教学建议（ST-11）。',
                '- 演示数据：刘鸿锦为截图复刻数据，其余学生以学号作固定种子生成，刷新不变。',
                '- **未批阅（无分数）**：某次作业没有批阅分数时，该次仍在 X 轴占位，但三条曲线在该点为空值、**折线断开**（`connectNulls: false`，不跨缺口连线；跨过去连线等于伪造「中间有数据」）。个人得分缺失时班级 / 年级均分照常成点（它们是班里的数，与本人是否批阅无关）。悬停提示显示「未批阅」并注明「折线在此断开，不计入趋势与均值」；曲线下方说明条列出断点位置与次数，无未批阅时整条隐藏。表格同步：得分列显示「未批阅」标签，名次 / 均分差 / 得分率一律「—」，只保留「作答图像」（无得分也就无「作答详情」）。判定统一走 `stScored()`；「—」不是 0，不参与任何均值、趋势与 Y 轴量程计算。'
            ].join('\n')
        },
        {
            id: 'ST-03', group: 'ST', title: '学科与时间筛选条',
            body: [
                '- **学科下拉**：范围为教务权限内学科，默认选中第一个（演示为数学）；切换后整页按新学科全量重算，无演示知识体系的学科走未覆盖空态，不显示 0。切换同时按当前公用统计范围重建状态表：徽章、需关注名单、等级按钮人数、分布图全部换到新学科，判定阈值一个不动；学生学情页另有同口径的统计学科下拉，两处双向同步。',
                '- **时间与作业的合并入口**：筛选条只保留学科下拉 + 回显胶囊「时间范围 · 已选 N 份」；档位（学年 / 月 / 周 / 自定义）、日期控件与作业 / 考试勾选统一收在「学情来源与统计范围」弹窗内一次设定（同班级层同名弹窗）。',
                '- **回显口径**：时间文本按档位格式化为「2026-2027学年」/「2026-09」/「2026-W38（09-14 ~ 09-20）」/「2026-09-01 ~ 2026-09-15」；份数 = 当前学科 + 时间范围内且未取消勾选的任务数，与弹窗底栏同源同步。',
                '- **默认档位**：周，默认 2026-W38；切换档位只改统计区间，不改知识体系与判定阈值。',
                '- **下钻继承**：从学生学情列表点姓名 / 详情时，学科学情页另开**新标签页**、直接以本页签为初始视图（参数见 XK-10 跳转条）；学科下拉、时间档位与区间、作业 / 考试勾选先按 URL 快照重建，再渲染。进入后在本页签内的任何调整只作用于当前学生，不回写班级层。',
                '- **仅当前周期（二期）**：个人周期学情概览只统计当前选中的周期范围（学科 + 时间档位/区间 + 已选任务），不做同期环比；模块头不显示统计区间说明，区间与纳入任务数只由顶部筛选胶囊回显，也不追加「环比 xx ~ xx」。',
                '- 个人与班级得分率由学号种子稳定生成；已选任务份数作为证据覆盖度因子影响个人树收敛程度（ST-06）。'
            ].join('\n')
        },
        {
            id: 'ST-04', group: 'ST', title: '个人周期学情概览',
            body: [
                '位置：时间筛选条之后、维度工具之前。筛选条以下为四张平级卡片：01 个人周期学情概览（本模块）→ 02 知识点维度分析（维度切换 + 摘要卡 + 失分明细 + 分析明细 + 个人知识图谱诊断）→ 03 个人错因结构分析 → 04 个人教学建议。错因与建议不再包进模块 02 的白底容器内，各自是独立卡片：错因只依赖周期任务序列（与维度无关），建议自带维度切换（与模块 02 头同一维度状态）。数据源为当前已选任务集合（个人与班级得分率成对提供、按日期升序）。',
                '',
                '**统计区间**：模块头不再回显统计区间（原 `统计区间：<学科> · <起> ~ <止> · 纳入 N 次任务（作业 a · 考试 b）` 一行已取消），学科、区间与纳入任务数统一由顶部筛选胶囊「时间范围 · 已选 N 份」承担；只述当前周期，无环比区间。',
                '',
                '| KPI 卡（4 张） | 口径 |',
                '| --- | --- |',
                '| 个人平均得分率 | 各次任务个人得分率的算术平均（按任务次数平均，非按分值加权，不做时间衰减）。徽章为与**班级基准**之差（上升绿下降红）；副行：班级基准、任务次数 |',
                '| 稳定度 | 100 − 个人得分率标准差，仅 `n` ≥ 2 时计算（仅 1 次时卡值与副行置「—」并由副行写明原因，周期结论不生成该条）；副行：标准差 / 最高 / 最低；无 delta 徽章 |',
                '| 个人顽固薄弱 | 同诊断区口径（≥3 次失分率 ≥40%）；非数学学科显示「该学科演示知识体系未覆盖」；副行：掌握度唯一最低写「首位「A」掌握度 x%」；并列最低改写「并列最低「A」「B」· 掌握度 x%」，3 项及以上写「并列最低「A」「B」等 N 项 · 掌握度 x%」——名字按字符预算最多点 2 个，完整并列名单见下方清单 |',
                '| 高于班级场次 | 个人得分率高于班级的场次数 / 周期任务总数；副行：落后场次 + 作业与考试拆分 |',
                '',
                '- **仅当前周期口径（二期）**：四张 KPI 卡、稳定度、顽固薄弱、高于班级场次全部只统计当前选中的周期范围（学科 + 时间档位/区间 + 已选任务）；不做同期环比，因此不存在「与上一周期比较」的徽章，也不存在「无上一周期数据→回退」的分支。',
                '- **个人周期结论（5 张结论卡，命中即出）**：规则表驱动，与班级版同构；未命中的卡不出，无任务时只显示单条空态。逐卡给出生成条件、色调与显示文案（{} 为本次实时数值）：',
                '',
                '**① 趋势**（生成条件：周期内有 ≥1 次有效任务；色调：蓝）',
                '- 显示文案（有首末两次）：`个人平均得分率 {avgMine}%（班级基准 {avgCls}%，差 {±delta}%）；周期内最近一次较最早一次 {±prog}%，趋势判定「{显著回升 / 缓慢回升 / 基本持平 / 缓慢下滑 / 明显下滑}」（按当前周期内首末两次任务判定）。`',
                '- 显示文案（仅 1 次有效任务）：`个人平均得分率 {avgMine}%（班级基准 {avgCls}%，差 {±delta}%）；周期内仅 1 次有效任务，首末变化与趋势无从判定（至少需两次作业或考试）。`',
                '',
                '**② 稳定度**（生成条件：周期内有效任务 ≥2 次，标准差可算；色调：标准差 ≥5 红 / ≥3 琥珀 / <3 绿）',
                '- 显示文案：`稳定度 {stable}（标准差 {sd}），最高 {max}% / 最低 {min}%，极差 {range}%，{波动偏大，提升尚未稳定 / 波动中等，需关注状态起伏 / 表现稳定}。`',
                '',
                '**③ 班级对比**（生成条件：周期内有 ≥1 次有效任务；色调：高于班级场次占比 ≥60% 绿 / <40% 琥珀 / 其余蓝）',
                '- 显示文案：`{n} 次任务中 {winCnt} 次高于班级均，{任务名}（{个人%} vs 班级 {班级%}）、… 落后；其中作业 {a} 次 · 考试 {b} 次。`',
                '- 全部领先班级时，落后清单整体替换为「，全部领先班级」。',
                '',
                '**④ 顽固薄弱**（生成条件：个人顽固列表非空，即 ≥3 次失分率 ≥40%；色调：红）',
                '- 显示文案：`{k} 个考核项命中个人顽固薄弱（≥3 次失分率 ≥40%）：{知识点名列表}，建议安排个人专项加练而非随堂重复讲题。`',
                '',
                '**⑤ 学情状态**（生成条件：该生有学生列表状态记录，与 ST-01 同源；色调：未交 / 下滑 / 持续落后红，其余绿）',
                '- 显示文案：`学生列表状态「{状态标签}」（公用范围 {范围} · 有效场次 {n} · 平均得分率 {rate}%{，有效任务不足 2 次，绝对水平仅供参考}，与学生学情页徽章同源；完整规则见 PRD XK-10）：{状态建议}。`',
                '',
                '- **该生周期得分趋势**：横轴为已勾选任务（日期升序），个人得分率蓝实线（考试三角、作业圆点）+ 班级得分率灰虚线；无任务显示空态；容器不可测量时由页签激活补渲染。',
                '- **学情状态说明条（标签 + 计算说明）**：趋势图下方一条，只呈现两件事——① 状态标签（胶囊，条首即胶囊，不保留「学情状态：」文字前缀；与学生学情页徽章同源，按状态 key 取而非按文案字面匹配）；② 该标签的计算说明（取状态引擎同一份判定依据文本，含本次实际数值，可手算复核）。不写教学建议（建议统一归 ST-11 个人教学建议区），不做通俗化改写；未交提醒 / 下滑 / 持续落后为红色提醒态，其余蓝色；无判定时显示「当前筛选范围内暂无该生状态判定」。',
                '',
                '**状态标签（7 个，自上而下命中即停；阈值单点定义于 XK-10 §6）**',
                '',
                '- 未交提醒：范围内有 ≥1 次作业未交或考试缺考',
                '- 数据不足：范围内无任务，或有效任务 < 2 次',
                '- 下滑：后半段与班级的平均差比前半段低 ≥10 个百分点',
                '- 进步：后半段与班级的平均差比前半段高 ≥10 个百分点',
                '- 持续落后：范围内平均比班级低 ≥5 个百分点，且前后半段无明显变化',
                '- 波动：各次与班级差的极差 ≥20 个百分点',
                '- 平稳：以上均不命中',
                '',
                '**计算说明文案（说明条第 ② 段，与状态标签逐条对应；{} 为本次实时数值）**',
                '',
                '- 未交提醒：全部未交 → `当前范围（{范围}）内 {n} 次任务全部未交，先确认原因再判断学业状态。`；部分未交 → `当前范围（{范围}）内 {m} 次未交 / 缺考（{任务名列表}），先确认原因再判断学业状态。`',
                '- 数据不足：无任务 → `当前范围（{范围}）内没有{学科}任务，不做判断。`；有效任务 <2 次 → `当前范围（{范围}）内只有 {n} 次有效任务，满 2 次后再判断趋势。`',
                '- 下滑：`后半段（{日期}）与班级的平均差是 {postD} 个百分点，前半段（{日期}）是 {preD} 个，低了 {Δ 的绝对值} 个。`',
                '- 进步：`后半段（{日期}）与班级的平均差是 {postD} 个百分点，前半段（{日期}）是 {preD} 个，高了 {Δ 的绝对值} 个。`',
                '- 持续落后：`当前范围（{范围}）内平均比班级低 {avgD 的绝对值} 个百分点（{n} 次有效任务），前后半段没有明显变化。`',
                '- 波动：`当前范围内起伏 {spread} 个百分点：「{任务 A}」（{日期}）{dA}，「{任务 B}」（{日期}）{dB}，没有形成单向趋势。`',
                '- 平稳：`当前范围（{范围}）内与班级的平均差是 {avgD} 个百分点，前后半段差 {Δ} 个，没有明显起伏。`',
                '',
                '- **学生列表状态与公用统计范围**：概览标题后的状态徽章、周期结论中的状态建议与状态说明条均沿用学生学情页的公用统计范围；悬停只出一句话证据（句中已含本次实际区间与数值），不再单独回显统计范围。上方 ST-03 筛选只控制本页知识点明细与个人周期 KPI，不另造一套状态判定窗；两处范围不得混用数字解释。'
            ].join('\n')
        },
        {
            id: 'ST-05', group: 'ST', title: '维度切换（并入模块头）',
            body: [
                '- **维度标签**：知识点（111）/ 能力（10），位于「知识点维度分析」标题行右侧；节点结构与班级树一致、计数同源；无演示数据的学科不显示计数。',
                '- **双入口同态**：模块 02 头（导航式标签）与 ST-11「个人教学建议」卡片头（chip 形态，不带计数）操作的是同一个维度状态，切任一处另一处同步高亮，不会出现「分析按知识点、建议按能力」的错位。错因结构分析（ST-09）不设维度切换——它只依赖周期任务序列。',
                '- **联动范围**：切换维度后摘要卡、目录、树 / 表格 / 图谱、个人知识图谱诊断、个人教学建议全量重算；目录关闭状态按维度独立记忆，切维度、切学科、切学生都不重置。'
            ].join('\n')
        },
        {
            id: 'ST-06', group: 'ST', title: '摘要卡',
            body: [
                '数据源为**个人树**：以班级树为底，用学号作固定种子给个人掌握度加偏移——偏移幅度取决于证据覆盖度（已选任务数 ÷ 6，最低取 0.35），任务越少越贴近班级基准，掌握度落在 4%~99%；考察频次与个人失分题次按同一比例缩放（失分题次约等于考察频次 × 未掌握比例）；班级基准保留用于对比。二期不做同期环比，个人树只按当前周期已选任务数构造。',
                '',
                '| 卡 | 口径与交互 |',
                '| --- | --- |',
                '| 卡1 周期已检测知识点 / 能力数量 | 知识点：个人证据覆盖「有检测证据 x / 全体系总数」（本周期任务或历史考试），不随「查看全部知识点」开关变化；能力：非根节点总数；无演示数据的学科置横线 |',
                '| 卡2 未掌握数量 | 掌握度低于未掌握阈值（默认 60%，随档位联动）的节点数；点击切表格视图 |',
                '| 卡3 个人失分题次 | 个人失分题次合计，与个人失分明细同源；当前隐藏，页面结构保留 |',
                '| 卡4 知识点 / 能力平均掌握度 | 个人树节点掌握度的算术平均（卡名随维度切换；**不是**任务得分率均值，任务得分率均值只在 ST-04 卡1）；徽章为与班级同项均值的差值（正负百分点，上升绿下降红）；**当前隐藏**（`display:none`，结构与写入逻辑保留）：节点掌握度均值与 ST-04 任务得分率均值分属两个口径，并排易被读成同一个数 |',
                '| 卡5 顽固薄弱项 | 顽固薄弱项个数，徽章恒为判定口径「≥3 次失分率 ≥40%」；点击定位个人知识图谱诊断区 |',
                '',
                '- **二期不做同期环比**：卡4 / 卡5 不出现「环比 ±x%」「环比新增 / 减少 / 持平」类徽章；两个卡的数字全部只由当前选中周期内的任务与个人树得出。',
                '- **掌握档位**（与学科学情共用同一套，改档位后全页联动）：3 档 掌握 ≥80 / 一般 60~80 / 未掌握 <60；4 档 优秀 ≥90 / 掌握 80~90 / 一般 60~80 / 未掌握 <60。'
            ].join('\n')
        },
        {
            id: 'ST-07', group: 'ST', title: '知识点分析明细',
            body: [
                '- **统一目录（个人版）**：一级模块多选开关 + 计数徽章 + 个人得分率徽章（按全校共用档位着色）+ 覆盖徽章「已考 x/y」（零覆盖模块琥珀警示，得分率位显示「未检测」）；关闭项灰显加删除线，再次点击恢复；只影响展示层（树 / 表格 / 图谱 / 导出），统计口径不变；开关状态按维度独立记忆，切维度、切学科、切学生不重置；目录色点 = 该模块个人掌握度档位色，无证据恒灰。',
                '- **查看全部知识点**（仅知识点维度）：默认只显示该生周期涉及的知识点模块（零覆盖一级模块整棵隐藏，模块内本周期未检测节点隐藏，仅有历史证据与未学节点保留）；勾选后显示全部节点。无作答证据的节点恒灰并标「未检测」，不展示个人掌握度，表格与导出数值列置「—」，不参与断层着色与红边，图谱统计条追加「含未检测 N」；统计口径（摘要卡 / 诊断 / 建议）不随开关变化——这条是红线：一个展示开关不允许改变任何数字。',
                '- **树状图（默认）**：按层级展开，节点按个人掌握档位着色；底部图例随档位配置生成（3 档 / 4 档档位名 + 区间 + 色块）+ 灰色「无作答证据 / 未覆盖」；容器隐藏（尺寸为 0）时跳过绘制，切到该视图再补渲染。',
                '- **表格**：层级页签「全部 / 一级 / 二级 / 三级」；列：考核项、考察频次、个人得分率（按时间衰减加权，半衰期 30 天，见 CALC-01）、班级得分率、与班级差值（按正负着色）、掌握程度。「个人失分次数」与「操作」两列本期不做（2026-12-09 取消）：失分题次口径仍保留在摘要卡与失分明细里；详情弹窗入口改为点击知识点名称（表格不再设行末操作列，名称悬停变主色带下划线）。',
                '- **关联图谱**：工具栏同学科学情（深度默认三级、关系开关 3 项且只有文字与选中态、标签策略、仅看关联、力导向 / 放射布局）；画布只渲染知识点节点与知识点间边，四类关联节点池不上图；节点掌握度为个人值；前序断层节点红描边 + 红晕 + 加粗线宽（口径同 ST-08，按得分率升序最多取 5 个）；节点详情面板含个人 / 班级掌握度与差值、关联清单（考查能力 / 依赖能力 / 考查题型 / 常用方法 / 易错点分类）、根因链标签与前后序诊断；图例为两段式（节点掌握度色阶 / 画布可见关系线型）。',
                '- **导出**：《学生姓名-知识点（或能力）个人分析.csv》，目录关闭模块同口径剔除；学科知识体系未覆盖时目录显示「未覆盖」（不显示 0/0），树图只保留单个置灰节点，表格显示缺省提示行，图谱区走 L2-a 占位，KPI 四卡置「—」，不得以 0 代替无数据（未知 ≠ 0）。'
            ].join('\n')
        },
        {
            id: 'ST-08', group: 'ST', title: '个人知识图谱诊断',
            body: [
                '结构与学科学情「知识图谱诊断」一致，口径为当前选中学生的个人数据。标签为顽固薄弱 / 前序断层 / 易混淆 / 易错点 / 已达标五类，与班级侧标签集合一一对应；前后序证据只作为四态判断底座（供易混淆筛选与断层归因使用），不单设展示标签。',
                '',
                '| 标签 | 个人口径 |',
                '| --- | --- |',
                '| 顽固薄弱 | 同一考核项在 ≥3 次不同任务中失分率 ≥40%（诊断区取二级及以下、掌握度低于未掌握阈值（默认 60%）的考核项，按得分率升序最多 5 项）；掌握度相同即同名次（1 / 1 / 3…），并列最低组全部标「并列最低 · 优先专项」并按命中次数降序排列，第 5 名前后的同分项整体保留（条数可超 5 项）并在列表末尾声明并列数与实际条数；已选任务不足 3 份时判定为空，证据不足不下结论 |',
                '| 前序断层 | 目标掌握度低于未掌握阈值且祖先链存在 <70% 节点 → 根因取最弱的一级前置；无前置关系记「前置关系未建·待标注」不归因；个人版三态（关系未建 / 根因在前序 / 前序已达标），无「前置暂无证据」态；计数为「有根因数 / 断层总数」 |',
                '| 易混淆 | 题库已审核的易混对中，**两端在当前学科都本周期有独立得分率**的对（历史证据、暂无证据、未学一律不参与）；分级只按两端得分率：一侧 <未掌握阈值且另一侧 ≥达标线 → 单弱，两侧都 <达标线且至少一侧 <未掌握阈值 → 双弱，双弱优先；每卡输出「判断依据 + 辨析建议」，**不设置典型混淆表现、不输出个人命中次数**；无演示数据的学科不渲染 |',
                '| 易错点 | 与班级「知识图谱诊断 → 易错点」卡片结构与口径完全同源：题库「知识点 × 易错点」关系先归一（同一对跨题型只留一条，题型只作情境），再做双未掌握过滤（两端都低于未掌握阈值才出卡）；两端分别标知识点得分率（个人树掌握度）与易错点得分率（易错点自身得分率按学号种子同法偏移，覆盖度因子与个人树一致），均取整数百分点；个人树查不到该知识点时该关系不参与（未知 ≠ 未掌握，不得用另一端得分率代替）；按知识点得分率升序、最低关联易错点得分率升序、知识点名称排序，最多 7 卡、徽标计合并后的知识点数；同一易错点在 ≥3 个知识点的关系中同时出现才提示「跨点习惯性错误」；不输出命中人次、参与人次与命中率 |',
                '| 已达标 | 达标线 = 「掌握」档下限，3 档与 4 档均为 80%（90% 为 4 档「优秀」下限，不作达标线）；进步判定为首末有效场次提升 ≥8 个百分点；已达标转「减量维持」，每周 1 次滚动复测 |',
                '',
                '- **易混淆卡正文的两段结构（二期对齐班级层口径）**：① 判断依据——「题库易混关系 + 双端本周期独立得分率；仅用于确定辨析优先级，不代表学生已发生概念混淆」；② 辨析建议——题库有已审核教研内容时出「教研辨析建议」，否则按单弱 / 双弱出「通用辨析建议」（先分别回顾两端适用条件，再取本周期代表错题按「判断对象—适用条件—结论」对比，最后让学生互讲差异）。不补写定义、公式、口诀或概念差异，知识内容由教研提供。',
                '- **配色**：顽固薄弱项名、易混淆端点与易错点「知识点」端名称按个人掌握档位着色（个人树查不到取灰），计数徽章保持语义色。',
                '- **规则同源**：证据等级 A/B/C/D、顽固强度三档、断层三道闸（≤5 层 / 跨模块停 / 环保护）、易混淆分级与冲突消解顺序均与班级侧一致；病型五类本期不做，两侧均不输出病型。',
                '- **面板结构与班级侧完全一致**：每个标签只渲染清单 / 卡片（`.kg-diag-bd`），不设面板级判定注释（`.kg-diag-note`）与脚注（`.kg-diag-foot`）；阈值联动说明（如达标线、断层回溯上限）与处置脚注统一收在本章，页面不重复。'
            ].join('\n')
        },
        {
            id: 'ST-09', group: 'ST', title: '个人错因结构分析',
            body: [
                '位置：独立卡片，作为「知识点维度分析」模块 02 之外的同级区块；不随知识点 / 能力维度切换（错因只依赖周期任务序列）。',
                '- **堆叠柱状图**：该生各次任务的失分归因占比 + 图例可点击显隐；悬停某错因段时高亮该错因在全部任务中的段，显示各次占比 + 周期均值 + 首尾变化（周期内末次 − 首次，与班级版同口径）。',
                '- **限制**：仅主观题智批支持错因分析；配色与干预文案走通用兜底，不写死错因枚举。',
                '',
                '**个人化矩阵生成**（原型模拟）：以班级错因矩阵对应行为基准，逐单元加一个由「学号 + 场次 + 错因序号」确定的抖动（幅度约 ±5），特征错因额外上调约 7 个点，单元下限 2 后按行归一化到 100%；接入真实数据后替换为该生逐题失分归因汇总。',
                '',
                '**关键发现**：先判空态——学科未覆盖显示单条「XX 知识体系演示数据未覆盖，暂无该生错因分析」；本周期任务不足 2 份显示「该生本周期任务不足 2 份，无法对比错因迁移」。判定与班级层错因结构分析同口径：首尾场次逐错因对比，变化幅度 ≥3 个百分点判为显著迁移并按幅度降序（上升红、下降绿 + 配套干预文案），不足 3 个百分点归入「基本稳定」蓝色汇总。'
            ].join('\n')
        },
        {
            id: 'ST-10', group: 'ST', title: '个人失分明细',
            body: [
                '- 当前隐藏，页面结构与下钻入口（摘要卡 3）保留。',
                '- 清单仅作历史学情数据保留，不提供个人巩固卷或其他题目生成功能。'
            ].join('\n')
        },
        {
            id: 'ST-11', group: 'ST', title: '个人教学建议',
            body: [
                '位置：独立卡片，作为「知识点维度分析」模块 02 之外的同级区块；卡片头自带维度切换（知识点 / 能力），与模块 02 头共用同一维度状态，建议条目随维度整块重算（数据口径同源见下）。',
                '',
                '把该生当前学科、当前周期的诊断结论汇总成可执行的教学动作；只给建议、指向与依据，不含题目内容、组卷或布置练习入口。',
                '',
                '**数据来源（与上方诊断模块同源，不独立计算）**：个人平均得分率与达标项取个人树当前维度末级节点掌握度；顽固薄弱取个人顽固列表（≥3 次考查中失分率 ≥40%），前序断层取个人断层归因，易混淆取与 ST-08 诊断卡**同一个构造函数**的结果（对数、优先对、较低侧得分率逐项一致）；达标线 = 「掌握」档下限（3 档与 4 档均为 80%）；统计范围跟随目录关闭状态与范围开关，与摘要卡、诊断卡逐项一致，不一致即缺陷。',
                '',
                '| 建议 | 触发条件 | 依据文案 | 按钮 |',
                '| --- | --- | --- | --- |',
                '| 个人专项突破（红） | 存在顽固薄弱项 | 命中项数量 + 知识点名单，说明重复讲题对结构性问题无效 | 查看顽固薄弱（滚动定位并脉冲高亮） |',
                '| 前序补偿（橙） | 存在掌握度低于未掌握阈值的断层点 | 有根因：断层项数量 + 根因示例；关系未建：按同点巩固处理并给前置标注覆盖率 | 查看断层归因 |',
                '| 成对辨析（琥珀） | 存在符合双端条件的易混淆对（口径同 ST-08） | 未配对对数 + 最优先一对 + 较低侧得分率，提示用成对辨析与学生互讲替代刷题 | 查看易混淆 |',
                '| 追赶班级（青） | 个人均值比班级均值低 ≥5 个百分点 | 个人均值、班级均值、差值，优先补齐低于班级 10% 的差距项 | 导出个人学情单；查看失分明细 |',
                '| 达标维持（绿） | 存在达到达标线的考核项 | 达标项数量 + 当前达标线，建议每周一次滚动复测 | 查看达标项（切表格视图） |',
                '| 关系建设引导（石板灰） | 存在薄弱项且该项无任何前置关系标注 | 待标注数量 + 前三个知识点名称 | 查看断层归因 |',
                '',
                '- **空态**：六条全不命中显示「该生本周期各项诊断均无异常，按既有节奏推进即可」，综合卡同步隐藏；学科无演示数据显示「该学科知识体系未覆盖，暂无个人教学建议」并隐藏区域与综合卡；关系建设引导属数据治理动作，不计入教学动作条数。',
                '- **维度切换**：chip「知识点 / 能力」（不带计数）紧跟在标题与 ST-11 编号徽章之后，与标题同组同排——不靠右独立成块，靠右会让它看上去像第二个独立控件；说明文案（当前维度 + 数据同源声明）反而居右，落在卡片头行尾。点击即切维度并整块重算建议（顽固项、断层项、易混淆对、差距项、达标项与平均值全部按新维度重取）；副文案同步写「当前维度：X · 数据与知识点分析同源」。切换后模块 02 头的维度标签同步高亮，反之亦然——两处是同一个状态的两个入口，不是两套开关。',
                '- **个人综合教学建议卡**：与班级版同结构，标题「个人综合教学建议」+ 纳入整合的建议条数；教学路径按 前序补偿 → 个人专项突破 → 成对辨析 → 追赶班级 → 达标维持 排列，缺项跳过；教学动作表三列（教学动作 / 关注范围取前三项、超出折叠为「等 N 项」/ 使用场景）；前序补偿入表且前置标注覆盖率 <60% 时卡片顶部提示归因能力受限；「导出建议」为演示提示。',
                '- **导出与联动**：本区不设区域级导出入口（右上「导出建议单」已取消，避免与综合卡「导出建议」重复）；个人学情数据导出分两个入口：ST-07 明细区右上的「导出」导出当前维度、当前目录范围的分析明细 CSV；ST-03 筛选条右侧的「导出」导出整份个人学情报告 PDF（见 ST-12）。建议条只做三件事——滚动定位并高亮诊断区、切换视图、联动明细数据，点不到任何出题、组卷或布置入口。'
            ].join('\n')
        },
        {
            id: 'ST-12', group: 'ST', title: '个人学情报告导出（PDF）',
            body: [
                '位置：学科与时间筛选条最右侧「导出」。口径 = 当前筛选条件（学科 + 统计范围 + 已选任务），与页面同源；导出的是「该生当前可见范围的个人报告」，不是当前视图截图——树状图 / 关联图谱属交互视图，不进报告。',
                '',
                '| 区块 | 内容 | 说明 |',
                '| --- | --- | --- |',
                '| 封面信息 | 学生姓名 / 学号 / 班级 / 学科 / 统计范围 / 纳入任务份数 / 生成时间 | 全部取自当前筛选条，不在报告内重算 |',
                '| 01 个人周期学情概览 | 4 张 KPI（与 ST-04 同源）+ 周期得分趋势（画布转位图）+ 个人周期结论（ST-04 规则表命中的全部条）+ 学情状态标签与计算说明 | 数值与页面逐项一致；KPI 悬停问号不进 PDF |',
                '| 02 知识点维度分析 | 摘要卡（页面可见卡）+ 分析明细表格 + 个人知识图谱诊断（五类） | 明细只出表格，不出树状图；建议不随本套出 |',
                '| 03 能力维度分析 | 同上 | 维度多于一套时出现 |',
                '| 04 个人错因结构分析 | 错因堆叠图（画布转位图）+ 错因图例 + 关键发现（首尾对比与迁移结论） | 只依赖周期任务序列，与维度无关，报告只出一份；仅主观题智批支持错因分析 |',
                '| 05 个人教学建议 | 按维度分套呈现（小标题「知识点维度建议」/「能力维度建议」，每套内为：规则建议条「标题 + 依据」→ 个人综合教学建议卡「教学路径 + 综合建议文本 + 教学动作表」） | 页面最后一节，报告同样收到末段；建议口径随维度整块重算，不得混维度合成一段；综合卡与页面 #stKpAdviceSummary 同源 |',
                '',
                '**顺序与页面一致（二期）**：报告区块顺序固定为「概览 → 维度分析（分套）→ 错因结构分析 → 个人教学建议」，与页面自上而下的阅读顺序一一对应；错因不再插在维度分析之前，建议也不再分散在各维度套内。编号随套数递增：概览 01，维度分析 02…(1+N)，错因 01+N+1，建议 01+N+2（N = 维度套数）。',
                '',
                '**多维度分套**：维度分析按「知识点 → 能力」顺序逐套生成，每套标题右侧标「第 N 套 / 共 N 套」并另起一页；每套只含「摘要卡 + 明细表格 + 知识图谱诊断」，个人教学建议不随套出（否则同一动作会重复 N 次）；维度数由 ST_KP_REPORT_DIMS 决定，新增维度只追加一项，报告自动多一套，预览提示文案随之更新。',
                '',
                '**建议末段分维度**：建议区块标题右侧在多于一段建议时标「按维度分 N 套」；某维度未覆盖（无建议内容）时该段整体不出，徽标计数取实际出段数，不用维度总数冒充。',
                '',
                '**综合建议卡口径**：每个维度段的规则建议条之后，跟一张该维度的「个人综合教学建议」（与页面 #stKpAdviceSummary 同一份已渲染 DOM，不重算），固定五件套：标题与副标题（含纳入条数）→ 前置关系覆盖率提示（仅命中且有值）→ 教学路径（序号圆点 + 「→」文本箭头）→ 综合建议文本 → 教学动作表（教学动作 / 关注范围 / 使用场景）。三条导出取舍：「导出综合建议」按钮与字体图标剔除（PDF 内无意义且无图标字体）；关注范围按单元格 title 全量列出，不套页面「前 3 项」折叠（PDF 不能悬停）；表格固定列宽 22% / 48% / 30%，避免长名单把「教学动作」列挤成竖排。',
                '',
                '**知识图谱诊断口径**：报告逐类导出诊断区全部五类（顽固薄弱 / 前序断层 / 易混淆 / 易错点 / 已达标与进步），而页面一次只显示一个标签——报告取的是同一份已渲染内容，不重算口径；卡片里的字体图标、点击提示行与「展开全部」按钮在 PDF 内无意义，导出时剔除，已达标 chips 取消折叠全量列出。诊断依赖当前维度树，因此每套维度各出一份。',
                '',
                '**表格口径（与 ST-07 一致）**：首列为维度名（知识点 / 能力），其余为考察频次 / 个人得分率 / 班级得分率 / 与班级差值 / 掌握程度；目录中关闭的一级模块整棵不出，「查看全部知识点」开关的渲染层过滤同样生效；无本期证据行数值列置「—」并写「本期未检测 / 未学·仅衔接」。掌握程度与个人得分率按掌握档位色着色。「个人失分次数」列已随页面表格一并取消，CSV 导出与报告表格同步为 6 列。',
                '',
                '**实现与交付**：原型阶段先生成可打印的报告页（预览模态 + 「导出 PDF」调起系统打印另存），打印在隐藏 iframe 内完成，不复用页面样式、不受页面分栏与滚动影响；开发阶段由服务端直接输出 PDF，预览页可整体去掉，数据结构不变。',
                '',
                '**与 ST-07 右上「导出」的分工**：ST-07 的「导出」= 当前维度、当前目录范围的分析明细 CSV；本入口 = 整份个人学情报告（概览 + 全部维度分析 + 错因结构 + 建议）PDF。两者数据同源，格式与粒度不同，不是重复入口。'
            ].join('\n')
        },
        {
            id: 'CALC-01', group: 'CALC', title: '全局指标口径与计算公式',
            body: [
                '**为什么单独一章**：同一个量在多个页面被重复计算——平均得分率同时出现在周期概览、摘要卡与任务清单。口径一旦分叉，页面之间就会互相打脸，而且没人能判断哪个数是对的。本章是全站唯一的口径出处：页面上任何一个数字都必须能指回本章某一行；页面文案与本章冲突时，先改文案，再改计算。',
                '',
                '**本抽屉的范围**：二期抽屉只收录「学科学情-学情汇总 · 需关注学生卡」（XK-04）、「学科学情-学生学情」（XK-10）与「学生追踪-知识点分析」（ST-01 ~ ST-12）三块正文。本章 §3 / §4 中出现的 XK-05 ~ XK-09、XK-11 等编号是一期班级层模块的口径出处登记，这些模块已不在本抽屉目录内，编号只用于与一期文档对照；在目录里找不到它们属预期，不是缺章。',
                '',
                '**三条铁律**',
                '',
                '| 铁律 | 内容 |',
                '| --- | --- |',
                '| 一 · 口径不互引 | 单次原值、算术平均、时间衰减加权是三类独立口径，各自只与同类比较；不得用 A 的分子配 B 的分母，也不得用 A 的结论解释 B 的数字 |',
                '| 二 · 未知 ≠ 0 | 未考查、无作答证据、未学，不进分子也不进分母，页面显示「—」或「未覆盖」；按 0 计入会系统性压低所有均值与达标率 |',
                '| 三 · 阈值单点 | 全部阈值只在 CALC-01 §3 定义一次；页面文案、悬停气泡、导出 CSV 不得出现第二套数字 |',
                '',
                '### 1 基础量（全部下游计算的原子输入）',
                '',
                '| 符号 | 名称 | 公式 | 说明 |',
                '| --- | --- | --- | --- |',
                '| `rate` | 单场得分率 | 该场该考核项得分 ÷ 该场该项满分 × 100 | 场次内已按分值算比例；场次之间不再按分值加权 |',
                '| `loss` | 单场失分率 | 100 − `rate` | 热力单元格与顽固判定用它，不用得分率 |',
                '| `qRate` | 单场知识点得分率 | 作业、考试已分别实现 | 两类任务均已分别实现计算，本 PRD 不展开算式；下游直接消费其结果 |',
                '| `cRate` | 班级同场得分率 | 班级该项总得分 ÷ 班级该项总满分 × 100 | 必须与 `rate` 同场同口径，否则年级对比失真 |',
                '| `Δ` | 距锚点天数 | 锚点日 − 任务日期（自然日，当日为 0） | 全站只用周期结束日一个锚点，不另设锚点 |',
                '| `w` | 时间权重 | 0.5 的（`Δ` ÷ `H`）次幂，`H` = 30 天 | 30 天前的证据恰好半权 |',
                '| `mastery` | 节点掌握度 | 同节点各场 `rate` 按 `w` 加权平均，上限 100 | 树、表格、图谱着色与档位映射的唯一输入 |',
                '| `mSet` | 题目挂接集合（达标率分母） | 两部分之并：① 本周期各任务的题目所挂接的末级知识点，按任务汇总去重；② 关联知识点至少 1 个被挂接的能力末级节点，其得分率由这些知识点聚合派生 | 它不是整个知识树的末级节点，也不是全树叶子；挂接即证据，集合内每个节点都有得分率，因此不存在「无证据节点」这一类别 |',
                '',
                '### 2 聚合公式',
                '',
                '| 名称 | 公式 | 备注 |',
                '| --- | --- | --- |',
                '| 算术平均 | `mean` = Σ`v` ÷ `n` | 按任务次数平均，不按分值、不按权重重；学生整体得分率、热力累计失分率、节点间的平均掌握度都用它 |',
                '| 时间衰减加权平均 | `W` = Σ(`w` × `v`) ÷ Σ`w` | 权重归一；仅 1 场时退化为该场原值；**只用于知识点与能力节点的掌握度**（树 / 表格 / 图谱着色、达标率、未掌握数、能力聚合），不得用于学生整体得分率 |',
                '| 总体标准差 | `σ` = 根号下（Σ(`v` − `mean`)² ÷ `n`） | 除以 `n`，不是 `n` − 1；这是教学口径，不是抽样估计 |',
                '| 稳定度 | 100 − `σ` | 越高越稳；`σ` 与稳定度须同源，不得各自四舍五入后相减。**至少需两次有效场次**：`n` = 1 时 `σ` 恒为 0、稳定度恒为 100，得出的是「只考一次所以极其稳定」的假结论，故 `n` < 2 时不输出稳定度，卡值置「—」、周期结论不生成稳定度条 |',
                '| 极差 | `max` − `min` | 结论里的最高、最低、极差同源 |',
                '| 胜率 | 胜场数 ÷ 任务数 × 100 | 胜 = 本班（本人）严格大于对比对象；相等不计胜 |',
                '| 首末变化 | 末次值 − 首次值 | 有效场次按日期升序，跳过空值 |',
                '| 名单人数 | 命中学生 ID 去重后的个数 | 同一学生可命中多个条件，须先取并集，不得把各组人数相加 |',
                '',
                '> 衰减边界：统计范围由教师框定，范围本身就是时间口径；在范围之上再按天数加权，等于藏了第二套时间口径，教师无法手算核对。因此学生整体得分率（XK-10 平均得分率、ST-04 个人平均得分率与个人周期结论）一律算术平均。衰减只解决一个问题：同一知识点在不同场次的证据新鲜度不同（半衰期 30 天）。',
                '',
                '> 空值边界（未批改）：一次任务若班级未批改，其班级得分率 `cRate` 为 `null`，**不是 0**。`null` 场次不进入任何聚合的分子与分母——不参与算术平均、极差、标准差（稳定度）、首末变化（趋势）、胜负比较；`n`（有效场次）只数已批改场次。图表两层口径相反，不可混用：**班级层趋势图直接剔除该场次、不占横轴**（班级视角下这份卷子没有成绩；曲线跨过被剔除场次相连，说明条须注明「不代表中间有测量值」），**学生个人层趋势图保留该点空位、折线断开**（该生缺考 / 未交是个体信息，断点本身就是结论）。任务清单该行得分率显示「未批改」、年级列与差值显示「—」。若某知识点的唯一挂接场次正是该未批改场次，该节点本期无证据，退出 `mSet` 与达标率分母（挂接即证据，无证据不参与统计）。',
                '',
                '### 3 阈值总表（唯一出处）',
                '',
                '| 阈值 | 取值 | 使用位置 |',
                '| --- | --- | --- |',
                '| 达标线 | 「掌握」档下限：3 档 80%、4 档 80%（4 档的 90% 是「优秀」下限，不作达标线；达标线与档位数无关） | XK-04 达标率分子、XK-07 已达标 |',
                '| 判达标场次门槛 | ≥3 场（1~2 场标「待确认」，进折叠带，不计入已达标数） | XK-07 已达标、XK-09 已达标数；XK-04 达标率卡不设该门槛，两数不可互推 |',
                '| 未掌握线 | 3 档 60% / 4 档 60%（取最低档上界） | XK-05 卡2、XK-06 树图着色、XK-07 断层目标 |',
                '| 顽固：次数与失分率 | ≥3 次且失分率 ≥40% | XK-04 卡4、XK-05 卡6、XK-06 热力与底部结论、XK-07 |',
                '| 顽固强度分档 | ≥5 次结构性 / 3~4 次疑似（无观察档） | XK-07 顽固薄弱 |',
                '| 断层：前置阈值与回溯层数 | <70% / ≤8 层 | XK-07 前序断层 |',
                '| 易混出卡与展示 | 双端均有本周期独立得分率，且至少一侧 <未掌握线；列表前 3 对 | XK-07 易混淆 |',
                '| 跨点习惯错误 | 同一易错点在 ≥3 个知识点的双未掌握关系中出现 | XK-07 易错点 |',
                '| 能力聚合 | 能力自身得分率 <60%（随档位联动）；证据 A 判短板、B 出疑似；考查与依赖同口径，不算依赖侧占比 | XK-06 能力详情、XK-09 教学建议 |',
                '| 热力单元格五档 | <20 / 20~40 / 40~60 / 60~75 / ≥75，固定五档，不随掌握档位切换（另设 0% 无失分、未考查两态） | XK-06 热力演进 |',
                '| 行尾趋势与错因迁移 | 前后两半均值差 ±5 / 首末占比差 ±3 | XK-06 行尾判定章、XK-08 |',
                '| 周期趋势档 | +3 显著回升 / +1 缓慢回升 / ±1 内持平 / −1 缓慢下滑 / −3 明显下滑 | XK-04 周期结论 |',
                '| 稳定度后缀分档 | `σ` ≥5 波动偏大 / 3 ≤ `σ` <5 波动中等 / `σ` <3 表现稳定（保留 1 位小数后比较） | XK-04 周期结论 |',
                '| 胜率语义色 | ≥60% 绿 / <40% 红 / 其余琥珀 | XK-04 年级对比 |',
                '| 诊断进步阈值 | 首末有效场次提升 ≥8 个百分点 | XK-07 已达标 |',
                '| 学生状态趋势带 | 后半段平均 d − 前半段平均 d ≤ −10 / ≥ +10 个百分点 | XK-10 下滑 / 进步 |',
                '| 学生状态落后线 | 当前范围 avgD ≤ −5 个百分点，且未先命中趋势态 | XK-10 持续落后 |',
                '| 学生状态波动带 | 当前范围 spread ≥20 个百分点，且未先命中趋势态或持续落后 | XK-10 波动 |',
                '',
                '### 4 指标—页面索引（哪个指标在哪一章、哪个模块用）',
                '',
                '#### 4.1 学情汇总 · 周期概览（XK-04）',
                '',
                '| 指标 | 计算 | 使用位置 |',
                '| --- | --- | --- |',
                '| 平均得分率 | 各次任务 `cRate` 的算术平均（分母只含已批改场次） | XK-04 卡1、XK-05 卡4 |',
                '| 稳定度 | 100 − `σ`(各次 `cRate`)，仅已批改场次 `n` ≥ 2 时计算 | XK-04 卡2、XK-04 周期结论「稳定度」条 |',
                '| 知识点达标率 | `mSet` 内掌握度 ≥ 达标线的节点数 ÷ `mSet` 节点数 × 100；达标 / 薄弱 / 未掌握三类一律正算，不得用「总数 − 达标 − 薄弱」反算未掌握；分母是题目挂接集合，不是全树末级节点 | XK-04 卡3（下钻 XK-06） |',
                '| 顽固薄弱知识点 | `mSet`（含能力末级节点）中同一节点在 ≥3 场不同任务失分率 ≥40% 的节点数 | XK-04 卡4（下钻 XK-06 热力）、XK-05 卡6 |',
                '| 提交率 | 实交人次 ÷ 应交人次 × 100，应交人次 = 班级人数 × 任务数（迟交计入已交，不单列） | XK-04 卡5 |',
                '| 需关注学生人数 | 状态引擎需关注集合的去重计数：最终徽章命中未交提醒 / 下滑 / 持续落后，同一学生只计一次；数据不足、波动（起伏较大）、进步一律不计入。统计班级 = 顶部筛选栏班级（学生追踪左栏换班级会写回顶部，反向亦然，不存在两套名册） | XK-04 卡6（点击下钻 XK-10 并激活「需关注」筛选） |',
                '| 年级对比胜率 | 本班 `cRate` 高于年级同场得分率的场次 ÷ 已批改场次数（任一侧空值则该场不参与比较） | XK-04 周期结论「年级对比」条 |',
                '| 趋势档位 | 已批改序列的首末变化按 +3 / +1 / −1 / −3 分档；不足 2 场不给趋势 | XK-04 周期结论「趋势」条 |',
                '| 任务清单行首要薄弱点 | 该场任务已考查末级知识点中得分率最低者（= 失分率最高），并列全取；无挂接置「—」 | XK-04 任务清单各行 |',
                '| 任务清单合计行首要薄弱点 | `mSet` 内累计失分率最高的一项（含能力末级节点，考核项口径，与卡4 同源） | XK-04 任务清单合计行 |',
                '',
                '#### 4.2 知识点分析 · 明细、热力与图谱（XK-05 / XK-06 / XK-06A）',
                '',
                '| 指标 | 计算 | 使用位置 |',
                '| --- | --- | --- |',
                '| 节点得分率（加权） | Σ(`w` × `rate`) ÷ Σ`w`，`rate` 取该节点各场的单场知识点得分率（`qRate`，见 CALC-01 §7） | XK-06 树状图、表格、关联图谱、XK-11 详情页 |',
                '| 节点掌握档位 | 加权得分率落入档位区间后的档位名与色值 | XK-06 节点着色与图例、XK-07 配色 |',
                '| 覆盖徽章 x/y | 子树有证据节点数 ÷ 子树节点总数 | XK-06 统一目录 |',
                '| 已检测节点数 | 证据为「本期已考查」或「仅有历史证据」的节点数 | XK-05 卡1 |',
                '| 未掌握节点数 | 加权掌握度低于未掌握线的节点数 | XK-05 卡2 |',
                '| 累计失分率 | 有效场次 `loss` 的算术平均（不衰减） | XK-06 热力累计列、底部结论「最突出短板」 |',
                '| 热力行尾判定 | 顽固 / 反复 / 偶发 / 恶化 / 回升 / 稳定 六态 | XK-06 热力演进 |',
                '| 关系覆盖度 | 有证据且已建前置关系的知识点 ÷ 有证据知识点 | XK-07 断层第四态、XK-09 建议降级 |',
                '',
                '#### 4.3 诊断与错因（XK-07 / XK-08 / XK-09）',
                '',
                '| 指标 | 计算 | 使用位置 |',
                '| --- | --- | --- |',
                '| 证据等级 A / B / C / D | 周期内直接考查场次：≥3 / 1~2 / 仅历史证据 / 无 | XK-07 六个标签 |',
                '| 前序断层 | 目标掌握度低于未掌握线，且祖先链存在 <70% 节点（回溯 ≤8 层） | XK-07「断层」 |',
                '| 可诊断覆盖率 | 可诊断 N ÷ 应诊断 M（%） | XK-07 模块底部、XK-09、导出 CSV |',
                '| 易混淆分级与优先级 | 无序对归一后读取 A/B 本周期独立得分率；至少一侧 <未掌握线出卡，判双弱 / 单弱，再按双弱优先、较低侧得分率升序排列 | XK-07「混淆」 |',
                '| 能力掌握度 | 能力维度的自身周期得分率（按能力标签挂接题目分值加权，时间衰减同知识点），不借用关联知识点均分 | XK-06 能力详情、CALC-01「能力聚合」 |',
                '| 错因占比迁移 | 末次占比 − 首次占比，绝对值 ≥3 为显著迁移 | XK-08 关键发现 |',
                '| 建议触发条件 | XK-09 规则表的 when 条件 | XK-09 教学建议 |',
                '',
                '#### 4.4 学生学情 · 当前范围状态（XK-10）',
                '',
                '| 指标 | 计算 | 使用位置 |',
                '| --- | --- | --- |',
                '| 相对班级差 `d` | 单场个人得分率 − 同场班级得分率 | 学生状态全部趋势、落后与波动判断 |',
                '| 学生平均得分率 | 当前公用统计范围内有效任务个人得分率的算术平均（不做时间衰减）；无有效任务显示「—」，不按 0 分计算 | 学生列表、等级分布与筛选、导出 |',
                '| 前后半变化 `Δ` | 后半段平均 `d` − 前半段平均 `d`；按时间升序切分，至少 2 次有效任务 | 下滑 / 进步 |',
                '| 波动幅度 `spread` | 当前范围最大 `d` − 最小 `d` | 波动 |',
                '| 需关注人数 | 最终徽章为未交提醒、下滑、持续落后的学生 ID 去重计数 | 学生学情「需关注」筛选按钮与人数、导出、状态徽章 |',
                '',
                '### 5 口径边界（三组数字不可互推）',
                '',
                '| 边界 | 说明 |',
                '| --- | --- |',
                '| 周期概览均值 vs 节点掌握度加权 | 前者按任务次数算术平均，回答「这周期整体考得怎么样」；后者按 `w` 加权，回答「单个知识点现在是什么水平」。两者不相等是正常现象，页面不得互相引用，更不得为了让它们相等而改公式 |',
                '| 热力累计失分率 vs 节点得分率 | 前者是有效场次 `loss` 的算术平均，后者是按 `w` 加权的 `rate`；只有恰好 1 场考查时才互补为 100 |',
                '| 未批改 vs 0 分 | 未批改为空值（`null`），0 分是有效测量值。前者不进分母、不连线、显示「—」或「未批改」；后者正常计入并把均值拉低。两者不可互换，也不得用 0 代替空值占位 |',
                '',
                '### 6 已知实现差异（原型 vs 本章规范）——本版已全部收敛',
                '',
                '| 编号 | 位置 | 收敛结果 |',
                '| --- | --- | --- |',
                '| D1 | XK-04 卡3 达标率分母 | 已收敛：分母取 `mSet`（题目挂接的 kpTree 末级节点 + 被挂接的能力末级节点）；达标 / 薄弱 / 未掌握三档在同一集合内正算，三者之和恒等于分母 |',
                '| D3 | XK-04 徽章与副行 | 已收敛：提交率（276 ÷ 288 = 95.8%）由周期模型实时派生；原演示常量中的教学跟进类指标（含其固定百分比）已随跟进功能整体删除，不再保留任何演示数值 |',
                '| D4 | XK-06 节点得分率 | 已收敛：节点掌握度 = 100 − Σ(`w` × `loss`) ÷ Σ`w`，`loss` 由单场题目挂接聚合而来（见 CALC-01 §7）；前端只做档位映射 |',
                '',
                '### 7 数据基座：末级知识点图谱与题目挂接',
                '',
                '末级知识点取自教研标签表（《维度标签数据-高中数学》同步知识点表的末级目录），并入原有知识体系形成四层结构：**模块 → 章 → 节 → 考核项（kpTree 末级节点）→ 末级知识点（原子）**。',
                '',
                '| 层 | 来源 | 挂接关系 |',
                '| --- | --- | --- |',
                '| 末级知识点（原子） | 教研标签表末级目录：目录 id + 知识点名 + 归属考核项 + 模块 | 题目 → 多个末级知识点（一题多标签，不限额） |',
                '| 考核项 | kpTree 末级节点（页面「考核项」） | 末级知识点 → 归属考核项（多对一） |',
                '| 章 / 模块 | kpTree 上级节点 | 由有派生值的子节点回算均值，未覆盖子树保留基线值 |',
                '',
                '**派生链（单场 → 周期）**',
                '',
                '1. 单场知识点得分率 `qRate`：作业、考试两类任务已分别实现计算，本 PRD 不展开算式；同一道题可被多个知识点引用，各知识点得分率之间不存在加总守恒关系；',
                '2. 考核项单场得分率 = 其下全部末级知识点对应题目**合并后**按分值加权（同一场同一考核项内合并计算，避免同一道题被重复计入）；',
                '3. 周期掌握度 = Σ(`w` × 单场得分率) ÷ Σ`w`，见 XK-06A；',
                '4. 父节点掌握度 = 有派生值子节点的算术平均，逐层向上回算；',
                '5. 能力维度独立挂接：题目可同时标注能力素养标签，能力末级节点得分率 = 挂接该能力的题目按分值加权。',
                '',
                '**证据规则**',
                '',
                '- 挂接即证据：末级知识点在本周期没有任何题目挂接，就不产生得分率，也不进 `mSet`、不进达标率分母；',
                '- 不进集合 ≠ 0 分：页面不显示 0，也不显示档位色（未知 ≠ 未掌握）；',
                '- 原型题库规模：本周期 6 场任务（共 56 题）、末级知识点 61 条，覆盖当前考核项所在的集合与逻辑、函数基础、指数与对数、三角函数等模块；接入真实数据时原子表按教研标签表增量补行即可，派生链不需改动。',
                '',
                '> 本章只登记口径，不重复各章交互细节。新增任何指标时，先在 CALC-01 §3 登记阈值、在 CALC-01 §4 登记使用位置，再改页面——顺序颠倒就会出现同一个数字两种算法。',
                '',
                '### 8 仅当前周期口径（二期学生学情不做同期环比）',
                '',
                '**为什么单独列一节**：二期学生学情只回答「当前选中的这个周期内表现如何」，不回答「比上一周期好了还是差了」。因此页面上的差值只剩一种——与班级基准之差；不存在同一个绿色箭头可能指环比、也可能指班差的歧义。',
                '',
                '| 项 | 口径 |',
                '| --- | --- |',
                '| 统计范围 | 当前学科 + 当前时间档位/区间（学年 / 月 / 周 / 自定义）+ 学情来源弹窗内未取消勾选的任务 |',
                '| 个人与班级得分率 | 由学号种子稳定生成，个人与班级成对提供；不另造上一周期的作答记录 |',
                '| 差值语义 | 个人周期值 − 班级基准值；上升绿、下降红；不存在「与上一周期」的差值 |',
                '| 空周期 | 当前周期无任务 → 走空态提示，不拿上一周期数据补齐，也不写「持平」 |',
                '| 跨周期比较 | 暂不提供；若后续恢复同期环比，需先登记上一周期区间 / 任务 / 个人树重建口径 |',
                '',
                '> 周期内首末变化（趋势）与班差互不替代：首末变化看周期内走向，班差看相对位置；两者都只用当前周期数据。'
            ].join('\n')
        },
        {
            id: 'CHG-01', group: 'CHG', title: '更新记录',
            body: [
                '**用途**：登记 PRD 口径的每次修订（时间、涉及章节、改了什么），供评审与二次开发核对；只记变更，不重复正文。历史条目中的旧子章节编号只用于追溯当时改动，不代表现行目录仍保留这些章节；当前口径以本抽屉保留的章节（XK-04、XK-10、ST-01 ~ ST-12、CALC-01）为准。',
                '',
                '**2026-12-09 · 分析明细表取消「个人失分次数」与「操作」两列（本期不做）**',
                '',
                '- 范围：学生追踪-知识点分析 → 分析明细表格（#stKpTableHead），8 列降为 6 列：知识点 / 考察频次 / 个人得分率 / 班级得分率 / 与班级差值 / 掌握程度。',
                '- 失分次数：只删展示列，lostCnt 字段与口径全部保留（摘要卡「个人失分题次」、个人失分明细表、诊断排序仍用它），不存在数据断链。',
                '- 操作列：详情弹窗（含作答证据）入口改为点击知识点名称，复用原有 data-stkp-detail 事件委派；误删列等于砍掉整张表到详情的通路，故入口迁移而非取消。',
                '- 同源三处：页面表头与行（含空态 colspan 8→6）、CSV 导出与报告表格（stKpDetailRows 表头与行）同步为 6 列。',
                '',
                '**2026-12-09 · 报告个人教学建议补上「个人综合教学建议」卡**',
                '',
                '- 问题：页面每张建议卡下方还有「个人综合教学建议」（教学路径 + 综合建议文本 + 教学动作表），报告只导了规则建议条，漏了这张卡——读者拿不到可执行的一周期动作表。',
                '- 修正：新增 stKpReportAdviceSummaryHtml()，从 #stKpAdviceSummary 取当前维度的已渲染 DOM（不重算）转成报告版 .st-rpt-adv，跟在每个维度段的建议条之后。',
                '- 取舍：剔除「导出综合建议」按钮与字体图标（打印 iframe 无图标字体，路径箭头改文本 →）；关注范围按单元格 title 全量列出而非页面「等 N 项」折叠；表格 table-layout:fixed + 22/48/30 列宽，否则长名单会把首列挤成逐字竖排。',
                '- 空态：维度未覆盖时综合卡整体不出，建议段仍走原有空态文案。',
                '',
                '**2026-12-09 · 报告顺序对齐页面：错因移到维度分析之后，个人教学建议收到末段按维度拆开**',
                '',
                '- 问题：报告原顺序为「概览 → 错因 → 各维度（含建议）」，与页面阅读顺序（概览 → 维度分析 → 错因 → 建议）不一致；建议又分散在每个维度套内，同一动作在 PDF 里重复出现，读者也看不到两套建议的维度归属。',
                '- 顺序：区块改为「概览 → 维度分析（分套）→ 错因结构分析 → 个人教学建议」；编号随套数递增（概览 01、维度 02…、错因 01+N+1、建议 01+N+2）。',
                '- 建议：从每套维度里拿出来，统一放末段一个 st-rpt-section，内部用 st-rpt-h3 按维度分段（知识点维度建议 / 能力维度建议）；标题右侧在多于一段时标「按维度分 N 套」，N 取实际出段数（某维度无演示体系时不占位）。',
                '- 打印：新增 .st-rpt-h2 / .st-rpt-h3 { break-after: avoid } 与 .st-rpt-advice li { break-inside: avoid }，避免标题孤立在页尾、单条建议被页边界切断。',
                '- 页脚与预览提示同步写明新顺序与「建议在末段」。',
                '',
                '**2026-12-09 · 个人教学建议卡片头：维度 chip 贴标题、说明文案居右**',
                '',
                '- 问题：维度 chip 放在 section-header 的 header-actions 里靠右，与标题隔了大半行，读起来像另加的独立控件组；而真正需要右对齐的说明文案反而挤在标题后面。',
                '- 调整：chip 组 #stKpAdviceDims 移入 .section-title（紧跟 ST-11 徽章，间距沿用标题组 gap 12px，不加负边距）；#stKpAdviceHint 移入 .header-actions 并 text-align: right，落在行尾。',
                '- 样式：.section-title .st-adv-dims { flex: none; align-self: center }——标题变长时不压缩 chip，垂直与标题、徽章居中对齐。JS 按 id 查找，零改动。',
                '',
                '**2026-12-09 · 错因与建议改为独立卡片，个人教学建议新增维度切换**',
                '',
                '- 结构：#stKpCauseSection / #stKpAdviceSection 从 #stKpDimensionSection（模块 02）内移出，成为筛选条以下与之平级的独立卡片；模块 02 的维度切换作用域收敛为「摘要卡 + 失分明细 + 分析明细 + 个人知识图谱诊断」，不再把错因图与建议清单视觉上并进知识点分析。',
                '- 错因：不设维度切换——错因矩阵只依赖周期任务序列，与知识点 / 能力维度无关；在卡片注释与 PRD 里显式写明，避免用户找开关。',
                '- 建议：#stKpAdviceSection 卡片头新增 chip「知识点 / 能力」（stKpAdviceTabKp / stKpAdviceTabAbility），绑定同一个 stKpSwitchDimension；新增 stKpSyncDimTabs() 统一同步两处入口的文案 / 选中态 / aria-selected，并把副文案写为「当前维度：X · 数据与知识点分析同源」。',
                '- 样式：chip 复用 .kg-chip 而非 .top-nav-link（后者 active::after 是 bottom:-21px 的贴底下划线，进 section-header 会溢出到正文），新增 .st-adv-dims .kg-chip 收紧内边距。',
                '',
                '**2026-12-09 · 报告补齐个人知识图谱诊断与个人错因结构分析**',
                '',
                '- 问题：报告只有概览 + 明细表 + 建议，页面上的「个人知识图谱诊断」（五类）与「个人错因结构分析」缺失，导出件不足以支撑讲评。',
                '- 诊断：五类清单逐类导出（页面一次只显示一个标签），直接取同一份已渲染内容；剔除字体图标、点击提示与展开按钮，已达标 chips 取消折叠。',
                '- 错因：堆叠图转 2 倍位图（按页面实测宽度定 CSS 宽，避免被拉伸到纸张宽度后字行放大）+ 错因图例 + 关键发现；只依赖周期任务序列，与维度无关，报告只出一次。',
                '- 编号：概览 01、错因结构 02、维度分析从 03 起。',
                '',
                '**2026-12-09 · 新增 ST-12 个人学情报告导出：筛选条右侧「导出」+ 多维度分套、只出表格**',
                                '',
                                '- 入口：学科与时间筛选条最右侧新增「导出」（#stKpReportExport），口径 = 当前筛选条件（学科 + 统计范围 + 已选任务），与页面同源。',
                '- 报告：封面信息 + 01 个人周期学情概览（4 张 KPI + 周期得分趋势位图 + 个人周期结论 + 学情状态说明）+ 各维度分析（摘要卡 + 明细表格 + 个人知识图谱诊断 + 个人教学建议）。',
                '- 分套：维度按「知识点 → 能力」依次生成，每套标题标「第 N 套 / 共 N 套」并另起一页；维度数组 ST_KP_REPORT_DIMS 追加即自动多一套。',
                '- 只出表格：树状图 / 关联图谱属交互视图，不进报告；表格口径与 ST-07 一致（目录关闭模块不出、无证据行置「—」）。',
                '- 交付：原型阶段报告预览 + 隐藏 iframe 打印另存 PDF；开发阶段服务端直接输出 PDF，数据结构不变。',
                '',
                '**2026-12-09 · 个人顽固薄弱卡副行支持掌握度并列：不再只报一个名字**',
                '',
                '- 问题：掌握度允许并列最低（stKpStubList 已按 1 位小数判同名次，截断到 5 条时保留同分组），但卡副行固定取 stub[0]，并列时另外几项在卡上完全不可见，看起来只有一项最低。',
                '- 文案：唯一最低保持「首位「A」掌握度 x%」；并列时改「并列最低「A」「B」· 掌握度 x%」，3 项及以上写「并列最低「A」「B」等 N 项 · 掌握度 x%」。名字按 22 字预算最多点 2 个，副行控制在一到两行（卡宽 202px、副行宽 172px）。',
                '- 数据：数值改用 stKpStubList 归一后的 k.mastery（1 位小数），与并列判定、下方清单显示同一口径，不再读原始 node.mastery。',
                '- 归属：完整并列名单与各项次数 / 章节证据仍在下方「个人知识图谱诊断」清单（已标「并列最低 · 优先专项」并附并列声明），卡里不重复。',
                '',
                '**2026-12-09 · 维度子导航移到「知识点分析」页签之后：不再落到「学生学情」右边**',
                '',
                '- 问题：#dimGroup 在 DOM 里排在「学生学情」之后，展开时「知识点 / 能力」两枚 chip 出现在第三个页签右侧，看上去像独立的第四个页签，与「它只是知识点分析的子级筛选」不符。',
                '- 位置：把 #dimGroup 移到「知识点分析」与「学生学情」之间；父容器 gap 28px，左移 16px 收到 12px（竖线贴住分析页签），与「学生学情」保留标准 28px。',
                '- 收起：#dimGroup 宽度归零后仍是 flex 项，会左右各吃一个 gap，折叠态 margin-left 由 0 改为 -28px 抵消左侧那份，三页签间距保持 28px。',
                '- 实测：展开态 analysis.right 216 → dim 228~358 → students 386（12 / 28）；折叠态 analysis 216 → students 244（28），往返切换无跳变。',
                '',
                '**2026-12-09 · 状态徽章悬停去掉第二行统计范围：只留一句话证据**',
                '',
                '- 删除：悬停气泡不再显示「统计范围：学科 · 起止日期 · 纳入 N 次任务；徽章、平均得分率与等级都只按这段范围计算」；范围在顶部筛选栏「学情来源与统计范围」已直接回显，气泡里再说一遍只是重复，还会把 260px 宽的气泡顶到三段以上。',
                '- 结构：气泡只剩 `st.reason` 一句话（含本次实际数值与区间）；学生列表姓名后的徽章与个人周期学情概览标题后的徽章同时删去第二行，两处仍共用同一份 reason 文本。',
                '- 代码：`stStatusWindowNote()` 与转发它的 `stKpStatusWindowNote()` 一并删除（无其他调用），`.stu-watch-tip-sub` 样式整块删除；XK-10 §11 表格「徽章悬停第一行 / 第二行」两行合并为「徽章悬停」一行。',
                '',
                '**2026-12-09 · 状态判定说明浮层压缩文案并限高：底部不再被视口裁掉**',
                '',
                '- 问题：学生列表标题旁问号的「状态判定说明」浮层约 310px 高，从标题行下方展开，CSS 的 `max-height: 60vh` 按整屏高度算（564px 视口 → 338px），仍会顶出视口底部，把末行「需关注 = 未交提醒 + 下滑 + 持续落后 …」连同圆角一起裁掉；下半区滚动后可用空间更小。',
                '- 文案：说明段由 106 字压到 93 字（只使用 → 只统计；去掉「按时间先后把有效任务分成前后两半」与「也按范围内有效任务做」），三行降为两行；不做时间衰减、完整规则见 XK-10 两句保留。',
                '- 限高：新增 bindWatchLegendFit()，在 hover / focusin / resize / 容器滚动时按「浮层顶边 → 视口底部 − 12px」的实测距离写 max-height；浮层包含块不是 `.stu-watch-wrap`（该元素无 position: relative），不能用 wrap 底部推算起点。',
                '- 滚动：整层不滚，头部口径说明与底部「需关注 = …」常驻，只有中间状态列表内滚（flex: 1 1 auto + min-height: 0），并加 `overscroll-behavior: contain` 防滚到底带动页面。',
                '',
                '**2026-12-09 · 需关注学生卡补 0 人态：区分「真无风险」与「全员数据不足」**',
                '',
                '- 问题：卡值 0 时只把数字渲染成「0人」，副行仍写「命中未交 / 下滑 / 持续落后」并挂红字「查看学生学情」，弹层表头仍写「0 名需关注学生 · 点击卡片查看名单」——三处都在暗示可以点进一份名单，实际点下去是空的「需关注」列表；更糟的是切学科后全员数据不足（英语、物理 17 人全部待积累）也显示 0 人，会被读成「全班很稳」。',
                '- 主值：0 人时数字改用次要色（--text-muted），不再用强调黑，与副行同色。',
                '- 副行三分支：有需关注 → 原文案 + 红字页脚；0 人且数据不足 M > 0 → 「全班 N 人 · 其中 M 人数据不足，本周期不足以判定风险」；0 人且数据不足 = 0 → 「全班 N 人 · 本周期无人命中未交 / 下滑 / 持续落后」。后两种都不出现「查看学生学情」。',
                '- 卡片：0 人时不加 pk-goto-card、不写 data-goto，整卡不可点（跳过去只是空列表），cursor 保持 default；编号徽章 XK-04 与悬停弹层保留。',
                '- 弹层：0 人时表头改为「本周期无需关注学生」+ 次行灰字「未交提醒 / 下滑 / 持续落后 均为 0」，不再写「点击卡片查看名单」；需关注三组不再逐行罗列「本周期无」，改为一句结论 + 数据不足人数提示（「全班有 M 人数据不足：本卡 0 人只代表证据不够，不代表风险为零」），后接旁证三组；六组（含旁证）全空时只出一行说明，不列分组。',
                '- 章节：XK-04 §1「0 的语义」重写为两种成因；§2 副行拆三分支并补 0 人色值；§3 表头与点击归属补 0 分支、新增「0 人时的结构 / 提示」两行；§4 新增「前提」行（仅 N > 0 可点）；§6 改写「范围内没有任务 / 全员数据不足」两行，新增两条 0 人验收，验收行拆 N > 0 与 N = 0 两段。',
                '',
                '**2026-12-09 · XK-04 收敛为单卡说明：只写【需关注学生】**',
                '',
                '- 删除「1 模块构成」与「2 六张卡的口径索引」两节：平均得分率 / 稳定度 / 知识点达标率 / 顽固薄弱知识点 / 提交率五张卡，以及得分率趋势图、周期结论、任务列表，都是一期已交付模块，二期抽屉再登记一遍等于把一期口径抄成第二份，算式与阈值仍只归 CALC-01 §4.1。',
                '- 章名由「学情汇总 · 周期概览」改为「学情汇总 · 需关注学生卡」，页面徽章 title、§0 覆盖范围行、CALC-01「本抽屉的范围」一段同步改词；节序重排为 1 数值口径、2 卡片文案、3 悬停名单弹层、4 点击下钻、5 同源与重建时机、6 边界与验收。',
                '- 仅保留二期新增内容：需关注集合去重口径、悬停三组名单 + 三组旁证、整卡下钻并激活「需关注」筛选、与 XK-10 同一份状态表的同源与重建时机、四处人数对齐的验收。',
                '',
                '**2026-12-09 · 新增 XK-04，将 KPI 卡组与「需关注学生」卡的口径写进抽屉**',
                '',
                '- 问题：学情汇总 · 周期概览的 KPI 卡组此前只在 CALC-01 §4.1 留下算式、没有独立章节，而末位「需关注学生」卡有悬停名单弹层、整卡下钻与同源约束三套规则，全都没登记；页面上也没有编号徽章可点，评审只能从 CALC-01 的「XK-04 卡6」反推，且该编号在抽屉里根本不存在（悬空引用）。',
                '- 新增章节：XK-04「学情汇总 · 周期概览」，5 节——1 模块构成、2 六张卡的口径索引、3 需关注学生卡（数值口径 / 卡片文案 / 悬停名单弹层 / 点击下钻）、4 同源与重建时机、5 边界与验收。算式与阈值仍只写 CALC-01，本章仅做索引与行为约定，避免两处数字分叉。',
                '- 编号沿用一期：一期 XK-04 即周期学情概览，二期沿用同一编号后，CALC-01 §4.1「XK-04 卡1 ~ 卡6、周期结论、任务清单」与 §3 阈值总表里的 XK-04 引用由悬空变为可点，因此 CALC-01「本抽屉的范围」一段同步改为只把 XK-05 ~ XK-09、XK-11 列为不在目录内。',
                '- 页面：需关注学生卡右上角新增 XK-04 编号徽章（绝对定位，卡宽下限 170px 时内联会把问号气泡挤换行），点击只展开抽屉定位本章；卡片自身的点击监听从直接绑定改为先判 `e.target.closest(\'.prd-badge\')` 再下钻——文档级委托里的 stopPropagation 拦不住卡片监听，否则点徽章会同时切换页签。',
                '- 抽屉目录由 14 章扩为 15 章，本文档头部「覆盖范围 / 文档状态」两行同步。',
                '',
                '**2026-12-08 · 班级得分率趋势改为剔除未批改场次（学生个人趋势仍保留断点）**',
                '',
                '- 班级层由上一版的「保留空位断线」改为**剔除**：`initPeriodTrendChart` 先 `periodTasks.filter(periodScored)` 再取 X 轴与两条系列，未批改场次不占横轴、不占网格宽度；全区间无已批改任务时出空态文案「本区间没有已批改的任务」，不画空轴。',
                '- 理由：班级视角下「这份卷子没有班级成绩」等于该次测量不存在，留一个缺口反而会被当成图表故障；与学生个人相反——个人缺考 / 未交是学生个体的结论，断点必须保留。两层口径相反是有意为之，已在 CALC-01 §2 空值边界写明。',
                '- 代价与补丁：剔除后折线会把不相邻的两个日期直接相连（如 10-09 接 11-20），视觉上等于伪造「中间有测量值」。因此在图表下方说明条 `#periodTrendPending` 明确写出被剔除的场次、只按已批改的 N 次计算，并加上「相邻两点之间若跨过被剔除的场次，不代表中间有测量值」。',
                '- 同步范围：tooltip 的 `dataIndex` 改映射到过滤后的 `rows`；年级线使用同一批场次（班级已批但年级未批时仍留空）；均值、稳定度、趋势、胜负早已在 `calcPeriodStats` 中按已批改场次计算，与本版图表同源。学生追踪的 `stTrendChart` 未动，维持断点。',
                '',
                '**2026-12-08 · 学情汇总得分率趋势图定义「未批改」：班级折线断开、该场剔除统计**',
                '',
                '- 此前无空值语义：`classRate` 参与求和时 null 当 0、参与 `Math.max` 时 null 当 0 下限、参与「本班 > 年级」时 null 被判成落后，一次未批改会把均值、稳定度、胜负、趋势一起拉偏；`100 − null` 在失分率校准里还算出 100%，让该场全部题目被当成「失分 100%」。',
                '- 统一判定：新增 `periodScored(t)` / `periodGradeScored(t)`；`calibrateLoss` 收到空值直接返回空数组，该场不产生任何考核项证据（矩阵该列保持 null，掌握度、热力、顽固判定按「无证据」跳过）。',
                '- 统计侧：`calcPeriodStats` 的均值、极差、标准差、首末变化、胜负一律只取已批改场次，并返回 `{ total, scored, pending }` 三计数；未批改场次在周期结论、KPI 副行与统计区间说明里单独点名，不静默混入。',
                '- 图表侧：`connectNulls: false`，班级线在该场断开（年级线只看自己的值——班级未批改不等于年级未批改）；tooltip 显示「本班得分率：未批改」并提示不计入；点位标签对空值不渲染（避免出现「null%」）；图表下方新增说明条 `#periodTrendPending`（`.period-trend-pending`）列出断点场次，无未批改时整条隐藏。',
                '- 任务清单侧：该行得分率显示 `.rate-pending` 标签、年级列与差值「—」、整行 `.task-unscored` 淡显；排序时 null 恒排末尾（`Number(null) = 0` 升序会被顶到最前，看着像 0 分）；合计行显示「5/6 次已批改」。',
                '- 口径不变：未知 ≠ 0。断线是有意为之——断线告诉教师「这里没数据」，连起来则会让人误以为中间有测量值。',
                '',
                '**2026-12-08 · 作业页签定义「未批阅」行为：折线断开、表格显示「—」**',
                '',
                '- 得分曲线此前无未批阅分支：`null / 满分` 在 JS 里算出 0，该点会被画到谷底，把「未批阅」显示成「考了 0 分」；表格行同理会渲染出「null」与负向均分差。',
                '- 统一判定 `stScored(r)`（得分缺 null / undefined / 非有限数或满分为 0 均视为未批阅）；`stMetricValue` 对未批阅返回 null，ECharts `connectNulls: false` 使折线在该点断开，不跨缺口连线。',
                '- 图表侧补充：Y 轴量程跳过空值（避免 null 被当 0 / NaN 污染整根轴）；tooltip 显示「未批阅」并提示不计入趋势与均值；点位标签对空值不渲染；图表下方新增说明条 `#stTrendPending`（`.st-trend-pending`）列出断点位置与次数，无未批阅时整条隐藏。',
                '- 表格侧补充：未批阅行得分列显示 `.st-pending` 标签，名次 / 均分差 / 得分率一律「—」，只保留「作答图像」。',
                '- 口径不变：未知 ≠ 0。折线断开是有意为之——断线告诉教师「这里没数据」，连起来则会让人误以为中间有测量值。',
                '',
                '**2026-12-08 · 周期概览卡改名为「需关注学生」，统计班级与顶部筛选栏对齐**',
                '',
                '- 卡名由「关注学生」改为「需关注学生」：与二期已统一的星标「关注」（已关注学生筛选 / 已关注与已取消关注 toast / 导出列）区分开——二者同名不同义，星标是教师手工标记，本卡是状态引擎判出的风险学生。',
                '- 统计班级收归顶部筛选栏单一事实源：顶部换班级 → 学生追踪名册切成同一个班（StudentBridge.applyClass）；追踪页左栏换班级 → 写回顶部年级/班级与胶囊回显（stSyncCascadeFromRoster）。因此周期概览六张卡、学生学情名单与下钻带入永远同班，不再出现「前 5 张按顶部班级、第 6 张按追踪页左栏」的裂缝。',
                '- 默认条件不再冻结：ST_DEFAULT_CLASS_KEY 改为函数 stDefaultClassKey() 实时读筛选栏当前班级，「直接进入学生追踪 = 默认条件」因此也跟当前班级走，不会把名册拉回首屏那个班。',
                '',
                '**2026-12-08 · 周期概览 KPI 卡组末位新增「关注学生」卡（点击跳学生学情）**',
                '',
                '- 学情汇总 · 周期学情概览的 KPI 卡组由 5 张扩为 6 张，末位新增「关注学生 N 人」：数值取状态引擎需关注集合的去重计数（未交提醒 ∪ 下滑 ∪ 持续落后），与学生学情左侧「需关注」按钮人数同一份集合，数据不足 / 波动 / 进步不计入。',
                '- 交互：悬停按视口选向弹出分组名单（未交提醒 / 下滑 / 持续落后 为主，数据不足 / 波动 / 进步 折叠为「不计入需关注」旁证）；点击整卡切到「学生学情」页签、把左侧等级筛选切到「需关注」并回到第 1 页，名单人数与卡上数字必须相等。',
                '- 同步重算：卡片读的是状态表切片，因此在学科切换、状态主体切换、统计范围变更、下钻带入、重置默认、左栏换班级六处显式重渲染，避免页签未激活时停留在旧人数。',
                '- 卡组排版由 5 张改 6 张：栅格换行下限由 200px 收到 170px、卡片横向内边距 18px 收到 14px，保证宽屏六卡同排一行且「顽固薄弱知识点」标签不折行。',
                '',
                '**2026-12-08 · ST-01 补「直接进入 = 默认教务权限条件」，与下钻带入分两口径**',
                '',
                '- 直接点「学生追踪」不再沿用上一次的班级：进入即把班级 / 学生 / 学科 / 统计周 / 任务勾选 / 搜索与关注筛选全部重置为默认教务权限条件，并以 toast 回显当前条件；同一视图内重复点该页签不重置，避免抹掉刚选的班级。',
                '- 默认值收为单一事实源：默认班级取学科学情筛选栏默认（ST_DEFAULT_CLASS_KEY → 高二|1班）、默认学生 40313、默认学科 ST_STATUS_DEFAULT_SUBJECT（数学）、默认统计周 2026-W38；stState / stKpState 初值与重置函数共用这三份常量。',
                '- ST-01 描述随之改为两条对照：「直接进入 = 不带任何旧条件」「下钻进入 = 带入发起页条件（哪怕它已被改得不是默认值）」。',
                '',
                '**2026-12-08 · ST-01 收敛为「学生列表 + 下钻带入」**',
                '',
                '- ST-01 由罗列左栏四层结构与名单行样式，改为「生产既有能力一句带过 + 只约定下钻带入」，不再重复描述已上线的学生列表。',
                '- 明确带入范围：除学生姓名 / 学号外，还必须带年级、班级、学科、统计时间范围（周 / 月 / 年 / 自定义起止）与作业考试的任务勾选（等价于被排除任务日期的补集）；缺项按学生追踪默认值处理。',
                '- 明确带入落点与兜底：学号 → 选中该生；年级 + 班级 → 左侧班级筛选与名册同步；学科 → 顶部与知识点分析两处同写；时间与任务勾选 → 写回筛选弹窗。学号不在册落首名、班级不在表内不换、学科无知识体系给空态。',
                '- 章节标题由「学生列表」改为「学生列表与下钻带入」，目录树与页面 ST-01 徽章 title 同步。',
                '',
                '**2026-12-08 · 学生追踪两处模块头文案精简与错因分析限定口径改词**',
                '',
                '- 个人知识图谱诊断模块头 hint 由「基于该生周期作答证据 · 顽固薄弱 / 前序断层 / 易混淆 / 易错点 / 已达标」精简为「基于该生周期作答证据」：五个标签名称已由下方标签条自身携带计数逐条陈列，模块头重复列举只是噪音。',
                '- 个人错因结构分析限定文案由「仅智批作业支持错因分析」改为「仅主观题智批支持错因分析」：限定的是题型（客观选择题无法给出错因归因），不是任务类型；无任务时的空态同步改为「本周期无该生主观题智批任务，暂无错因结构分析」，避免同时出现两种限定说法。',
                '- ST-09 限制条与班级层错因结构分析模块头（学科学情侧）的同名限定文案一并改词，页面不再存在「仅智批作业支持错因分析」的旧说法。',
                '',
                '**2026-12-08 · 学生追踪左侧栏改为年级/班级筛选 + 搜索 + 关注筛选 + 名单四层**',
                '',
                '- 左侧栏自上而下固定四层：① 年级/班级筛选 → ② 搜索姓名/学号 → ③ 全部/已关注筛选 → ④ 学生名单（姓名 + 学号 + 关注状态）；原「当前班级行」（只读展示 + 人数）与「先分组后搜索」的旧次序一并废除。',
                '- 班级由只读行改为可交互筛选：选项与学科学情筛选栏同一份班级表，平铺为「高二 / 1班」；换班级 = 原地换名册（学号、姓名按班级固定），状态表按新名册整表重建，需关注名单、等级人数、分布图与各数据页签同步刷新；「全部班级」取该年级各班名册的并集。',
                '- 名册从单一 17 人扩为按班级缓存：高二 1 班沿用原有 17 人，其余班级由姓名池按班级序号派生，学号按班级分段（41000 + 序号 × 100）保证跳班不重号（状态表、需关注名单、星标集合都按学号建索引）。',
                '- 名单行结构：行首星标即关注状态（可点切换，title 同步当前状态）；姓名与学号拆为两列，学号等宽右置且不参与收缩，长姓名先省略。人数由选项文案承载（全部（17）/ 已关注（4））。',
                '- 文案统一为「关注」：选项「已关注学生」、头部与列表 toast「已关注 / 已取消关注」；ST-01 同步改写。',
                '',
                '**2026-12-08 · 个人易错点卡片对齐班级结构，标签文案统一为「易错点」**',
                '',
                '- 个人诊断「题型易错点」标签改名为「易错点」，与班级标签集合、文案一一对应；模块头 hint 同步。',
                '- 个人侧改为与班级同一套「知识点 → 常见易错 → 易错点」卡片结构与样式（`.kg-pit-row` / `.kg-pit-relation` / `.kg-pit-end` / `.kg-pit-link` / `.kg-pit-meta`），删除原 5 个未定义样式的扁平行类（`.kg-pit-qt` / `.kg-pit-hit` / `.kg-pit-pct` / `.kg-pit-track` / `.kg-pit-kp`）。',
                '- 口径同步收敛：出卡改为双未掌握过滤 + 按知识点合并一卡；双端得分率分别取个人树掌握度与按学号种子偏移的易错点自身得分率（与个人树同一套偏移与覆盖度因子，整数百分点）；不再使用命中人次与命中率（与班级侧同一条约束）。徽标由「行数」改为合并后知识点数，空态补「本周期暂无符合双端得分率条件的易错点」。',
                '- 删除仅供旧实现使用的 `pitfallHitData` 演示表，个人与班级共用 `pitfallRelationData` 单一数据源（同一指标不得并存两张表）。',
                '',
                '**2026-12-08 · 学生追踪三处对齐：状态说明条 / 摘要卡4 / 诊断面板结构**',
                '',
                '- 学情状态说明条只保留「状态标签 + 该标签的计算说明」：删去通俗建议文案（ST_STATUS_PLAIN 整表删除），说明直接取状态引擎的同一份判定依据文本（含本次实际数值与范围），与学情页徽章悬停同源；建议归 ST-11，不再在概览重复。ST-04 同步补两组清单——7 个状态标签的命中条件、7 个状态各自的计算说明文案。',
                '- 个人周期结论由一条概述改为 5 张结论卡的逐卡清单（趋势 / 稳定度 / 班级对比 / 顽固薄弱 / 学情状态），逐卡列出生成条件、色调规则与显示文案模板，便于评审核对“哪张卡在什么条件下出、写的是什么”；结论卡、状态标签、计算说明三组内容均以加粗小标题 + 列表承载，不用多列表格（抽屉可拖窄，多列长文会被压成竖排）。',
                '- 摘要卡 4「知识点 / 能力平均掌握度」当前隐藏（`display:none`，结构与写入逻辑保留）：节点掌握度均值与 ST-04 任务得分率均值分属两个口径，并排易被读成同一个数；ST-06 同步标注。',
                '- 个人知识图谱诊断 5 个标签面板删去面板级判定注释（`.kg-diag-note`）与脚注（`.kg-diag-foot`），只保留清单 / 卡片，使与班级「知识图谱诊断」面板结构完全一致；断层判定规则、达标线与进步口径等说明统一收在 ST-08。',
                '',
                '**2026-12-08 · 学生追踪知识点分析三处收敛：概览区间说明 / 建议单导出 / 诊断标签数**',
                '',
                '- 个人周期学情概览取消模块头的「统计区间：…」说明（连同 JS 写入一并删除）：区间、学科与纳入任务数已由顶部筛选胶囊「时间范围 · 已选 N 份」承担，模块头再重复一遍同口径数据只是噪音；ST-04 与 AC-14 同步改写。',
                '- 个人教学建议取消右上「导出建议单」：该按钮原是区域级重复入口（综合卡内已有「导出建议」，明细区另有「导出」），删除后个人数据导出口只剩 ST-07 明细区一处；ST-11 同步改写。',
                '- 个人知识图谱诊断由 6 标签收敛为 5 标签，删去「前后序证据」独立标签及其面板，与班级「知识图谱诊断」标签集合一一对应；前后序证据四态判断（stKpEvidenceStateOf、KG_EVIDENCE_EXCEPTIONS）保留，继续服务易混淆筛选与断层归因。',
                '- 顽固薄弱并列规则写明：掌握度相同即同名次（1 / 1 / 3…），并列最低组全部标「并列最低 · 优先专项」并按命中次数降序排列；第 5 名前后的同分项整体保留（条数可超 5 项），列表末尾声明并列数与实际条数，避免同分被截断、只有一项泛红。',
                '',
                '**2026-12-08 · 划清时间衰减的适用范围**',
                '',
                '- 规则：学生整体得分率一律算术平均，不做时间衰减；时间衰减只用于知识点与能力节点的掌握度（半衰期 30 天）。',
                '- 理由：统计范围由教师框定，范围本身就是时间口径；在范围之上再按天数加权等于藏了第二套时间口径，教师无法手算核对。衰减只解决「同一知识点不同场次的证据新鲜度不同」这一个问题。',
                '- 落点：XK-10 §5「平均得分率」行与切分规则注、CALC-01 §2 两种平均的适用范围与表后「衰减边界」、CALC-01 §4.4 学生平均得分率、ST-04 卡1、ST-07「个人得分率」列同步标明，避免同名指标出现两套口径。',
                '- 核实：个人周期概览与学生学情状态表的平均得分率均按任务次数算术平均、无权重；带时间衰减的只有知识点与能力掌握度一个入口。',
                '',
                '**2026-12-08 · XK-10 重构为「两套结论 + 取数 + 公式 + 六态判定」**',
                '',
                '- 混乱主因：原稿「取数与计算（四步）」与「计算链路」两张表逐条重复取数规则与均值口径，公式散落两处；且 12 条并列要点里混排页面需求、等级口径、下钻交互与状态算法，读者无法判断哪句是规范、哪句是解释。',
                '- 结构改为 13 节，每节一张表：1 页面构成、2 等级与状态两套结论不许互推、3 等级口径、4 取数、5 计算公式、6 三个参数、7 六态判定、8 名单口径、9 演算示例、10 边界与降级、11 展示与交互、12 同源约束、13 学科可用范围。',
                '- 公式集中到一张表（r、c、d、平均得分率、avgD、preD 与 postD、Δ、spread、提交率），标明有效位精度、切分规则 h = ⌊n ÷ 2⌋ 与「后半多一次」，并明写不做时间衰减、不做连续次数确认、不剔粗颗粒任务——三条均是旧版已废止的口径。',
                '- 六态判定明确为「自上而下、命中即停、一人一态」，并补出第 7 个判定结果「平稳」：平稳只存在、不出徽章，仅导出 CSV 的「学情状态」列写「平稳」。原稿「六种可见状态 + 平稳」的写法会被读成七种并列状态，是另一处混乱源。',
                '- 据源码修正两处：周期概览已无「需关注学生」KPI 卡（该卡与其悬停弹层为移除后的残留代码），同源消费面收敛为四处——需关注筛选按钮、列表徽章、知识点分析标题徽章、结论条与趋势图解读；CALC-01 §4.4「需关注人数」的使用位置同步去掉「需关注卡」。',
                '- 补登此前未写明的边界：转入前无数据的任务不计有效任务但提交率按已交计；无有效任务时等级为「—」，故五档人数之和可能小于学生总数；演示数据按 0.5 分取整再回算得分率。',
                '- 澄清一处易混：页面问号浮层按「需关注 → 正向关注 → 观察与数据不足 → 平稳」陈列，判定却按第 7 节优先级 1→7 取第一条命中；两种顺序不同，已在第 11 节写明。',
                '- 补登「有效任务」定义到第 7 节判定表下方：已交且有个人得分才算一次，未交 / 缺考与转入前无成绩记录都不算（后者只进提交率）；否则读者在第 7 节看到「有效任务 n 小于 2」得回翻第 4 节才知道指什么。',
                '- 判定表新增「怎么算出来的」列：Δ、avgD、spread 三个量的算式与读法直接进表格（原先只有孤立不等式），读者不必回翻第 5 节；「有效任务」定义随之从独立提示块移进第 2 行该列，提示块只保留「3 次任务 ≠ 3 次有效任务」的例子。',
                '',
                '**2026-12-08 · 学科入口合并到顶部筛选栏**',
                '',
                '- 学生学情页删除自己的学科下拉，判定学科跟随顶部筛选栏学科下拉（数学 / 语文 / 英语 / 物理四项），与统计范围一起构成三页签共用的唯一筛选入口。',
                '- 学科切换改为按页签降级：无知识体系的学科只遮蔽「学情汇总」「知识点分析」两层班级层分析，不再隐藏整个主页签；「学生学情」在任何学科下都可用（有任务无体系 ≠ 无数据）。',
                '- 学生追踪筛选条的学科下拉同步扩为四项并与顶部双向同步；顶部学科切换、URL 下钻带入学科都会写回同一份学科状态，避免「顶部数学、徽章语文」。',
                '- ST-04 新增「学科可用范围」条，AC-13 补英语切科验收；旧「双学科权限」表述作废。',
                '',
                '**2026-12-08 · 学生学情的统计范围入口收敛到顶部筛选栏**',
                '',
                '- 学生学情页标题旁的范围胶囊先改为只读回显（去掉点击、悬停变色与键盘操作），随后按需求整体取消显示：该页不再出现统计范围文字，范围是否生效直接体现在徽章、等级人数与分布图上。',
                '- 入口唯一化：统计范围只在顶部筛选栏「学情来源与统计范围」设置，学情汇总、知识点分析、学生学情三个页签共用同一份范围与同一份来源勾选；顶部胶囊悬停说明明写三页签共用。',
                '- ST-04「统计范围与学科」与 AC-13 同步改写；不再出现「点击胶囊打开弹窗」的描述。',
                '',
                '**2026-12-07 · 学生状态改为当前公用统计范围内的六态判定**',
                '',
                '- 删除独立的判定时间轴：状态只读取公用「学情来源与统计范围」弹窗的当前学科、时间范围与来源勾选；学生学情页新增可点击范围胶囊，弹窗变化后徽章、名单、平均得分率、等级与分布图整表重建。',
                '- 算法收敛为三个量：范围内相对班级差 `d` 的算术平均、前后半段平均差 `Δ`、极差 `spread`；平均得分率改为范围内算术平均，不再做时间衰减、连续次数确认、粗颗粒剔除或异常截尾。',
                '- 显示态收敛为未交提醒 / 数据不足 / 下滑 / 进步 / 持续落后 / 波动六种可见徽章，另有平稳不渲染；需关注 = 未交提醒 ∪ 下滑 ∪ 持续落后，正向关注 = 进步。',
                '- 无有效任务且并非全部未交时，平均得分率与等级显示「—」、不进入五档分布；无任务时提交率同样显示「—」。有任务但全部未交仍判未学习、提交率为 0%，不把未交折算成 0 分。',
                '- 已验证默认周档 W38 数学 3 次任务，月档 2026-09 数学 8 次任务；周档有效任务不足时诚实降级为「数据不足」，不借用范围外记录。',
                '- XK-10、ST-04、CALC-01 §3 / §4.4、AC-13 与页面图例同步更新；历史更新记录中的旧口径仅作追溯，不代表现行规则。',
                '',
                '**2026-12-07 · 稳定度需至少两次有效场次**',
                '',
                '- 口径：`σ` 的分母是 `n`，`n` = 1 时 `σ` 恒为 0、稳定度恒为 100，会把「只考一次」算成「极其稳定」。故稳定度改为仅 `n` ≥ 2 时计算：卡值置「—」、副行写明「仅纳入 1 次任务，无波动可算 · 至少选择两次作业或考试」、周期结论不生成稳定度条，与「未知 ≠ 0」铁律同源。班级版与学生版同改，避免同一张卡在两层页面上口径分叉。',
                '- XK-04 卡2 / ST-04 卡2：悬停问号说明补「至少需选择两次作业或考试，仅 1 次时无法计算波动」——原说明只写了公式，没交代前置条件。',
                '- CALC-01 §2 稳定度行、§4.1 指标—页面索引稳定度行同步标注 `n` ≥ 2。已验证 `n` = 2 / 6 时数值与改动前逐位一致，仅 1 次时从 100 变为「—」。',
                '',
                '**2026-12-07 · 学生学情取消同期环比，只算当前选中周期**',
                '',
                '- 口径：二期学生学情暂不做同期环比，删除「同档上一周期」全链路（stKpPrevRange / stKpPrevTaskList / stKpPrevBase、stKpPeriodStats 的 prev 字段与 huanbi 结论条）。',
                '- ST-04：统计区间 hint 不再追加「环比 xx ~ xx」；KPI 卡1 徽章恒为「与班级基准之差」，卡2 不再带 delta 与环比基准副行，卡3 / 卡4 副行去掉环比；周期结论由 6 条减为 5 条，趋势条按周期内首末两次任务判定。',
                '- ST-06：卡4 徽章只留「与班级 ±x%」，卡5 徽章恒为「≥3次失分率≥40%」，不再出现「环比新增 / 减少 / 持平」。',
                '- CALC-01 §8 由「环比口径」改写为「仅当前周期口径」；AC-14 改为验证「只算当前周期」的预期。',
                '',
                '**2026-12-07 · 徽章时间轴与统计区间解耦：统一任务池 + 学科化引擎 + 文案去相对词**',
                '',
                '- 根因：徽章用一套写死的 6 条英语任务（基准日 09-29），页面统计用另一套 14 条多学科任务（最晚 09-26），且默认学科是数学却拿英语任务判——徽章说的「近两周」与教师手选的区间必然对不上。',
                '- 任务池合并为唯一的 ST_TASK_POOL（14 条，补 full / classRate），学生学情徽章、知识点分析个人周期统计、知识点树三处读同一份池，评分统一走 stTaskRates；删除 ST_KP_TASKS 独立定义（仅保留别名）。',
                '- 引擎学科化：stSimStatus(学生, 学科)，基准日 = 该学科最新一次任务日；状态表改为可变容器 stRebuildStatus 原地重建，学科切换时五处消费面同步刷新。学生学情页新增判定学科下拉（与知识点分析筛选条双向同步），标题回显「判定学科 · 基准日」。',
                '- 判定窗仍固定（近期窗 15 天 / 基线窗 15~120 天），不跟随教师选区：单周选区（默认 W38）下数学仅 3 次任务、基线为空，锚定选区会让全班退化为「数据积累中」，也会让需关注人数随区间滑动、破坏五处同源约束。新增「判定窗 vs 统计区间」对照表，两套窗各自标明。',
                '- 文案去相对词：「近两周 / 平时」全部改为「近期窗 / 基线窗」并带绝对日期（例：近期 09-09~09-24、基线 05-27~09-08）；lag 徽章的悬停改报位置档 P（判据用 P、文案报 L 会令教师手算对不上）。',
                '- 修复三处规则缺口：基线窗补 120 天上限；粗颗粒任务（满分 ≤20）不再参与「连续 k 次同向」确认与越限计数；基线样本 <2 条降级为「数据积累中」（原先会拿 1 条基线出结论）。',
                '- 演示数据校准：孙壮峰 bias1 −12 → −16，使「下滑预警」在统一池下仍成立；数学九态分布保持 缺交 2 / 单场异常 1 / 数据积累中 1 / 下滑 2 / 进步 2 / 位置回升 2 / 持续落后 2 / 单次波动 1 / 平稳 4，需关注 6 人、正向 4 人不变。其余学科仅 2 次任务，诚实降级为「缺交 2 + 数据积累中 15」。',
                '- 补两处学科切换才暴露的口径漏洞：「位置回升」原只要求有效任务 ≥2 条，恰好 2 条时早期段与 P 是同一批数据（两种加权），会凭空造出正向关注（语文切片曾出现 1 人）；改为要求 >2 条。正向 / 需关注两个名单改按最终徽章归组（原按中间量 posUp 归组，下滑预警的学生会同时进两个名单）。',
                '',
                '**2026-12-07 · 等级设置弹窗去掉全部说明文字，只留四档区间**',
                '',
                '- 删掉弹窗顶部两条口径说明（阈值适用范围 / 四档首尾相接规则）、每行右侧的提示文字（上限固定 100、与优秀共用分界等）、底部「按当前阈值预览：各档 N 人」一行。',
                '- 保留四档区间输入、「恢复默认 / 应用」两个按钮，以及底部错误行（校验失败时的唯一反馈，不算说明）。说明信息改由镜像框的悬停 title 与 XK-10 本节正文承载。',
                '',
                '**2026-12-07 · 学生列表新增学号列 + 搜索框 placeholder 明确支持学号**',
                '',
                '- 表格在「学生姓名」右侧新增「学号」列（与姓名同侧左对齐、等宽数字、弱化色，固定宽度 92px），列数由七列变八列，空态 colspan 同步改 8；学号列不参与排序（名单本身按学号降序）。',
                '- 搜索框 placeholder 由「请输入学生姓名」改为「请输入学生姓名 / 学号」：过滤逻辑本就同时匹配姓名与学号，文案与真实能力对齐。',
                '',
                '**2026-12-07 · 等级设置改为四档区间（相邻档共用分界值）**',
                '',
                '- 弹窗由「三行下限」改为「四档上下限区间」：每档一行两个端点，相邻两档共用同一分界值（镜像框可改任一端、另一端同步），优秀上限固定 100、待合格下限固定 0；数据模型与判定入口不变（仍为 excellent / good / pass 三个值 + stStuLevelOf）。',
                '- 顺序被改乱时报错文案改为带当前三个值的递增校验说明，不静默夹取用户输入。',
                '',
                '**2026-12-07 · 知识点分析摘要卡取消两张平均得分率卡**',
                '',
                '- 摘要卡由 5 张变为 3 张（含隐藏的卡 3）：周期已检测知识点 / 未掌握数量 / 顽固薄弱项；删除卡 4「班级平均得分率」与卡 6「年级平均得分率」，连同卡 4 的周期概览下钻入口、卡 4 随班级筛选的显隐联动（syncSummaryCards）一并清除；网格 auto-fit 自适应，无需改列数。',
                '- 得分率口径不再在知识点分析重复展示（「学情汇总」的周期概览与任务列表保留），避免同一量在两页并行。',
                '',
                '**2026-12-07 · 下钻改为新标签页 + 学生追踪继承班级与作业筛选**',
                '',
                '- XK-10「跳转」改为新标签页：姓名 / 操作列「详情」/ 未提交明细里的「进入学生详情」统一新标签打开，条件编进 URL（`view/sid/cls/grade/sub/tm/mv|wv|yv|cf|ct/off`），目标页加载即重建并清掉 query；被弹窗拦截时退化为当前页切换并 toast 说明。',
                '- 学生追踪左侧新增「当前班级行」（只读，ST-01），班级只随入口带入；ST-03 下钻继承同步改为「按 URL 快照重建」。',
                '',
                '**2026-12-04 · 抽屉按二期范围精简**',
                '',
                '- 抽屉目录 27 章 → 14 章：保留「学科学情-学生学情」（XK-10）、「学生追踪-知识点分析」（ST-01 ~ ST-11）、指标口径 CALC-01 与本章；删除 XK-01 ~ XK-09（含 XK-06A）、XK-11 ~ XK-13 共 13 章及页面对应的 12 枚徽章，文档同步精简（1427 行 → 650 余行）。',
                '- 首章锚点由 XK-01 改为 XK-10：锚点章节被删后，首次打开抽屉会没有选中项。',
                '- ST-03 / ST-07 / ST-09 中指向已删章节的比照引用改为自包含表述；CALC-01 顶部补范围说明（§3 / §4 里的 XK-04 ~ XK-11 编号只作一期口径追溯）；本章「当前口径以 XK-07 为准」改为以保留章节为准。',
                '',
                '**2026-12-04 · 二期：恢复学生学情与学生追踪-知识点分析**',
                '',
                '- 依据「学科学情（备份）」恢复两个页签：班级层「学生学情」（XK-10）与学生追踪第 4 个数据页签「知识点分析」（ST-03 ~ ST-11），保存到「学科学情二期」；实现按一期已收敛口径重写，不沿用备份中的历史写法。',
                '- 新增「环比同档上一周期」口径（CALC-01 §8）：ST-04 四张 KPI 卡与周期结论、ST-06 卡4 与卡5 接入环比；同档上一周期无任务时全链路不显示环比，不写「持平」。',
                '- 个人「易混淆」改按班级层 2026-11-30 口径：题库易混关系 + 双端本周期独立得分率，分级只按两端得分率（单弱 / 双弱，双弱优先），输出「判断依据 + 教研 / 通用辨析建议」，删除典型混淆表现与个人命中次数；个人教学建议「成对辨析」同步改用同一构造函数，避免同页两处口径打架。',
                '- 顽固薄弱环比补前提校验：上一周期任务数 <3 时置为不可比，避免把「不可判」渲染成「0 → N 新增 N」。',
                '- XK-03 主页签由 2 个改为 3 个，ST-02 数据页签由 3 个改为 4 个；两处章节正文同步。',
                '- 演示时间轴统一到 2026-2027 学年（当前学年）：学年下拉补当前学年并设为默认，任务清单 / 周期 6 场任务 / 语文学科任务 / 学年解析兜底值同步后移一学年，消除「2026 年第 38 周（09-14）」与任务清单 2025-09-28 起的年份不一致；未做的是按档位切片任务集（XK-02 已知限制仍成立）。',
                '- 学生追踪章节按页面视觉流重编号：个人周期学情概览 ST-13 → ST-04，原 ST-04 ~ ST-10 → ST-05 ~ ST-11，目录顺序与页面上下顺序一致；同时修掉「查看详情 → ST-11 弹窗」这条指向不存在章节的悬挂引用，并把学生学情列表与个人概览共用的状态徽章悬停补第二行判定窗起止（区分「近 15 天 N 次」与「纳入 N 次」两套窗口）。',
                '',
                '**2026-11-30 · XK-07 取消诊断面板注释说明**',
                '',
                '- 顽固薄弱、前序断层、易混淆、易错点、已达标五个标签的顶部判定注释与底部说明全部移除，页面只保留清单与卡片；卡片自带的判断依据（如易混淆「判断依据」、易错点跨点提示）不受影响。',
                '- 随元素下线的动态说明：断层「暂不能归因」断点汇总、已达标「达标线与统计范围」说明；判定规则本身不变，仅不再在页面重复展示。',
                '- XK-07 §6 删除底部固定说明引用，口径说明统一收敛到 PRD。',
                '',
                '**2026-11-30 · XK-07 知识点多关联易错点合并展示**',
                '',
                '- 同一知识点可关联多个易错点：关系归一与双未掌握过滤口径不变，符合条件关系按知识点合并为一卡，右侧逐行列出各关联易错点及其自身本周期独立得分率，不做均分。',
                '- 排序改为知识点得分率升序、最低关联易错点得分率升序、知识点名称；Tab 徽标改计合并后的知识点数；题型情境取合并后 `qts` 首项。',
                '- 演示关系为「单调性」补充第二个易错点「分类讨论遗漏」；跨点提示仍只统计 ≥3 个知识点的双未掌握关系。',
                '',
                '**2026-11-30 · XK-07、XK-12.3、CALC-01 易错点独立得分率口径**',
                '',
                '- 易错点卡片删除命中人次、参与人次、命中率及轨道，改为在双端分别展示知识点与易错点自身的本周期独立得分率。',
                '- 演示关系补充 `pitId + pitRate`，正式启用双未掌握出卡；任一端暂无周期数据不进入清单、徽标或排序，不以另一端得分率或关联均分替代。',
                '- 排序改为易错点得分率升序、知识点得分率升序；题型只读取题库提供的主要情境，跨点提示只统计双未掌握关系。',
                '',
                '**2026-11-30 · XK-07、XK-09、XK-12、CALC-01 易混淆双端得分率口径**',
                '',
                '- 易混淆正式诊断只读取题库同级 A/B 关系与双方本周期独立得分率；双端均有数据且至少一侧低于未掌握线才出卡，任一端未知不进入清单、徽标、排序或综合教学建议。',
                '- 分级与排序统一为双弱优先、单弱其次，再按较低侧得分率升序；卡片展示双端得分率和固定判断依据，不再生成作答命中统计或典型混淆表现。',
                '- 得分率只确定辨析优先级，不能证明学生已发生混淆；未达正式条件的关系在当前点非未学时仍可作全班预防性辨析。教学建议、关联抽屉、加练依据和全局指标口径同步更新。',
                '',
                '**2026-11-30 · XK-07 易错点卡片双端关系展示**',
                '',
                '- 卡片由「易错点 + 关联知识点」改为「知识点 → 常见易错 → 易错点」双端结构，左右分别标注角色，避免“关联”语义不明。',
                '- 命中人次、命中率、主要题型与跨点提示下沉为辅助信息；中间方向不表示前序或因果。',
                '',
                '**2026-11-30 · XK-07、XK-12.3 易错点双未掌握与暂无数据口径**',
                '',
                '- 补充目标出卡条件：当前点与关联对象均须有本周期独立得分率且低于未掌握线，同时存在题库易错关系和本周期作答命中。',
                '- 关联对象暂无周期数据时保持未知，只在关联关系详情提示，不进入易错点清单、徽标、排序或教学建议，不按 0 分或未掌握处理。',
                '- 明确关联对象 ID 与可空独立得分率的数据要求；禁止用命中率、当前点得分率、关联均分或历史得分率替代。当前原型尚未接入该数据链路。',
                '',
                '**2026-11-30 · XK-07、XK-12.3 易错点取消题型一级维度**',
                '',
                '- 标签由「题型易错点」改为「易错点」，统计单元收敛为「关联知识点 × 易错点」；跨题型记录先归一，再汇总命中与参与人次，徽标只计关系数。',
                '- 题型不再参与出卡条件、关系归一、计数和排序，仅显示命中人次最多的主要题型；无可靠题型挂接时隐藏。',
                '- 双未掌握门槛尚未启用，关联对象独立得分率未接入前不得以命中率替代掌握度。',
                '',
                '**2026-11-30 · XK-07、XK-12.3 易错点关系定义修正**',
                '',
                '- 易错点明确为题库维护的关联关系，不是阅卷标注或客观题现象；作答命中只决定是否在诊断区出卡，不反向创建关系。',
                '- 页面底部说明、未接入空态和常见易错关系生成条件同步修正。',
                '',
                '**2026-11-30 · XK-07、XK-09 取消前后序证据 Tab**',
                '',
                '- 诊断区收敛为顽固、断层、混淆、易错、已达标五类；删除全量证据计数、周期内考查清单与「待诊断」摘要。',
                '- 证据四态及无证据红线继续服务图谱、断层回溯与关联诊断；断层顶部按实际证据断点汇总暂不能归因数量，处置仍从对应卡片进入。',
                '- 教学建议空态不再被无关未考节点阻断，文案改为「本周期未生成需要处置的诊断项；未考查内容不作掌握结论」。',
                '',
                '**2026-11-30 · XK-07、XK-12.3 易混淆双端点修正**',
                '',
                '- 易混淆关系只含同级 A/B 两端点，删除第三「关联知识点」字段及卡片标签；A/B 名称按各自掌握情况着色，无证据恒灰。',
                '- 演示关系改用当前知识树中实际存在的同级节点 ID；同点内部方向混淆按易错点标签记录。分级、关联诊断和加练范围只读取 A/B，不再由第三知识点补位。',
                '',
                '**2026-11-30 · XK-07 知识图谱诊断规则重构**',
                '',
                '- 主章节与原子章节合并为单一 XK-07，六类标签统一按「判断口径 → 文案模板 → 教学建议 → 空态」说明。',
                '- 易混淆补充无序对归一、显式作答命中、按学生与任务去重、分级排序及证据化文案；题库无定义、口诀等内容时使用通用教学动作，不生成学科结论。',
                '- 断层回溯统一为最多 8 层；多标签独立展示，不再强制归并唯一主因。页面已同步易混淆证据化生成、两个一级证据类型、易错空态和同源教学建议；演示记录不代表真实题库或阅卷数据已接入。',
                '',
                '**2026-11-25 · XK-09 导出按钮位置与命名**',
                '',
                '- 唯一导出按钮由模块头移入「综合教学建议」卡片底部，文案「导出综合建议」，样式沿用次级按钮并右对齐。理由：导出的就是这张卡片的整合结论，按钮贴在被导出对象上，不必再靠文案解释导的是哪一份。',
                '- 连带空态口径变更：按钮随卡片一起隐藏，不再有模块头常驻入口——没有可执行方案时页面本就不出现导出口（导出函数内对无教学动作仍保留提示兜底，防以后入口位置再变时产出空表）。',
                '- 模块头右侧只留说明文案，不含任何导出按钮。',
                '',
                '**2026-11-25 · XK-09 导出入口与导出内容**',
                '',
                '- 导出入口由「导出建议单（逐条）」与综合块「导出建议」两个并列按钮收敛为一个（位置与命名最终以「2026-11-25 · XK-09 导出按钮位置与命名」为准）。理由：两份文件五类条目的数据依据逐字相同、重叠七八成，同时发给同一人易生「哪份为准」。',
                '- 导出内容只保留综合教学建议：抬头、教学路径、综合建议句、6 列明细（序号 / 类型 / 关注范围 / 关注项数 / 使用场景 / 页面入口）。',
                '- 数据依据不进导出：曾以「建议依据附录」作为第二段随文件下发，因与第一段重复且使文件失去「一页执行方案」的用途而取消；依据一律回页面查看，「页面入口」列即对应落点。',
                '- 无教学动作（只命中关系建设引导）或六类全不命中时不产文件、只给提示，避免下发空表。',
                '- 关注范围给去重后全量名单，不套页面「前 3 项 + 等 N 项」截断；文件带 BOM，文件名「学科学情_综合教学建议_{维度}_{yyyymmdd}.csv」；抬头「前置关系标注覆盖」仅在入选含前序补偿且覆盖度 <60% 时输出。',
                '',
                '**2026-11-24 · XK-07 规则 6、参数总表**',
                '',
                '- 方法掌握由「关联知识点得分率算术平均」改为「该方法自身的周期得分率」：按题库 methods 标签挂接题目的分值加权，时间衰减与知识点同口径。',
                '- 方法薄弱改为自身得分率低于未掌握阈值（默认 60%，随档位联动）且证据等级 ≥B；关联点 ≥2 由准入条件降为覆盖度提示（≥5 个知识点建议连排 2 课时）。',
                '- 数据依赖：题库未回传 methods 标签则该方法无自身得分率、显示「-」，禁止用关联点均分顶替。',
                '',
                '**2026-11-24 · XK-07 规则 7、参数总表**',
                '',
                '- 能力短板由「关联知识点 ≥8 个且平均得分率低于 65%」改为「能力自身周期得分率低于未掌握阈值（默认 60%，随档位联动）且证据等级 ≥B」。',
                '- 关联知识点 ≥8 降为覆盖度提示与并列排序，不参与判定。',
                '- 依赖侧当日暂不变：薄弱点占比 ≥40% 且无考查边→标「待补测」，禁止直接判薄弱。（同日稍后已改为单侧口径，见下文「2026-11-24 · XK-07B 规则 7」）',
                '',
                '**2026-11-24 · XK-12.3、CALC-01**',
                '',
                '- 解题方法、考查能力两行的生成条件同步改为自身得分率。',
                '- 指标对照里「方法掌握度 = 关联知识点得分率算术平均」拆为「方法 / 能力掌握度 = 各自维度的自身周期得分率」。',
                '',
                '**2026-11-24 · XK-06 详情面板、XK-07A**',
                '',
                '- 详情面板关联清单行尾口径：前置 / 后续 / 易混淆 / 子节点 / 考查与依赖能力 / 题型 / 方法 / 易错点的对端同属知识点维度，行尾只出对端自身周期得分率，取不到显示「-」。',
                '- 删除关联知识点均值派生口径（relAvgOf 与 .kg-rel-avg）。',
                '- 详情面板关联清单的显示口径已正式写入 XK-06「详情面板关联清单显示口径」：8 组固定顺序、行格式（色点 + 名称 + 行尾得分率）、禁止派生均值、点击跳转与空态、能力详情与计数去重；XK-07A 只保留「能力是知识点维度之一」的语义并指回 XK-06，不再复述显示细节。',
                '',
                '**2026-11-24 · XK-07A、能力详情**',
                '',
                '- 明确依赖能力 / 考查能力两类关系的对端就是「能力」：能力同属知识点维度，面板取其自身周期得分率。',
                '- 新增能力详情：点击能力行进入，反向列出挂接该能力的知识点（分考查 / 依赖两组，行尾出各知识点自己的周期得分率）与子能力。',
                '- 能力不上画布，所以能力详情不提供前后序关联诊断入口；画布仍只画知识点之间的前置 / 易混淆与层级结构边。',
                '- 同一知识点同时挂考查与依赖时计数去重（规则 7 只计一次），两个分组仍按关系类型分列。',
                '',
                '**2026-11-24 · XK-07B 规则 7、XK-12.3、XK-07A**',
                '',
                '- 规则 7 由「能力二分」改为「能力判定」：考查能力 / 依赖能力两类关系的对端都只取该能力自身的周期得分率，删除依赖侧「关联薄弱点占比 ≥40%」聚合与「无考查边」前提。',
                '- 「待补测」不再由占比推导，改为证据态：该能力本周期无作答证据即标「待补测」，属数据缺口，不判薄弱。',
                '- XK-12.3 依赖能力行、XK-07A 关系表诊断用途列、CALC-01 指标对照同步改为单侧口径；XK-06 详情面板条款同步删除「占比在规则 7 聚合层计算」的表述。',
                '',
                '**2026-11-24 · XK-07B 规则 1/6/7、参数总表、XK-07C**',
                '',
                '- 修掉规则 7 与规则 1 的矛盾：能力短板由「证据等级 ≥B」改为「证据等级 A（≥3 场直接考查）」；B 级（1~2 场）只出「疑似短板」，进折叠带，不作结论。',
                '- 方法一侧同步对齐（同一条证据门槛参数覆盖两个维度，不能只改一半）：方法薄弱改 A 级判定，B 级出「疑似方法薄弱」进折叠带。',
                '- 参数总表「方法 / 能力诊断证据门槛 ≥B」拆为两档：「短板证据门槛（A 档）≥3 场」与「疑似带（B 档）1~2 场，只进折叠带」；方法 / 能力覆盖度提示线合并为 5 / 8 个知识点。',
                '- XK-07C 补一句：B 级疑似不进主因排序，只有 A 级可争夺主因；XK-12.3 两行、CALC-01 指标对照两行、XK-07 二期预留同步。',
                '',
                '**2026-11-24 · XK-07C、XK-07B 规则 2、CALC-01**',
                '',
                '- XK-07C 明确主因留空态：某知识点仅有 B 级（1~2 场）命中、凑不出任何 A 级结论时，主因位留空并显示「疑似（证据不足）」，疑似项只进折叠带，不生成动作、不计入建议条数。',
                '- 删除规则 2 强度的「1~2 次观察」档：命中门槛已要求 ≥3 次不同任务失分，该区间不可达；强度收敛为两档（≥5 次结构性 / 3~4 次疑似）。XK-07 六标签表、XK-07B 规则 2、CALC-01 顽固强度分档、XK-07A 处置表同步。',
                '',
                '**2026-11-24 · XK-09 空态**',
                '',
                '- 教学建议空态由单句「各项诊断均无异常」拆为两支：「疑似优先」（折叠带存在 B 级疑似时提示补测，不得说无异常）与「全无」；并明确 C / D 级证据按 XK-07D 归入待诊断，不计入「无异常」。',
                '',
                '**2026-11-24 · XK-07B 规则集、XK-07A、XK-07C、XK-12.3、CALC-01、XK-09、XK-13**',
                '',
                '- 规则集由 8 条收敛为 6 条：删除原规则 6（方法聚合）与原规则 8（考法覆盖），原规则 7（能力判定）改称规则 6。理由：方法专题依赖病型、考法依赖题点-知识点映射，两者本期都没有数据链路，连规则带参数一并下线，避免留一条永远判不出结论的规则。',
                '- 历史条目按重编号对应阅读：旧「规则 6」= 方法（已删）、旧「规则 7」= 能力（现规则 6）、旧「规则 8」= 考法（已删）。',
                '- 连带清除：参数总表的方法与考法参数、XK-07A 关系表两行诊断用途、诊断单元矩阵「方法聚合 / 考法覆盖」两行、XK-07C 主因表「考法未验证」、XK-12.3 解题方法行的后台计算、CALC-01 方法 / 考法两行阈值、XK-07D 对规则 8 的引用、XK-09 空态「疑似方法薄弱」。21 类关系本身不删，只把方法 / 考法的诊断用途标为本期不做。',
                '- XK-09 达标线修正为 80%（3 档与 4 档相同）：原文按「当前最高档下限」取值，4 档会算出 90%，与 CALC-01 §3 冲突。90% 是 4 档「优秀」下限，只用于档位展示、不作达标线；已达标数与「减量维持」文案同步。',
                '- XK-09 根因回溯由「最多 8 层」改为「最多 5 层」，与 XK-07B 规则 3 的闸 1、CALC-01 §3「断层回溯层数」同一口径，超限文案统一为「超过 5 层未定位根因」。',
                '- 周期概览 KPI 统一 5 卡：XK-13 处置矩阵与 AC-08 原写 6 张，与实际渲染的 5 卡（平均得分率 / 稳定度 / 知识点达标率 / 顽固薄弱知识点 / 提交率）不符，已全部改为 5。',
                '- 参数总表补齐三项（上升错因阈值 3 个百分点、易混链长 ≤3 对、断层清单条数上限 5 项），并声明本表只是 CALC-01 §3 的速查镜像，两处冲突以 CALC-01 §3 为准。',
                '- 引用与编号修复：AC-13 缺号改为 AC-11；正文「§3」「§7」统一加「CALC-01」前缀（原引用本身有效，仅补出处消除跨章歧义）；XK-02 补「并同步学生追踪」，XK-13 模块名补「/ 学生追踪筛选条」，XK-04 抽屉正文改为与 `mSet` 同源口径。',
                '',
                '**2026-11-24 · XK-07 已达标、XK-09 已达标数、CALC-01 §3**',
                '',
                '- 判达标由「有效场次 ≥2 场」改为「≥3 场」，1~2 场标「待确认」并进折叠带、不计入已达标数。原口径与 XK-07B 规则 1（A 级 = ≥3 场才可定性，含达标）和 XK-13 的 L4（周期 ≤2 场结论仅供参考）冲突：规则 1 写明「全部诊断共用、先行过滤」，2 场的节点本不该进入「可定性」。',
                '- 新阈值登记进 CALC-01 §3 阈值总表「判达标场次门槛」，并在该行注明 XK-04 达标率卡不设此门槛——达标率卡回答「本周期掌握面多大」，用 mSet 全量；「已达标」回答「哪些点可减量维持」，需 ≥3 场稳定证据才敢减量。两者不可互推。',
                '- 「减量维持」建议引用的已达标数同步加上场次门槛，避免建议数与标签计数不同源。新增 AC-12 验收：1~2 场达标的节点不得进已达标，第 3 场仍达标才转正。',
                '',
                '**2026-11-24 · XK-07、XK-07A、XK-07B、XK-07C、XK-07D**',
                '',
                '- 这 5 章此前存在两套写法：抽屉为详版（含 `## 一、二、三` 小标题、4~5 列表格、页面表现列），PRD.md 为精简版（粗体段落 + 3 列表格）。现按「以抽屉为准」逐字回写 PRD.md，21 章双载体全部逐字一致。',
                '- 回写前逐项核对抽屉版未丢事实：边数（915 / 919 / 902 / 401 / 26 / 149）、关系度常量（90 / 85 / 95）、参数（覆盖度提示线 8 个知识点、227 对去重只计一次、1 个 45 节点环、链长 ≤3、命中 ≥5 人次才出卡、不设 1~2 次档）与原因码表均无遗漏。抽屉版另有精简版缺的内容：REL-MISSING / REL-CHANGED / REL-CYCLE / REL-OFF / MAP-MISSING 五个原因码、冲突消解项序 6 条完整、标签表增「一句话说明」与「对应规则」两列。',
                '- 修正上一轮改出的自相矛盾：XK-07 流程图第 2 步原写「规则 0~6」，紧接一行却写「按 6 条规则逐一命中」；规则 0 是步骤 1 的可诊断性门卫、不计入 6 条，故改为「规则 1~6」。',
                '',
                '**本次复核后维持不变**',
                '',
                '- 画布边界：仅渲染知识点与知识点之间的前置、易混淆（有向箭头）与层级结构边；能力 / 题型 / 方法 / 易错点不上图，只在详情面板展示（能力行点击进入能力详情）。',
                '- 证据红线：未知 ≠ 未掌握。无本周期作答证据的节点不出得分率、不显示 0、不显示档位色，行尾显示「-」。',
                '',
                '**遗留与待定**',
                '',
                '- 题库当前只回传 atoms / abilities 两个标签字段，methods / types / errors 缺失：规则 6（能力判定）与题型 / 易错点行尾在真实数据上恒为「-」，须待题库补字段，不得以关联知识点均分填充。方法 / 考法两条诊断本期不做，不再计入该缺口。'
            ].join('\n')
        }
    ];

    const prdFab = document.getElementById('prdFab');
    const prdDrawer = document.getElementById('prdDrawer');
    const prdCloseBtn = document.getElementById('prdClose');
    const prdToc = document.getElementById('prdToc');
    const prdContent = document.getElementById('prdContent');
    if (!prdFab || !prdDrawer || !prdToc || !prdContent) return;

    /* ---------- 手动编辑：localStorage 覆盖层 ---------- */
    // 仅存储与默认内容不同的章节；渲染时覆盖默认 body，默认内容始终可从代码恢复
    const PRD_STORAGE_KEY = 'xkStPrdOverrides_phase1_v1';
    let prdOverrides = prdLoadOverrides();
    let prdEditingId = null; // 同一时刻仅允许一个章节处于编辑态

    function prdLoadOverrides() {
        try {
            const raw = localStorage.getItem(PRD_STORAGE_KEY);
            const obj = raw ? JSON.parse(raw) : {};
            if (!obj || typeof obj !== 'object') return {};
            // 兼容 v1 字符串格式：无 base 指纹 → 视为基于未知旧默认，渲染不覆盖（编辑态仍可查看 / 恢复）
            Object.keys(obj).forEach(k => {
                if (typeof obj[k] === 'string') obj[k] = { body: obj[k], base: null };
            });
            return obj;
        } catch (err) {
            return {};
        }
    }

    function prdPersistOverrides() {
        try { localStorage.setItem(PRD_STORAGE_KEY, JSON.stringify(prdOverrides)); } catch (err) { /* 存储受限时静默 */ }
    }

    // 默认 body 指纹：代码默认升级后，基于旧默认的本地覆盖自动失效，避免抽屉与原型口径脱节
    function prdBaseOf(sec) {
        return sec.body.length + '|' + sec.body.slice(0, 32);
    }

    function prdHasRawOverride(id) {
        return Object.prototype.hasOwnProperty.call(prdOverrides, id);
    }

    function prdHasOverride(id) {
        const ov = prdOverrides[id];
        const sec = prdSecOf(id);
        return !!ov && !!sec && ov.base === prdBaseOf(sec);
    }

    function prdSecOf(id) {
        return PRD_SECTIONS.find(s => s.id === id) || null;
    }

    function prdBodyOf(s) {
        return prdHasOverride(s.id) ? prdOverrides[s.id].body : s.body;
    }

    /* ---------- Markdown 渲染：极简子集（无依赖，先转义后解析，不执行 HTML） ----------
       支持：# ~ ### 标题（→ h4，#### 及以上 → h5）、段落、- / 1. 列表（行首每多缩进 2 空格即下一层）、
       GFM 表格（:--: 控制对齐）、> 提示块（→ .prd-note）、--- 分隔线、``` 代码块；
       行内 **粗体** / `code` / ~~删除~~ / 【隐藏】/【演示】。
       不支持：斜体、图片、链接、内联 HTML（正文文本一律先转义再输出，写标签只会显示为文本）。
       章节 body 的唯一格式是 Markdown：代码内默认值、本地覆盖层、导入的 .md 三处都是 Markdown 原文。 */
    const PRD_HTML_HEAD = /^\s*<(p|ul|ol|table|div|section|blockquote|h[1-6])\b/i;

    function prdEsc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    // 行内语法：先把 `code` 抽出占位，其余文本已转义，替换只生成白名单标签
    function prdInline(s) {
        const codes = [];
        const out = prdEsc(s)
            .replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; })
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/~~([^~]+)~~/g, '<del>$1</del>')
            .replace(/【隐藏】/g, '<span class="prd-hidden-tag">隐藏</span>')
            .replace(/【演示】/g, '<span class="prd-demo-tag">演示</span>');
        return out.replace(/\u0000(\d+)\u0000/g, (m, i) => '<code>' + codes[+i] + '</code>');
    }

    function prdMdSplitRow(line) {
        let s = String(line).trim();
        if (s.charAt(0) === '|') s = s.slice(1);
        if (s.charAt(s.length - 1) === '|') s = s.slice(0, -1);
        return s.split('|').map(c => c.trim());
    }

    function prdMdIsTableSep(line) {
        if (String(line).indexOf('|') < 0) return false;
        const cells = prdMdSplitRow(line);
        return cells.length > 0 && cells.every(c => /^:?-+:?$/.test(c));
    }

    // 段落合并的终止条件：遇到任一新的块级起始行
    function prdMdIsBlockStart(lines, i) {
        const t = String(lines[i]).trim();
        if (!t) return true;
        if (/^#{1,6}\s/.test(t)) return true;
        if (t.charAt(0) === '>') return true;
        if (/^(-{3,}|\*{3,})$/.test(t)) return true;
        if (t.indexOf('```') === 0) return true;
        if (/^([-*+]|\d+\.)\s+/.test(t)) return true;
        if (t.indexOf('|') > -1 && i + 1 < lines.length && prdMdIsTableSep(lines[i + 1])) return true;
        return false;
    }

    // 列表递归：按缩进量切层
    function prdMdList(items, pos, indent) {
        const tag = items[pos].ordered ? 'ol' : 'ul';
        let out = '<' + tag + '>';
        let i = pos;
        while (i < items.length && items[i].indent >= indent) {
            const it = items[i];
            if (it.indent > indent) { // 首项缩进突增：作为同级子表输出
                const sub0 = prdMdList(items, i, it.indent);
                out += sub0.html;
                i = sub0.next;
                continue;
            }
            i++;
            let inner = '';
            if (i < items.length && items[i].indent > indent) {
                const sub = prdMdList(items, i, items[i].indent);
                inner = sub.html;
                i = sub.next;
            }
            out += '<li>' + prdInline(it.text) + inner + '</li>';
        }
        return { html: out + '</' + tag + '>', next: i };
    }

    function prdMd(src) {
        const text = String(src == null ? '' : src).replace(/\r\n?/g, '\n').trim();
        if (!text) return '';
        if (PRD_HTML_HEAD.test(text)) return text; // 兼容旧版 HTML body 直出（历史覆盖层）

        const lines = text.split('\n');
        const out = [];
        let i = 0;
        while (i < lines.length) {
            const line = lines[i];
            const t = line.trim();
            if (!t) { i++; continue; }

            // ``` 代码块
            if (t.indexOf('```') === 0) {
                const buf = [];
                i++;
                while (i < lines.length && lines[i].trim().indexOf('```') !== 0) { buf.push(lines[i]); i++; }
                i++; // 跳过结束围栏
                out.push('<pre class="prd-code"><code>' + prdEsc(buf.join('\n')) + '</code></pre>');
                continue;
            }

            // --- 分隔线
            if (/^(-{3,}|\*{3,})$/.test(t)) { out.push('<hr>'); i++; continue; }

            // # 标题
            const hm = /^(#{1,6})\s+(.*)$/.exec(t);
            if (hm) {
                const lv = hm[1].length <= 3 ? '4' : '5';
                out.push('<h' + lv + '>' + prdInline(hm[2]) + '</h' + lv + '>');
                i++;
                continue;
            }

            // > 提示块（连续行合并为一段）
            if (t.charAt(0) === '>') {
                const qs = [];
                while (i < lines.length && lines[i].trim().charAt(0) === '>') {
                    qs.push(lines[i].trim().replace(/^>\s?/, ''));
                    i++;
                }
                out.push('<div class="prd-note">' + prdInline(qs.join(' ')) + '</div>');
                continue;
            }

            // GFM 表格：含 | 且下一行为分隔行
            if (t.indexOf('|') > -1 && i + 1 < lines.length && prdMdIsTableSep(lines[i + 1])) {
                const head = prdMdSplitRow(t);
                const aligns = prdMdSplitRow(lines[i + 1]).map(c => {
                    if (/^:.+:$/.test(c)) return 'center';
                    if (/^:/.test(c)) return 'left';
                    if (/:$/.test(c)) return 'right';
                    return '';
                });
                i += 2;
                const rows = [];
                while (i < lines.length && lines[i].trim() && lines[i].indexOf('|') > -1) {
                    rows.push(prdMdSplitRow(lines[i]));
                    i++;
                }
                const th = '<tr>' + head.map((c, k) => '<th' + (aligns[k] ? ' style="text-align:' + aligns[k] + '"' : '') + '>'
                    + prdInline(c) + '</th>').join('') + '</tr>';
                const tb = rows.map(r => '<tr>' + head.map((c, k) => '<td' + (aligns[k] ? ' style="text-align:' + aligns[k] + '"' : '') + '>'
                    + prdInline(r[k] || '') + '</td>').join('') + '</tr>').join('');
                out.push('<table><thead>' + th + '</thead><tbody>' + tb + '</tbody></table>');
                continue;
            }

            // - / 1. 列表（连续列表行整体收集后递归建层）
            if (/^\s*([-*+]|\d+\.)\s+/.test(line)) {
                const items = [];
                while (i < lines.length) {
                    const lm = /^(\s*)([-*+]|\d+\.)\s+(.*)$/.exec(lines[i]);
                    if (!lm) break;
                    items.push({ indent: lm[1].replace(/\t/g, '    ').length, ordered: /\d+\./.test(lm[2]), text: lm[3] });
                    i++;
                }
                if (items.length) { out.push(prdMdList(items, 0, items[0].indent).html); continue; }
            }

            // 普通段落：连续非块起始行以空格合并
            const para = [t];
            i++;
            while (i < lines.length && !prdMdIsBlockStart(lines, i)) { para.push(lines[i].trim()); i++; }
            out.push('<p>' + prdInline(para.join(' ')) + '</p>');
        }
        return out.join('\n');
    }

    // 轻提示（复用 proto-toast 样式，独立于主模块私有 showProtoToast）
    let prdToastTimer = null;
    function prdToast(msg) {
        let t = document.getElementById('protoToast');
        if (!t) {
            t = document.createElement('div');
            t.id = 'protoToast';
            t.className = 'proto-toast';
            document.body.appendChild(t);
        }
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(prdToastTimer);
        prdToastTimer = setTimeout(() => t.classList.remove('show'), 2200);
    }

    // 表格外包一层横向滚动容器：窄抽屉下宽表可横向滚动，不再逐字竖排
    function prdMdBox(md) {
        return prdMd(md)
            .replace(/<table>/g, '<div class="prd-table-scroll"><table>')
            .replace(/<\/table>/g, '</table></div>');
    }

    // 渲染目录（按 XK / ST 两组）与全部章节内容；含本地修改的章节带「已修改」标记与目录圆点
    function prdRender() {
        const keepTop = prdContent.scrollTop;   // 重渲后尽量回到原浏览位置
        prdToc.innerHTML = PRD_GROUPS.map(g => {
            const items = PRD_SECTIONS.filter(s => s.group === g.key).map(s =>
                '<div class="prd-toc-item" data-sec="' + s.id + '"><span class="toc-no">' + s.id + '</span><span>' + s.title + '</span>'
                + (prdHasOverride(s.id) ? '<i class="toc-dot" title="含本地修改"></i>' : '')
                + '</div>'
            ).join('');
            return '<div class="prd-toc-group">' + g.name + '</div>' + items;
        }).join('');
        prdContent.innerHTML = PRD_SECTIONS.map(s =>
            '<section class="prd-sec" id="prd-sec-' + s.id + '">'
            + '<div class="prd-sec-h"><span class="sec-no">' + s.id + '</span><span>' + s.title + '</span>'
            + (prdHasOverride(s.id) ? '<span class="prd-modified">已修改</span>' : '')
            + '<i class="fas fa-pen prd-sec-edit" data-prd-edit="' + s.id + '" title="编辑本章节"></i>'
            + '</div><div class="prd-sec-body">' + prdMdBox(prdBodyOf(s)) + '</div></section>'
        ).join('')
            + '<p class="prd-note">与原型目录下的 PRD.md 同源，徽章（XK-nn / ST-nn）与章节一一对应。头部「评审版 / 开发版」可互切：评审版抽屉悬浮、页面零影响；开发版抽屉停靠右侧、页面自动让位并排。左缘可拖动调宽（360~960px，双击复位：评审版 640 / 开发版 720，两形态各自记忆）；顶部搜索框按关键词定位，并在正文命中处加黄底高亮。章节铅笔图标可编辑正文（<b>Markdown 原文</b>，存 localStorage，可经头部导出 / 导入 .md 文档）。隐藏模块（学科学情卡3、共性错题清单；学生追踪卡3、个人失分明细）DOM 保留，可直接恢复。</p>';
        prdSearchRefresh();   // 重渲（编辑保存 / 恢复默认 / 导入）后重放搜索命中与高亮
        prdContent.scrollTop = keepTop;
    }

    // 定位到指定章节：目录选中 + 内容滚动 + 标题闪烁高亮
    function prdLocate(id) {
        const sec = document.getElementById('prd-sec-' + id);
        if (!sec) return;
        prdToc.querySelectorAll('.prd-toc-item').forEach(el => {
            el.classList.toggle('active', el.getAttribute('data-sec') === id);
        });
        prdContent.scrollTop = Math.max(0, sec.offsetTop - 12);
        // 先清掉其它章节残留的高亮类：只清目标节自身会让每次定位都常驻一个 prd-flash，多次定位后多节同时带类
        prdContent.querySelectorAll('.prd-sec.prd-flash').forEach(el => el.classList.remove('prd-flash'));
        void sec.offsetWidth;   // 强制 reflow，重启动画
        sec.classList.add('prd-flash');
        const tocItem = prdToc.querySelector('.prd-toc-item[data-sec="' + id + '"]');
        if (tocItem && tocItem.scrollIntoView) tocItem.scrollIntoView({ block: 'nearest' });
    }

    /* ---------- 顶部关键词搜索：输入 → 结果下拉（标题优先，命中高亮）→ 点击定位 ---------- */
    const prdSearchInput = document.getElementById('prdSearchInput');
    const prdSearchClear = document.getElementById('prdSearchClear');
    const prdSearchResults = document.getElementById('prdSearchResults');

    // 搜索用纯文本：走同一条 prdMd 渲染链再取 textContent，保证与右侧渲染内容一致
    function prdPlainText(md) {
        const tmp = document.createElement('div');
        tmp.innerHTML = prdMd(md);
        return (tmp.textContent || '').replace(/\s+/g, ' ').trim();
    }

    let prdTerms = [];        // 当前关键词（小写；空格分隔多词按 AND 过滤）
    let prdHits = [];         // [{ id, titleHtml, snippet, count }]，与结果浮层一一对应
    let prdHitIdx = 0;        // 键盘回车下一个要定位的序号

    function prdOcc(hay, needle) {
        if (!needle) return 0;
        let n = 0;
        let i = hay.indexOf(needle);
        while (i > -1) { n++; i = hay.indexOf(needle, i + needle.length); }
        return n;
    }

    // 标题 / 片段高亮：先转义原文再按关键词包 mark（不引入用户输入）
    function prdHi(text) {
        const src = String(text);
        const lower = src.toLowerCase();
        const ranges = [];
        prdTerms.forEach(t => {
            let i = lower.indexOf(t);
            while (i > -1) { ranges.push([i, i + t.length]); i = lower.indexOf(t, i + t.length); }
        });
        if (!ranges.length) return prdEsc(src);
        ranges.sort((a, b) => a[0] - b[0]);
        let out = '';
        let pos = 0;
        ranges.forEach(r => {
            if (r[0] < pos) return;   // 关键词重叠：只取先出现的一段
            out += prdEsc(src.slice(pos, r[0])) + '<mark>' + prdEsc(src.slice(r[0], r[1])) + '</mark>';
            pos = r[1];
        });
        return out + prdEsc(src.slice(pos));
    }

    // 命中片段：取最先出现的那个关键词的首处命中，前后各留一段上下文
    function prdSnippet(plain) {
        const lower = plain.toLowerCase();
        let at = -1;
        let len = 0;
        prdTerms.forEach(t => {
            const i = lower.indexOf(t);
            if (i > -1 && (at === -1 || i < at)) { at = i; len = t.length; }
        });
        if (at === -1) return '';
        const start = Math.max(0, at - 24);
        const end = Math.min(plain.length, at + len + 28);
        return (start > 0 ? '…' : '') + prdEsc(plain.slice(start, at))
            + '<mark>' + prdEsc(plain.slice(at, at + len)) + '</mark>'
            + prdEsc(plain.slice(at + len, end)) + (end < plain.length ? '…' : '');
    }

    /* 正文命中高亮：只用 TreeWalker 在文本节点内包 mark，绝不重写 innerHTML ——
       表格单元格数、列表层级、提示块结构在搜索前后必须完全一致；
       清除时把 mark 拆回文本并 normalize() 合并相邻文本，可反复搜索 / 清空。 */
    function prdClearMarks() {
        prdContent.querySelectorAll('mark.prd-hit').forEach(m => {
            const parent = m.parentNode;
            if (!parent) return;
            parent.replaceChild(document.createTextNode(m.textContent), m);
            parent.normalize();
        });
    }

    function prdMarkNode(node) {
        const text = node.nodeValue;
        const lower = text.toLowerCase();
        const ranges = [];
        prdTerms.forEach(t => {
            let i = lower.indexOf(t);
            while (i > -1) {
                if (!ranges.some(r => i < r[1] && i + t.length > r[0])) ranges.push([i, i + t.length]);
                i = lower.indexOf(t, i + t.length);
            }
        });
        if (!ranges.length) return;
        ranges.sort((a, b) => a[0] - b[0]);
        const frag = document.createDocumentFragment();
        let pos = 0;
        ranges.forEach(r => {
            if (r[0] < pos) return;
            if (r[0] > pos) frag.appendChild(document.createTextNode(text.slice(pos, r[0])));
            const m = document.createElement('mark');
            m.className = 'prd-hit';
            m.textContent = text.slice(r[0], r[1]);
            frag.appendChild(m);
            pos = r[1];
        });
        if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
        node.parentNode.replaceChild(frag, node);
    }

    function prdMarkIn(root) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                const p = node.parentNode;
                if (!p || !node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                if (/^(SCRIPT|STYLE|TEXTAREA|MARK)$/.test(p.nodeName)) return NodeFilter.FILTER_REJECT;
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(prdMarkNode);   // 先收集再替换：边遍历边改 DOM 会让 TreeWalker 丢节点
    }

    function prdMarkBody() {
        prdClearMarks();
        if (!prdTerms.length) return;
        prdContent.querySelectorAll('.prd-sec').forEach(sec => {
            if (sec.classList.contains('prd-editing')) return;   // 编辑中的章节由输入框接管
            const box = sec.querySelector('.prd-sec-body');
            if (box) prdMarkIn(box);
        });
    }

    // 目录反馈：命中章节加橙杠与浅底，未命中章节淡化
    function prdMarkToc() {
        const on = prdTerms.length > 0;
        prdToc.querySelectorAll('.prd-toc-item').forEach(el => {
            const hit = on && prdHits.some(h => h.id === el.getAttribute('data-sec'));
            el.classList.toggle('toc-hit', hit);
            el.classList.toggle('toc-dim', on && !hit);
        });
    }

    // 定位：滚到章节内首个命中（无命中退回章节顶部），首个命中加橙描边，标题闪烁
    function prdSearchGo(id) {
        if (prdSearchResults) prdSearchResults.classList.remove('show');
        prdLocate(id);
        prdContent.querySelectorAll('mark.prd-hit-cur').forEach(m => m.classList.remove('prd-hit-cur'));
        const sec = document.getElementById('prd-sec-' + id);
        const first = sec ? sec.querySelector('mark.prd-hit') : null;
        if (!first) return;
        first.classList.add('prd-hit-cur');
        const top = first.getBoundingClientRect().top - prdContent.getBoundingClientRect().top
            + prdContent.scrollTop - 64;
        prdContent.scrollTop = Math.max(0, top);
    }

    // 结果浮层键盘选中项（↑↓ 循环）
    function prdSearchSelect(idx) {
        if (!prdHits.length) return;
        prdHitIdx = (idx + prdHits.length) % prdHits.length;
        prdSearchResults.querySelectorAll('.prd-search-item').forEach(el => {
            el.classList.toggle('sel', Number(el.getAttribute('data-idx')) === prdHitIdx);
        });
        const cur = prdSearchResults.querySelector('.prd-search-item.sel');
        if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
    }

    // 检索：标题 + 正文双范围，空格分隔多词按 AND；refresh=true 为重渲后重放（不主动弹浮层）
    function prdSearch(query, refresh) {
        if (!prdSearchResults) return;
        const q = (query || '').trim();
        prdTerms = q.toLowerCase().split(/\s+/).filter(Boolean);
        prdHitIdx = 0;
        if (!prdTerms.length) {
            prdHits = [];
            prdSearchResults.classList.remove('show');
            prdSearchResults.innerHTML = '';
            prdClearMarks();
            prdMarkToc();
            return;
        }
        const wasOpen = prdSearchResults.classList.contains('show');
        const hits = [];
        let total = 0;
        PRD_SECTIONS.forEach(s => {
            const title = s.id + ' ' + s.title;
            const titleLower = title.toLowerCase();
            const plain = prdPlainText(prdBodyOf(s));   // 覆盖层生效后的正文，与右侧渲染一致
            const bodyLower = plain.toLowerCase();
            // AND：每个关键词至少在本章标题或正文出现一次
            if (!prdTerms.every(t => titleLower.indexOf(t) > -1 || bodyLower.indexOf(t) > -1)) return;
            let count = 0;
            prdTerms.forEach(t => { count += prdOcc(titleLower, t) + prdOcc(bodyLower, t); });
            hits.push({ id: s.id, titleHtml: prdHi(title), snippet: prdSnippet(plain), count: count });
            total += count;
        });
        prdHits = hits;
        if (!hits.length) {
            prdSearchResults.innerHTML = '<div class="prd-search-empty">无匹配章节，试试「顽固」「错因」「口径」</div>';
        } else {
            prdSearchResults.innerHTML = '<div class="prd-search-count">' + hits.length + ' 个章节 · ' + total + ' 处命中</div>'
                + hits.map((h, i) =>
                    '<button type="button" class="prd-search-item' + (i === 0 ? ' sel' : '') + '" data-sec="' + h.id + '" data-idx="' + i + '">'
                    + '<span class="prd-search-no">' + h.id + '</span>'
                    + '<span class="prd-search-txt"><b>' + h.titleHtml + '</b>'
                    + (h.snippet ? '<em>' + h.snippet + '</em>' : '') + '</span>'
                    + '<span class="prd-search-cnt">' + h.count + '</span>'
                    + '</button>'
                ).join('');
        }
        if (refresh && !wasOpen) prdSearchResults.classList.remove('show');
        else prdSearchResults.classList.add('show');
        prdMarkBody();
        prdMarkToc();
    }

    // 重渲（编辑保存 / 恢复默认 / 导入）后重放命中与高亮，不改变当前滚动位置
    function prdSearchRefresh() {
        if (!prdTerms.length) return;
        const top = prdContent.scrollTop;
        prdSearch(prdTerms.join(' '), true);
        prdContent.scrollTop = top;
    }

    if (prdSearchInput) {
        let prdSearchTimer = null;
        prdSearchInput.addEventListener('input', () => {
            clearTimeout(prdSearchTimer);
            prdSearchTimer = setTimeout(() => prdSearch(prdSearchInput.value), 150);
        });
        prdSearchInput.addEventListener('focus', () => {
            if (prdSearchInput.value) prdSearch(prdSearchInput.value);
        });
        prdSearchInput.addEventListener('keydown', (e) => {
            const open = prdSearchResults && prdSearchResults.classList.contains('show');
            if (e.key === 'Escape') {
                if (open) { e.stopPropagation(); prdSearchResults.classList.remove('show'); return; }   // 先收浮层
                if (!prdSearchInput.value) return;   // 关键词已空：让行给抽屉自身的 Esc
                e.stopPropagation();                 // 再清关键词与高亮，不让 Esc 直接收起抽屉
                prdSearchInput.value = '';
                prdSearch('');
                return;
            }
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                if (!prdHits.length) return;
                e.preventDefault();
                prdSearchSelect(prdHitIdx + (e.key === 'ArrowDown' ? 1 : -1));
                if (!open) prdSearchResults.classList.add('show');
                return;
            }
            if (e.key === 'Enter') {
                if (!prdHits.length) return;
                e.preventDefault();
                const h = prdHits[prdHitIdx];
                prdSearchSelect(prdHitIdx + 1);   // 下一次回车定位下一条
                if (h) prdSearchGo(h.id);
            }
        });
    }
    if (prdSearchClear) {
        prdSearchClear.addEventListener('click', () => {
            prdSearchInput.value = '';
            prdSearch('');
            prdSearchInput.focus();
        });
    }
    if (prdSearchResults) {
        prdSearchResults.addEventListener('click', (e) => {
            const item = e.target.closest('.prd-search-item');
            if (!item) return;
            prdSearchGo(item.getAttribute('data-sec'));
        });
    }
    // 点击搜索区以外任意位置收起结果下拉
    document.addEventListener('click', (e) => {
        if (prdSearchResults && !e.target.closest('.prd-searchbar') && !e.target.closest('.prd-search-results')) {
            prdSearchResults.classList.remove('show');
        }
    });

    /* ---------- 视图形态：评审版（悬浮）/ 开发版（停靠并排） ----------
       评审版：抽屉悬浮在页面上方，页面零改动；开发版：抽屉停靠右侧，页面按同宽让位，两边并排对照。
       形态切换入口为抽屉头部胶囊（PRD_MODE_SWITCH）；形态与两形态各自的宽度分别记忆在 localStorage。
       形态差异只落在 html 的 prd-dock / prd-mode-dev / --prd-dock-w 与 body 的一条内联 margin-right 上：
       不改原型 DOM 结构、不改 body 宽度、不缩放页面。 */
    const PRD_VIEW_MODE = 'demo';         // 首次默认形态：'demo' 评审版 / 'dev' 开发版
    const PRD_MODE_SWITCH = true;         // true = 头部显示形态胶囊，可来回切
    const PRD_HOME_SECTION = 'XK-10';     // 无目标章节时默认定位的章节
    const PRD_MODE_KEY = 'xkStPrdMode_v1';
    const PRD_DRAWER_MIN_W = 360;
    const PRD_DRAWER_MAX_W = 960;
    const PRD_DRAWER_DEFAULT_DEMO = 640;
    const PRD_DRAWER_DEFAULT_DEV = 720;
    const PRD_DRAWER_WIDTH_KEY = 'xkStPrdDrawerW_v2';   // { demo, dev } 两形态各自的宽度
    const PRD_WIDTH_KEY_V1 = 'xkStPrdWidth_v1';         // 旧版单值：并入评审版宽度
    const PRD_DOCK_MIN_PAGE_W = 560;                    // 开发版给页面保留的最小宽度

    const prdRoot = document.documentElement;
    const prdModeBtn = document.getElementById('prdModeBtn');
    const prdWidthTip = document.getElementById('prdWidthTip');
    // 原型 body 原本的内联 margin-right：懒捕获，收起时按原值还原（不得写死成 0）
    let prdBodyMR0 = null;
    let prdDragState = null;   // { startX, startWidth }

    const prdResizeHandle = document.getElementById('prdResizeHandle');
    let prdMode = prdLoadMode();
    let prdWidths = prdLoadWidths();

    function prdLoadMode() {
        if (!PRD_MODE_SWITCH) return PRD_VIEW_MODE;   // 固定版式以配置为准，不读旧记忆
        try {
            const m = localStorage.getItem(PRD_MODE_KEY);
            if (m === 'demo' || m === 'dev') return m;
        } catch (err) { /* 存储受限时用默认形态 */ }
        return PRD_VIEW_MODE;
    }

    function prdLoadWidths() {
        const def = { demo: PRD_DRAWER_DEFAULT_DEMO, dev: PRD_DRAWER_DEFAULT_DEV };
        try {
            const obj = JSON.parse(localStorage.getItem(PRD_DRAWER_WIDTH_KEY) || 'null');
            if (obj && typeof obj === 'object') {
                return { demo: Number(obj.demo) || def.demo, dev: Number(obj.dev) || def.dev };
            }
        } catch (err) { /* 忽略损坏记忆 */ }
        try {
            const legacy = Number(localStorage.getItem(PRD_WIDTH_KEY_V1));
            if (legacy >= PRD_DRAWER_MIN_W) return { demo: legacy, dev: def.dev };
        } catch (err) { /* 同上 */ }
        return def;
    }

    function prdPersistWidths() {
        try { localStorage.setItem(PRD_DRAWER_WIDTH_KEY, JSON.stringify(prdWidths)); } catch (err) { /* 存储受限时静默 */ }
    }

    function prdDrawerWidth() {
        const inline = parseFloat(prdDrawer.style.width);
        if (Number.isFinite(inline) && inline > 0) return inline;
        return prdWidths[prdMode] || PRD_DRAWER_DEFAULT_DEMO;
    }

    // 宽度上限：360~960px 且 ≤ 94vw；开发版再受「页面至少保留 PRD_DOCK_MIN_PAGE_W」约束
    function prdMaxWidth() {
        const cap = Math.min(PRD_DRAWER_MAX_W, window.innerWidth * 0.94);
        if (prdMode !== 'dev') return cap;
        return Math.max(PRD_DRAWER_MIN_W, Math.min(cap, window.innerWidth - PRD_DOCK_MIN_PAGE_W));
    }

    function prdClampWidth(w) {
        return Math.max(PRD_DRAWER_MIN_W, Math.min(Math.round(w), prdMaxWidth()));
    }

    // 开发版实际让位宽度：窗口放不下（抽屉宽 + 页面 560px）时返回 0，抽屉退回悬浮覆盖，不把页面挤成窄条
    function prdDockOffset() {
        if (prdMode !== 'dev' || !prdDrawer.classList.contains('open')) return 0;
        const w = Math.round(prdDrawer.getBoundingClientRect().width) || Math.round(prdDrawerWidth());
        return window.innerWidth - w >= PRD_DOCK_MIN_PAGE_W ? w : 0;
    }

    // 当前窗口能否真正并排（与抽屉开合无关，供切形态时判定提示）
    function prdCanDock() {
        return window.innerWidth - Math.round(prdDrawerWidth()) >= PRD_DOCK_MIN_PAGE_W;
    }

    // 页面让位只改 body 的一条内联 margin-right + html 上的宽度变量；收起时还原为原型原值
    function prdSyncDock() {
        const dock = prdDockOffset();
        if (prdBodyMR0 === null) prdBodyMR0 = document.body.style.marginRight || '';
        prdRoot.style.setProperty('--prd-dock-w', dock + 'px');
        document.body.style.marginRight = dock ? dock + 'px' : prdBodyMR0;
        prdRoot.classList.toggle('prd-dock', dock > 0);
        prdRoot.classList.toggle('prd-mode-dev', prdMode === 'dev');
        prdRoot.classList.toggle('prd-drawer-open', prdDrawer.classList.contains('open'));
    }

    function prdSetWidth(w, persist) {
        const cw = prdClampWidth(w);
        prdDrawer.style.width = cw + 'px';
        prdWidths[prdMode] = cw;
        if (persist !== false) prdPersistWidths();
        prdSyncDock();   // 开发版：页面宽度实时跟随抽屉
    }

    // 落实形态：胶囊高亮 + 该形态记忆宽度 + 页面让位
    function prdApplyMode() {
        if (prdModeBtn) {
            prdModeBtn.hidden = !PRD_MODE_SWITCH;
            prdModeBtn.querySelectorAll('[data-prd-mode]').forEach(el => {
                el.classList.toggle('on', el.getAttribute('data-prd-mode') === prdMode);
            });
            prdModeBtn.title = PRD_MODE_SWITCH
                ? '切换查看形态：评审版 = 抽屉悬浮在页面上方，不影响页面；开发版 = 抽屉停靠右侧，页面让位并排核对'
                : '当前为' + (prdMode === 'dev' ? '开发版' : '评审版');
        }
        prdDrawer.style.width = prdClampWidth(prdWidths[prdMode]) + 'px';
        prdSyncDock();
    }

    function prdSetMode(mode) {
        if ((mode !== 'demo' && mode !== 'dev') || mode === prdMode) return;
        prdMode = mode;
        prdApplyMode();
        if (PRD_MODE_SWITCH) {
            try { localStorage.setItem(PRD_MODE_KEY, mode); } catch (err) { /* 同 */ }
        }
        if (mode === 'dev' && !prdCanDock()) {
            prdToast('窗口宽度不足，抽屉暂时悬浮覆盖（开发版并排需给页面保留 ' + PRD_DOCK_MIN_PAGE_W + 'px）');
        } else {
            prdToast(mode === 'dev' ? '已切到开发版：抽屉停靠右侧，页面让位并排' : '已切到评审版：抽屉悬浮，页面不受影响');
        }
    }

    if (prdModeBtn) {
        prdModeBtn.addEventListener('click', (e) => {
            const seg = e.target.closest('[data-prd-mode]');
            prdSetMode(seg ? seg.getAttribute('data-prd-mode') : (prdMode === 'dev' ? 'demo' : 'dev'));
        });
    }

    prdApplyMode();

    function prdOpen(id) {
        prdDrawer.classList.add('open');
        prdSyncDock();                                                     // 开发版：展开即让位
        if (prdSearchResults) prdSearchResults.classList.remove('show');   // 展开抽屉时收起搜索下拉
        if (id) {
            prdLocate(id);
        } else if (!prdToc.querySelector('.prd-toc-item.active')) {
            prdLocate(PRD_HOME_SECTION);
        }
    }

    function prdCloseDrawer() {
        prdDrawer.classList.remove('open');
        prdSyncDock();   // 开发版：页面恢复全宽，body 的 margin-right 还原为原型原值
        if (prdSearchResults) prdSearchResults.classList.remove('show');
    }

    /* ---------- 抽屉宽度拖动调节（左边缘手柄，两形态各自记忆） ---------- */
    // 区间：360px ~ 960px 且 ≤ 94vw（开发版另受页面最小宽度限制）；
    // 双击手柄复位当前形态默认宽度（评审版 640 / 开发版 720）；宽度存 localStorage，刷新沿用
    function prdShowTip(w) {
        if (!prdWidthTip) return;
        prdWidthTip.textContent = Math.round(w) + 'px';
        prdWidthTip.classList.add('show');
    }

    // 视口变化：宽度越界时只收敛渲染宽度（不覆盖记忆值），开发版重新判定还能否并排
    window.addEventListener('resize', () => {
        const w = prdDrawerWidth();
        const cw = prdClampWidth(w);
        if (cw !== Math.round(w)) prdDrawer.style.width = cw + 'px';
        prdSyncDock();
    });

    if (prdResizeHandle) {
        prdResizeHandle.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;
            prdDragState = { startX: e.clientX, startWidth: prdDrawer.getBoundingClientRect().width };
            try { prdResizeHandle.setPointerCapture(e.pointerId); } catch (err) { /* 合成事件无真实指针，忽略 */ }
            prdResizeHandle.classList.add('prd-resizing');
            document.body.classList.add('prd-resizing');
            prdShowTip(prdDragState.startWidth);
            e.preventDefault();
        });
        // 抽屉锚定右缘：向左拖（clientX 减小）变宽，实时 clamp 到合法区间
        prdResizeHandle.addEventListener('pointermove', (e) => {
            if (!prdDragState) return;
            prdSetWidth(prdDragState.startWidth + (prdDragState.startX - e.clientX), false);
            prdShowTip(prdDrawerWidth());
        });
        const prdEndDrag = (e) => {
            if (!prdDragState) return;
            prdDragState = null;
            prdResizeHandle.classList.remove('prd-resizing');
            document.body.classList.remove('prd-resizing');
            if (prdWidthTip) prdWidthTip.classList.remove('show');
            prdPersistWidths();   // 松手才写入记忆
            try { prdResizeHandle.releasePointerCapture(e.pointerId); } catch (err) { /* 同上 */ }
        };
        prdResizeHandle.addEventListener('pointerup', prdEndDrag);
        prdResizeHandle.addEventListener('pointercancel', prdEndDrag);
        prdResizeHandle.addEventListener('dblclick', () => {
            prdSetWidth(prdMode === 'dev' ? PRD_DRAWER_DEFAULT_DEV : PRD_DRAWER_DEFAULT_DEMO);
        });
    }

    /* ---------- 手动编辑：编辑态切换 / 保存 / 恢复 / 导入导出 ---------- */

    // 有未保存修改时确认放弃；返回 true 表示可以继续（编辑态已清理）
    function prdConfirmDiscard() {
        const ta = document.getElementById('prdEditor');
        if (!ta || !prdEditingId) { prdEditingId = null; return true; }
        const sec = prdSecOf(prdEditingId);
        const origin = sec ? prdBodyOf(sec) : '';
        if (ta.value !== origin && !window.confirm('当前章节有未保存的修改，确定放弃吗？')) return false;
        prdEditingId = null;
        return true;
    }

    function prdEnterEdit(id) {
        if (prdEditingId === id) return;
        const sec = prdSecOf(id);
        const secEl = document.getElementById('prd-sec-' + id);
        if (!sec || !secEl) return;
        if (prdEditingId) {
            const prevId = prdEditingId;
            if (!prdConfirmDiscard()) return;
            prdRerenderKeeping(prevId); // 还原上一节的编辑态
        }
        prdEditingId = id;
        secEl.classList.add('prd-editing');
        const bodyBox = secEl.querySelector('.prd-sec-body');
        bodyBox.innerHTML = '<textarea class="prd-editor" id="prdEditor" spellcheck="false"></textarea>'
            + '<div class="prd-editor-actions">'
            + '<button type="button" class="prd-btn prd-btn-primary" data-prd-save="' + id + '">保存</button>'
            + '<button type="button" class="prd-btn prd-btn-ghost" data-prd-cancel="' + id + '">取消</button>'
            + '<button type="button" class="prd-btn prd-btn-danger" data-prd-reset="' + id + '">恢复默认</button>'
            + '<span class="prd-editor-tip">' + (prdHasRawOverride(id) && !prdHasOverride(id) ? '本地修改基于旧版默认，当前未生效；保存后重新生效。' : 'Markdown 编辑：**粗体** | 表 | 格 | - 列表 > 提示 【隐藏】标记；修改保存在本浏览器，可经头部导出 .md 备份') + '</span>'
            + '</div>';
        const ta = bodyBox.querySelector('.prd-editor');
        const ov = prdOverrides[id];
        const current = ov ? ov.body : sec.body;
        ta.value = current;
        ta.rows = Math.min(28, Math.max(10, current.split('\n').length + 2));
        ta.focus();
    }

    function prdSaveEdit(id) {
        const ta = document.getElementById('prdEditor');
        const sec = prdSecOf(id);
        if (!ta || !sec) return;
        const val = ta.value.trim();
        if (!val) { prdToast('内容不能为空'); return; }
        if (val === sec.body.trim()) {
            delete prdOverrides[id]; // 与默认一致视为未修改
        } else {
            prdOverrides[id] = { body: val, base: prdBaseOf(sec) };
        }
        prdPersistOverrides();
        prdEditingId = null;
        prdRerenderKeeping(id);
        prdToast(prdHasOverride(id) ? '已保存（本地生效，标注「已修改」）' : '已保存（与默认一致）');
    }

    function prdExitEdit(id) {
        if (prdEditingId !== id) return;
        if (!prdConfirmDiscard()) return;
        prdRerenderKeeping(id);
    }

    function prdResetSec(id) {
        if (!prdHasRawOverride(id)) { prdToast('该章节已是默认内容'); return; }
        if (!window.confirm('恢复为默认内容？本地修改将被丢弃。')) return;
        delete prdOverrides[id];
        prdPersistOverrides();
        prdEditingId = null;
        prdRerenderKeeping(id);
        prdToast('已恢复默认内容');
    }

    // 全量重渲并保持浏览位置（目录选中项 + 滚动到指定章节）
    function prdRerenderKeeping(id) {
        const active = prdToc.querySelector('.prd-toc-item.active');
        const activeId = active ? active.getAttribute('data-sec') : null;
        prdRender();
        if (activeId) {
            const item = prdToc.querySelector('.prd-toc-item[data-sec="' + activeId + '"]');
            if (item) item.classList.add('active');
        }
        if (id) {
            const secEl = document.getElementById('prd-sec-' + id);
            if (secEl) prdContent.scrollTop = Math.max(0, secEl.offsetTop - 12);
        }
    }

    /* ---------- 导出 / 导入：Markdown 文档（与项目 PRD.md 同构） ----------
       导出结构：# 项目名 产品需求文档（PRD） / > 说明行 / # 组名 / ## 编号 标题 + 正文，
       章节与组之间以 --- 分隔；正文取覆盖层合并后的 Markdown，可直接当 PRD.md 快照。
       导入：仅认「## 编号 标题」为章节起点，正文到下一个「## 编号」或任意「# 」标题为止，
       故文档头、组标题、验收场景表等非章节内容不会混入；正文首尾的 --- 分隔线剔除；
       章节标题与分组以代码内 PRD_SECTIONS 为准，文件里的标题不参与覆盖。 */

    function prdExportText() {
        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');
        let modified = 0;
        PRD_SECTIONS.forEach(s => { if (prdHasOverride(s.id)) modified++; });
        const groupKeys = PRD_GROUPS.map(g => g.key);
        const blocks = [];
        // 未登记在 PRD_GROUPS 的章节归入「其他章节」，避免导出丢内容
        PRD_GROUPS.concat([{ key: null, name: '其他章节' }]).forEach(g => {
            const list = PRD_SECTIONS.filter(s => (g.key ? s.group === g.key : groupKeys.indexOf(s.group) < 0));
            if (!list.length) return;
            blocks.push('# ' + g.name + '\n\n' + list.map(s =>
                '## ' + s.id + ' ' + s.title + '\n\n' + String(prdBodyOf(s)).trim()
            ).join('\n\n---\n\n'));
        });
        return [
            '# ' + PRD_APP_NAME + ' 产品需求文档（PRD）',
            '',
            '> 导出自原型页内 PRD 查看器，含全部本地修改 · '
                + now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate())
                + ' ' + pad(now.getHours()) + ':' + pad(now.getMinutes())
                + ' · 共 ' + PRD_SECTIONS.length + ' 章' + (modified ? '（本地修改 ' + modified + ' 章）' : ''),
            '',
            blocks.join('\n\n---\n\n'),
            ''
        ].join('\n');
    }

    // Markdown → 章节列表 [{ id, body }]；无章节行时返回空数组
    function prdParseMd(text) {
        const lines = String(text == null ? '' : text).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');
        const list = [];
        let cur = null;
        let fence = false; // ``` 围栏内的 # / ## 属正文，不参与结构识别
        for (let i = 0; i < lines.length; i++) {
            const t = lines[i].trim();
            if (t.indexOf('```') === 0) {
                fence = !fence;
                if (cur) cur.lines.push(lines[i]);
                continue;
            }
            if (fence) { if (cur) cur.lines.push(lines[i]); continue; }
            const m = /^##\s+([A-Za-z]{2,4}-\d{2})(?:\s+(.*))?$/.exec(t);
            if (m) {
                if (cur) list.push(cur);
                cur = { id: m[1].toUpperCase(), lines: [] };
                continue;
            }
            if (!cur) continue;       // 首个章节之前：文档标题与说明行，忽略
            if (/^#\s/.test(t)) {     // 一级标题 = 组/部分标题：本章结束，其后内容归下一章
                list.push(cur);
                cur = null;
                continue;
            }
            cur.lines.push(lines[i]);
        }
        if (cur) list.push(cur);
        return list.map(s => ({
            id: s.id,
            body: s.lines.join('\n')
                .replace(/^\s*(?:---\s*\n)+/, '')   // 章节前的分隔线
                .replace(/(?:\n\s*---)+\s*$/, '')   // 章节末尾的分隔线
                .replace(/\n{3,}/g, '\n\n')
                .trim()
        }));
    }

    // 导出：下载 Markdown 文档（含全部本地修改）
    function prdExport() {
        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');
        const blob = new Blob([prdExportText()], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = PRD_EXPORT_NAME + '-' + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate())
            + '-' + pad(now.getHours()) + pad(now.getMinutes()) + '.md';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 0);
        prdToast('已导出 PRD Markdown（含全部本地修改）');
    }

    // 导入：读取 Markdown 文档，与默认不同的章节写入覆盖层
    function prdImport() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.md,.markdown,.txt,text/markdown,text/plain';
        input.addEventListener('change', () => {
            const file = input.files && input.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                const list = prdParseMd(reader.result);
                if (!list.length) {
                    window.alert('导入失败：文件中没有「## 编号 标题」形式的章节行（编号需与页面徽章一致，如 XK-01）。');
                    return;
                }
                if (prdEditingId && !prdConfirmDiscard()) return;
                let covered = 0, same = 0, skipped = 0, unknown = 0;
                list.forEach(item => {
                    if (!item.body) { skipped++; return; } // 空正文不覆盖，避免误清空本地修改
                    const sec = prdSecOf(item.id);
                    if (!sec) { unknown++; return; }
                    if (item.body === String(sec.body).trim()) {
                        if (prdHasRawOverride(item.id)) delete prdOverrides[item.id];
                        same++;
                    } else {
                        prdOverrides[item.id] = { body: item.body, base: prdBaseOf(sec) };
                        covered++;
                    }
                });
                prdPersistOverrides();
                prdRerenderKeeping(null);
                prdToast('导入完成：' + covered + ' 节覆盖默认' + (same ? '，' + same + ' 节与默认一致' : '')
                    + (skipped ? '，' + skipped + ' 节正文为空已忽略' : '')
                    + (unknown ? '，' + unknown + ' 节编号无法识别已忽略' : ''));
            };
            reader.readAsText(file, 'utf-8');
        });
        input.click();
    }

    // 有弹窗 / 其他抽屉开着时，Esc 优先让既有处理器关弹窗
    function prdAnyOverlayOpen() {
        if (document.querySelector('.modal-overlay.show')) return true;
        const drill = document.getElementById('drillDrawer');
        if (drill && drill.classList.contains('open')) return true;
        const rel = document.getElementById('relDiagDrawer');
        if (rel && rel.classList.contains('open')) return true;
        return false;
    }

    // 浮动按钮 toggle：点击展开抽屉，再次点击收起（编辑内容保留在 DOM，不丢）
    prdFab.addEventListener('click', () => {
        if (prdDrawer.classList.contains('open')) {
            prdCloseDrawer();
        } else {
            prdOpen();
        }
    });
    if (prdCloseBtn) prdCloseBtn.addEventListener('click', prdCloseDrawer);

    // 浮动按钮拖动：按住可拖到任意位置（避免遮挡页面底部内容）；位置记忆 localStorage，刷新后保持；
    // 位移 ≥5px 视为拖动，拖动后的 click 在捕获阶段被拦截不触发抽屉开合（普通点击行为不变）
    (function prdFabDrag() {
        const POS_KEY = 'xkStPrdFabPos_v1';
        const MARGIN = 8;
        let dragMoved = false;
        let dragState = null;

        function applyPos(left, top) {
            const w = prdFab.offsetWidth;
            const h = prdFab.offsetHeight;
            const maxL = Math.max(MARGIN, window.innerWidth - w - MARGIN);
            const maxT = Math.max(MARGIN, window.innerHeight - h - MARGIN);
            const l = Math.min(Math.max(MARGIN, left), maxL);
            const t = Math.min(Math.max(MARGIN, top), maxT);
            prdFab.style.left = l + 'px';
            prdFab.style.top = t + 'px';
            prdFab.style.right = 'auto';
            prdFab.style.bottom = 'auto';
            return { left: l, top: t };
        }

        function persistPos() {
            if (!prdFab.style.left) return;
            try {
                localStorage.setItem(POS_KEY, JSON.stringify({
                    left: parseFloat(prdFab.style.left),
                    top: parseFloat(prdFab.style.top)
                }));
            } catch (err) { /* 存储受限时静默 */ }
        }

        // 恢复记忆位置（越界自动钳制回视口内）
        try {
            const saved = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
            if (saved && Number.isFinite(saved.left) && Number.isFinite(saved.top)) applyPos(saved.left, saved.top);
        } catch (err) { /* 存储受限时静默 */ }

        prdFab.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;
            const rect = prdFab.getBoundingClientRect();
            dragState = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ol: rect.left, ot: rect.top };
            dragMoved = false;
            // 合成事件/指针已释放等边界场景容错，失败不影响拖动主流程
            try { prdFab.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
        });

        prdFab.addEventListener('pointermove', (e) => {
            if (!dragState || e.pointerId !== dragState.id) return;
            const dx = e.clientX - dragState.sx;
            const dy = e.clientY - dragState.sy;
            if (!dragMoved && Math.abs(dx) + Math.abs(dy) < 5) return;
            dragMoved = true;
            prdFab.classList.add('dragging');
            applyPos(dragState.ol + dx, dragState.ot + dy);
        });

        function endDrag() {
            if (!dragState) return;
            dragState = null;
            prdFab.classList.remove('dragging');
            if (dragMoved) persistPos();
        }
        prdFab.addEventListener('pointerup', endDrag);
        prdFab.addEventListener('pointercancel', endDrag);

        // 拖动后浏览器会跟随派发一次 click：捕获阶段消费，避免误触抽屉开合
        document.addEventListener('click', (e) => {
            if (!dragMoved) return;
            dragMoved = false;
            if (prdFab.contains(e.target)) { e.stopPropagation(); e.preventDefault(); }
        }, true);

        // 窗口尺寸变化：位置越界时钳制回视口内并更新记忆
        window.addEventListener('resize', () => {
            if (!prdFab.style.left) return;
            const p = applyPos(parseFloat(prdFab.style.left), parseFloat(prdFab.style.top));
            try { localStorage.setItem(POS_KEY, JSON.stringify({ left: p.left, top: p.top })); } catch (err) { /* 静默 */ }
        });
    })();

    // 目录点击定位（抽屉保持展开，不遮挡原型操作）
    prdToc.addEventListener('click', (e) => {
        const item = e.target.closest('.prd-toc-item');
        if (item) prdLocate(item.getAttribute('data-sec'));
    });

    // 模块编号徽章点击（事件委托）：展开抽屉并定位；阻止冒泡避免触发卡片下钻等既有绑定
    document.addEventListener('click', (e) => {
        const badge = e.target.closest('.prd-badge');
        if (!badge) return;
        e.stopPropagation();
        e.preventDefault();
        prdOpen(badge.getAttribute('data-prd'));
    });

    // 章节编辑按钮（事件委托：编辑 / 保存 / 取消 / 恢复默认）
    prdContent.addEventListener('click', (e) => {
        const editBtn = e.target.closest('[data-prd-edit]');
        if (editBtn) { prdEnterEdit(editBtn.getAttribute('data-prd-edit')); return; }
        const saveBtn = e.target.closest('[data-prd-save]');
        if (saveBtn) { prdSaveEdit(saveBtn.getAttribute('data-prd-save')); return; }
        const cancelBtn = e.target.closest('[data-prd-cancel]');
        if (cancelBtn) { prdExitEdit(cancelBtn.getAttribute('data-prd-cancel')); return; }
        const resetBtn = e.target.closest('[data-prd-reset]');
        if (resetBtn) { prdResetSec(resetBtn.getAttribute('data-prd-reset')); }
    });

    const prdExportBtn = document.getElementById('prdExport');
    const prdImportBtn = document.getElementById('prdImport');
    if (prdExportBtn) prdExportBtn.addEventListener('click', prdExport);
    if (prdImportBtn) prdImportBtn.addEventListener('click', prdImport);

    // Esc 分层：编辑态 > 搜索浮层 > 关键词与高亮 > 其他浮层 > 收起抽屉
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (!prdDrawer.classList.contains('open')) return;
        if (prdEditingId) {
            const id = prdEditingId;
            if (prdConfirmDiscard()) prdRerenderKeeping(id);
            return;
        }
        if (prdSearchResults && prdSearchResults.classList.contains('show')) {
            prdSearchResults.classList.remove('show');
            return;
        }
        if (prdTerms.length) {
            if (prdSearchInput) prdSearchInput.value = '';
            prdSearch('');
            return;
        }
        if (prdAnyOverlayOpen()) return;
        prdCloseDrawer();
    });

    prdRender();
})();

